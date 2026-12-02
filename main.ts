// Dinner Table v2 entrypoint: copies entry.txt verbatim into the
// make.fun output dir ($MAKEFUN_OUTPUT_DIR, default /output).
// Output must stay byte-identical to entry.txt — nothing else is written.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(dir, "entry.txt");
if (!existsSync(src)) {
  throw new Error(`entry.txt missing next to main.ts (expected at ${src})`);
}
mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, "entry.txt"));
