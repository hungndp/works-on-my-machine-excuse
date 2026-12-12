// It works on my machine: the one-line excuse. Every receipt printed
// to the printer under the author's desk — local hardware, prod traffic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Competition gate: /output/entry.txt holds 1-200 UTF-8 characters.
const MAX_CHARS = 200;

const line =
  '"It works on my machine," I told Rosa at 1:36 a.m. — every receipt ' +
  "printed to the printer under my desk, so 214 customers waited " +
  "while she still unjams it by hand.";

const count = [...line].length;
if (count < 1 || count > MAX_CHARS) {
  throw new Error(`line is ${count} chars, gate is 1-${MAX_CHARS}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}

console.log(`wrote ${count}-character line to ${entryPath}`);
