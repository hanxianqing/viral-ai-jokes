import { mkdirSync, writeFileSync } from "node:fs";

// One-line AI joke: the assistant reads everything, learns one truth, quits.
// Gate: a single line, at most 280 characters (this line is 128).
const line =
  "My AI assistant read my 12,000 unread emails, summarized them as 'everyone wants something by Friday,' then asked for a day off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
