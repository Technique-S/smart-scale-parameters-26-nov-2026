// Entry point: write the judged one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { LINE, checkLine } from "./laugh.ts";

function main(): void {
  const problem = checkLine(LINE);
  if (problem) {
    throw new Error(problem);
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const target = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, LINE, "utf8");
  console.log("wrote " + target + " (" + [...LINE].length + " characters)");
}

main();
