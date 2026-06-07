import { AbstractParseTreeVisitor } from "antlr4ng";
import { CommandsVisitor } from "./cmdlang/antlrgen/CommandsVisitor";
import { AppNode, CommandDefNode, OptionDefNode } from "./cmdbase/cmdModel";
import {
  AppContext,
  CommandDefContext,
  OptionDefContext,
} from "./cmdlang/antlrgen/CommandsParser";

export class ModelBuilder
  extends AbstractParseTreeVisitor<unknown>
  implements CommandsVisitor<unknown>
{
  readonly symbolTable = new Map<
    string,
    AppNode | OptionDefNode | CommandDefNode
  >();

  visitApp(ctx: AppContext): void {
    const node: AppNode = {
      name: ctx.IDENTIFIER().getText(),
      comment: ctx.COMMENT()?.getText() || undefined,
    };
    this.symbolTable.set(node.name, node);
  }

  visitOptionDef(ctx: OptionDefContext): void {
    const node: OptionDefNode = {
      name: ctx._name!.text!,
      type: ctx._type_!.text!,
      value: ctx._value?.text,
      comment: ctx._comment?.text || undefined,
    };
    this.symbolTable.set(node.name, node);
  }

  visitCommandDef(ctx: CommandDefContext): void {
    const node: CommandDefNode = {
      name: ctx._name!.text!,
      flags: ctx._flags?.map((f) => f.text!),
      arguments: ctx._args?.map((a) => a.text!),
      comment: ctx._comment?.text || undefined,
    };
    this.symbolTable.set(node.name, node);
  }
}
