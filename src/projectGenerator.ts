import * as fs from "fs";
import * as path from "path";
import { AppNode, CommandDefNode, OptionDefNode } from "./cmdbase/cmdModel";

export interface GeneratorOptions {
  outFolder: string;
  overwrite?: boolean;
  dry?: boolean;
}

export class ProjectGenerator {
  constructor(
    private symbolTable: Map<string, AppNode | OptionDefNode | CommandDefNode>,
    private options: GeneratorOptions,
  ) {}

  public generate(): void {
    const appNode = Array.from(this.symbolTable.values()).find(
      (node) => !("type" in node) && !("flags" in node),
    ) as AppNode;

    // if (!appNode) {
    //   throw new Error("Keine 'app' Definition im Modell gefunden.");
    // }

    const outFolder = this.options.outFolder;
    const dry = this.options.dry;

    console.log(
      `Generiere CLI Projekt ${appNode.name} in Verzeichnis ${outFolder}`,
    );

    if (!dry) {
      fs.mkdirSync(path.join(outFolder, "src"), { recursive: true });
      fs.mkdirSync(path.join(outFolder, "bin"), { recursive: true });
    }

    this.writeFile(
      path.join(outFolder, "package.json"),
      this.generatePackageJson(appNode.name),
    );

    const tsconfigTemplate = fs.readFileSync(
      path.join(__dirname, "./templates/tsconfig.json.tmpl"),
      "utf8",
    );
    this.writeFile(path.join(outFolder, "tsconfig.json"), tsconfigTemplate);

    const tsconfigBaseTemplate = fs.readFileSync(
      path.join(__dirname, "./templates/tsconfig.base.json.tmpl"),
      "utf-8",
    );

    this.writeFile(
      path.join(outFolder, "tsconfig.base.json"),
      tsconfigBaseTemplate,
    );

    this.writeFile(
      path.join(outFolder, "bin", "main.js"),
      this.generateBinFile(),
    );
    this.writeFile(
      path.join(outFolder, "src", "main.ts"),
      this.generateMainTs(appNode.name),
    );

    const commands = Array.from(this.symbolTable.values()).filter(
      (node) => "flags" in node,
    ) as CommandDefNode[];

    this.writeFile(
      path.join(outFolder, "src", "clisetup.ts"),
      this.generateCliSetup(commands),
    );

    for (const cmd of commands) {
      const fileName = `cmd${cmd.name.charAt(0).toUpperCase() + cmd.name.slice(1)}TOOL.ts`;
      this.writeFile(
        path.join(outFolder, "src", fileName),
        this.generateCommandAction(cmd),
      );
    }
  }

  private writeFile(targetPath: string, content: string): void {
    //eigene writeFile für dry und overwrite
    if (this.options.dry) {
      console.log(`[DRY RUN] File ${targetPath} would be written.`);
      return;
    }

    if (fs.existsSync(targetPath) && !this.options.overwrite) {
      throw new Error(
        `Datei existiert bereits und overwrite-Flag wurde nicht gesetzt: ${targetPath}`,
      );
    }

    fs.writeFileSync(targetPath, content, "utf8");
    console.log(`File ${targetPath} written.`);
  }

  private generatePackageJson(appName: string): string {
    return JSON.stringify(
      {
        name: appName.toLowerCase(),
        version: "1.0.0",
        description: "Software Tool Construction, Blatt 07 generated",
        bin: {
          [appName.toLowerCase()]: "./bin/main.js",
        },
        scripts: {
          _compile: "tsc",
          "_compile.watch": "tsc --watch",
          abgabe:
            "ziplocalgit zip -f abgabe_Blatt_07.zip --addCopilotHistory --remotePath /workspaces",
          ailog: "copilothistory export -o ailog.md --remotePath /workspaces",
          build: "npm run pretest",
          clean: "rimraf dist coverage junit.xml abgabe*.zip all.log",
          pretest: "npm-run-all -c _compile",
          test: "jest --runInBand",
        },
        devDependencies: {
          "@types/jest": "30.0.0",
          "@types/node": "25.6.0",
          copilothistory: "^3.0.4",
          copyfiles: "2.4.1",
          "cross-env": "10.1.0",
          jest: "30.3.0",
          "jest-junit": "^17.0.0",
          "npm-run-all": "4.1.5",
          rimraf: "6.1.3",
          "ts-jest": "29.4.9",
          "ts-node": "10.9.2",
          typescript: "6.0.3",
          ziplocalgit: "^2.0.2",
        },
      },
      null,
      2,
    );
  }

  private generateCommandAction(cmd: CommandDefNode): string {
    const argParams = cmd.arguments?.map((a) => a.name).join(", ") || "";
    const typedArgs =
      cmd.arguments?.map((a) => `${a.name}: string`).join(", ") || "";

    return `import { OptionValues } from 'commander';


${cmd.comment || ""}

export async function cmd${cmd.name}(${typedArgs}${typedArgs ? ", " : ""}options: OptionValues): Promise<void> {
    console.log("Log: command ${cmd.name} aufgerufen");
    
    ${cmd.flags.map((f) => `const ${f.name} = options.${f.name};`).join("\n    ")}
    
    if (options && Object.keys(options).length > 0) {
        console.log("Übergebene Optionen:", options);
    }
}
`;
  }

  private generateMainTs(appName: string): string {
    return `import { Command } from 'commander';
    import { cliSetup } from './clisetup.js';

    declare global {
        var program: Command;
    }

    globalThis.program = new Command();

    program
        .name('${appName.toLowerCase()}')
        .description('Generated CLI tool for ${appName}')
        .version('1.0.0');

    cliSetup();

    program.parse();
    `;
  }

  private generateBinFile(): string {
    return `#!/usr/bin/env node
require('../dist/main.js');
`;
  }

  private generateCliSetup(commands: CommandDefNode[]): string {
    const imports = commands
      .map((cmd) => {
        const clsName = cmd.name.charAt(0).toUpperCase() + cmd.name.slice(1);
        return `import { cmd${cmd.name} } from './cmd${clsName}TOOL.js';`;
      })
      .join("\n");

    const cmdRegistrations = commands
      .map((cmd) => {
        let chain = `    globalThis.program\n        .command('${cmd.name}')`;
        if (cmd.comment) {
          chain += `\n        .description('${cmd.comment
            .replace(/^\/\*+/, "")
            .replace(/\*+\/$/, "")
            .replace(/^\s*\*+/gm, "")
            .replace(/'/g, "\\'")
            .replace(/[\r\n]+/g, " ")
            .trim()}')`;
        }

        // Argumente anhängen
        if (cmd.arguments && cmd.arguments.length > 0) {
          const argString = cmd.arguments.map((a) => `<${a.name}>`).join(" ");
          chain += `\n        .argument('${argString}')`;
        }

        // Flags/Optionen anhängen
        for (const flag of cmd.flags) {
          chain += `\n        .option('--${flag.name}', 'Option ${flag.name}')`;
        }

        // Action verknüpfen
        chain += `\n        .action(cmd${cmd.name});`;
        return chain;
      })
      .join("\n\n");

    return `${imports}

export function cliSetup(): void {
${cmdRegistrations}
}
`;
  }
}
