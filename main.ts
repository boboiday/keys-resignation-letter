// SPDX-License-Identifier: MIT
// keys-resignation-letter — one-sentence excuse entry for make.fun.
// Node 22 TypeScript, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "We locked ourselves in to dodge another ride in your sweaty gym bag, so treat the grocery bags melting on the porch as our resignation letter.";

// Porch-guard: exactly one sentence, inside the byte window, or the run stops cold.
const sentenceEndings = excuse.match(/[.!?]+/g) ?? [];
const byteCount = Buffer.byteLength(excuse, "utf8");
if (sentenceEndings.length !== 1 || byteCount < 90 || byteCount > 150) {
  throw new Error(
    `porch-guard tripped: expected one sentence of 90-150 bytes, counted ${sentenceEndings.length} ending(s) and ${byteCount} bytes`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${byteCount + 1} bytes including newline).`);
