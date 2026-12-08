import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By June 2027, AI agents will originate more than half of all transactions on Solana, and most humans won't notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
