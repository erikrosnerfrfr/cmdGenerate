import { OptionValues } from 'commander';




export async function cmdinfo(options: OptionValues): Promise<void> {
    console.log("Log: command info aufgerufen");
    
    
    
    if (options && Object.keys(options).length > 0) {
        console.log("Übergebene Optionen:", options);
    }
}
