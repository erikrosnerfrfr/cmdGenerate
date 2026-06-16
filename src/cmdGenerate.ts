import { existsSync, readFileSync } from "fs";
import path from "path";
import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer";
import { CommandsParser } from "./cmdlang/antlrgen/CommandsParser";
import { CliErrorListener } from "./cliErrorListener";
import { ModelBuilder } from "./visitorModelBuilder";

export async function cmdGenerate(
  filePath: string,
  options: {
    outFolder: string;
    o: string;
    overwrite: boolean;
    dry: boolean;
  },
): Promise<void> {
  try {
    const absolutePath = path.resolve(process.cwd(), filePath);
    if (!existsSync(absolutePath)) {
      console.error("file: " + filePath + "doesn't exist");
      process.exit(1);
    }

    if (!options.outFolder && !options.o) {
      console.error("outFolder ist Pflicht");
      process.exit(1);
    }
  } catch (error: any) {
    console.error(error);
  }
}
