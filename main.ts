import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "We locked ourselves in to dodge another ride in your sweaty gym bag, so treat the grocery bags melting on the porch as our resignation letter.";

// Measure bytes, not characters, so the gate matches the bounty's byte limit.
const byteLength = Buffer.byteLength(entry, "utf8");
const sentenceStops = entry.match(/[.!?]/g)?.length ?? 0;

if (!entry.endsWith(".") || sentenceStops !== 1 || byteLength < 90 || byteLength > 150) {
  throw new Error(
    "Porch-melting protest rejected: the keys insist on exactly one sentence inside the 90-to-150-byte gate.",
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entry}\n`, "utf8");
