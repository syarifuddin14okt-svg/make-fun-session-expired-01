// session-expired-01 — make.fun entry for
// "Your Session Has Expired — exactly one line ≤199 chars"
// (u-azazex-your-session-has-expired-the-one-line-6bbcc24e).
//
// Node 22, standard library only. Writes one line — the
// session-expired notice rewritten funny and painful — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;

// Revision 1: the flat draft merely listed the annoyances. Giving the
// notice an ex's motives turns the timing cruel — it waited until the
// user was invested before taking the unsaved work hostage.
// Revision 2: opening with the bureaucratic "For your security" makes
// it read as a real notice for half a beat before the ex lands;
// "kept" (not "took") leaves the work hostage, and "demand proof"
// sharpens the final password beat without spending extra words.
const LINE =
  "For your security, your session has expired. Like an ex, we waited until you were fully invested, kept everything you hadn't saved, and now demand proof you still remember the password.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
