// The Excuse You Blurt Out After Wiping Production
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (else /output/entry.txt).
// Node, no dependencies, no network, no randomness, no timestamps.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Relax, I didn\u2019t delete production \u2014 I migrated it into a table called oops, and the backup was stored in that same table.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Only the CONTENTS of the output dir are touched — never the dir itself:
// the grader runs as non-root on a mount point, so deleting or chmodding
// the dir itself would fail the run.
fs.mkdirSync(outDir, { recursive: true });
for (const name of fs.readdirSync(outDir)) {
  const target = path.join(outDir, name);
  const stat = fs.lstatSync(target);
  if (stat.isDirectory()) {
    fs.rmSync(target, { recursive: true, force: true });
  } else {
    fs.rmSync(target, { force: true });
  }
}

const outPath = path.join(outDir, "entry.txt");

// Runtime self-check against the competition gate: entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space, exactly one line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`gate: line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: line is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate: line must be exactly one line");
}

fs.writeFileSync(outPath, LINE, "utf8");
fs.chmodSync(outPath, 0o644);

// Post-write check: what landed on disk must be exactly the line — same
// characters, same bytes, no trailing newline added by the write.
const written = fs.readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("gate: entry.txt on disk differs from the line");
}
if (Buffer.byteLength(written, "utf8") !== 125) {
  throw new Error(`gate: entry.txt is ${Buffer.byteLength(written, "utf8")} bytes, expected 125`);
}
