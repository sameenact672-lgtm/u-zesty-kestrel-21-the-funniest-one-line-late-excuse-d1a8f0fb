import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — a goose blocked my driveway demanding a toll, and it rejected my granola bar because it only accepts frozen peas.";

// Self-check against the gate before writing: 1-160 characters, exactly
// one sentence, and no embedded newline.
const sentenceEnders = line.match(/[.!?]/g) ?? [];
if (
  line.length < 1 ||
  line.length > 160 ||
  sentenceEnders.length !== 1 ||
  !/[.!?]$/.test(line) ||
  line.includes("\n")
) {
  console.error(`entry failed self-check: ${line.length} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
