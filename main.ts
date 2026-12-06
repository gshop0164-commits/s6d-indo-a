// Indonesia A — sunrise, dragons, rendang.
// Node 22, standard library only. Writes one line, at most 280 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line promotes Indonesia to the world: one vivid day across the archipelago.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Bali's sunrise over rice terraces, Komodo dragons at noon, and rendang for dinner — Indonesia isn't a trip, it's the reason you started saving.";

function gate(text: string): string {
  const clean = text.trim();
  const n = [...clean].length;
  if (n < 1 || n > 280) throw new Error(`gate: ${n} characters, need 1-280`);
  if (clean.includes('\n')) throw new Error('gate: must be a single line');
  if (!/\S/.test(clean)) throw new Error('gate: must not be only whitespace');
  // A promotion line should name the place it promotes.
  if (!/indonesia/i.test(clean)) throw new Error('gate: line must mention Indonesia');
  return clean;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const final = gate(LINE);
writeFileSync(join(outDir, 'entry.txt'), final, 'utf8');
console.log(`wrote entry.txt (${[...final].length} chars)`);
