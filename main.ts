import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun news-image-20261204.
// The poster is pre-rendered as entry.png in this repository; this
// program copies it deterministically to /output/entry.png.
// It never deletes /output itself: the directory is a mount point in
// the grading sandbox, so it only writes the file inside it.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
