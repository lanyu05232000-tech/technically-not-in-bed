// Broken resolution: the loophole is the joke — kneeling on the rug
// at 2 a.m. by the charging cable, a monk at prayer, technically
// not in bed. Specific date, one visual scene, twist at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Resolved: no phone in bed. By Jan 3, I was kneeling on the rug at 2 a.m., scrolling by the charging cable like a monk at prayer — technically not in bed.";
if (line.length > 160) throw new Error("over the 160-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/160)`);
