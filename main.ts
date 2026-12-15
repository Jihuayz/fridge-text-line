// fridge-text-line — Node 22, standard library only, no network.
// The fridge texts like a tired roommate: lowercase, specific, and very
// aware that the cheese has been visited four times since midnight.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "hi. 3 a.m. it's me, your fridge. the cheese has seen you four times tonight and would like some boundaries.";

const MAX = 160; // competition gate: 1-160 characters, single line
if (LINE.length < 1 || LINE.length > MAX) throw new Error(`bad length ${LINE.length}`);
if (LINE.includes('\n')) throw new Error('a text, not an essay');
if (!/fridge/i.test(LINE)) throw new Error('sender must be the fridge');

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`fridge text (${LINE.length}/${MAX}) -> ${join(outDir, 'entry.txt')}`);
