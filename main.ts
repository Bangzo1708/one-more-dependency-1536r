import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse: the cure for dependency bloat is, of course,
// one more dependency — which itself needs installing.
const line =
  "Just one more: a tiny package to uninstall the 1,400 the last tiny package installed. It has exactly one dependency — a package to install it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
