// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import { ErrorNode, ParseTreeListener, ParserRuleContext, TerminalNode } from "antlr4ng";


import { ProgramContext } from "./CommandsParser.mjs";
import { ValueContext } from "./CommandsParser.mjs";
import { StatementContext } from "./CommandsParser.mjs";
import { OptionDefContext } from "./CommandsParser.mjs";
import { CommandDefContext } from "./CommandsParser.mjs";
import { AppContext } from "./CommandsParser.mjs";
import { ArgdefContext } from "./CommandsParser.mjs";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `CommandsParser`.
 */
export class CommandsListener implements ParseTreeListener {
    /**
     * Enter a parse tree produced by `CommandsParser.program`.
     * @param ctx the parse tree
     */
    enterProgram?: (ctx: ProgramContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.program`.
     * @param ctx the parse tree
     */
    exitProgram?: (ctx: ProgramContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.value`.
     * @param ctx the parse tree
     */
    enterValue?: (ctx: ValueContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.value`.
     * @param ctx the parse tree
     */
    exitValue?: (ctx: ValueContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.statement`.
     * @param ctx the parse tree
     */
    enterStatement?: (ctx: StatementContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.statement`.
     * @param ctx the parse tree
     */
    exitStatement?: (ctx: StatementContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.optionDef`.
     * @param ctx the parse tree
     */
    enterOptionDef?: (ctx: OptionDefContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.optionDef`.
     * @param ctx the parse tree
     */
    exitOptionDef?: (ctx: OptionDefContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.commandDef`.
     * @param ctx the parse tree
     */
    enterCommandDef?: (ctx: CommandDefContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.commandDef`.
     * @param ctx the parse tree
     */
    exitCommandDef?: (ctx: CommandDefContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.app`.
     * @param ctx the parse tree
     */
    enterApp?: (ctx: AppContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.app`.
     * @param ctx the parse tree
     */
    exitApp?: (ctx: AppContext) => void;
    /**
     * Enter a parse tree produced by `CommandsParser.argdef`.
     * @param ctx the parse tree
     */
    enterArgdef?: (ctx: ArgdefContext) => void;
    /**
     * Exit a parse tree produced by `CommandsParser.argdef`.
     * @param ctx the parse tree
     */
    exitArgdef?: (ctx: ArgdefContext) => void;

    visitTerminal(node: TerminalNode): void {}
    visitErrorNode(node: ErrorNode): void {}
    enterEveryRule(node: ParserRuleContext): void {}
    exitEveryRule(node: ParserRuleContext): void {}
}

