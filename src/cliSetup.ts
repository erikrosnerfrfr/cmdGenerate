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
    .description("Generiert Typescript Projekt aus Schema")
    .argument("<path>")
    .option("--outFolder <folder>", "Ausgabeverzeichnis")
    .option("--overwrite", "überschreibt Dateien", false)
    .option("--dry", "schreibt nichts, gibt nur auf der Konsole aus", false)
    .action(cmdGenerate);
}
