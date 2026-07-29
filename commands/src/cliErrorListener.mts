import {
  BaseErrorListener,
  RecognitionException,
  Recognizer,
  Token,
} from "antlr4ng";
import path from "node:path";

export class CliErrorListener extends BaseErrorListener {
  private fileName: string;
  public errors: string[] = [];

  constructor(fileName: string) {
    super();
    this.fileName = path.basename(fileName);
  }

  public override syntaxError(
    recognizer: Recognizer<any>,
    offendingSymbol: Token | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    e: RecognitionException | null,
  ): void {
    const column = charPositionInLine + 1;

    this.errors.push(`${this.fileName}:${line}:${column} "error: ${msg}"`);
  }
}
