// One stop, no ticket stub for the coat.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my coat caught in the train door at 8:10, so I rode one stop as luggage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
