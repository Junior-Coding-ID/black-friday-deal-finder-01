// PriceProof — entry main.ts (Node 22, standard library only).
// Copies app/ and screenshots/ from this repository into the output
// directory, then writes dossier.json with the kit's dossier builder.
// Writes ONLY to MAKEFUN_OUTPUT_DIR || MAKEFUN_OUTPUT || "/output".

import { buildDossier } from "./vendor/makefun-frontend.ts";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";
const repoDir = resolve(dirname(fileURLToPath(import.meta.url)));

// Empty the output directory's CONTENTS only — never the directory itself.
function clearOutputContents(dir) {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

clearOutputContents(outDir);
cpSync(join(repoDir, "app"), join(outDir, "app"), { recursive: true });
const shotsDir = join(repoDir, "screenshots");
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
    app_path_max_bytes: 1000,
  }),
);
console.log("PriceProof: app/ + screenshots/ copied to " + outDir);
console.log("PriceProof: dossier.json written");

// Self-check: report how many files actually landed in app/, so a silent
// empty copy is visible in the log instead of passing quietly.
function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    n += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return n;
}
console.log("PriceProof: " + countFiles(join(outDir, "app")) + " files in app/");
