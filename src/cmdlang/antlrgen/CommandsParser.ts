// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";

import { CommandsListener } from "./CommandsListener.js";
import { CommandsVisitor } from "./CommandsVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;


export class CommandsParser extends antlr.Parser {
    public static readonly T__0 = 1;
    public static readonly T__1 = 2;
    public static readonly T__2 = 3;
    public static readonly T__3 = 4;
    public static readonly WHITESPACE = 5;
    public static readonly COMMENT = 6;
    public static readonly ONE_LINE_COMMENT = 7;
    public static readonly INT = 8;
    public static readonly FLAG = 9;
    public static readonly ARGUMENT = 10;
    public static readonly STRING = 11;
    public static readonly VALUE = 12;
    public static readonly IDENTIFIER = 13;
    public static readonly RULE_program = 0;
    public static readonly RULE_statement = 1;
    public static readonly RULE_def = 2;
    public static readonly RULE_optionDef = 3;
    public static readonly RULE_commandDef = 4;

    public static readonly literalNames = [
        null, "';'", "'option'", "':'", "'='"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", 
        "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", "IDENTIFIER"
    ];
    public static readonly ruleNames = [
        "program", "statement", "def", "optionDef", "commandDef",
    ];

    public get grammarFileName(): string { return "Commands.g4"; }
    public get literalNames(): (string | null)[] { return CommandsParser.literalNames; }
    public get symbolicNames(): (string | null)[] { return CommandsParser.symbolicNames; }
    public get ruleNames(): string[] { return CommandsParser.ruleNames; }
    public get serializedATN(): number[] { return CommandsParser._serializedATN; }

    protected createFailedPredicateException(predicate?: string, message?: string): antlr.FailedPredicateException {
        return new antlr.FailedPredicateException(this, predicate, message);
    }

    public constructor(input: antlr.TokenStream) {
        super(input);
        this.interpreter = new antlr.ParserATNSimulator(this, CommandsParser._ATN, CommandsParser.decisionsToDFA, new antlr.PredictionContextCache());
    }
    public program(): ProgramContext {
        let localContext = new ProgramContext(this.context, this.state);
        this.enterRule(localContext, 0, CommandsParser.RULE_program);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 13;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 2 || _la === 13) {
                {
                {
                this.state = 10;
                this.statement();
                }
                }
                this.state = 15;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 16;
            this.match(CommandsParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 2, CommandsParser.RULE_statement);
        try {
            this.state = 21;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 1, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 18;
                this.optionDef();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 19;
                this.def();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 20;
                this.commandDef();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public def(): DefContext {
        let localContext = new DefContext(this.context, this.state);
        this.enterRule(localContext, 4, CommandsParser.RULE_def);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 23;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 24;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 25;
            this.match(CommandsParser.T__0);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public optionDef(): OptionDefContext {
        let localContext = new OptionDefContext(this.context, this.state);
        this.enterRule(localContext, 6, CommandsParser.RULE_optionDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 27;
            this.match(CommandsParser.T__1);
            this.state = 28;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 29;
            this.match(CommandsParser.T__2);
            this.state = 30;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 33;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 4) {
                {
                this.state = 31;
                this.match(CommandsParser.T__3);
                this.state = 32;
                this.match(CommandsParser.VALUE);
                }
            }

            this.state = 35;
            this.match(CommandsParser.T__0);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public commandDef(): CommandDefContext {
        let localContext = new CommandDefContext(this.context, this.state);
        this.enterRule(localContext, 8, CommandsParser.RULE_commandDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 37;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 38;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 42;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 9) {
                {
                {
                this.state = 39;
                this.match(CommandsParser.FLAG);
                }
                }
                this.state = 44;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 48;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 10) {
                {
                {
                this.state = 45;
                this.match(CommandsParser.ARGUMENT);
                }
                }
                this.state = 50;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 51;
            this.match(CommandsParser.T__0);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public static readonly _serializedATN: number[] = [
        4,1,13,54,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,1,0,5,0,12,8,0,
        10,0,12,0,15,9,0,1,0,1,0,1,1,1,1,1,1,3,1,22,8,1,1,2,1,2,1,2,1,2,
        1,3,1,3,1,3,1,3,1,3,1,3,3,3,34,8,3,1,3,1,3,1,4,1,4,1,4,5,4,41,8,
        4,10,4,12,4,44,9,4,1,4,5,4,47,8,4,10,4,12,4,50,9,4,1,4,1,4,1,4,0,
        0,5,0,2,4,6,8,0,0,54,0,13,1,0,0,0,2,21,1,0,0,0,4,23,1,0,0,0,6,27,
        1,0,0,0,8,37,1,0,0,0,10,12,3,2,1,0,11,10,1,0,0,0,12,15,1,0,0,0,13,
        11,1,0,0,0,13,14,1,0,0,0,14,16,1,0,0,0,15,13,1,0,0,0,16,17,5,0,0,
        1,17,1,1,0,0,0,18,22,3,6,3,0,19,22,3,4,2,0,20,22,3,8,4,0,21,18,1,
        0,0,0,21,19,1,0,0,0,21,20,1,0,0,0,22,3,1,0,0,0,23,24,5,13,0,0,24,
        25,5,13,0,0,25,26,5,1,0,0,26,5,1,0,0,0,27,28,5,2,0,0,28,29,5,13,
        0,0,29,30,5,3,0,0,30,33,5,13,0,0,31,32,5,4,0,0,32,34,5,12,0,0,33,
        31,1,0,0,0,33,34,1,0,0,0,34,35,1,0,0,0,35,36,5,1,0,0,36,7,1,0,0,
        0,37,38,5,13,0,0,38,42,5,13,0,0,39,41,5,9,0,0,40,39,1,0,0,0,41,44,
        1,0,0,0,42,40,1,0,0,0,42,43,1,0,0,0,43,48,1,0,0,0,44,42,1,0,0,0,
        45,47,5,10,0,0,46,45,1,0,0,0,47,50,1,0,0,0,48,46,1,0,0,0,48,49,1,
        0,0,0,49,51,1,0,0,0,50,48,1,0,0,0,51,52,5,1,0,0,52,9,1,0,0,0,5,13,
        21,33,42,48
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!CommandsParser.__ATN) {
            CommandsParser.__ATN = new antlr.ATNDeserializer().deserialize(CommandsParser._serializedATN);
        }

        return CommandsParser.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(CommandsParser.literalNames, CommandsParser.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return CommandsParser.vocabulary;
    }

    private static readonly decisionsToDFA = CommandsParser._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}

export class ProgramContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public EOF(): antlr.TerminalNode {
        return this.getToken(CommandsParser.EOF, 0)!;
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_program;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterProgram) {
             listener.enterProgram(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitProgram) {
             listener.exitProgram(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitProgram) {
            return visitor.visitProgram(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public optionDef(): OptionDefContext | null {
        return this.getRuleContext(0, OptionDefContext);
    }
    public def(): DefContext | null {
        return this.getRuleContext(0, DefContext);
    }
    public commandDef(): CommandDefContext | null {
        return this.getRuleContext(0, CommandDefContext);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_statement;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterStatement) {
             listener.enterStatement(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitStatement) {
             listener.exitStatement(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitStatement) {
            return visitor.visitStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class DefContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode[];
    public IDENTIFIER(i: number): antlr.TerminalNode | null;
    public IDENTIFIER(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.IDENTIFIER);
    	} else {
    		return this.getToken(CommandsParser.IDENTIFIER, i);
    	}
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_def;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterDef) {
             listener.enterDef(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitDef) {
             listener.exitDef(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitDef) {
            return visitor.visitDef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class OptionDefContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode[];
    public IDENTIFIER(i: number): antlr.TerminalNode | null;
    public IDENTIFIER(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.IDENTIFIER);
    	} else {
    		return this.getToken(CommandsParser.IDENTIFIER, i);
    	}
    }
    public VALUE(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.VALUE, 0);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_optionDef;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterOptionDef) {
             listener.enterOptionDef(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitOptionDef) {
             listener.exitOptionDef(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitOptionDef) {
            return visitor.visitOptionDef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CommandDefContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode[];
    public IDENTIFIER(i: number): antlr.TerminalNode | null;
    public IDENTIFIER(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.IDENTIFIER);
    	} else {
    		return this.getToken(CommandsParser.IDENTIFIER, i);
    	}
    }
    public FLAG(): antlr.TerminalNode[];
    public FLAG(i: number): antlr.TerminalNode | null;
    public FLAG(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.FLAG);
    	} else {
    		return this.getToken(CommandsParser.FLAG, i);
    	}
    }
    public ARGUMENT(): antlr.TerminalNode[];
    public ARGUMENT(i: number): antlr.TerminalNode | null;
    public ARGUMENT(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.ARGUMENT);
    	} else {
    		return this.getToken(CommandsParser.ARGUMENT, i);
    	}
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_commandDef;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterCommandDef) {
             listener.enterCommandDef(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitCommandDef) {
             listener.exitCommandDef(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitCommandDef) {
            return visitor.visitCommandDef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
