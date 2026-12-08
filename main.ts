// One-Line Memecoin Pitch: an invented coin and its single straight-faced line.
// No network, no input, no clock -- one deterministic sentence to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "$DRYER: Deflationary by design ",
  "\u2014 it permanently removes one sock ",
  "from circulation every cycle.",
];
const LINE = PARTS.join("");

// The gate: UTF-8 text of 1..160 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim() === "") {
  throw new Error(`entry.txt would be ${chars} characters`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
console.log(LINE);
