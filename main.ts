import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Late Excuse: One Sentence, Judged
// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
// Writes exactly one sentence (176 chars, within the 1-199 gate)
// to /output/entry.txt. No trailing newline.
// Structure: three-tier escalation — parrot learns the alarm, full
// evacuation at 8:47, then the twist: firemen demand an autograph.
const LINE =
  "Sorry I'm late to the meeting — my parrot learned the fire alarm sound, set off a full evacuation at 8:47, and the firemen made me sign an autograph before they'd let me leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
