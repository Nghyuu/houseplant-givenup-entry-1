import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// One line from a houseplant that has given up: instead of begging for
// water, this plant is negotiating the terms of its own exit.
const line =
  "My terms are simple: a sunny compost heap, no eulogy, and tell the fern I died doing what I loved \u2014 absolutely nothing, on purpose.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  try {
    chmodSync(outDir, 0o755);
  } catch {
    // The grader may own the output directory; failing to chmod it is fine.
  }
  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, line + "\n", "utf8");
  chmodSync(entryPath, 0o644);
}

// Entrypoint guard using import.meta.url, so importing this module
// does not write anything; only running it directly produces entry.txt.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
