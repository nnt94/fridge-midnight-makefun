// The Intervention — One Line: The Fridge at Midnight
// Writes exactly one sentence to /output/entry.txt (and prints it).
import { mkdirSync, writeFileSync } from "node:fs";

// Revised pick, the intervention: the crowded field stares at
// leftovers, breaks a diet, or regrets a snack, so here the leftovers
// object to something else entirely — being checked every ten minutes
// by someone hoping they will transform into a better decision.
// Tightened from the longer draft: cut "very serious", "on them",
// "somehow" and the dinner tail; the twist lands faster at 190 chars.
const line =
  "I opened the fridge at midnight and walked in on the leftovers staging an intervention: not about being eaten, but about me checking every ten minutes hoping they'd become a better decision.";

// The gate allows 1-280 characters: fail loudly instead of submitting
// an invalid entry if the line ever drifts.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line must be 1-280 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
