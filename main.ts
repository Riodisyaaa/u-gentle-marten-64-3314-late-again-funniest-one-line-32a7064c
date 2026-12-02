import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for being late to work. Deadpan, original premise:
// a satnav routing the driver into a funeral procession.
const EXCUSE =
  "Sorry I'm late — my satnav routed me into a funeral procession and it felt wrong to overtake the hearse.";

// Gate: /output/entry.txt must be UTF-8 text of 1-159 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 159) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-159`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
