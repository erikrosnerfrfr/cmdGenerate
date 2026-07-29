// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";

import { CommandsListener } from "./CommandsListener.mjs";
import { CommandsVisitor } from "./CommandsVisitor.mjs";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;


export class CommandsParser extends antlr.Parser {
    public static readonly T__0 = 1;
    public static readonly T__1 = 2;
    public static readonly T__2 = 3;
    public static readonly T__3 = 4;
    public static readonly T__4 = 5;
    public static readonly T__5 = 6;
    public static readonly T__6 = 7;
    public static readonly T__7 = 8;
    public static readonly WHITESPACE = 9;
    public static readonly COMMENT = 10;
    public static readonly ONE_LINE_COMMENT = 11;
    public static readonly INT = 12;
    public static readonly FLAG = 13;
    public static readonly ARGUMENT = 14;
    public static readonly STRING = 15;
    public static readonly IDENTIFIER = 16;
    public static readonly RULE_program = 0;
    public static readonly RULE_value = 1;
    public static readonly RULE_statement = 2;
    public static readonly RULE_optionDef = 3;
    public static readonly RULE_commandDef = 4;
    public static readonly RULE_app = 5;
    public static readonly RULE_argdef = 6;

    public static readonly literalNames = [
        null, "'true'", "'false'", "'option'", "':'", "'='", "';'", "'command'", 
        "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, "WHITESPACE", 
        "COMMENT", "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", 
        "IDENTIFIER"
    ];
    public static readonly ruleNames = [
        "program", "value", "statement", "optionDef", "commandDef", "app", 
        "argdef",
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
            this.state = 14;
            this.app();
            this.state = 18;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1160) !== 0)) {
                {
                {
                this.state = 15;
                this.statement();
                }
                }
                this.state = 20;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 21;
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
    public value(): ValueContext {
        let localContext = new ValueContext(this.context, this.state);
        this.enterRule(localContext, 2, CommandsParser.RULE_value);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 23;
            _la = this.tokenStream.LA(1);
            if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 36870) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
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
        this.enterRule(localContext, 4, CommandsParser.RULE_statement);
        try {
            this.state = 27;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 1, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 25;
                this.optionDef();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 26;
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
    public optionDef(): OptionDefContext {
        let localContext = new OptionDefContext(this.context, this.state);
        this.enterRule(localContext, 6, CommandsParser.RULE_optionDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 30;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 10) {
                {
                this.state = 29;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 32;
            localContext._id = this.match(CommandsParser.T__2);
            this.state = 33;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 34;
            this.match(CommandsParser.T__3);
            this.state = 35;
            localContext._type_ = this.match(CommandsParser.IDENTIFIER);
            this.state = 38;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 5) {
                {
                this.state = 36;
                this.match(CommandsParser.T__4);
                this.state = 37;
                localContext._v = this.value();
                }
            }

            this.state = 40;
            this.match(CommandsParser.T__5);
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
            this.state = 43;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 10) {
                {
                this.state = 42;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 45;
            localContext._id = this.match(CommandsParser.T__6);
            this.state = 46;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 50;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 13) {
                {
                {
                this.state = 47;
                localContext._FLAG = this.match(CommandsParser.FLAG);
                localContext._flags.push(localContext._FLAG!);
                }
                }
                this.state = 52;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 56;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 11 || _la === 14) {
                {
                {
                this.state = 53;
                this.argdef();
                }
                }
                this.state = 58;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 59;
            this.match(CommandsParser.T__5);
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
            this.state = 62;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 10) {
                {
                this.state = 61;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 64;
            localContext._id = this.match(CommandsParser.T__7);
            this.state = 65;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 66;
            this.match(CommandsParser.T__5);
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
    public argdef(): ArgdefContext {
        let localContext = new ArgdefContext(this.context, this.state);
        this.enterRule(localContext, 12, CommandsParser.RULE_argdef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 69;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 11) {
                {
                this.state = 68;
                localContext._onelinecomment = this.match(CommandsParser.ONE_LINE_COMMENT);
                }
            }

            this.state = 71;
            localContext._arg = this.match(CommandsParser.ARGUMENT);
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
        4,1,16,74,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,
        6,1,0,1,0,5,0,17,8,0,10,0,12,0,20,9,0,1,0,1,0,1,1,1,1,1,2,1,2,3,
        2,28,8,2,1,3,3,3,31,8,3,1,3,1,3,1,3,1,3,1,3,1,3,3,3,39,8,3,1,3,1,
        3,1,4,3,4,44,8,4,1,4,1,4,1,4,5,4,49,8,4,10,4,12,4,52,9,4,1,4,5,4,
        55,8,4,10,4,12,4,58,9,4,1,4,1,4,1,5,3,5,63,8,5,1,5,1,5,1,5,1,5,1,
        6,3,6,70,8,6,1,6,1,6,1,6,0,0,7,0,2,4,6,8,10,12,0,1,3,0,1,2,12,12,
        15,15,75,0,14,1,0,0,0,2,23,1,0,0,0,4,27,1,0,0,0,6,30,1,0,0,0,8,43,
        1,0,0,0,10,62,1,0,0,0,12,69,1,0,0,0,14,18,3,10,5,0,15,17,3,4,2,0,
        16,15,1,0,0,0,17,20,1,0,0,0,18,16,1,0,0,0,18,19,1,0,0,0,19,21,1,
        0,0,0,20,18,1,0,0,0,21,22,5,0,0,1,22,1,1,0,0,0,23,24,7,0,0,0,24,
        3,1,0,0,0,25,28,3,6,3,0,26,28,3,8,4,0,27,25,1,0,0,0,27,26,1,0,0,
        0,28,5,1,0,0,0,29,31,5,10,0,0,30,29,1,0,0,0,30,31,1,0,0,0,31,32,
        1,0,0,0,32,33,5,3,0,0,33,34,5,16,0,0,34,35,5,4,0,0,35,38,5,16,0,
        0,36,37,5,5,0,0,37,39,3,2,1,0,38,36,1,0,0,0,38,39,1,0,0,0,39,40,
        1,0,0,0,40,41,5,6,0,0,41,7,1,0,0,0,42,44,5,10,0,0,43,42,1,0,0,0,
        43,44,1,0,0,0,44,45,1,0,0,0,45,46,5,7,0,0,46,50,5,16,0,0,47,49,5,
        13,0,0,48,47,1,0,0,0,49,52,1,0,0,0,50,48,1,0,0,0,50,51,1,0,0,0,51,
        56,1,0,0,0,52,50,1,0,0,0,53,55,3,12,6,0,54,53,1,0,0,0,55,58,1,0,
        0,0,56,54,1,0,0,0,56,57,1,0,0,0,57,59,1,0,0,0,58,56,1,0,0,0,59,60,
        5,6,0,0,60,9,1,0,0,0,61,63,5,10,0,0,62,61,1,0,0,0,62,63,1,0,0,0,
        63,64,1,0,0,0,64,65,5,8,0,0,65,66,5,16,0,0,66,67,5,6,0,0,67,11,1,
        0,0,0,68,70,5,11,0,0,69,68,1,0,0,0,69,70,1,0,0,0,70,71,1,0,0,0,71,
        72,5,14,0,0,72,13,1,0,0,0,9,18,27,30,38,43,50,56,62,69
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


export class ValueContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public INT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.INT, 0);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_value;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterValue) {
             listener.enterValue(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitValue) {
             listener.exitValue(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitValue) {
            return visitor.visitValue(this);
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


export class OptionDefContext extends antlr.ParserRuleContext {
    public _comment?: Token | null;
    public _id?: Token | null;
    public _name?: Token | null;
    public _type_?: Token | null;
    public _v?: ValueContext;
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
    public value(): ValueContext | null {
        return this.getRuleContext(0, ValueContext);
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
    public _comment?: Token | null;
    public _id?: Token | null;
    public _name?: Token | null;
    public _FLAG?: Token | null;
    public _flags: antlr.Token[] = [];
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode {
        return this.getToken(CommandsParser.IDENTIFIER, 0)!;
    }
    public argdef(): ArgdefContext[];
    public argdef(i: number): ArgdefContext | null;
    public argdef(i?: number): ArgdefContext[] | ArgdefContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ArgdefContext);
        }

        return this.getRuleContext(i, ArgdefContext);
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
    public _comment?: Token | null;
    public _id?: Token | null;
    public _name?: Token | null;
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


export class ArgdefContext extends antlr.ParserRuleContext {
    public _onelinecomment?: Token | null;
    public _arg?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ARGUMENT(): antlr.TerminalNode {
        return this.getToken(CommandsParser.ARGUMENT, 0)!;
    }
    public ONE_LINE_COMMENT(): antlr.TerminalNode | null {
        return this.getToken(CommandsParser.ONE_LINE_COMMENT, 0);
    }
    public override get ruleIndex(): number {
        return CommandsParser.RULE_argdef;
    }
    public override enterRule(listener: CommandsListener): void {
        if(listener.enterArgdef) {
             listener.enterArgdef(this);
        }
    }
    public override exitRule(listener: CommandsListener): void {
        if(listener.exitArgdef) {
             listener.exitArgdef(this);
        }
    }
    public override accept<Result>(visitor: CommandsVisitor<Result>): Result | null {
        if (visitor.visitArgdef) {
            return visitor.visitArgdef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
