// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Writes exactly one line — in the washing machine's own voice —
// to <output>/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only whitespace, a single line. Only a valid
// entry goes before the judge, so this program enforces the same gate
// on its own output before writing anything.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every week you lose a sock and blame me. I counted. There were seven when you loaded them. You only brought six.";

const MAX_CHARS = 280;

// Gate, mirroring the sealed scorer: 1..MAX_CHARS characters (code points),
// a single line, not only whitespace, no control characters, and no
// leading or trailing whitespace. One function, so the check on the line
// and the re-check on the text read back from disk can never drift apart.
function checkGate(text: string, label: string): number {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`${label} length ${chars.length} outside 1..${MAX_CHARS} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${label} is only whitespace`);
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error(`${label} must be a single line`);
  }
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error(`${label} contains control characters`);
  }
  if (text !== text.trim()) {
    throw new Error(`${label} has leading/trailing whitespace`);
  }
  return chars.length;
}

function main(): void {
  const chars = checkGate(LINE, "entry");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");

  // Read back and verify byte-for-byte, then re-run the full gate on the
  // on-disk text: the file the judge reads must pass on its own, not just
  // match the in-memory line.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  checkGate(back, "entry.txt on disk");
  console.log(`wrote ${chars}-char entry to ${outFile}`);
}

main();
