import { ParserRuleContext } from "antlr4ng";

export interface AppNode {
  comment?: string;
  name: string;
}

export interface OptionDefNode {
  comment?: string;
  name: string;
  type: string;
  value?: string;
}

export interface CommandDefNode {
  ctx: ParserRuleContext;
  comment?: string;
  name: string;
  flags: OptionDefNode[];
  onelinecomments?: string[];
  arguments: ArgDefNode[];
}

export interface ArgDefNode {
  onelinecomment?: string;
  name: string;
}

export interface ProgramNode {
  app: AppNode;
  options: OptionDefNode[];
  commands: CommandDefNode[];
}
