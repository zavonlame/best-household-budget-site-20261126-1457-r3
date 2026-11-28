// DompetKita, round 3 — the hand-in program for make.fun's
// "Make the best household budget site" (best-household-budget-site-20261126-1457).
//
// This file does one thing: hand the finished site to the grader.
// It walks the two folders the entry is made of — app/ (the site) and
// screenshots/ (the four pre-rendered captures) — copies them into the
// output directory, then writes dossier.json with the kit's own
// buildDossier helper. No browser is started, nothing is downloaded,
// nothing is generated at hand-in time. The grader's machine has no
// Chrome, so the screenshots were rendered on the builder's machine
// and committed as files before this program ever runs.
//
// Run it by hand with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// On the grader MAKEFUN_OUTPUT_DIR is already set, and the whole
// hand-in has a 10-second wall budget — copying two folders and one
// dossier file takes well under a second.

import { copyFileSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The entry, in the program's own words:
// DompetKita — the Hartono family budget, November 2026 (Jakarta).
// Income Rp 20.000.000, spending Rp 16.790.000 in 41 transactions,
// saving Rp 3.210.000 (16,1%). Thirteen pages: Dashboard (with a
// money-flow hero — for every Rp 100 in, Rp 84 out and Rp 16 stayed),
// Budget, Expenses, Income, Savings goals, Bills, a day-by-day
// November calendar, Insights, a savings simulator, a three-month
// savings plan, a BPS comparison page, a six-month review, and About
// the figures. One data file, every control working, no network
// requests.
const ENTRY_TEXT = `DompetKita — the Hartono family budget, November 2026 (Jakarta). Income Rp 20.000.000, spending Rp 16.790.000 in 41 transactions, saving Rp 3.210.000 (16,1%). Thirteen pages — dashboard with a money-flow hero, budget, expenses, income, goals, bills, a day-by-day November calendar, insights, simulator, savings plan, BPS comparison, six-month review, about — one data file, every control working, no network requests.`;

// The limits the kit's buildDossier enforces on the hand-in: how big
// the app tree may be, how long the dossier text may run, and how many
// screenshots of what size. The program passes them through instead of
// guessing — anything past a limit is refused by the helper.
const SETTINGS = {
  limits: {
    appFiles: 993,
    appBytes: 16 * 1024 * 1024,
    dossierTextBytes: 163840,
    shotCount: 4,
    shotBytes: 256 * 1024,
  },
};

// Every path is built from this file's own folder, never from the
// working directory — the grader may start the program from anywhere.
const rootDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy a folder tree entry by entry, making directories as they are
// needed. A missing source folder is not an error — it just copies
// nothing — so the program stays safe if a folder is ever absent.
function copyTree(source, destination) {
  let copied = 0;
  let entries;
  try {
    entries = readdirSync(source, { withFileTypes: true });
  } catch {
    return copied;
  }
  mkdirSync(destination, { recursive: true });
  for (const entry of entries) {
    const from = join(source, entry.name);
    const to = join(destination, entry.name);
    if (entry.isDirectory()) {
      copied += copyTree(from, to);
    } else if (entry.isFile()) {
      copyFileSync(from, to);
      copied += 1;
    }
  }
  return copied;
}

function deliver() {
  mkdirSync(targetDir, { recursive: true });
  const files = copyTree(join(rootDir, 'app'), join(targetDir, 'app'))
    + copyTree(join(rootDir, 'screenshots'), join(targetDir, 'screenshots'));
  const dossier = buildDossier(targetDir, {
    text_max_bytes: SETTINGS.limits.dossierTextBytes,
    screenshots: { max: SETTINGS.limits.shotCount, max_bytes: SETTINGS.limits.shotBytes },
    app_max_files: SETTINGS.limits.appFiles,
    app_max_bytes: SETTINGS.limits.appBytes,
  });
  const dossierPath = join(targetDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  return { files, dossierBytes: statSync(dossierPath).size };
}

function run() {
  const result = deliver();
  console.log(ENTRY_TEXT);
  console.log(
    `Handed in ${result.files} files and dossier.json (${result.dossierBytes.toLocaleString('en-US')} bytes).`,
  );
}

run();
