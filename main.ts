// One Line to Your Younger Self — make.fun entry program (Node 22, TypeScript).
//
// The program assembles the entry from three labelled segments, validates it
// against the competition gate (UTF-8 text, 1-200 characters, a single line,
// not only whitespace), and writes it to /output/entry.txt.
//
// The line itself is a note from an older self to a younger one: the girl
// who ghosted him in tenth grade turns out to have saved him twenty years
// of arguing about the thermostat. Specific, warm, and it stings a little.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The three segments of the entry, kept separate so each carries one beat
// of the line: the address, the twist, and the punchline.
const partOne = "Kid, the girl who ghosted you in tenth grade";
const partTwo = "just saved you twenty years of arguing";
const partThree = "about the thermostat.";

// The competition gate: 1 to 200 characters, a single line, not blank.
const MAX_LENGTH = 200;

function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be 1-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The entry is one breath: no leading or trailing space, no double space
  // where the segments join, and it ends on its own full stop.
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("entry must have no stray or doubled whitespace");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

// A short report for the run log: length and segment count, so a human
// checking the output can see the entry is one line within the cap.
function describeEntry(line: string): string {
  const segments = [partOne, partTwo, partThree];
  return [
    `entry: ${line.length} characters, ${segments.length} segments`,
    `segments: ${segments.map((s) => s.length).join(" + ")} chars`,
  ].join("\n");
}

function buildEntry(): string {
  return [partOne, partTwo, partThree].join(" ");
}

function writeEntry(line: string, outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
}

function main(): void {
  const entry = buildEntry();
  validateLine(entry);
  writeEntry(entry, "/output/entry.txt");
  console.log(describeEntry(entry));
  console.log(`wrote ${entry.length} characters to /output/entry.txt`);
}

main();
