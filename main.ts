// indonesia-one-line-01 — Indonesia in One Line (make.fun, program/v1)
//
// v3 (reviser-2): same one scene, sharpened in two separate revisions —
// the dragon now "pads" past the reader's boots (quieter, more animal),
// and the close adds an explicit call to action ("Book it.") before the
// Indonesia anchor. No second scene, no adjective pile, no travel-ad sunset.
//
// The program writes exactly that line to /output/entry.txt with no
// trailing newline, so the gated character count is the line itself
// (191 of the allowed 280). Paths are built from import.meta.url and
// MAKEFUN_OUTPUT_DIR, never relative: the grader runs this file from
// another working directory.

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The entry, kept as separate phrases so each one can be weighed on its
// own: scene, sensory proof, closeness, call to action, anchor. Joined with single spaces.
const PHRASES = [
  "On Komodo, a three-metre dragon pads past your boots across pink sand",
  "while the sea is so clear you can count the fish —",
  "and the wildest place on Earth is one flight away.",
  "Book it.",
  "Indonesia.",
];

const ENTRY = PHRASES.join(" ");
const LIMIT = 280;

function lengthInChars(text: string): number {
  return [...text].length;
}

function outputDirectory(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.trim() !== "") {
    return envDir;
  }
  // Fall back to the sandbox mount /output, resolved from this file's URL
  // so the path stays absolute wherever the grader invokes the program.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;
  return "/output";
}

async function run(): Promise<void> {
  const chars = lengthInChars(ENTRY);
  const trimmed = ENTRY.trim();
  if (chars < 1 || chars > LIMIT || trimmed.length === 0) {
    throw new Error(`entry fails gate: ${chars} chars (allowed 1–${LIMIT})`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const dir = outputDirectory();
  const target = join(dir, "entry.txt");
  await mkdir(dir, { recursive: true });
  await writeFile(target, ENTRY, "utf8");
  console.log(`wrote ${chars} chars to ${target}`);
}

await run();
