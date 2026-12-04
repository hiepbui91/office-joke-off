import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One original office joke: a single sentence, 1-199 characters.
// Composed for The One-Sentence Office Joke-Off.
const JOKE =
  "Our office's 'synergy workshop' ended with twelve adults silently Googling 'what is synergy' under the table.";

// Validate the entry before writing anything.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`Joke must be 1-199 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be blank");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const outPath = outDir ? join(outDir, "entry.txt") : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE + "\n", "utf8");

// Read back and verify: exactly one non-empty line, matching the joke.
const written = readFileSync(outPath, "utf8");
if (written.trim() !== JOKE) {
  throw new Error("Written entry does not match the joke");
}

console.log(`Wrote ${JOKE.length}-character joke to ${outPath}`);
