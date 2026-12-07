// TIDEMAIL — hand-in program for the make.fun best point-and-click bounty.
// Copies the static game in game/ and the maker's screenshots in screenshots/
// into the output directory, then writes dossier.json with the vendored
// make.fun library so the judge reads exactly the bytes the gate rebuilds.
// Node 22, standard library only. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps for this bounty: dossier text is capped at 160 KiB,
// at most 4 screenshots of 256 KiB each, and game/ holds at most 993
// entries / 48 MiB with no path over 1,000 bytes.
const gateCaps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

mkdirSync(outputDir, { recursive: true });

// A re-run must land on a clean slate: the first run's copies keep the
// repo's read-only modes, so a second copy over them would fail. Clear
// the entries INSIDE the output dir (never the dir itself — the grader
// owns it), making each entry writable before removing it.
function clearContents(dir: string): void {
  if (!existsSync(dir)) return;
  const makeWritable = (p: string): void => {
    if (statSync(p).isDirectory()) {
      chmodSync(p, 0o755);
      for (const name of readdirSync(p)) makeWritable(join(p, name));
    } else {
      chmodSync(p, 0o644);
    }
  };
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    makeWritable(p);
    rmSync(p, { recursive: true, force: true });
  }
}
clearContents(outputDir);

cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// A one-line hand-in summary on stderr: how many files the game and the
// screenshots came to. The grader discards it; a local run reads it to
// confirm the copy landed before anyone trusts the dossier.
function summarise(dir: string): string {
  let files = 0;
  let bytes = 0;
  const walk = (d: string): void => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else { files += 1; bytes += statSync(p).size; }
    }
  };
  walk(dir);
  return `${files} files, ${bytes} bytes`;
}

try {
  const dossier = buildDossier(outputDir, gateCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.error(`main.ts: handed in game/ (${summarise(join(outputDir, 'game'))}) and screenshots/ (${summarise(join(outputDir, 'screenshots'))}); dossier.json is ${dossier.length} bytes.`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: the gate would refuse this entry: ${err.message}`);
  }
  throw err;
}
