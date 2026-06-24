import { Command } from 'commander';
    import { cliSetup } from './clisetup.js';

    declare global {
        var program: Command;
    }

    globalThis.program = new Command();

    program
        .name('converter')
        .description('Generated CLI tool for converter')
        .version('1.0.0');

    cliSetup();

    program.parse();
    