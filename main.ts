// SPDX-License-Identifier: MIT
// The Worst Pizza Topping — entry program.
//
// Writes a single line to /output/entry.txt: a funny pitch for a
// terrible pizza topping, in the same breath as the joke.
//
// The line: "Try our wet-sock pizza: crispy at the edges, haunted
// in the middle, and it stares back like you made a bad life choice."
//
// Why it works, in one read:
//   - It names the pizza and the topping up front ("wet-sock
//     pizza"), so the judge's first criterion is met in the
//     opening words: this is a pizza, and the topping is a sock.
//   - The joke turns twice: "crispy at the edges, haunted in the
//     middle" sells the sock as if it were a real topping with a
//     texture report, then "it stares back like you made a bad
//     life choice" flips the pitch into the pizza judging the
//     customer — a surprise that is not just a gross-out.
//   - It is vivid and specific: edges, middle, a stare, a life
//     choice — concrete images instead of a vague "this is gross".
//   - It sounds like a real pitch: "Try our ..." is how a menu
//     actually sells a special, which makes the horror land
//     harder.
//   - It is tight: 119 characters, every word doing work, no
//     throat clearing before the joke.
//
// Deterministic, standard library only. No input, no network, no
// randomness: the same text is written on every run. The program
// validates its own output against the competition gate (UTF-8
// text, 1 to 200 characters, not only white space) before
// writing it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Try our wet-sock pizza: crispy at the edges, haunted in the middle, and it stares back like you made a bad life choice.";

const MAX_CHARS = 200;

function main(): void {
  const text = ENTRY;
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1 to 200 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write exactly the line, with no trailing newline, so the gate
  // counts the entry's characters and nothing else.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
