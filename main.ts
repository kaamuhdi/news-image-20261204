// main.ts — copies the entry image to the output directory.
//
// No network, no randomness, no clock: every run writes byte-identical
// output. The image itself (entry.png) is the entry; this program only
// places it where the harness expects it. After copying it verifies the
// copy is complete (byte size matches the source) and fails loudly if not.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

// Integrity check: a truncated copy must never pass silently.
if (statSync(src).size !== statSync(dest).size) {
  throw new Error(
    `entry.png copy incomplete: source ${statSync(src).size} bytes, ` +
      `output ${statSync(dest).size} bytes`,
  );
}
