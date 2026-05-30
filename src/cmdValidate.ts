import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer";
import { CommandsParser } from "./cmdlang/antlrgen/CommandsParser";

export async function cmdValidate(path: string): Promise<void> {
  try {
    if (!existsSync(path)) {
      console.error("file: " + path + "doesn't exist");
      process.exit(1);
    }
    const fileContent = readFileSync(path, "utf8");
    const inputStream = CharStream.fromString(fileContent);
    const lexer = new CommandsLexer(inputStream);
    const tokens = new CommonTokenStream(lexer);
    const parser = new CommandsParser(tokens);

    const tree = parser.program();
  } catch (error) {}
}
