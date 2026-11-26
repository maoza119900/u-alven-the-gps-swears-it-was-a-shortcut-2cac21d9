// The GPS Swears It Was a Shortcut
// Writes the GPS's one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, standard library only.
// Deterministic: no clock, no randomness, no network, no file reads.
// The entry text is a fixed constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The map swore this cul-de-sac was a shortcut, so I took it - I didn't get us lost, I just trusted the map faster than you did.";

// Gate, checked before writing: UTF-8 text of 1 to 200 characters,
// not only white space, a single line of plain text.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outFile}`);
