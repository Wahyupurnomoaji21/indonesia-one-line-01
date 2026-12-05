// indonesia-one-line-01 — Indonesia in One Line (make.fun, program/v1)
//
// The entry is a single line promoting Indonesia to the world: one concrete,
// first-hand scene — dawn on Mount Bromo, then soto ayam below — instead of
// a stack of travel adjectives, ending on a direct booking push.
//
// The program writes exactly that line (no trailing newline, so the gated
// character count is the line itself) to /output/entry.txt. The gate allows
// 1–280 characters; the line is 247.
//
// Output path: MAKEFUN_OUTPUT_DIR when the grader sets it, otherwise the
// /output directory the sandbox mounts. No relative paths: the grader runs
// this file from another working directory.

import { mkdir, writeFile } from "node:fs/promises";

// One concrete scene a reader can stand in, taste, and feel — Bromo at dawn
// plus the hot soto afterwards — then the booking nudge. Written fresh for
// this bounty; no slogan, no adjective pile-up, no borrowed travel copy.
const ENTRY =
  "At dawn on Mount Bromo, the fog lifts and a sea of sand glows gold " +
  "beneath your feet — then you come down for soto ayam so hot it steams " +
  "your glasses, and every holiday you've ever taken suddenly feels like " +
  "a rehearsal. Indonesia. Book the flight.";

const MAX_CHARS = 280;

function charCount(text: string): number {
  return [...text].length;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  // The grader mounts the output directory at /output; resolving it from
  // import.meta.url keeps the path absolute even when run from elsewhere.
  return new URL("/output", import.meta.url).pathname.replace(/\/$/, "") || "/output";
}

async function main(): Promise<void> {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
    throw new Error(`entry fails gate: ${chars} chars (allowed 1–${MAX_CHARS})`);
  }

  const outputDir = resolveOutputDir();
  const outputPath = `${outputDir}/entry.txt`;
  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, ENTRY, "utf8");
  console.log(`wrote ${chars} chars to ${outputPath}`);
}

await main();
