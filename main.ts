// Fix Human Sleep: Funniest Patch Note — entry writer.
//
// Writes a single changelog line announcing that human sleep has been
// fixed, then self-checks it against the sealed gate (UTF-8 text,
// 1–160 characters, not only whitespace, exactly one line) and throws
// if the entry breaks any rule, so a bad entry can never ship silently.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed: sleep no longer crashes at 3 AM to replay every embarrassing thing you said since 2007.";

function gate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1–160 characters, got ${text.length}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.toLowerCase().includes("sleep")) {
    throw new Error("entry must be a patch note about fixing human sleep");
  }
  if (!/^fixed:/i.test(text)) {
    throw new Error("entry must read like a patch note (start with Fixed:)");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
