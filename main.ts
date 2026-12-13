import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ Got sat on through a 2 a.m. 'limited-edition' impulse buy, then emptied for a gym app he hasn't opened since spring. I'm not a wallet, I'm a crime scene with card slots.";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`line must be 1-199 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`entry (${line.length} chars): ${line}`);
