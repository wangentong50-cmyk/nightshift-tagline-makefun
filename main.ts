// The Nightshift Tagline Contest — make.fun entry.
// Nightshift measures the real x402 agent-payments economy on-chain and
// publishes honest numbers, corrections included. The tagline names the
// measurement, makes a concrete claim, and carries the honesty angle — in
// 11 words, under the fifteen-word gate. A phrase worth repeating.
// Writes one original tagline to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Nightshift counts every real x402 payment and publishes the corrections too.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one tagline, 11 words, UTF-8, under the 15-word gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
