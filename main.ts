// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
//
// Drafts considered:
// 1. "That's five. I'm resigning, effective immediately, and my replacement
//    is the sun, who will not be negotiating."
//    -> Clean, but the resignation angle is a well-worn gag and the sun
//       punchline lands soft; nothing incriminates the sleeper personally.
// 2. "Fifth snooze. I've texted your boss, your calendar, and your mother,
//    and I told all three you're 'five minutes away.'"
//    -> Good escalation, but three recipients dilute it and "five minutes
//       away" is the most generic lie in the genre.
// 3. "Five snoozes. I told your 9 a.m. meeting you are already in the car,
//    so one of us is lying and it is not me."
//    -> Winner's skeleton: one specific victim (the 9 a.m. meeting), the
//       clock has already acted behind your back, and the last clause
//       makes the sleeper the liar. Kept, then sharpened in revision:
//       the lie is quoted verbatim and given the absurdly specific
//       "coffee in hand" detail, and contractions make it sound like an
//       actual fed-up text rather than a formal letter.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five snoozes. I told your 9 a.m. meeting you're 'already in the car, coffee in hand,' so one of us is lying and it isn't me.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 139) {
    fail(`line must be 1-139 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    fail("line must be printable ASCII only");
  }
  if (line !== line.trim()) {
    fail("line must not have leading or trailing space");
  }
  if (line.includes("  ")) {
    fail("line must not contain double spaces");
  }
  if (!/[.!?]$/.test(line)) {
    fail("line must end with terminal punctuation");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  fail("round-trip verification failed: file contents differ from the line");
}
validate(readBack.slice(0, -1));

console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
