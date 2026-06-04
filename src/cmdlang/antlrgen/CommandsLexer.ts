// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";


export class CommandsLexer extends antlr.Lexer {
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

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "';'", "'option'", "':'", "'='", "'app'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", 
        "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", "IDENTIFIER"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "T__0", "T__1", "T__2", "T__3", "T__4", "WHITESPACE", "COMMENT", 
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
        4,0,14,119,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,3,1,3,1,4,
        1,4,1,4,1,4,1,5,4,5,48,8,5,11,5,12,5,49,1,5,1,5,1,6,1,6,1,6,1,6,
        5,6,58,8,6,10,6,12,6,61,9,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,5,7,70,8,
        7,10,7,12,7,73,9,7,1,8,1,8,5,8,77,8,8,10,8,12,8,80,9,8,1,9,1,9,1,
        9,4,9,85,8,9,11,9,12,9,86,1,10,1,10,1,10,1,10,1,11,1,11,5,11,95,
        8,11,10,11,12,11,98,9,11,1,11,1,11,1,12,1,12,1,12,1,12,1,12,1,12,
        1,12,1,12,1,12,1,12,1,12,3,12,113,8,12,1,13,4,13,116,8,13,11,13,
        12,13,117,2,59,96,0,14,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,
        10,21,11,23,12,25,13,27,14,1,0,5,3,0,9,10,13,13,32,32,2,0,10,10,
        13,13,1,0,49,57,1,0,48,57,4,0,48,57,65,90,95,95,97,122,128,0,1,1,
        0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,
        0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,
        0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,1,0,0,0,1,29,1,0,0,0,3,31,1,0,0,
        0,5,38,1,0,0,0,7,40,1,0,0,0,9,42,1,0,0,0,11,47,1,0,0,0,13,53,1,0,
        0,0,15,65,1,0,0,0,17,74,1,0,0,0,19,81,1,0,0,0,21,88,1,0,0,0,23,92,
        1,0,0,0,25,112,1,0,0,0,27,115,1,0,0,0,29,30,5,59,0,0,30,2,1,0,0,
        0,31,32,5,111,0,0,32,33,5,112,0,0,33,34,5,116,0,0,34,35,5,105,0,
        0,35,36,5,111,0,0,36,37,5,110,0,0,37,4,1,0,0,0,38,39,5,58,0,0,39,
        6,1,0,0,0,40,41,5,61,0,0,41,8,1,0,0,0,42,43,5,97,0,0,43,44,5,112,
        0,0,44,45,5,112,0,0,45,10,1,0,0,0,46,48,7,0,0,0,47,46,1,0,0,0,48,
        49,1,0,0,0,49,47,1,0,0,0,49,50,1,0,0,0,50,51,1,0,0,0,51,52,6,5,0,
        0,52,12,1,0,0,0,53,54,5,47,0,0,54,55,5,42,0,0,55,59,1,0,0,0,56,58,
        9,0,0,0,57,56,1,0,0,0,58,61,1,0,0,0,59,60,1,0,0,0,59,57,1,0,0,0,
        60,62,1,0,0,0,61,59,1,0,0,0,62,63,5,42,0,0,63,64,5,47,0,0,64,14,
        1,0,0,0,65,66,5,47,0,0,66,67,5,47,0,0,67,71,1,0,0,0,68,70,8,1,0,
        0,69,68,1,0,0,0,70,73,1,0,0,0,71,69,1,0,0,0,71,72,1,0,0,0,72,16,
        1,0,0,0,73,71,1,0,0,0,74,78,7,2,0,0,75,77,7,3,0,0,76,75,1,0,0,0,
        77,80,1,0,0,0,78,76,1,0,0,0,78,79,1,0,0,0,79,18,1,0,0,0,80,78,1,
        0,0,0,81,82,5,45,0,0,82,84,5,45,0,0,83,85,7,4,0,0,84,83,1,0,0,0,
        85,86,1,0,0,0,86,84,1,0,0,0,86,87,1,0,0,0,87,20,1,0,0,0,88,89,5,
        60,0,0,89,90,3,27,13,0,90,91,5,62,0,0,91,22,1,0,0,0,92,96,5,34,0,
        0,93,95,9,0,0,0,94,93,1,0,0,0,95,98,1,0,0,0,96,97,1,0,0,0,96,94,
        1,0,0,0,97,99,1,0,0,0,98,96,1,0,0,0,99,100,5,34,0,0,100,24,1,0,0,
        0,101,102,5,116,0,0,102,103,5,114,0,0,103,104,5,117,0,0,104,113,
        5,101,0,0,105,106,5,102,0,0,106,107,5,97,0,0,107,108,5,108,0,0,108,
        109,5,115,0,0,109,113,5,101,0,0,110,113,3,17,8,0,111,113,3,23,11,
        0,112,101,1,0,0,0,112,105,1,0,0,0,112,110,1,0,0,0,112,111,1,0,0,
        0,113,26,1,0,0,0,114,116,7,4,0,0,115,114,1,0,0,0,116,117,1,0,0,0,
        117,115,1,0,0,0,117,118,1,0,0,0,118,28,1,0,0,0,9,0,49,59,71,78,86,
        96,112,117,1,6,0,0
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