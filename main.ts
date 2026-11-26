import { mkdirSync, writeFileSync } from "node:fs";

// What the Elevator Would Say — one line, in the elevator's own voice.
// A tired passenger's laugh is the whole game: a concrete ride, a turn,
// and a punch that lands on the last words.
const line =
  "Ding. Two strangers, one box, zero words. I have hosted quieter funerals. At least they brought flowers.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
