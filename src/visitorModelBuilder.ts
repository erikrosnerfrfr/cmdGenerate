import { AbstractParseTreeVisitor } from "antlr4ng";
import { CommandsVisitor } from "./cmdlang/antlrgen/CommandsVisitor";
import { AppNode, CommandDefNode, OptionDefNode } from "./cmdbase/cmdModel";
import {
  AppContext,
  CommandDefContext,
  OptionDefContext,
} from "./cmdlang/antlrgen/CommandsParser";
import { SemanticError } from "./semanticError";

export class ModelBuilder
  extends AbstractParseTreeVisitor<unknown>
  implements CommandsVisitor<unknown>
{
  readonly symbolTable = new Map<
    string,
    AppNode | OptionDefNode | CommandDefNode
  >();

  readonly referenceTable = new Map<string, string[]>();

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
      ctx: ctx, // damit ich meine semantic errors mit in ctx hab weil commands options brauchen
      name: ctx._name!.text!,
      flags: [],
      arguments: ctx._args?.map((a) => a.text!),
      comment: ctx._comment?.text || undefined,
    };
    this.symbolTable.set(node.name, node);
    this.referenceTable.set(
      node.name,
      ctx._flags.map((f) => f.text?.slice(2)!),
    );
  }

  resolve(): void {
    for (const [commandName, flagNames] of this.referenceTable) {
      const command = this.symbolTable.get(commandName) as CommandDefNode;
      for (const flagName of flagNames) {
        const option = this.symbolTable.get(flagName);
        if (!option) {
          throw new SemanticError(
            "option: " + option + " existiert nicht",
            command.ctx,
          );
        }
        if (!("type" in option)) {
          throw new SemanticError(
            flagName + " ist kein optionDefNode",
            command.ctx,
          );
        }
        command.flags.push(option as OptionDefNode);
      }
    }
  }
}
