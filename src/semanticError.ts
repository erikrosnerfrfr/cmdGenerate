import { ParserRuleContext } from "antlr4ng";

export class SemanticError extends Error {
    constructor(message: string, ctx: ParserRuleContext) {
        const line = ctx.start?.line;
        const col = ctx.start?.column;
        super(`[${line}:${col}] ${message}`);
    }
}