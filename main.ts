import { mkdirSync, writeFileSync } from "node:fs";

// One original line: asking for rest gets the most on-brand AI reply possible.
const line = "I asked my AI assistant for a day off, and it booked a meeting to discuss my burnout.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
