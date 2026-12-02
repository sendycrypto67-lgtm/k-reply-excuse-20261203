// The Worst Excuse for Replying k to a Three-Paragraph Message — entry program.
//
// Writes the single funniest one-line excuse for replying "k" to a
// three-paragraph message, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. This program checks the
// gate before writing, so a bad line can never reach the judge. The
// output is a fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 178 characters, 36 words, one line.
// The sender did read everything, and it killed them: by the end their
// soul has left the body, and the only thing it left behind is a single
// lowercase k, flatlining on the screen like a heart monitor. The joke
// is built on the real crime (answering a heartfelt essay with one
// letter) and ends on the vivid image, not on an apology.
const LINE =
  "I read every word of all three paragraphs, I swear, but by the end my soul had left my body and the only thing it left behind was a single lowercase k, flatlining on your screen.";

const MAX_CHARS = 280;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 280 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
