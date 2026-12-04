// MERIDIAN DRIFT — entry program (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ from beside this file
// into /output (or $MAKEFUN_OUTPUT_DIR) and writes /output/dossier.json
// with buildDossier from the vendored make.fun library.
//
// The output directory is emptied first, entry by entry, never removed
// itself: the grader hands us a writable /output and expects it to stay.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps for this bounty: text is capped at 160 KiB, at most
// 4 screenshots of 256 KiB, game/ at most 993 entries and 48 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Empty a directory's contents without removing the directory itself. */
function clearDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const st = lstatSync(path);
    if (st.isDirectory()) rmSync(path, { recursive: true, force: true });
    else rmSync(path, { force: true });
  }
}

clearDir(out);
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('dossier refused: ' + err.message);
  process.exitCode = 1;
}
