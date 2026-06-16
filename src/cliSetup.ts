import { cwd } from "node:process";
import { cmdValidate } from "./cmdValidate";
import { cmdGenerate } from "./cmdGenerate";

export function cliSetup() {
  program
    .command("validate")
    .description("Validiert cmds Datei auf Korrektheit")
    .argument("<path>")
    .action(cmdValidate);


  program
    .command("generate")
    .description("generiert Typescript Projekt aus cmds File")
    .argument("<path>")
    .option("--outFolder <folder>", "Ausgabeverzeichnis")
    .option("--o <folder>", "Ausgabeverzeichnis")
    .option("--overwrite", "überschreibt Dateien", false)
    .option("--dry", "gibt nur aus ohne zu schreiben")
    .action(cmdGenerate);
}
