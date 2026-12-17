// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Day 7 without water and the fake plant next to me just started wilting in solidarity. Your move.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("./entry.txt");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
