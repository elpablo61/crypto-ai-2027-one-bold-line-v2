import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By June 2027, AI agents will originate more than half of all transactions on Solana, and most humans won't notice.";

// Gate: the bounty requires exactly one line, 1–200 chars. Fail fast
// instead of writing an invalid entry.
const line = entry.trim();
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Overwrite any stale entry.txt from a previous run so /output holds
// exactly this one checked line, nothing else.
writeFileSync(join(outDir, "entry.txt"), line + "\n", { encoding: "utf8", flag: "w" });
