// Apakah semua air sama? — satu baris jawaban (Bahasa Indonesia).
// Program ini menulis satu baris jawaban ke /output/entry.txt.
// Nol dependensi, hanya pustaka standar Node.js.
//
// Langkah 1 — Tentukan jawaban.
//   Jawabannya: tidak, semua air tidak sama. Rumus kimianya sama (H2O),
//   tetapi harganya berbeda karena ceritanya berbeda: air keran gratis,
//   air botol sepuluh ribu, air mata tak ternilai. Lucu, tajam, dan
//   langsung ke intinya: yang membedakan air adalah apa yang ia bawa.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ANSWER =
  "Tidak: air keran gratis, air botol sepuluh ribu, air mata tak ternilai \u2014 sama-sama H\u2082O, beda harga karena beda cerita.";

// Langkah 2 — Validasi jawaban sebelum ditulis.
//   Aturan gerbang: teks UTF-8, 1 sampai 140 karakter, satu baris,
//   bukan hanya spasi. Hitung karakter (bukan byte) agar huruf seperti
//   ₂ dihitung satu karakter.
const chars = [...ANSWER];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`Jawaban harus 1-140 karakter, ini ${chars.length}.`);
}
if (ANSWER.includes("\n") || ANSWER.includes("\r")) {
  throw new Error("Jawaban harus satu baris.");
}
if (ANSWER.trim().length === 0) {
  throw new Error("Jawaban tidak boleh hanya spasi.");
}

// Langkah 3 — Siapkan direktori output.
//   Buat /output bila belum ada (rekursif). Tidak pernah menghapus
//   direktori output itu sendiri atau isinya yang lain.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Langkah 4 — Tulis jawaban ke entry.txt.
//   Tulis tepat satu baris, tanpa baris baru di akhir, agar jumlah
//   karakter yang dinilai sama persis dengan yang divalidasi.
writeFileSync(outPath, ANSWER, "utf8");

// Langkah 5 — Verifikasi ulang hasil tulisan.
//   Baca kembali berkasnya dan bandingkan byte demi byte dengan jawaban,
//   lalu laporkan panjang karakter dan byte-nya. Bila tidak sama persis,
//   gagal dengan jelas, bukan diam-diam lolos.
const back = readFileSync(outPath, "utf8");
if (back !== ANSWER) {
  throw new Error("Isi entry.txt tidak sama dengan jawaban.");
}
console.log(`Ditulis ${outPath}: ${chars.length} karakter, ${Buffer.byteLength(back, "utf8")} byte.`);
console.log(back);
