import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer";
import { CommandsParser } from "./cmdlang/antlrgen/CommandsParser";
import { CliErrorListener } from "./cliErrorListener";

export async function cmdValidate(filePath: string): Promise<void> {
  try {
    const absolutePath = path.resolve(process.cwd(), filePath);
    if (!existsSync(absolutePath)) {
      console.error("file: " + filePath + "doesn't exist");
      process.exit(1);
    }
    const errorListener = new CliErrorListener(absolutePath);
    const fileContent = readFileSync(absolutePath, "utf8");
    const inputStream = CharStream.fromString(fileContent);
    const lexer = new CommandsLexer(inputStream);
    lexer.removeErrorListeners();
    lexer.addErrorListener(errorListener);
    const tokens = new CommonTokenStream(lexer);
    const parser = new CommandsParser(tokens);
    parser.removeErrorListeners();
    parser.addErrorListener(errorListener);

    const tree = parser.program();
  } catch (error) {}
}
