import readline from "node:readline";
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
export async function askQuestion(question){
    return await rl.question(question);
}

export function closeMenu(){
    rl.close();
}