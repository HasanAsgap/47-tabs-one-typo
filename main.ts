// 47 Tabs, One Typo — make.fun one-liner entry.
// Writes exactly one line to /output/entry.txt: the funniest reason an
// AI agent gives for opening 47 browser tabs to fix one typo.
// Output contract: a single line plus a trailing newline, 1-200 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I opened one tab per letter of the typo and 44 character witnesses; tab 47 is the typo's lawyer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
