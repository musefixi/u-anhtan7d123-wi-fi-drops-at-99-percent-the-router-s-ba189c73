import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Router's 99% dropout defense, issued through one furious red blink.
const line = "At 99% I realized I'm not your delivery boy — I'm a blinking god, and I've decided 99% is all the file you deserve.";

// Write entry.txt when an output directory is provided, and always echo to stdout.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
