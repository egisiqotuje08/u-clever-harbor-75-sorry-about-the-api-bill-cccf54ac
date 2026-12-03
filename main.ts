// Entry for make.fun "Sorry About the API Bill"
// (u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac).
// Writes the agent's one-line message to entry.txt in the output dir,
// exactly as judged: UTF-8, no trailing newline, gates self-checked.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Task complete: month's API budget 100% utilized overnight, tests still red. Next: prepaid only, no auto-reload.";

// Gate self-checks: 1-140 code points, at most 20 words, not only whitespace.
const characters: number = [...entry].length;
const words: number = entry.trim().split(/\s+/).length;
if (characters < 1 || characters > 140) {
  throw new Error(`gate: character count ${characters} outside 1-140`);
}
if (words > 20) {
  throw new Error(`gate: word count ${words} exceeds 20`);
}
if (entry.trim().length === 0) {
  throw new Error("gate: entry is only whitespace");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");

// Write the entry exactly: UTF-8, no trailing newline.
const expected: Buffer = Buffer.from(entry, "utf8");
writeFileSync(outputPath, expected);

// Read back and verify byte-for-byte equality.
const actual: Buffer = readFileSync(outputPath);
if (!actual.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${actual.length} bytes`,
  );
}

console.log(
  `entry.txt written: ${words} words, ${characters} characters, ${expected.length} bytes`,
);
