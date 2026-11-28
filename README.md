# Statistik Indonesia

Situs statistik nasional Indonesia yang berjalan sepenuhnya offline dari file
statis: penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, perdagangan,
dan data 38 provinsi — semua angka resmi dari BPS, Bank Indonesia, dan
Kemendagri, lengkap dengan sumber dan tahun di tiap halaman.

## Halaman

- **Ringkasan** — delapan angka kunci 2025, tren PDB, penduduk per pulau.
- **Demografi** — penduduk SUPAS 2025 (284,67 juta jiwa), generasi, kepadatan.
- **Ekonomi** — PDB, inflasi, IPM, kemiskinan, pengangguran, perdagangan; pemilih tahun 2020–2025.
- **Provinsi** — tabel 38 provinsi yang bisa dicari, difilter per pulau, dan diurutkan; halaman detail per provinsi.
- **Bandingkan** — bandingkan hingga tiga provinsi berdampingan (penduduk, kepadatan, IPM).
- **Metodologi & Sumber** — daftar sumber resmi, definisi istilah, dan penjelasan dua basis data penduduk.

## Menjalankan

Buka `app/index.html` lewat server statis apa pun, misal:

```sh
python3 -m http.server 8080 --directory app
```

lalu buka http://localhost:8080. Tidak ada build step dan tidak ada permintaan
jaringan saat situs dibuka; semua grafik digambar di `<canvas>` dari `app/data.js`.

## Menyerahkan (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke folder output dan menulis
`dossier.json` dengan pustaka `vendor/makefun-frontend.ts`.

## Lisensi

MIT — lihat `LICENSE`.
