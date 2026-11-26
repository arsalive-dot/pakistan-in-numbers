// Pakistan in Numbers — hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: six plain HTML pages, one
// stylesheet, and three small scripts that draw its charts and wire its
// controls. Nothing it runs, styles or shows loads over the network.
// This program copies app/ and screenshots/ into the output directory
// and writes /output/dossier.json with the kit's vendored library, so
// the judge reads the screenshots, the first load's files and bytes,
// and the site's own source. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The vendored file vendor/makefun-frontend.ts is the kit's copy,
// unchanged: the scorer rebuilds the dossier with its own copy and
// requires the two to be byte for byte identical.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  throw new Error('pakistan-in-numbers: ' + message);
}

// The site must be present and complete before anything is handed in.
const appDir = join(repoRoot, 'app');
if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
for (const page of ['population.html', 'economy.html', 'people.html', 'regions.html', 'sources.html']) {
  if (!existsSync(join(appDir, page))) fail('app/' + page + ' is missing');
}

// Screenshots are part of the entry: 3 or 4 images, the first by name
// the cover. Refuse to hand in an entry without them.
const shotsDir = join(repoRoot, 'screenshots');
if (!existsSync(shotsDir)) fail('screenshots/ is missing');
const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
if (shots.length < 3 || shots.length > 4) fail('expected 3 or 4 screenshots, found ' + shots.length);
for (const shot of shots) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > 262144) fail('screenshot ' + shot + ' is ' + size + ' bytes, over the 256 KiB cap');
}

mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, 'app'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// The scorer's own caps, as the kit documents them: the dossier text
// is capped at 160 KiB, screenshots at 4 files of 256 KiB, app/ at
// 993 files and directories and 16 MiB in all.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Gate self-check: hand in nothing broken. buildDossier already
// refuses an entry past the caps, so this only guards against a
// partial copy — a missing dossier, or screenshots that never landed.
const dossierPath = join(outDir, 'dossier.json');
if (!existsSync(dossierPath)) fail('dossier.json was not written');
if (statSync(dossierPath).size > 1572864) fail('dossier.json is over the 1.5 MiB cap');
const copiedShots = readdirSync(join(outDir, 'screenshots')).filter((name) => !name.startsWith('.'));
if (copiedShots.length !== shots.length) fail('screenshots did not all copy to /output');
