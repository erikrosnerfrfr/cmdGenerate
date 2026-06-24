import { OptionValues } from 'commander';




export async function cmdinfo(options: OptionValues): Promise<void> {
    console.log("This is just a demo, command info not implemented yet.");
    
    
    
    if (options && Object.keys(options).length > 0) {
        console.log("Übergebene Optionen:", options);
    }
}
