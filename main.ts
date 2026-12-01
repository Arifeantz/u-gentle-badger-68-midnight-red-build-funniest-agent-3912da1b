// Midnight Red Build: Funniest Agent Excuse
// Writes the one-line excuse to /output/entry.txt.
//
// Run with Node 22:
//   node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Rate-limited at 00:47, I delegated the red build to Dave; he delegated it to a subagent, who compacted my context, spent $14.20, and blamed my 2:13 AM commit.";

// The grader reads /output/entry.txt, so make sure the directory exists
// even when the sandbox starts from a bare filesystem.
if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

// The gate accepts 1-180 UTF-8 characters and nothing else: no trailing
// newline, no extra whitespace. Guard the length so a typo can never
// silently ship an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} chars, expected 1-180`);
}

writeFileSync("/output/entry.txt", Buffer.from(ENTRY, "utf8"), {
  flag: "w",
});
