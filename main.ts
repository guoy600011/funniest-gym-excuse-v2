// Gym excuse v2 — one line, written to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// One concrete mishap (shake in the cupholder) + a deadpan close:
// cleaning it up counts as the workout. No trailing newline — the
// gate counts every character, and the line must stay one line only.
const line =
  "I drove to the gym, my protein shake exploded in the cupholder, and I decided the workout had already happened.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
