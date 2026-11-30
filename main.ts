import { mkdirSync, writeFileSync } from "node:fs";

const BIO = "Swiped right on your dust bunnies. Ate your sock. No regrets.";
const OUTPUT_PATH = "/output/entry.txt";

// The gate allows 1-160 UTF-8 characters; refuse to write anything outside it.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`bio must be 1-160 non-blank characters, got ${BIO.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, BIO, "utf8");
