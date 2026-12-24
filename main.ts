// The comedy is legalistic compliance: the resolution survives
// on a technicality while its owner relocates to bathroom tile.
// A dated timestamp and a measured distance sell the loophole.
import { mkdirSync, writeFileSync } from "node:fs";

const cap = 160;
const punchline =
  "Resolution: no phone in bed. Jan 4, 1:47 a.m.: me on the cold bathroom tile for 38 minutes, 6 feet from the mattress, scrolling guilt-free.";

if (punchline.length > cap) {
  throw new Error(`entry runs ${punchline.length} chars, cap is ${cap}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${punchline}\n`, "utf8");
console.log(punchline);
console.log(`chars: ${punchline.length}/${cap}`);
