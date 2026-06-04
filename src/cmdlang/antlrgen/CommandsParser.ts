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
    public static readonly T__4 = 5;
    public static readonly WHITESPACE = 6;
    public static readonly COMMENT = 7;
    public static readonly ONE_LINE_COMMENT = 8;
    public static readonly INT = 9;
    public static readonly FLAG = 10;
    public static readonly ARGUMENT = 11;
    public static readonly STRING = 12;
    public static readonly VALUE = 13;
    public static readonly IDENTIFIER = 14;
    public static readonly RULE_program = 0;
    public static readonly RULE_statement = 1;
    public static readonly RULE_def = 2;
    public static readonly RULE_optionDef = 3;
    public static readonly RULE_commandDef = 4;
    public static readonly RULE_app = 5;

    public static readonly literalNames = [
        null, "';'", "'option'", "':'", "'='", "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", 
        "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", "IDENTIFIER"
    ];
    public static readonly ruleNames = [
        "program", "statement", "def", "optionDef", "commandDef", "app",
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
            this.state = 12;
            this.app();
            this.state = 16;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 16516) !== 0)) {
                {
                {
                this.state = 13;
                this.statement();
                }
                }
                this.state = 18;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 19;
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
            this.state = 24;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 1, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 21;
                this.optionDef();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 22;
                this.def();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 23;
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
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 27;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 7) {
                {
                this.state = 26;
                this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 29;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 30;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 31;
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
            this.state = 34;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 7) {
                {
                this.state = 33;
                this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 36;
            this.match(CommandsParser.T__1);
            this.state = 37;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 38;
            this.match(CommandsParser.T__2);
            this.state = 39;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 42;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 4) {
                {
                this.state = 40;
                this.match(CommandsParser.T__3);
                this.state = 41;
                this.match(CommandsParser.VALUE);
                }
            }

            this.state = 44;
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
            this.state = 47;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 7) {
                {
                this.state = 46;
                this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 49;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 50;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 54;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 10) {
                {
                {
                this.state = 51;
                this.match(CommandsParser.FLAG);
                }
                }
                this.state = 56;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 63;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 8 || _la === 11) {
                {
                {
                this.state = 58;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 8) {
                    {
                    this.state = 57;
                    this.match(CommandsParser.ONE_LINE_COMMENT);
                    }
                }

                this.state = 60;
                this.match(CommandsParser.ARGUMENT);
                }
                }
                this.state = 65;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 66;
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
    public app(): AppContext {
        let localContext = new AppContext(this.context, this.state);
        this.enterRule(localContext, 10, CommandsParser.RULE_app);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 69;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 7) {
                {
                this.state = 68;
                this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 71;
            this.match(CommandsParser.T__4);
            this.state = 72;
            this.match(CommandsParser.IDENTIFIER);
            this.state = 73;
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
        4,1,14,76,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,1,0,1,
        0,5,0,15,8,0,10,0,12,0,18,9,0,1,0,1,0,1,1,1,1,1,1,3,1,25,8,1,1,2,
        3,2,28,8,2,1,2,1,2,1,2,1,2,1,3,3,3,35,8,3,1,3,1,3,1,3,1,3,1,3,1,
        3,3,3,43,8,3,1,3,1,3,1,4,3,4,48,8,4,1,4,1,4,1,4,5,4,53,8,4,10,4,
        12,4,56,9,4,1,4,3,4,59,8,4,1,4,5,4,62,8,4,10,4,12,4,65,9,4,1,4,1,
        4,1,5,3,5,70,8,5,1,5,1,5,1,5,1,5,1,5,0,0,6,0,2,4,6,8,10,0,0,80,0,
        12,1,0,0,0,2,24,1,0,0,0,4,27,1,0,0,0,6,34,1,0,0,0,8,47,1,0,0,0,10,
        69,1,0,0,0,12,16,3,10,5,0,13,15,3,2,1,0,14,13,1,0,0,0,15,18,1,0,
        0,0,16,14,1,0,0,0,16,17,1,0,0,0,17,19,1,0,0,0,18,16,1,0,0,0,19,20,
        5,0,0,1,20,1,1,0,0,0,21,25,3,6,3,0,22,25,3,4,2,0,23,25,3,8,4,0,24,
        21,1,0,0,0,24,22,1,0,0,0,24,23,1,0,0,0,25,3,1,0,0,0,26,28,5,7,0,
        0,27,26,1,0,0,0,27,28,1,0,0,0,28,29,1,0,0,0,29,30,5,14,0,0,30,31,
        5,14,0,0,31,32,5,1,0,0,32,5,1,0,0,0,33,35,5,7,0,0,34,33,1,0,0,0,
        34,35,1,0,0,0,35,36,1,0,0,0,36,37,5,2,0,0,37,38,5,14,0,0,38,39,5,
        3,0,0,39,42,5,14,0,0,40,41,5,4,0,0,41,43,5,13,0,0,42,40,1,0,0,0,
        42,43,1,0,0,0,43,44,1,0,0,0,44,45,5,1,0,0,45,7,1,0,0,0,46,48,5,7,
        0,0,47,46,1,0,0,0,47,48,1,0,0,0,48,49,1,0,0,0,49,50,5,14,0,0,50,
        54,5,14,0,0,51,53,5,10,0,0,52,51,1,0,0,0,53,56,1,0,0,0,54,52,1,0,
        0,0,54,55,1,0,0,0,55,63,1,0,0,0,56,54,1,0,0,0,57,59,5,8,0,0,58,57,
        1,0,0,0,58,59,1,0,0,0,59,60,1,0,0,0,60,62,5,11,0,0,61,58,1,0,0,0,
        62,65,1,0,0,0,63,61,1,0,0,0,63,64,1,0,0,0,64,66,1,0,0,0,65,63,1,
        0,0,0,66,67,5,1,0,0,67,9,1,0,0,0,68,70,5,7,0,0,69,68,1,0,0,0,69,
        70,1,0,0,0,70,71,1,0,0,0,71,72,5,5,0,0,72,73,5,14,0,0,73,74,5,1,
        0,0,74,11,1,0,0,0,10,16,24,27,34,42,47,54,58,63,69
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
    public app(): AppContext {
        return this.getRuleContext(0, AppContext)!;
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
    public COMMENT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.COMMENT, 0);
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
    public COMMENT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.COMMENT, 0);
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
    public COMMENT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.COMMENT, 0);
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
    public ONE_LINE_COMMENT(): antlr.TerminalNode[];
    public ONE_LINE_COMMENT(i: number): antlr.TerminalNode | null;
    public ONE_LINE_COMMENT(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(CommandsParser.ONE_LINE_COMMENT);
    	} else {
    		return this.getToken(CommandsParser.ONE_LINE_COMMENT, i);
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


export class AppContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode {
        return this.getToken(CommandsParser.IDENTIFIER, 0)!;
    }
    public COMMENT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.COMMENT, 0);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_app;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterApp) {
             listener.enterApp(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitApp) {
             listener.exitApp(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitApp) {
            return visitor.visitApp(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
