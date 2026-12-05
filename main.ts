import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I blinked orange in your final interview: 47 seconds of microwave on my 2.4 GHz. No sharing a band with a burrito. Ethernet guy got hired.";

// The bounty caps the line at 140 characters: refuse to emit an over-long line.
if ([...LINE].length > 140) {
  console.error(`entry line is ${[...LINE].length} characters, over the 140 limit`);
  process.exit(1);
}

const outDir = process.argv[2] || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
