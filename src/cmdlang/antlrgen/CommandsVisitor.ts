// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


import { ProgramContext } from "./CommandsParser.js";
import { StatementContext } from "./CommandsParser.js";
import { OptionDefContext } from "./CommandsParser.js";
import { CommandDefContext } from "./CommandsParser.js";
import { AppContext } from "./CommandsParser.js";
import { ArgdefContext } from "./CommandsParser.js";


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

