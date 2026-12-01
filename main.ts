// One Funny Line — make.fun entry.
// Writes the one-liner in entry.txt to /output/entry.txt for the judge.
// The text is trimmed so the gate sees exactly 1-200 non-blank characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
