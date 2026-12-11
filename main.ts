import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "\"It works on my machine,\" I told Priya at 2:47 a.m. — 31 customers were 404ing on /Users/me/Downloads/final-final-invoice.pdf, so she still keeps my whole laptop.";

// Gate: one line, 1-200 characters, not only whitespace.
if (line.trim().length === 0 || [...line].length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry line fails gate: ${[...line].length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read back and verify byte-for-byte what the judge will see.
const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
