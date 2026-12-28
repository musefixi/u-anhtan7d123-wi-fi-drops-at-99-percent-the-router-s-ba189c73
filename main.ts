import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router's official statement, delivered with a blinking red light.
const line = "At 99%, I remembered I am not a delivery service; I am a small blinking god, and I have decided you have enough file.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
