import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

function main(): void {
  if (
    sentence !== sentence.trimEnd() ||
    /\s$/.test(sentence) ||
    sentence.length < 1 ||
    sentence.length > 199
  ) {
    throw new Error(
      `Entry must have no trailing whitespace and be 1-199 characters, got ${sentence.length}`,
    );
  }

  const outputPath = resolve(
    process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
  );
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, sentence, "utf8");

  console.log(sentence.length);
}

main();
