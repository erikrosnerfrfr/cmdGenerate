// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


import { ProgramContext } from "./CommandsParser.mjs";
import { ValueContext } from "./CommandsParser.mjs";
import { StatementContext } from "./CommandsParser.mjs";
import { OptionDefContext } from "./CommandsParser.mjs";
import { CommandDefContext } from "./CommandsParser.mjs";
import { AppContext } from "./CommandsParser.mjs";
import { ArgdefContext } from "./CommandsParser.mjs";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `CommandsParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class CommandsVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `CommandsParser.program`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProgram?: (ctx: ProgramContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.value`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitValue?: (ctx: ValueContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.statement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStatement?: (ctx: StatementContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.optionDef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOptionDef?: (ctx: OptionDefContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.commandDef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommandDef?: (ctx: CommandDefContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.app`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitApp?: (ctx: AppContext) => Result;
    /**
     * Visit a parse tree produced by `CommandsParser.argdef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitArgdef?: (ctx: ArgdefContext) => Result;
}

