import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer.mjs";
import { CommandsParser } from "./cmdlang/antlrgen/CommandsParser.mjs";
import { CliErrorListener } from "./cliErrorListener.mjs";
import { ModelBuilder } from "./visitorModelBuilder.mjs";
import { AppNode, CommandDefNode, OptionDefNode } from "./cmdbase/cmdModel.mjs";

export interface ValidationResult {
  table?: Map<string, AppNode | OptionDefNode | CommandDefNode>;
  errors: string[];
}

export async function cmdValidate(fileContent: string, filePath: string = "unknown"): Promise<ValidationResult> {
  const errorListener = new CliErrorListener(filePath);
  
  try {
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

    const modelBuilder = new ModelBuilder();
    modelBuilder.visit(tree);
    modelBuilder.resolve();
    
    const allErrors = [...errorListener.errors, ...modelBuilder.errors];
    
    return {
      table: modelBuilder.symbolTable,
      errors: allErrors
    };
  } catch (error: any) {
    errorListener.errors.push(error.message);
    return {
      errors: errorListener.errors
    };
  }
}
