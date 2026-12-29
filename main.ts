// Copies assets/cat.jpg to $MAKEFUN_OUTPUT_DIR/entry.png (or /output/entry.png).
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_NAME = "entry.png";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeEntry(dir: string): void {
  const src = join(dirname(fileURLToPath(import.meta.url)), "assets", "cat.jpg");
  if (!existsSync(src)) {
    throw new Error(`Missing source image: ${src}`);
  }
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, ENTRY_NAME);
  copyFileSync(src, dest);
}

function main(): void {
  writeEntry(outputDir());
}

main();
