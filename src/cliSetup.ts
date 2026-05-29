import { cwd } from "node:process";
import { cmdValidate } from "./cmdValidate";

export function cliSetup() {
  program
    .command("validate")
    .description("Validiert cmds Datei auf Korrektheit")
    .argument("<path>")
    .action(cmdValidate);
}
