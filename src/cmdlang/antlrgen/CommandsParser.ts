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

    public static readonly literalNames = [
        null, "'option'", "':'", "'='", "';'", "'command'", "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, "WHITESPACE", "COMMENT", 
        "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", 
        "IDENTIFIER"
    ];
    public static readonly ruleNames = [
        "program", "statement", "optionDef", "commandDef", "app",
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
            this.state = 10;
            this.app();
            this.state = 14;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 290) !== 0)) {
                {
                {
                this.state = 11;
                this.statement();
                }
                }
                this.state = 16;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 17;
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
                this.state = 19;
                this.optionDef();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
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
    public optionDef(): OptionDefContext {
        let localContext = new OptionDefContext(this.context, this.state);
        this.enterRule(localContext, 4, CommandsParser.RULE_optionDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 24;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 23;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 26;
            localContext._id = this.match(CommandsParser.T__0);
            this.state = 27;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 28;
            this.match(CommandsParser.T__1);
            this.state = 29;
            localContext._type_ = this.match(CommandsParser.IDENTIFIER);
            this.state = 32;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 3) {
                {
                this.state = 30;
                this.match(CommandsParser.T__2);
                this.state = 31;
                localContext._value = this.match(CommandsParser.VALUE);
                }
            }

            this.state = 34;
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
            this.state = 37;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 36;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 39;
            localContext._id = this.match(CommandsParser.T__4);
            this.state = 40;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 44;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 11) {
                {
                {
                this.state = 41;
                localContext._FLAG = this.match(CommandsParser.FLAG);
                localContext._flags.push(localContext._FLAG!);
                }
                }
                this.state = 46;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 53;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 9 || _la === 12) {
                {
                {
                this.state = 48;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 9) {
                    {
                    this.state = 47;
                    localContext._ONE_LINE_COMMENT = this.match(CommandsParser.ONE_LINE_COMMENT);
                    localContext._onelinecomments.push(localContext._ONE_LINE_COMMENT!);
                    }
                }

                this.state = 50;
                localContext._ARGUMENT = this.match(CommandsParser.ARGUMENT);
                localContext._args.push(localContext._ARGUMENT!);
                }
                }
                this.state = 55;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 56;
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
            this.state = 59;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 8) {
                {
                this.state = 58;
                localContext._comment = this.match(CommandsParser.COMMENT);
                }
            }

            this.state = 61;
            localContext._id = this.match(CommandsParser.T__5);
            this.state = 62;
            localContext._name = this.match(CommandsParser.IDENTIFIER);
            this.state = 63;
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

    public static readonly _serializedATN: number[] = [
        4,1,15,66,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,1,0,1,0,5,0,13,
        8,0,10,0,12,0,16,9,0,1,0,1,0,1,1,1,1,3,1,22,8,1,1,2,3,2,25,8,2,1,
        2,1,2,1,2,1,2,1,2,1,2,3,2,33,8,2,1,2,1,2,1,3,3,3,38,8,3,1,3,1,3,
        1,3,5,3,43,8,3,10,3,12,3,46,9,3,1,3,3,3,49,8,3,1,3,5,3,52,8,3,10,
        3,12,3,55,9,3,1,3,1,3,1,4,3,4,60,8,4,1,4,1,4,1,4,1,4,1,4,0,0,5,0,
        2,4,6,8,0,0,69,0,10,1,0,0,0,2,21,1,0,0,0,4,24,1,0,0,0,6,37,1,0,0,
        0,8,59,1,0,0,0,10,14,3,8,4,0,11,13,3,2,1,0,12,11,1,0,0,0,13,16,1,
        0,0,0,14,12,1,0,0,0,14,15,1,0,0,0,15,17,1,0,0,0,16,14,1,0,0,0,17,
        18,5,0,0,1,18,1,1,0,0,0,19,22,3,4,2,0,20,22,3,6,3,0,21,19,1,0,0,
        0,21,20,1,0,0,0,22,3,1,0,0,0,23,25,5,8,0,0,24,23,1,0,0,0,24,25,1,
        0,0,0,25,26,1,0,0,0,26,27,5,1,0,0,27,28,5,15,0,0,28,29,5,2,0,0,29,
        32,5,15,0,0,30,31,5,3,0,0,31,33,5,14,0,0,32,30,1,0,0,0,32,33,1,0,
        0,0,33,34,1,0,0,0,34,35,5,4,0,0,35,5,1,0,0,0,36,38,5,8,0,0,37,36,
        1,0,0,0,37,38,1,0,0,0,38,39,1,0,0,0,39,40,5,5,0,0,40,44,5,15,0,0,
        41,43,5,11,0,0,42,41,1,0,0,0,43,46,1,0,0,0,44,42,1,0,0,0,44,45,1,
        0,0,0,45,53,1,0,0,0,46,44,1,0,0,0,47,49,5,9,0,0,48,47,1,0,0,0,48,
        49,1,0,0,0,49,50,1,0,0,0,50,52,5,12,0,0,51,48,1,0,0,0,52,55,1,0,
        0,0,53,51,1,0,0,0,53,54,1,0,0,0,54,56,1,0,0,0,55,53,1,0,0,0,56,57,
        5,4,0,0,57,7,1,0,0,0,58,60,5,8,0,0,59,58,1,0,0,0,59,60,1,0,0,0,60,
        61,1,0,0,0,61,62,5,6,0,0,62,63,5,15,0,0,63,64,5,4,0,0,64,9,1,0,0,
        0,9,14,21,24,32,37,44,48,53,59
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
    public _ONE_LINE_COMMENT?: Token | null;
    public _onelinecomments: antlr.Token[] = [];
    public _ARGUMENT?: Token | null;
    public _args: antlr.Token[] = [];
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public IDENTIFIER(): antlr.TerminalNode {
        return this.getToken(CommandsParser.IDENTIFIER, 0)!;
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
