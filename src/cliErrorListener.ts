import { BaseErrorListener, RecognitionException, Recognizer, Token } from 'antlr4ng';

export class CliErrorListener extends BaseErrorListener {
    private fileName: string;

    constructor(fileName: string) {
        super();
        this.fileName = fileName;
    }
    
    public override syntaxError(
        recognizer: Recognizer<any>,
        offendingSymbol: Token | null,
        line: number,
        charPositionInLine: number,
        msg: string,
        e: RecognitionException | null
    ): void {
        const column = charPositionInLine + 1; 
        
        console.error(`${this.fileName}:${line}:${column}: error: ${msg}`);
    }
}