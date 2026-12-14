import { askAI } from "./agent/ai.js";
import { Command } from "commander";
import chalk from "chalk";
import { createInterface } from "readline/promises";
import { stdin, stdout } from "process";
const program = new Command();

program
  .name("termix")
  .description("An AI-powered terminal coding agent")
  .version("0.1.0");

program
  .command("hello")
  .description("Start Termix")
  .action(async () => {
    console.log("");

    console.log(chalk.cyan.bold("  ╔══════════════════════════════╗"));
    console.log(chalk.cyan.bold("  ║            TERMIX            ║"));
    console.log(chalk.cyan.bold("  ╚══════════════════════════════╝"));

    console.log("");

    console.log(chalk.green.bold("  Welcome to Termix!"));
    console.log(chalk.gray("  Your AI coding assistant is ready."));
    console.log(chalk.gray("  Version 0.1.0"));

    console.log("");

    const rl = createInterface({
      input: stdin,
      output: stdout,
    });

    console.log(chalk.cyan("  Type 'exit' to quit."));

    while (true) {
      const answer = await rl.question(
        chalk.cyan("\n  termix > ")
      );

      if (answer.toLowerCase() === "exit") {
        console.log(chalk.green("\n  Goodbye!"));
        break;
      }

      if (!answer.trim()) {
        continue;
      }

      console.log(chalk.gray("\n  Termix is thinking..."));

try {
  const response = await askAI(answer);

  console.log(chalk.green("\n  Termix:"));
  console.log(chalk.white(`\n  ${response}`));
} catch (error) {
  console.log(chalk.red("\n  Something went wrong while contacting AI."));

  if (error instanceof Error) {
    console.log(chalk.gray(`  ${error.message}`));
  }
}
    }

    rl.close();
  });

program.parseAsync();
