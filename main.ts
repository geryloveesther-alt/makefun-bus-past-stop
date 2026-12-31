import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the bus confesses it saw the sprint and the umbrella-wave,
// then protects its lying "on time" display by reclassifying the person
// as street furniture — the demotion lands as the final punchline.
const sentence =
  "Yes, I saw you sprinting and waving your umbrella like a flag, but stopping would've exposed my 'on time' display as a lie, so I promoted you to traffic cone and drove on.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence);
