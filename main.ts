// The One-Sentence Dev Horror Story — make.fun entry.
// Writes one original horror story for developers (a single sentence,
// 200 characters or fewer) to <OUTPUT_DIR>/entry.txt.
// Node 22 runs this TypeScript file as-is.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story: a Friday-evening deploy, a migration that drops the users
// table, and a backup that turns out to be a screenshot of the database.
const STORY =
  "The deploy went out Friday at 6 p.m., the migration deleted the users table, and the only backup turned out to be a screenshot of the database.";

function guard(text: string): void {
  // Gate: UTF-8 text of 1 to 200 characters, not only white space.
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Single-sentence shape: exactly one terminal full stop, ignoring the
  // periods inside time abbreviations such as "p.m.".
  const stripped = text.replace(/\b(?:a|p)\.m\./gi, "");
  const terminals = (stripped.match(/[.!?]/g) ?? []).length;
  if (terminals !== 1) {
    throw new Error("entry must be a single sentence");
  }
  // One line: no newline characters inside the story itself.
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  guard(STORY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // Remove only the known output file, never the output directory itself.
  rmSync(target, { force: true });
  writeFileSync(target, STORY + "\n", "utf8");
  console.log(`wrote ${target} (${[...STORY].length} chars)`);
}

main();
