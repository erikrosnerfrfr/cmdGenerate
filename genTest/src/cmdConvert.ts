import { OptionValues } from 'commander';


/*
Converts given file to another format
*/

export async function cmdconvert(source: string, target: string, options: OptionValues): Promise<void> {
    console.log("This is just a demo, command convert not implemented yet.");
    
    const encodingSource = options.encodingSource;
    const encodingTarget = options.encodingTarget;
    const enforceJsonc = options.enforceJsonc;
    const dry = options.dry;
    const verbose = options.verbose;
    const debug = options.debug;
    const quiet = options.quiet;
    
    if (options && Object.keys(options).length > 0) {
        console.log("Übergebene Optionen:", options);
    }
}
