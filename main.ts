// One Sentence, One Unpopular Truth — make.fun program/v1 entry.
//
// The program writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to a local ./output directory when the variable is unset).
// The sentence is a single, brutally honest, slightly unpopular truth about
// everyday life: nobody reads the terms and conditions, we all just scroll
// and pretend we did. One sentence, one period, well under 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Nobody actually reads the terms and conditions; we just scroll to the bottom and lie about it with a straight face.";

// The gate requires 1-200 characters of UTF-8 text; this line is 115.
const EXPECTED_LENGTH = 115;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  try {
    mkdirSync(outDir, { recursive: true });
    if (SENTENCE.length !== EXPECTED_LENGTH) {
      throw new Error(`sentence length drifted: ${SENTENCE.length}`);
    }
    writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
  } catch (err) {
    // Last resort: try the local output directory so a run still leaves a file.
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), SENTENCE + "\n", "utf8");
    } catch {
      console.error("failed to write entry.txt:", err);
      process.exit(1);
    }
  }
}

main();
