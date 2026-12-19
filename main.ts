import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: one warm sentence grandma can repeat at bingo,
// guarded against the 1-180 character gate.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const job = "teach computers to do office chores";
  const punchline = "spend all day apologizing when they do exactly what I told them";
  return { text: `Grandma, I ${job}, then ${punchline}.`, limit: 180 };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
