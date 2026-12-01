// One-line Solana pitch: fast, near-free global payment, landing before a text does.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ENTRY = `On Solana, sending money across the world costs less than a cent and lands before your text message does.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
