// Your Houseplant's One-Line Review of You — make.fun entry.
// Writes one line (the houseplant's review of its caretaker) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. Stdlib only, deterministic.
//
// The kit gate requires /output/entry.txt to be UTF-8, 1-199 characters,
// not only whitespace, a single line. The guard below fails loudly if
// the line ever stops meeting the gate, instead of submitting silently
// invalid output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Watered 3 times in 60 days, praised for surviving, moved for better Wi-Fi. The sun and I agree: my human is compost.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} chars, gate needs 1-199`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
