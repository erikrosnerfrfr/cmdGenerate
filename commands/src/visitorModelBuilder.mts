import { AbstractParseTreeVisitor } from "antlr4ng";
import { CommandsVisitor } from "./cmdlang/antlrgen/CommandsVisitor.mjs";
import { AppNode, CommandDefNode, OptionDefNode } from "./cmdbase/cmdModel.mjs";
import {
  AppContext,
  CommandDefContext,
  OptionDefContext,
} from "./cmdlang/antlrgen/CommandsParser.mjs";
import { SemanticError } from "./semanticError.mjs";

export class ModelBuilder
  extends AbstractParseTreeVisitor<unknown>
  implements CommandsVisitor<unknown>
{
  readonly symbolTable = new Map<
    string,
    AppNode | OptionDefNode | CommandDefNode
  >();
  readonly errors: string[] = [];

  readonly referenceTable = new Map<string, string[]>();

  visitApp(ctx: AppContext): void {
    try {
      const id = ctx.IDENTIFIER();
      const node: AppNode = {
        name: ctx.IDENTIFIER().getText(),
        comment: ctx.COMMENT()?.getText() || undefined,
      };
      if (this.symbolTable.has(node.name)) {
        this.errors.push(
          new SemanticError(node.name + " gibt es bereits", id).message,
        );
      }
      this.symbolTable.set(node.name, node);
    } catch (error: any) {
      this.errors.push(error.message);
    }
  }

  visitOptionDef(ctx: OptionDefContext): void {
    const node: OptionDefNode = {
      name: ctx._name!.text!,
      type: ctx._type_!.text!,
      value: ctx._v?.getText(),
      comment: ctx._comment?.text || undefined,
    };
    if (this.symbolTable.has(node.name)) {
      this.errors.push(
        new SemanticError(node.name + " gibt es bereits", ctx._name!).message,
      );
    }

    if (!["boolean", "number", "string"].includes(node.type)) {
      this.errors.push(
        new SemanticError(node.type + " ist kein gueltiger Typ", ctx._name!)
          .message,
      );
    }
    this.symbolTable.set(node.name, node);
  }

  visitCommandDef(ctx: CommandDefContext): void {
    const node: CommandDefNode = {
      ctx: ctx, // damit ich meine semantic errors mit in ctx hab weil commands options brauchen
      name: ctx._name!.text!,
      flags: [],
      arguments: ctx.argdef()?.map((a) => ({
        name: a._arg!.text!.slice(1, -1),
        onelinecomment: a._onelinecomment?.text,
      })),
      comment: ctx._comment?.text || undefined,
    };
    if (this.symbolTable.has(node.name)) {
      this.errors.push(
        new SemanticError(node.name + " gibt es bereits", ctx._name!).message,
      );
    }

    const flagNames = new Set<string>();
    for (const flag of ctx._flags) {
      const name = flag.text!.slice(2);
      if (flagNames.has(name)) {
        this.errors.push(
          new SemanticError(`Flag '${name}' kommt mehrfach vor`, flag).message,
        );
      }
      flagNames.add(name);
    }

    const argNames = new Set<string>();
    for (const arg of ctx.argdef()) {
      const name = arg._arg!.text!.slice(1, -1);
      if (argNames.has(name)) {
        this.errors.push(
          new SemanticError(`Argument '${name}' kommt mehrfach vor`, arg._arg!)
            .message,
        );
      }
      argNames.add(name);
    }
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
          this.errors.push(
            new SemanticError(
              "option: " + flagName + " existiert nicht",
              command.ctx,
            ).message,
          );
          continue;
        }
        if (!("type" in option)) {
          this.errors.push(
            new SemanticError(flagName + " ist kein optionDefNode", command.ctx)
              .message,
          );
          continue;
        }
        command.flags.push(option as OptionDefNode);
      }
    }
  }
}
