// Deterministic one-line joke about an AI agent.
// No network, randomness, clock, or input is used; the line never changes.
// Creates /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI agent doesn't procrastinate — it splits the task into 14 subtasks, delegates three to itself, then schedules a standup to ask why nothing shipped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
