// Your Wallet's One-Line Yelp Review of Your Spending
// Entry for make.fun bounty u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.
// Writes exactly one line (at most 199 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★☆☆☆☆ Friday I'm fat with payday; by Monday I'm holding receipts, a $9.99 meditation app he opened once, three delivery fees, and lint. He calls it budgeting — I call it a crime scene.";

// Gate checked locally with ./test.sh: 184 of 199 characters.
// Fail loudly rather than write an entry the gate would reject.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line breaks the gate: ${LINE.length} characters`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
