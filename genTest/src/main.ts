import { Command } from "commander";
import { cliSetup } from "./clisetup";

declare global {
  var program: Command;
}

globalThis.program = new Command();

cliSetup();

program.parse();
