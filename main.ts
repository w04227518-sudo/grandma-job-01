import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma, I teach computers to do office chores, then spend all day apologizing when they do exactly what I told them.";

if (line.length < 1 || line.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
