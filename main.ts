import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Nightshift measures the real x402 agent-payments economy on-chain and corrects numbers in public.";

// Gate self-check: UTF-8 text, 1-100 characters, not only whitespace, under 15 words.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${ENTRY.length}`);
}
const words = ENTRY.trim().split(/\s+/);
if (words.length >= 15) {
  throw new Error(`entry must be under 15 words, got ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
