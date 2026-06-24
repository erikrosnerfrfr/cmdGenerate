import { existsSync, readFileSync } from "fs";
import path from "path";
import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer";
import { CommandsParser } from "./cmdlang/antlrgen/CommandsParser";
import { CliErrorListener } from "./cliErrorListener";
import { ModelBuilder } from "./visitorModelBuilder";
import { ProjectGenerator } from "./projectGenerator";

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
      console.error("file: " + filePath + "existiert nicht");
      process.exit(1);
    }

    if (!options.outFolder && !options.o) {
      console.error("outFolder ist Pflicht");
      process.exit(1);
    }

    const errorListener = new CliErrorListener(absolutePath);
    const fileContent = readFileSync(absolutePath, "utf8");
    const inputStream = CharStream.fromString(fileContent);
    inputStream.name = filePath;
    
    const lexer = new CommandsLexer(inputStream);
    lexer.removeErrorListeners();
    lexer.addErrorListener(errorListener);
    const tokens = new CommonTokenStream(lexer);
    const parser = new CommandsParser(tokens);
    parser.removeErrorListeners();
    parser.addErrorListener(errorListener);

    const tree = parser.program();
    // const visitor = new ValidateVisitor();
    // const root = visitor.visit(tree);

    const modelBuilder = new ModelBuilder();
    modelBuilder.visit(tree);
    modelBuilder.resolve();
    const table = modelBuilder.symbolTable;

    const generator = new ProjectGenerator(modelBuilder.symbolTable, {
      outFolder: options.outFolder,
      overwrite: options.overwrite,
      dry: options.dry,
    });

    generator.generate();
  } catch (error: any) {
    console.error(error);
  }
}
