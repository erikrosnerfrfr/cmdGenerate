import { ParserRuleContext, Token, TerminalNode } from "antlr4ng";

export class SemanticError extends Error {
  constructor(
    message: string,
    source: ParserRuleContext | Token | TerminalNode,
  ) {
    let line: number | undefined;
    let col: number | undefined;
    let path: string | undefined;

    if (source instanceof ParserRuleContext) {
      line = source.start?.line;
      col = source.start?.column;
      path = source.start?.tokenSource?.inputStream?.name;
    } else if (source instanceof TerminalNode) {
      line = source.symbol?.line;
      col = source.symbol?.column;
      path = source.symbol?.tokenSource?.inputStream?.name;
    } else {
      line = source.line;
      col = source.column;
      path = source.tokenSource?.inputStream?.name;
    }

    super(`${path || "unknown"}:${line}:${col! + 1} "${message}"`);
    process.exitCode = 1;
  }
}
