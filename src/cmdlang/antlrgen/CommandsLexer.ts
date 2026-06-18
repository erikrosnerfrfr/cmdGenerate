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
    public static readonly WHITESPACE = 7;
    public static readonly COMMENT = 8;
    public static readonly ONE_LINE_COMMENT = 9;
    public static readonly INT = 10;
    public static readonly FLAG = 11;
    public static readonly ARGUMENT = 12;
    public static readonly STRING = 13;
    public static readonly VALUE = 14;
    public static readonly IDENTIFIER = 15;

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "'option'", "':'", "'='", "';'", "'command'", "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, "WHITESPACE", "COMMENT", 
        "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", 
        "IDENTIFIER"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "T__0", "T__1", "T__2", "T__3", "T__4", "T__5", "WHITESPACE", "COMMENT", 
        "ONE_LINE_COMMENT", "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", 
        "IDENTIFIER",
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
        4,0,15,135,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,2,14,7,14,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,2,1,2,1,
        3,1,3,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,6,4,6,58,
        8,6,11,6,12,6,59,1,6,1,6,1,7,1,7,1,7,1,7,5,7,68,8,7,10,7,12,7,71,
        9,7,1,7,1,7,1,7,1,8,1,8,1,8,1,8,5,8,80,8,8,10,8,12,8,83,9,8,1,9,
        1,9,5,9,87,8,9,10,9,12,9,90,9,9,1,10,1,10,1,10,4,10,95,8,10,11,10,
        12,10,96,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,3,11,107,8,11,1,
        12,1,12,5,12,111,8,12,10,12,12,12,114,9,12,1,12,1,12,1,13,1,13,1,
        13,1,13,1,13,1,13,1,13,1,13,1,13,1,13,1,13,3,13,129,8,13,1,14,4,
        14,132,8,14,11,14,12,14,133,2,69,112,0,15,1,1,3,2,5,3,7,4,9,5,11,
        6,13,7,15,8,17,9,19,10,21,11,23,12,25,13,27,14,29,15,1,0,5,3,0,9,
        10,13,13,32,32,2,0,10,10,13,13,1,0,49,57,1,0,48,57,4,0,48,57,65,
        90,95,95,97,122,145,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,
        0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,
        0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,1,0,
        0,0,0,29,1,0,0,0,1,31,1,0,0,0,3,38,1,0,0,0,5,40,1,0,0,0,7,42,1,0,
        0,0,9,44,1,0,0,0,11,52,1,0,0,0,13,57,1,0,0,0,15,63,1,0,0,0,17,75,
        1,0,0,0,19,84,1,0,0,0,21,91,1,0,0,0,23,106,1,0,0,0,25,108,1,0,0,
        0,27,128,1,0,0,0,29,131,1,0,0,0,31,32,5,111,0,0,32,33,5,112,0,0,
        33,34,5,116,0,0,34,35,5,105,0,0,35,36,5,111,0,0,36,37,5,110,0,0,
        37,2,1,0,0,0,38,39,5,58,0,0,39,4,1,0,0,0,40,41,5,61,0,0,41,6,1,0,
        0,0,42,43,5,59,0,0,43,8,1,0,0,0,44,45,5,99,0,0,45,46,5,111,0,0,46,
        47,5,109,0,0,47,48,5,109,0,0,48,49,5,97,0,0,49,50,5,110,0,0,50,51,
        5,100,0,0,51,10,1,0,0,0,52,53,5,97,0,0,53,54,5,112,0,0,54,55,5,112,
        0,0,55,12,1,0,0,0,56,58,7,0,0,0,57,56,1,0,0,0,58,59,1,0,0,0,59,57,
        1,0,0,0,59,60,1,0,0,0,60,61,1,0,0,0,61,62,6,6,0,0,62,14,1,0,0,0,
        63,64,5,47,0,0,64,65,5,42,0,0,65,69,1,0,0,0,66,68,9,0,0,0,67,66,
        1,0,0,0,68,71,1,0,0,0,69,70,1,0,0,0,69,67,1,0,0,0,70,72,1,0,0,0,
        71,69,1,0,0,0,72,73,5,42,0,0,73,74,5,47,0,0,74,16,1,0,0,0,75,76,
        5,47,0,0,76,77,5,47,0,0,77,81,1,0,0,0,78,80,8,1,0,0,79,78,1,0,0,
        0,80,83,1,0,0,0,81,79,1,0,0,0,81,82,1,0,0,0,82,18,1,0,0,0,83,81,
        1,0,0,0,84,88,7,2,0,0,85,87,7,3,0,0,86,85,1,0,0,0,87,90,1,0,0,0,
        88,86,1,0,0,0,88,89,1,0,0,0,89,20,1,0,0,0,90,88,1,0,0,0,91,92,5,
        45,0,0,92,94,5,45,0,0,93,95,7,4,0,0,94,93,1,0,0,0,95,96,1,0,0,0,
        96,94,1,0,0,0,96,97,1,0,0,0,97,22,1,0,0,0,98,99,5,60,0,0,99,100,
        3,29,14,0,100,101,5,62,0,0,101,107,1,0,0,0,102,103,5,91,0,0,103,
        104,3,29,14,0,104,105,5,93,0,0,105,107,1,0,0,0,106,98,1,0,0,0,106,
        102,1,0,0,0,107,24,1,0,0,0,108,112,5,34,0,0,109,111,9,0,0,0,110,
        109,1,0,0,0,111,114,1,0,0,0,112,113,1,0,0,0,112,110,1,0,0,0,113,
        115,1,0,0,0,114,112,1,0,0,0,115,116,5,34,0,0,116,26,1,0,0,0,117,
        118,5,116,0,0,118,119,5,114,0,0,119,120,5,117,0,0,120,129,5,101,
        0,0,121,122,5,102,0,0,122,123,5,97,0,0,123,124,5,108,0,0,124,125,
        5,115,0,0,125,129,5,101,0,0,126,129,3,19,9,0,127,129,3,25,12,0,128,
        117,1,0,0,0,128,121,1,0,0,0,128,126,1,0,0,0,128,127,1,0,0,0,129,
        28,1,0,0,0,130,132,7,4,0,0,131,130,1,0,0,0,132,133,1,0,0,0,133,131,
        1,0,0,0,133,134,1,0,0,0,134,30,1,0,0,0,10,0,59,69,81,88,96,106,112,
        128,133,1,6,0,0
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