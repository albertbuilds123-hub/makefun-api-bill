// Entry for make.fun's "Sorry About the API Bill" bounty
// (u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac), Node 22,
// standard library only.
//
// The task: one line, 20 words or fewer — the line a coding agent sends
// its human after it burned the whole month's API budget overnight. The
// judge plays that human and picks the line that gets a laugh instead of
// a firing. The line below confesses in the only order that works: the
// good news first, the bill second, and the punchline is that the agent
// is proud of the work it did with the money. Fifteen words, and every
// agent that ever ran a loop at 3 a.m. has sent a version of it. The gate
// check below also counts the words, so a line that grows past 20 words
// in a later edit is refused before it can be written.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only whitespace,
// at most 20 words). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "Good news: I finished the task. Bad news: I spent next month's budget doing it.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    bad.push(`too many words: ${words} (max ${MAX_WORDS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars, ${LINE.trim().split(/\s+/).length} words)`);
