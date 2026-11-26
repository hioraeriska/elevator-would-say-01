import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the Elevator Would Say — one line, in the elevator's own voice.
// A tired passenger's laugh is the whole game: a concrete ride, a turn,
// and a punch that lands on the last words. The gate allows at most 120
// characters, and shorter is better on the bytes tiebreak, so every word
// has to earn its place.
const line =
  "Ding. Two strangers, one box, zero words. I have hosted quieter funerals. At least they brought flowers.";

if (line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, over the 120 limit`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
