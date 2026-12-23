// Entry for make.fun "What Your Empty Mug Texts You at 3 PM".
// Writes one text-message line from the mug (<=160 chars) to
// /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `3 p.m. check-in: since noon I have held only deadlines and one sad tea stain. The water cooler is starting to look like a personality. Refill me.`;

if ([...line].length > 160) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
