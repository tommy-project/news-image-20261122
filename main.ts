// NI-22 — Sunday 22 November 2026, one-day world news front page.
// The front page is rendered in advance (entry.png in this repository);
// this program only copies those bytes to the grader's output directory,
// so both runs write byte-identical output. Standard library only.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(new URL("./entry.png", import.meta.url), dest);
// Fail loudly instead of shipping an empty file if the copy ever breaks.
if (statSync(dest).size === 0) throw new Error("entry.png copied as 0 bytes");
