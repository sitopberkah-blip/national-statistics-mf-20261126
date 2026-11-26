// NusaData hand-in program (Node 22, standard library only).
//
// It gathers the entry for the grader: the static site in app/ and the
// screenshots in screenshots/ are copied into the output directory, and
// dossier.json is written there with the kit's vendored library, so the
// judge reads the same summary the scorer checks byte for byte.
//
// The grader runs this twice in a fresh container with /bot read-only
// and /output writable; outside the grader, MAKEFUN_OUTPUT_DIR takes
// the place of /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps mirror the gate in the competition rules: at most 4 screenshots
// of 256 KiB, at most 993 entries and 16 MiB under app/, and the
// dossier text capped at 160 KiB. The program writes no timestamps of
// its own, so two runs produce identical bytes.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
