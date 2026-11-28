// main.ts — Statistik Indonesia (Node 22, standard library only).
//
// Menyerahkan situs statis di app/ dan tangkapan layar di screenshots/ ke
// folder output grader, lalu menulis /output/dossier.json memakai pustaka
// vendor make.fun yang disalin tanpa perubahan.
//
// Aturan output yang dijaga di sini (pelajaran dari entri sebelumnya):
// folder output TIDAK PERNAH dihapus — hanya ISINYA yang dibersihkan,
// satu per satu, sebelum file baru disalin. Menghapus folder output
// sendiri membuat grader gagal (EBUSY pada bind-mount Docker).
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// Hapus hanya isi folder: tiap entri di dalam outDir dihapus, outDir sendiri tetap ada.
function clearContents(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function copyTree(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(src)) {
    const from = join(src, name);
    const to = join(dest, name);
    if (statSync(from).isDirectory()) copyTree(from, to);
    else writeFileSync(to, readFileSync(from));
  }
}

mkdirSync(outDir, { recursive: true });
clearContents(outDir);
copyTree(join(rootDir, "app"), join(outDir, "app"));
if (existsSync(join(rootDir, "screenshots"))) {
  copyTree(join(rootDir, "screenshots"), join(outDir, "screenshots"));
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
