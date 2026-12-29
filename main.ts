// Swap every adjacent pair of characters on each line of the input text.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");

function swapLine(line: string): string {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
}

const answer = text.split("\n").map(swapLine).join("\n");
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), answer, "utf8");
