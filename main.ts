import { mkdirSync, writeFileSync } from "node:fs";

// One line, blurted the second prod goes dark: Deploy was staging's dare,
// the tab was prod's, and the tab chose violence.
const ENTRY =
  "I only clicked Deploy because staging dared me — turns out staging and prod share a tab, and the tab chose violence.";

// Gate: one line, 1-140 characters, not whitespace only.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
