
import { createInterface } from "readline/promises";
import { stdin, stdout } from "process";

const rl = createInterface({
  input: stdin,
  output: stdout,
});

async function main() {
  console.log("Welcome to the Termix input test!");

  while (true) {
    const answer = await rl.question("termix > ");

    if (answer.toLowerCase() === "exit") {
      console.log("Goodbye!");
      break;
    }

    console.log("You entered:", answer);
  }

  rl.close();
}

main();

