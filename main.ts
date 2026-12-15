import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One name, one doable ritual for today, finished before sunset.
const line = "Pocket-Sun Day: carry something yellow, lend its warmth to one stranger with a compliment, then eat citrus outside before sunset.";

const LIMIT = 140;
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`Entry length ${line.length} is outside 1..${LIMIT}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length} chars, limit ${LIMIT})`);
