import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I read every word of all three paragraphs, I swear, but by the end my soul had left my body and the only thing it left behind was a single lowercase k, flatlining on your screen.";

const targets = ["/output/entry.txt", "./entry.txt"];

for (const target of targets) {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
}
