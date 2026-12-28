import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock has a grievance, a backup crew it resents, and one clean punch.
// Concrete wake up times ground it, and the smack lands in the final words.
const line =
  "I went on strike because you set me for 6:00, your phone for 6:05, and the coffee maker for 6:10, and I am done being the only one in this house who gets smacked for doing its job.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
