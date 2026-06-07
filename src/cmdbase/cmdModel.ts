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
  comment?: string;
  name: string;
  flags: string[];
  onelinecomments?: string[];
  arguments: string[];
}

export interface ProgramNode {
  app: AppNode;
  options: OptionDefNode[];
  commands: CommandDefNode[];
}
