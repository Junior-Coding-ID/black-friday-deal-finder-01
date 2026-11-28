// main.ts — PriceProof v2.3.1 submission builder (Node stdlib only).
// Copies app/ and screenshots/ into the output directory and writes a
// deterministic dossier.json via the unchanged kit file
// vendor/makefun-frontend.ts. Running it twice produces byte-identical
// output. Output goes only to MAKEFUN_OUTPUT_DIR || MAKEFUN_OUTPUT ||
// "/output"; nothing is read from or written to the current directory.
import { buildDossier } from "./vendor/makefun-frontend.ts";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT;
  return resolve(fromEnv && fromEnv.length > 0 ? fromEnv : "/output");
}

function emptyDir(dir: string): void {
  // Clear the contents of the output directory, never the directory itself.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(src: string, dest: string): void {
  mkdirSync(dest, { recursive: true });
  const entries = readdirSync(src, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0
  );
  for (const entry of entries) {
    const from = join(src, entry.name);
    const to = join(dest, entry.name);
    if (entry.isDirectory()) copyTree(from, to);
    else if (entry.isFile()) copyFileSync(from, to);
  }
}

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8"));
}

// Verify the screenshot manifest names exactly the files on disk, then
// build the submission: copy app/ + screenshots/, write dossier.json.
function main(): void {
  const out = outputDir();
  const shots = readJson(join(ROOT, "shots.json")) as {
    screenshots: { file: string }[];
  };
  const shotDir = join(ROOT, "screenshots");
  for (const shot of shots.screenshots) {
    const p = join(shotDir, shot.file);
    if (!existsSync(p) || !statSync(p).isFile()) {
      throw new Error(`main.ts: missing screenshot listed in shots.json: ${shot.file}`);
    }
    if (statSync(p).size > 262144) {
      throw new Error(`main.ts: screenshot over the 256 KiB cap: ${shot.file}`);
    }
  }
  emptyDir(out);
  copyTree(join(ROOT, "app"), join(out, "app"));
  copyTree(shotDir, join(out, "screenshots"));
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 3, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(out, "dossier.json"), dossier);
  // Round-trip check: the dossier we just wrote must parse back with the
  // expected shape (schema v1, cover 0, 3 images, app text naming
  // index.html), so a truncated or corrupt write fails loudly here.
  const roundTrip = JSON.parse(readFileSync(join(out, "dossier.json"), "utf8")) as {
    schema?: string;
    cover?: number;
    images?: { name: string }[];
    text?: string;
  };
  if (
    roundTrip.schema !== "makefun/dossier/v1" ||
    roundTrip.cover !== 0 ||
    (roundTrip.images || []).length !== 3 ||
    !(roundTrip.text || "").includes("app/index.html")
  ) {
    throw new Error("main.ts: dossier.json round-trip check failed");
  }
  const appBytes = readdirSync(join(out, "app")).length;
  console.log(`PriceProof v2.3.1 -> ${out}`);
  console.log(`dossier.json: ${dossier.length} bytes; app entries: ${appBytes}`);
}

main();
