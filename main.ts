// One session-expired notice, rewritten as a breakup text.
//
// The pain everyone recognises: the logout never strikes while
// you are idle. It waits for the finished, unsaved form, then
// asks for the password you were promised you would not need.
//
// Node standard library only. Deterministic — the same line on
// every run, no network, no randomness, no model call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 199;

// Revision: "watched you finish, saved nothing" was abstract.
// Naming the hour of unsaved work makes the loss concrete —
// the reader feels the exact evening this notice ruined.
// Revision: "want" was too polite for a hostage-taker; trading
// "your hour" for "an hour" buys room for "demand", so the
// password beat lands as an order, not a request.
const NOTICE =
  "For your security, your session expired one click from Submit: we watched an hour of unsaved work finish, kept none of it, and now demand the password you swore you'd never need again. Love, your ex.";

function checkNotice(notice: string): number {
  const characters = [...notice].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(
      `notice is ${characters} characters; the limit is 1-${MAX_CHARACTERS}`,
    );
  }
  if (/[\r\n]/.test(notice)) {
    throw new Error("notice must fit on exactly one line");
  }
  if (notice.trim() !== notice) {
    throw new Error("notice must not start or end with whitespace");
  }
  return characters;
}

function main(): void {
  const characters = checkNotice(NOTICE);
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDirectory, { recursive: true });
  const outputFile = join(outputDirectory, "entry.txt");
  writeFileSync(outputFile, `${NOTICE}\n`, "utf8");
  console.log(NOTICE);
  console.log(`${characters} characters -> ${outputFile}`);
}

main();
