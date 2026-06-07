import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { CharStream, CommonTokenStream } from "antlr4ng";
import { CommandsLexer } from "./cmdlang/antlrgen/CommandsLexer";
import {
  CommandsParser,
  ProgramContext,
  StatementContext,
  OptionDefContext,
  CommandDefContext,
  AppContext,
} from "./cmdlang/antlrgen/CommandsParser";
import { CliErrorListener } from "./cliErrorListener";
import { CommandsVisitor } from "./cmdlang/antlrgen/CommandsVisitor";
import { ModelBuilder } from "./visitorModelBuilder";

// class ValidateVisitor extends CommandsVisitor<void> {
//   constructor() {
//     super();
//     this.visitProgram = this.visitProgramImpl;
//     this.visitStatement = this.visitStatementImpl;
//     this.visitOptionDef = this.visitOptionDefImpl;
//     this.visitCommandDef = this.visitCommandDefImpl;
//     this.visitApp = this.visitAppImpl;
//   }

//   protected override defaultResult(): void {
//     return;
//   }

//   private visitProgramImpl = (ctx: ProgramContext): void => {
//     console.log("visitProgram");
//     this.visitChildren(ctx);
//   };

//   private visitStatementImpl = (ctx: StatementContext): void => {
//     console.log("visitStatement");
//     this.visitChildren(ctx);
//   };

//   private visitOptionDefImpl = (ctx: OptionDefContext): void => {
//     const name = ctx.IDENTIFIER(0)?.getText();
//     const type = ctx.IDENTIFIER(1)?.getText();
//     const value = ctx.VALUE()?.getText();
//     const comment = ctx.COMMENT()?.getText();
//     console.log(
//       `visitOptionDef name=${name} type=${type} value=${value ?? "<none>"} comment=${comment ?? "<none>"}`,
//     );
//     this.visitChildren(ctx);
//   };

//   private visitCommandDefImpl = (ctx: CommandDefContext): void => {
//     const name = ctx.IDENTIFIER()?.getText();
//     const flags = ctx.FLAG().map((token) => token.getText());
//     const args = ctx.ARGUMENT().map((token) => token.getText());
//     const comments = ctx.ONE_LINE_COMMENT().map((token) => token.getText());
//     console.log(
//       `visitCommandDef name=${name} flags=[${flags.join(", ")}] args=[${args.join(", ")}] comments=[${comments.join(", ")}]`,
//     );
//     this.visitChildren(ctx);
//   };

//   private visitAppImpl = (ctx: AppContext): void => {
//     const name = ctx.IDENTIFIER().getText();
//     const comment = ctx.COMMENT()?.getText();
//     console.log(`visitApp name=${name} comment=${comment ?? "<none>"}`);
//     this.visitChildren(ctx);
//   };
// }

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
    // const visitor = new ValidateVisitor();
    // const root = visitor.visit(tree);

    const modelBuilder = new ModelBuilder();
    modelBuilder.visit(tree);
    modelBuilder.resolve();
    const table = modelBuilder.symbolTable;
    console.log(table);
  } catch (error) {
    console.error(error);
  }
}
