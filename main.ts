import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner of 10 variants compared in variants.md (score ~0.62):
// fridge locks the freezer as discipline — deadpan, earnest help with a literal second beat.
const LINE = "I've locked the freezer until you finish the leftovers — the ice cream forgives you, the lasagna does not.";
function checkGate(text: string): void { const chars = [...text].length; if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} characters, gate is 1-280`); if (text.trim().length === 0) throw new Error("entry is only white space"); }
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
