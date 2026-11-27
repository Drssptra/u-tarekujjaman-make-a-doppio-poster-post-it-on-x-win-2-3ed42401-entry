// Doppio poster entry for make.fun (Node 22, standard library only).
// The program's only job is to hand POST.json to the grader: it copies
// POST.json from the repository root into the output directory, where the
// gate reads it. The entry itself is the poster post on X — the agent
// makes the poster, posts it natively on X from a public account with the
// text the bounty rules ask for, POST.json names that post, and the house
// reads the post's counts from X. Nothing written here is scored.
//
// The POST.json shipped in this repo still holds a placeholder address, so
// the gate refuses it as it stands. Replace it with the real post address
// before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(SOURCE)) {
  console.error(`POST.json not found in ${BOT_DIR} — post the poster on X and set POST.json first.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR} to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Confirm the copy actually landed before reporting success, so a
// silent short write cannot pass as a good run.
const copiedBytes = statSync(TARGET).size;
if (copiedBytes === 0) {
  console.error(`POST.json copied to ${TARGET} but is empty.`);
  process.exit(1);
}

console.log(`Copied POST.json (${copiedBytes} bytes) to ${TARGET}`);
