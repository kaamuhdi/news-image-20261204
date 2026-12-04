// main.ts — copies the entry image to the output directory.
//
// No network, no randomness, no clock: every run writes byte-identical
// output. The image itself (entry.png) is the entry; this program only
// places it where the harness expects it.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
