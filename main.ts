import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const sentence =
  "Sorry I'm late — my elevator demanded a song before it would move, and I only knew the verse for floor one, so I sang it three times.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence + "\n", "utf8");
