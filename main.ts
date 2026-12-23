// make.fun entry: "What Your Empty Mug Texts You at 3 PM".
// One text-message line from the mug, at most 160 chars, written to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides locally).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `3 p.m. check-in: since noon I have held only deadlines and one sad tea stain. The water cooler is starting to look like a personality. Refill me.`;

const MAX_CHARS = 160;
if ([...line].length > MAX_CHARS) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n') || line !== line.trim()) {
  throw new Error('line must be one unpadded line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
