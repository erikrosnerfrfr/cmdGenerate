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
    public static readonly T__5 = 6;
    public static readonly WHITESPACE = 7;
    public static readonly COMMENT = 8;
    public static readonly ONE_LINE_COMMENT = 9;
    public static readonly INT = 10;
    public static readonly FLAG = 11;
    public static readonly ARGUMENT = 12;
    public static readonly STRING = 13;
    public static readonly VALUE = 14;
    public static readonly IDENTIFIER = 15;
    public static readonly RULE_program = 0;
    public static readonly RULE_statement = 1;
    public static readonly RULE_optionDef = 2;
    public static readonly RULE_commandDef = 3;
    public static readonly RULE_app = 4;
    public static readonly RULE_argdef = 5;

    public static readonly literalNames = [
        null, "'option'", "':'", "'='", "';'", "'command'", "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, "WHITESPACE", "COMMENT", 
        "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", 
        "IDENTIFIER"
    ];
    public static readonly ruleNames = [
        "program", "statement", "optionDef", "commandDef", "app", "argdef",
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
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 290) !== 0)) {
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
            this.state = 23;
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
        this.enterRule(localContext, 4, CommandsParser.RULE_optionDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 26;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 25;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 28;
            localContext._id = this.match(CommandsParser.T__0);
            this.state = 29;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 30;
            this.match(CommandsParser.T__1);
            this.state = 31;
            localContext._type_ = this.match(CommandsParser.IDENTIFIER);
            this.state = 34;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 3) {
                {
                this.state = 32;
                this.match(CommandsParser.T__2);
                this.state = 33;
                localContext._value = this.match(CommandsParser.VALUE);
                }
            }

            this.state = 36;
            this.match(CommandsParser.T__3);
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
        this.enterRule(localContext, 6, CommandsParser.RULE_commandDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 39;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 38;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 41;
            localContext._id = this.match(CommandsParser.T__4);
            this.state = 42;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 46;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 11) {
                {
                {
                this.state = 43;
                localContext._FLAG = this.match(CommandsParser.FLAG);
                localContext._flags.push(localContext._FLAG!);
                }
                }
                this.state = 48;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 52;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 9 || _la === 12) {
                {
                {
                this.state = 49;
                this.argdef();
                }
                }
                this.state = 54;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 55;
            this.match(CommandsParser.T__3);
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
        this.enterRule(localContext, 8, CommandsParser.RULE_app);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 58;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 57;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 60;
            localContext._id = this.match(CommandsParser.T__5);
            this.state = 61;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 62;
            this.match(CommandsParser.T__3);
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
        this.enterRule(localContext, 10, CommandsParser.RULE_argdef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 65;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 9) {
                {
                this.state = 64;
                localContext._onelinecomment = this.match(CommandsParser.ONE_LINE_COMMENT);
                }
            }

            this.state = 67;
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
        4,1,15,70,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,1,0,1,
        0,5,0,15,8,0,10,0,12,0,18,9,0,1,0,1,0,1,1,1,1,3,1,24,8,1,1,2,3,2,
        27,8,2,1,2,1,2,1,2,1,2,1,2,1,2,3,2,35,8,2,1,2,1,2,1,3,3,3,40,8,3,
        1,3,1,3,1,3,5,3,45,8,3,10,3,12,3,48,9,3,1,3,5,3,51,8,3,10,3,12,3,
        54,9,3,1,3,1,3,1,4,3,4,59,8,4,1,4,1,4,1,4,1,4,1,5,3,5,66,8,5,1,5,
        1,5,1,5,0,0,6,0,2,4,6,8,10,0,0,72,0,12,1,0,0,0,2,23,1,0,0,0,4,26,
        1,0,0,0,6,39,1,0,0,0,8,58,1,0,0,0,10,65,1,0,0,0,12,16,3,8,4,0,13,
        15,3,2,1,0,14,13,1,0,0,0,15,18,1,0,0,0,16,14,1,0,0,0,16,17,1,0,0,
        0,17,19,1,0,0,0,18,16,1,0,0,0,19,20,5,0,0,1,20,1,1,0,0,0,21,24,3,
        4,2,0,22,24,3,6,3,0,23,21,1,0,0,0,23,22,1,0,0,0,24,3,1,0,0,0,25,
        27,5,8,0,0,26,25,1,0,0,0,26,27,1,0,0,0,27,28,1,0,0,0,28,29,5,1,0,
        0,29,30,5,15,0,0,30,31,5,2,0,0,31,34,5,15,0,0,32,33,5,3,0,0,33,35,
        5,14,0,0,34,32,1,0,0,0,34,35,1,0,0,0,35,36,1,0,0,0,36,37,5,4,0,0,
        37,5,1,0,0,0,38,40,5,8,0,0,39,38,1,0,0,0,39,40,1,0,0,0,40,41,1,0,
        0,0,41,42,5,5,0,0,42,46,5,15,0,0,43,45,5,11,0,0,44,43,1,0,0,0,45,
        48,1,0,0,0,46,44,1,0,0,0,46,47,1,0,0,0,47,52,1,0,0,0,48,46,1,0,0,
        0,49,51,3,10,5,0,50,49,1,0,0,0,51,54,1,0,0,0,52,50,1,0,0,0,52,53,
        1,0,0,0,53,55,1,0,0,0,54,52,1,0,0,0,55,56,5,4,0,0,56,7,1,0,0,0,57,
        59,5,8,0,0,58,57,1,0,0,0,58,59,1,0,0,0,59,60,1,0,0,0,60,61,5,6,0,
        0,61,62,5,15,0,0,62,63,5,4,0,0,63,9,1,0,0,0,64,66,5,9,0,0,65,64,
        1,0,0,0,65,66,1,0,0,0,66,67,1,0,0,0,67,68,5,12,0,0,68,11,1,0,0,0,
        9,16,23,26,34,39,46,52,58,65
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
    public _value?: Token | null;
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
