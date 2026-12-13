import fs from "node:fs";

const review =
  "★☆☆☆☆ Got sat on through a 2 a.m. 'limited-edition' impulse buy, then emptied for a gym app he hasn't opened since spring. I'm not a wallet, I'm a crime scene with card slots.";
const limit = 199;

if (review.length > limit) {
  throw new Error(`review is ${review.length} chars, limit is ${limit}`);
}
if (review.includes("\n")) {
  throw new Error("review must stay on one line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
process.stdout.write(`wallet review (${review.length}/${limit}): ${review}\n`);
