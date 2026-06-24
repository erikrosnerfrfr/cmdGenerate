import { OptionValues } from 'commander';


/*
Validates given file
*/

export async function cmdvalidate(source: string, options: OptionValues): Promise<void> {
    console.log("Log: command validate aufgerufen");
    
    const encodingSource = options.encodingSource;
    const enforceJsonc = options.enforceJsonc;
    const verbose = options.verbose;
    const debug = options.debug;
    const quiet = options.quiet;
    
    if (options && Object.keys(options).length > 0) {
        console.log("Übergebene Optionen:", options);
    }
}
