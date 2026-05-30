// Generated from src/cmdlang/Commands.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";


export class CommandsLexer extends antlr.Lexer {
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

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "';'", "'option'", "':'", "'='"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", 
        "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", "IDENTIFIER"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "T__0", "T__1", "T__2", "T__3", "WHITESPACE", "COMMENT", "ONE_LINE_COMMENT", 
        "INT", "FLAG", "ARGUMENT", "STRING", "VALUE", "IDENTIFIER",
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
        4,0,13,117,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,1,
        0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,3,1,3,1,4,4,4,42,8,4,
        11,4,12,4,43,1,4,1,4,1,5,1,5,1,5,1,5,5,5,52,8,5,10,5,12,5,55,9,5,
        1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,6,5,6,66,8,6,10,6,12,6,69,9,6,
        1,6,1,6,1,7,1,7,5,7,75,8,7,10,7,12,7,78,9,7,1,8,1,8,1,8,4,8,83,8,
        8,11,8,12,8,84,1,9,1,9,1,9,1,9,1,10,1,10,5,10,93,8,10,10,10,12,10,
        96,9,10,1,10,1,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,
        11,1,11,3,11,111,8,11,1,12,4,12,114,8,12,11,12,12,12,115,2,53,94,
        0,13,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,23,12,25,
        13,1,0,5,3,0,9,10,13,13,32,32,2,0,10,10,13,13,1,0,49,57,1,0,48,57,
        4,0,48,57,65,90,95,95,97,122,126,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,
        0,0,0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,
        0,0,17,1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,
        0,1,27,1,0,0,0,3,29,1,0,0,0,5,36,1,0,0,0,7,38,1,0,0,0,9,41,1,0,0,
        0,11,47,1,0,0,0,13,61,1,0,0,0,15,72,1,0,0,0,17,79,1,0,0,0,19,86,
        1,0,0,0,21,90,1,0,0,0,23,110,1,0,0,0,25,113,1,0,0,0,27,28,5,59,0,
        0,28,2,1,0,0,0,29,30,5,111,0,0,30,31,5,112,0,0,31,32,5,116,0,0,32,
        33,5,105,0,0,33,34,5,111,0,0,34,35,5,110,0,0,35,4,1,0,0,0,36,37,
        5,58,0,0,37,6,1,0,0,0,38,39,5,61,0,0,39,8,1,0,0,0,40,42,7,0,0,0,
        41,40,1,0,0,0,42,43,1,0,0,0,43,41,1,0,0,0,43,44,1,0,0,0,44,45,1,
        0,0,0,45,46,6,4,0,0,46,10,1,0,0,0,47,48,5,47,0,0,48,49,5,42,0,0,
        49,53,1,0,0,0,50,52,9,0,0,0,51,50,1,0,0,0,52,55,1,0,0,0,53,54,1,
        0,0,0,53,51,1,0,0,0,54,56,1,0,0,0,55,53,1,0,0,0,56,57,5,42,0,0,57,
        58,5,47,0,0,58,59,1,0,0,0,59,60,6,5,0,0,60,12,1,0,0,0,61,62,5,47,
        0,0,62,63,5,47,0,0,63,67,1,0,0,0,64,66,8,1,0,0,65,64,1,0,0,0,66,
        69,1,0,0,0,67,65,1,0,0,0,67,68,1,0,0,0,68,70,1,0,0,0,69,67,1,0,0,
        0,70,71,6,6,0,0,71,14,1,0,0,0,72,76,7,2,0,0,73,75,7,3,0,0,74,73,
        1,0,0,0,75,78,1,0,0,0,76,74,1,0,0,0,76,77,1,0,0,0,77,16,1,0,0,0,
        78,76,1,0,0,0,79,80,5,45,0,0,80,82,5,45,0,0,81,83,7,4,0,0,82,81,
        1,0,0,0,83,84,1,0,0,0,84,82,1,0,0,0,84,85,1,0,0,0,85,18,1,0,0,0,
        86,87,5,60,0,0,87,88,3,25,12,0,88,89,5,62,0,0,89,20,1,0,0,0,90,94,
        5,34,0,0,91,93,9,0,0,0,92,91,1,0,0,0,93,96,1,0,0,0,94,95,1,0,0,0,
        94,92,1,0,0,0,95,97,1,0,0,0,96,94,1,0,0,0,97,98,5,34,0,0,98,22,1,
        0,0,0,99,100,5,116,0,0,100,101,5,114,0,0,101,102,5,117,0,0,102,111,
        5,101,0,0,103,104,5,102,0,0,104,105,5,97,0,0,105,106,5,108,0,0,106,
        107,5,115,0,0,107,111,5,101,0,0,108,111,3,15,7,0,109,111,3,21,10,
        0,110,99,1,0,0,0,110,103,1,0,0,0,110,108,1,0,0,0,110,109,1,0,0,0,
        111,24,1,0,0,0,112,114,7,4,0,0,113,112,1,0,0,0,114,115,1,0,0,0,115,
        113,1,0,0,0,115,116,1,0,0,0,116,26,1,0,0,0,9,0,43,53,67,76,84,94,
        110,115,1,6,0,0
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