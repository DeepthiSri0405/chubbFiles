
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

export async function showMenu() {

    console.log("\n=================================");
    console.log("       SMART LOCATION FINDER");
    console.log("=================================");
    console.log("1. Detect My Current Location");
    console.log("2. Enter City Manually");
    console.log("3. View Search History");
    console.log("4. Exit");
    console.log("=================================");

    const choice = await rl.question("Enter your choice: ");

    return choice.trim();
}

export async function getInput(message) {
    return await rl.question(message);
}

export function closeMenu() {
    rl.close();
}
