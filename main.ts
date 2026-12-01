// funniest-deadline-excuse: one line, at most 120 characters, giving the
// funniest excuse a human gives for missing a deadline.
//
// The judge reads lines two at a time and keeps the funnier one. Its brief
// rewards, in order: a real excuse for a missed deadline; a surprise laugh
// over a familiar idea; a concrete human detail over a vague apology; a
// line that sounds spoken out loud; fresh wording over a heard-it-before
// gag. So the line is built as a spoken triple escalation — laptop, backup,
// cloud — where the last beat personifies the cloud denying it ever met me.
// "My dog ate my homework" is the excuse everyone has heard a hundred
// times; a cloud that disowns you is the same shape, said for the first
// time. 67 characters, one line, no setup to decode.
//
// Before writing anything, the program self-checks the line against
// the bounty's shape rules (one line, at most 120 characters, clean
// whitespace, full-stopped, no stray control characters), so a
// malformed entry fails loudly here instead of silently at the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My laptop died, my backup died, and the cloud said it never met me.";

const MAX_CHARS = 120;

function check(line: string): void {
  if (line.length === 0) {
    throw new Error("excuse is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("excuse has leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("excuse contains a double space");
  }
  if (line.includes("\t")) {
    throw new Error("excuse contains a tab character");
  }
  // It has to read like something a person actually says, not a written gag.
  if (!line.endsWith(".")) {
    throw new Error("excuse must end with a full stop");
  }
}

function outputDir(): string {
  // The grader mounts the artifact directory and names it in
  // MAKEFUN_OUTPUT_DIR; locally, fall back to ./output so the program
  // can be run and checked without a sandbox.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

check(EXCUSE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");

console.log(EXCUSE);
console.log(`ok: one line, ${EXCUSE.length}/${MAX_CHARS} characters`);
