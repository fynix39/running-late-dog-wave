// One late arrival, explained in a single line.
//
// The whole entry is the sentence below. It is written exactly as-is
// to /output/entry.txt so the grader reads one line and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry I'm late — a dog waved at me from a bus window, and I had to pull over to process that.";

const destination = "/output/entry.txt";

// Guard the gate before writing: the entry must stay a single line of
// 1-200 characters. Counting code points keeps the em dash honest —
// it is one character, not the three bytes it occupies in UTF-8.
function checkLine(line: string): void {
  const length = Array.from(line).length;
  if (length < 1 || length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not carry leading or trailing space");
  }
}

function writeLine(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

checkLine(excuse);
try {
  writeLine(destination, excuse);
} catch {
  // Local runs may not own /output; fall back beside the entrypoint so
  // the same bytes can still be inspected. In the grader /output is
  // writable and the primary path above is the one that lands.
  writeLine("output/entry.txt", excuse);
}
