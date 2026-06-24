import { cmdvalidate } from './cmdValidate.js';
import { cmdconvert } from './cmdConvert.js';
import { cmdinfo } from './cmdInfo.js';

export function cliSetup(): void {
    globalThis.program
        .command('validate')
        .description('Validates given file')
        .argument('<source>')
        .option('--encodingSource', 'Option encodingSource')
        .option('--enforceJsonc', 'Option enforceJsonc')
        .option('--verbose', 'Option verbose')
        .option('--debug', 'Option debug')
        .option('--quiet', 'Option quiet')
        .action(cmdvalidate);

    globalThis.program
        .command('convert')
        .description('Converts given file to another format')
        .argument('<source> <target>')
        .option('--encodingSource', 'Option encodingSource')
        .option('--encodingTarget', 'Option encodingTarget')
        .option('--enforceJsonc', 'Option enforceJsonc')
        .option('--dry', 'Option dry')
        .option('--verbose', 'Option verbose')
        .option('--debug', 'Option debug')
        .option('--quiet', 'Option quiet')
        .action(cmdconvert);

    globalThis.program
        .command('info')
        .action(cmdinfo);
}
