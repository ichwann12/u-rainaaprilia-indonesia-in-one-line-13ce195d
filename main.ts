// Indonesia in One Line — entry program.
// Writes a single vivid line (<= 280 chars) promoting Indonesia to
// /output/entry.txt. Reads input/output dirs from the environment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sunrise over Bromo's smoking crater, rendang still warm from the fire in a Padang warung, gamelan drifting across Ubud's rice fields — stop scrolling, book the ticket, Indonesia is waiting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
