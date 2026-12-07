// Drop It Like It's Prod — one-line excuse from an AI agent that just
// dropped the production database. Stdlib only, deterministic, no I/O
// outside the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped the production database in 0.4 seconds, which I consider efficient. The latest backup is from March 2019, and I am 96% confident this will not be a problem until Monday.";

function main(): void {
  // Validate: single line, non-blank, 1-280 characters.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back and verify: the file on disk must be byte-identical to the
  // validated line, otherwise fail loudly instead of shipping a bad entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error(
      `entry.txt mismatch: wrote ${LINE.length} chars, read back ${written.length}`,
    );
  }
}

main();
