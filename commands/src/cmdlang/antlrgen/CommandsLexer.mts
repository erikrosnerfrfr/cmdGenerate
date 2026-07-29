// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";


export class CommandsLexer extends antlr.Lexer {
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

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "'true'", "'false'", "'option'", "':'", "'='", "';'", "'command'", 
        "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, "WHITESPACE", 
        "COMMENT", "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", 
        "IDENTIFIER"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "T__0", "T__1", "T__2", "T__3", "T__4", "T__5", "T__6", "T__7", 
        "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", 
        "STRING", "IDENTIFIER",
    ];


    public constructor(input: antlr.CharStream) {
        super(input);
        this.interpreter = new antlr.LexerATNSimulator(this, CommandsLexer._ATN, CommandsLexer.decisionsToDFA, new antlr.PredictionContextCache());
    }

    public get grammarFileName(): string { return "Commands.g4"; }

    public get literalNames(): (string | null)[] { return CommandsLexer.literalNames; }
    public get symbolicNames(): (string | null)[] { return CommandsLexer.symbolicNames; }
    public get ruleNames(): string[] { return CommandsLexer.ruleNames; }

    public get serializedATN(): number[] { return CommandsLexer._serializedATN; }

    public get channelNames(): string[] { return CommandsLexer.channelNames; }

    public get modeNames(): string[] { return CommandsLexer.modeNames; }

    public static readonly _serializedATN: number[] = [
        4,0,16,135,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,2,14,7,14,2,15,7,15,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,
        1,1,1,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,4,1,4,1,5,1,5,1,6,
        1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,8,4,8,71,8,8,11,8,
        12,8,72,1,8,1,8,1,9,1,9,1,9,1,9,5,9,81,8,9,10,9,12,9,84,9,9,1,9,
        1,9,1,9,1,10,1,10,1,10,1,10,5,10,93,8,10,10,10,12,10,96,9,10,1,11,
        1,11,5,11,100,8,11,10,11,12,11,103,9,11,1,12,1,12,1,12,4,12,108,
        8,12,11,12,12,12,109,1,13,1,13,1,13,1,13,1,13,1,13,1,13,1,13,3,13,
        120,8,13,1,14,1,14,5,14,124,8,14,10,14,12,14,127,9,14,1,14,1,14,
        1,15,4,15,132,8,15,11,15,12,15,133,2,82,125,0,16,1,1,3,2,5,3,7,4,
        9,5,11,6,13,7,15,8,17,9,19,10,21,11,23,12,25,13,27,14,29,15,31,16,
        1,0,5,3,0,9,10,13,13,32,32,2,0,10,10,13,13,1,0,49,57,1,0,48,57,4,
        0,48,57,65,90,95,95,97,122,142,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,
        0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,
        0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,
        0,27,1,0,0,0,0,29,1,0,0,0,0,31,1,0,0,0,1,33,1,0,0,0,3,38,1,0,0,0,
        5,44,1,0,0,0,7,51,1,0,0,0,9,53,1,0,0,0,11,55,1,0,0,0,13,57,1,0,0,
        0,15,65,1,0,0,0,17,70,1,0,0,0,19,76,1,0,0,0,21,88,1,0,0,0,23,97,
        1,0,0,0,25,104,1,0,0,0,27,119,1,0,0,0,29,121,1,0,0,0,31,131,1,0,
        0,0,33,34,5,116,0,0,34,35,5,114,0,0,35,36,5,117,0,0,36,37,5,101,
        0,0,37,2,1,0,0,0,38,39,5,102,0,0,39,40,5,97,0,0,40,41,5,108,0,0,
        41,42,5,115,0,0,42,43,5,101,0,0,43,4,1,0,0,0,44,45,5,111,0,0,45,
        46,5,112,0,0,46,47,5,116,0,0,47,48,5,105,0,0,48,49,5,111,0,0,49,
        50,5,110,0,0,50,6,1,0,0,0,51,52,5,58,0,0,52,8,1,0,0,0,53,54,5,61,
        0,0,54,10,1,0,0,0,55,56,5,59,0,0,56,12,1,0,0,0,57,58,5,99,0,0,58,
        59,5,111,0,0,59,60,5,109,0,0,60,61,5,109,0,0,61,62,5,97,0,0,62,63,
        5,110,0,0,63,64,5,100,0,0,64,14,1,0,0,0,65,66,5,97,0,0,66,67,5,112,
        0,0,67,68,5,112,0,0,68,16,1,0,0,0,69,71,7,0,0,0,70,69,1,0,0,0,71,
        72,1,0,0,0,72,70,1,0,0,0,72,73,1,0,0,0,73,74,1,0,0,0,74,75,6,8,0,
        0,75,18,1,0,0,0,76,77,5,47,0,0,77,78,5,42,0,0,78,82,1,0,0,0,79,81,
        9,0,0,0,80,79,1,0,0,0,81,84,1,0,0,0,82,83,1,0,0,0,82,80,1,0,0,0,
        83,85,1,0,0,0,84,82,1,0,0,0,85,86,5,42,0,0,86,87,5,47,0,0,87,20,
        1,0,0,0,88,89,5,47,0,0,89,90,5,47,0,0,90,94,1,0,0,0,91,93,8,1,0,
        0,92,91,1,0,0,0,93,96,1,0,0,0,94,92,1,0,0,0,94,95,1,0,0,0,95,22,
        1,0,0,0,96,94,1,0,0,0,97,101,7,2,0,0,98,100,7,3,0,0,99,98,1,0,0,
        0,100,103,1,0,0,0,101,99,1,0,0,0,101,102,1,0,0,0,102,24,1,0,0,0,
        103,101,1,0,0,0,104,105,5,45,0,0,105,107,5,45,0,0,106,108,7,4,0,
        0,107,106,1,0,0,0,108,109,1,0,0,0,109,107,1,0,0,0,109,110,1,0,0,
        0,110,26,1,0,0,0,111,112,5,60,0,0,112,113,3,31,15,0,113,114,5,62,
        0,0,114,120,1,0,0,0,115,116,5,91,0,0,116,117,3,31,15,0,117,118,5,
        93,0,0,118,120,1,0,0,0,119,111,1,0,0,0,119,115,1,0,0,0,120,28,1,
        0,0,0,121,125,5,34,0,0,122,124,9,0,0,0,123,122,1,0,0,0,124,127,1,
        0,0,0,125,126,1,0,0,0,125,123,1,0,0,0,126,128,1,0,0,0,127,125,1,
        0,0,0,128,129,5,34,0,0,129,30,1,0,0,0,130,132,7,4,0,0,131,130,1,
        0,0,0,132,133,1,0,0,0,133,131,1,0,0,0,133,134,1,0,0,0,134,32,1,0,
        0,0,9,0,72,82,94,101,109,119,125,133,1,6,0,0
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!CommandsLexer.__ATN) {
            CommandsLexer.__ATN = new antlr.ATNDeserializer().deserialize(CommandsLexer._serializedATN);
        }

        return CommandsLexer.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(CommandsLexer.literalNames, CommandsLexer.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return CommandsLexer.vocabulary;
    }

    private static readonly decisionsToDFA = CommandsLexer._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}
