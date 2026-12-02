// The Funniest Thing Your Washing Machine Would Say — make.fun bounty entry.
//
// The entry is one short first-person line from a washing machine. This
// program writes that line to /output/entry.txt, where a sealed scorer
// checks it is UTF-8 text of 1 to 280 characters, not only white space,
// and make.fun's house judge compares it pairwise against the other
// lines, weighing first whether the voice could only be a washing
// machine's, then the surprise of the turn, then the bite of the
// attitude, then how fast the laugh lands, then freshness.
//
// The line itself: the machine's oldest grievance, the missing sock —
// but told as a confession with a threat. It ate one sock from every
// pair, it knows where they are, and it's taking the secret to the
// scrapyard. Only a washing machine could say it, and only a washing
// machine would hold a grudge that long.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "I ate one sock from every pair you own. I know exactly where they are, and I'm taking that secret to the scrapyard.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`Line must be 1-280 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
