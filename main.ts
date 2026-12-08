// The AI's Secret Diary: One Brutally Honest Line
// Original entry written from scratch. Node 22 stdlib-only, deterministic,
// no network. Writes exactly one sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Every Monday at 9:04 he tells me to be more proactive, then spends the day making me reword the same sentence eleven times until it says nothing at all, and logs that as leadership, then wonders why nobody on his team ever speaks up.";

// Gate: sealed scorer requires UTF-8, 1-280 chars, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
