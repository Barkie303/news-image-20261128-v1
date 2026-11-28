// News-image entry: place the rendered front page where the grader reads it.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target).size;
const original = statSync(source).size;
if (written !== original) {
  throw new Error(`entry.png copy mismatch: wrote ${written} of ${original} bytes`);
}
console.log(`Front page for Saturday, 28 November 2026 written to ${target} (${written} bytes).`);
