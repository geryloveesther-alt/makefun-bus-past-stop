import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the bus confesses it saw the wave, then chose plausible
// deniability over admitting it was running four minutes late.
const sentence =
  "I saw you waving, but braking would've exposed that I'm four minutes late, so I pretended you were an enthusiastic mailbox and kept rolling.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence);
