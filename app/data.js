// Data Statistik Indonesia — angka resmi yang diriset dari publikasi BPS,
// Bank Indonesia, dan Kemendagri. Setiap angka di bawah ini membawa sumber
// dan tahunnya di SOURCES; situs menampilkan sumber itu di tiap halaman.
// Diakses dan dicatat 28 November 2026. Tidak ada angka karangan.
export const SOURCES = [
  { id: "bps-supas2025", label: "BPS — Hasil SUPAS 2025 (BRS No. 51/05/Th. XXIX, 5 Mei 2026)", note: "Penduduk 284,67 juta jiwa; laju tumbuh 1,08%/tahun; TFR 2,13; rasio ketergantungan 45,05." },
  { id: "bps-stat2026", label: "BPS — Statistik Indonesia 2026", note: "Penduduk per provinsi 2025 dan kepadatan penduduk per provinsi." },
  { id: "bps-pdb2025", label: "BPS — Pertumbuhan Ekonomi 2025 (rilis 5 Februari 2026)", note: "Ekonomi tumbuh 5,11% (c-to-c); PDB ADHB Rp23.821,1 triliun; PDB per kapita Rp83,7 juta (US$5.083,4); konsumsi rumah tangga 53,8% PDB." },
  { id: "bps-ipm2025", label: "BPS — Indeks Pembangunan Manusia 2025 (rilis 5 November 2025)", note: "IPM 75,90; umur harapan hidup 74,47 tahun; harapan lama sekolah 13,30 tahun; rata-rata lama sekolah 9,07 tahun; pengeluaran riil per kapita Rp12,80 juta/tahun." },
  { id: "bps-kemis2025", label: "BPS — Profil Kemiskinan September 2025 (rilis Februari 2026)", note: "Penduduk miskin 8,25% (23,36 juta jiwa), turun dari 8,57% pada September 2024 dan 9,03% pada Maret 2024." },
  { id: "bps-tpt2025", label: "BPS — Keadaan Ketenagakerjaan November 2025 (rilis Februari 2026)", note: "TPT 4,74% (7,35 juta penganggur); Agustus 2025 4,85%; Agustus 2024 4,91%; TPAK 70,95%." },
  { id: "bps-dagang2025", label: "BPS — Neraca Perdagangan 2025 (rilis 2 Februari 2026)", note: "Ekspor US$282,91 miliar (+6,15%); impor US$241,86 miliar (+2,83%); surplus US$41,05 miliar, bulan surplus ke-68 beruntun sejak Mei 2020." },
  { id: "bi-inflasi", label: "Bank Indonesia — Tabel Target Inflasi (diakses 28 Nov 2026)", note: "Inflasi IHK Desember-ke-Desember: 2020 1,68%; 2021 1,87%; 2022 5,51%; 2023 2,61%; 2024 1,57%; 2025 2,92%." },
  { id: "bps-gini2025", label: "BPS — Ketimpangan September 2025 (rilis Februari 2026)", note: "Gini ratio nasional 0,363, turun dari 0,375 pada Maret 2025." },
  { id: "kemendagri-dkb", label: "Kemendagri Ditjen Dukcapil — Data Kependudukan Bersih Semester II 2025", note: "Tiga provinsi terbesar: Jawa Barat 52,2 juta; Jawa Timur 42,2 juta; Jawa Tengah 38,6 juta (basis administrasi Dukcapil, berbeda basis dengan SUPAS BPS)." },
  { id: "wb-wdi2024", label: "Bank Dunia — World Development Indicators 2024 (diakses 28 Nov 2026)", note: "Penduduk, PDB, PDB per kapita, inflasi IHK tahunan, dan pengangguran (estimasi ILO) 2024 untuk enam negara pembanding." },
  { id: "wb-le2023", label: "Bank Dunia — Umur harapan hidup saat lahir 2023 (WDI, diakses 28 Nov 2026)", note: "Umur harapan hidup 2023: Swiss 84,1; Prancis 82,9; Belanda 81,9; Inggris 81,2; Amerika Serikat 78,4; Indonesia 71,2 tahun." },
  { id: "undp-hdr2025", label: "UNDP — Human Development Report 2025, Tabel 1 (IPM 2023)", note: "IPM 2023: Swiss 0,970 (peringkat 2 dunia); Belanda 0,955 (8); Inggris 0,946 (13); Amerika Serikat 0,938 (17); Prancis 0,920 (26); Indonesia 0,728 (113)." },
];

// Enam negara pembanding — bagian penutup "Indonesia vs Dunia".
// Semua angka dari Bank Dunia (WDI 2024) dan UNDP (IPM 2023), kecuali
// catatan kaki yang menyebut BPS. Angka Indonesia di sini memakai basis
// Bank Dunia 2024 agar sebanding antarnegara; angka utama situs (SUPAS
// 2025, inflasi 2,92%, TPT 4,74%) memakai BPS 2025 dan sedikit berbeda
// karena tahun dan metode yang berbeda — lihat catatan di halaman.
export const COUNTRIES = [
  { code: "CH", name: "Swiss", flag: "🇨🇭", capital: "Bern", pop: 9.01, popLabel: "9,01 jt", gdp: "US$970 miliar", gdpCap: 107702, inflation: 1.1, unemployment: 4.3, hdi: 0.970, hdiRank: 2, lifeExp: 84.1, tagline: "PDB per kapita tertinggi di antara enam negara — 22 kali Indonesia." },
  { code: "ID", name: "Indonesia", flag: "🇮🇩", capital: "Jakarta", pop: 283.49, popLabel: "283,49 jt", gdp: "US$1,40 triliun", gdpCap: 4925, inflation: 2.2, unemployment: 3.3, hdi: 0.728, hdiRank: 113, lifeExp: 71.2, tagline: "Penduduk terbanyak ke-4 di dunia, tapi PDB per kapita terendah di antara enam negara." },
  { code: "US", name: "Amerika Serikat", flag: "🇺🇸", capital: "Washington, D.C.", pop: 340.11, popLabel: "340,11 jt", gdp: "US$29,3 triliun", gdpCap: 86170, inflation: 3.0, unemployment: 4.0, hdi: 0.938, hdiRank: 17, lifeExp: 78.4, tagline: "Ekonomi terbesar di dunia — PDB-nya 21 kali Indonesia." },
  { code: "NL", name: "Belanda", flag: "🇳🇱", capital: "Amsterdam", pop: 17.99, popLabel: "17,99 jt", gdp: "US$1,21 triliun", gdpCap: 67465, inflation: 3.4, unemployment: 3.7, hdi: 0.955, hdiRank: 8, lifeExp: 81.9, tagline: "Negara kecil yang ekonominya hampir sebesar Indonesia." },
  { code: "FR", name: "Prancis", flag: "🇫🇷", capital: "Paris", pop: 68.55, popLabel: "68,55 jt", gdp: "US$3,16 triliun", gdpCap: 46103, inflation: 2.0, unemployment: 7.4, hdi: 0.920, hdiRank: 26, lifeExp: 82.9, tagline: "Pengangguran tertinggi di antara enam negara (7,4%)." },
  { code: "GB", name: "Inggris", flag: "🇬🇧", capital: "London", pop: 69.23, popLabel: "69,23 jt", gdp: "US$3,67 triliun", gdpCap: 53341, inflation: 3.3, unemployment: 4.4, hdi: 0.946, hdiRank: 13, lifeExp: 81.2, tagline: "IPM tertinggi ketiga di antara enam negara (0,946)." },
];

export const NATIONAL = {
  country: "Indonesia",
  motto: "Bhinneka Tunggal Ika",
  capital: "Jakarta (Ibu Kota Nusantara dalam pembangunan)",
  provinces: 38,
  regenciesCities: 514,
  islands: 17380,
  landAreaKm2: 1904569,
  population2025: 284667253,
  populationLabel: "284,67 juta jiwa",
  populationSource: "bps-supas2025",
  growthRate: 1.08,
  tfr: 2.13,
  dependencyRatio: 45.05,
  density: 150,
};

// Seri tahunan nasional. Inflasi = IHK Desember-ke-Desember (BPS/BI).
// PDB nominal dalam triliun rupiah (ADHB). Ekspor/impor dalam miliar US$.
export const YEARLY = [
  { year: 2020, pop: 270.20, gdpGrowth: -2.07, gdpNominal: 15434.2, inflation: 1.68, ipm: 72.81, povertyMar: null, poverty: 9.78, tptAug: 7.07, exports: 163.19, imports: 141.57 },
  { year: 2021, pop: 273.52, gdpGrowth: 3.70, gdpNominal: 16976.7, inflation: 1.87, ipm: 73.16, povertyMar: 10.14, poverty: 9.71, tptAug: 6.49, exports: 231.61, imports: 196.19 },
  { year: 2022, pop: 275.77, gdpGrowth: 5.31, gdpNominal: 19588.4, inflation: 5.51, ipm: 73.77, povertyMar: 9.54, poverty: 9.57, tptAug: 5.86, exports: 291.90, imports: 237.45 },
  { year: 2023, pop: 278.69, gdpGrowth: 5.05, gdpNominal: 20892.4, inflation: 2.61, ipm: 74.39, povertyMar: 9.36, poverty: 9.36, tptAug: 5.32, exports: 258.82, imports: 221.89 },
  { year: 2024, pop: 281.60, gdpGrowth: 5.03, gdpNominal: 22139.0, inflation: 1.57, ipm: 75.02, povertyMar: 9.03, poverty: 8.57, tptAug: 4.91, exports: 266.53, imports: 235.20 },
  { year: 2025, pop: 284.67, gdpGrowth: 5.11, gdpNominal: 23821.1, inflation: 2.92, ipm: 75.90, povertyMar: 8.47, poverty: 8.25, tptAug: 4.85, exports: 282.91, imports: 241.86 },
];

export const HEADLINE_2025 = [
  { key: "pop", value: "284,67 jt", label: "Penduduk", sub: "SUPAS 2025 · BPS", detail: "Tumbuh 1,08% per tahun; 55,6% tinggal di Jawa." },
  { key: "gdp", value: "Rp23.821 T", label: "PDB 2025", sub: "Harga berlaku · BPS", detail: "Tumbuh 5,11%; per kapita Rp83,7 jt (US$5.083,4)." },
  { key: "inflation", value: "2,92%", label: "Inflasi 2025", sub: "IHK Des-ke-Des · BPS/BI", detail: "Dalam sasaran 2,5% ± 1%; 2024 sebesar 1,57%." },
  { key: "tpt", value: "4,74%", label: "Pengangguran", sub: "TPT Nov 2025 · BPS", detail: "7,35 juta orang menganggur; TPAK 70,95%." },
  { key: "poverty", value: "8,25%", label: "Kemiskinan", sub: "Sep 2025 · BPS", detail: "23,36 juta jiwa; terendah dalam sejarah seri BPS." },
  { key: "ipm", value: "75,90", label: "IPM 2025", sub: "Kategori Tinggi · BPS", detail: "Umur harapan hidup 74,47 tahun; naik 0,88 poin." },
  { key: "trade", value: "US$41,05 M", label: "Surplus Dagang", sub: "2025 · BPS", detail: "Ekspor US$282,91 M; impor US$241,86 M." },
  { key: "gini", value: "0,363", label: "Gini Ratio", sub: "Sep 2025 · BPS", detail: "Membaik dari 0,375 pada Maret 2025." },
];

// Generasi menurut SUPAS 2025 (BPS). Jumlah dalam juta jiwa.
export const GENERATIONS = [
  { name: "Pasca-Gen Z", born: "2013 ke atas", age: "0–12 th", pop: 55.93, share: 19.6 },
  { name: "Gen Z", born: "1997–2012", age: "13–28 th", pop: 70.98, share: 24.9 },
  { name: "Milenial", born: "1981–1996", age: "29–44 th", pop: 69.30, share: 24.3 },
  { name: "Gen X", born: "1965–1980", age: "45–60 th", pop: 56.08, share: 19.7 },
  { name: "Baby Boomer", born: "1946–1964", age: "61–79 th", pop: 29.35, share: 10.3 },
  { name: "Pra-Boomer", born: "1945 ke bawah", age: "80+ th", pop: 3.04, share: 1.1 },
];

// 38 provinsi. Penduduk = SUPAS 2025 (jiwa, BPS, via Statistik Indonesia 2026).
// IPM = IPM 2025 per provinsi (BPS, rilis 5 Nov 2025). Kepadatan = jiwa/km2 (BPS).
// Pulau: Jawa, Sumatera, Kalimantan, Sulawesi, Bali-Nusa Tenggara, Maluku, Papua.
export const PROVINCES = [
  { slug: "aceh", name: "Aceh", island: "Sumatera", capital: "Banda Aceh", pop: 5631760, ipm: 76.23, density: 99, note: "Serambi Mekkah; ekonomi ditopang pertanian dan migas." },
  { slug: "sumatera-utara", name: "Sumatera Utara", island: "Sumatera", capital: "Medan", pop: 15801821, ipm: 76.47, density: 218, note: "Provinsi terbesar di Sumatera; pusat sawit dan karet." },
  { slug: "sumatera-barat", name: "Sumatera Barat", island: "Sumatera", capital: "Padang", pop: 5920701, ipm: 77.27, density: 140, note: "IPM tertinggi ke-6 nasional; pariwisata dan pertanian." },
  { slug: "riau", name: "Riau", island: "Sumatera", capital: "Pekanbaru", pop: 6817892, ipm: 76.31, density: 76, note: "Penghasil migas dan sawit terbesar di Sumatera." },
  { slug: "jambi", name: "Jambi", island: "Sumatera", capital: "Jambi", pop: 3772062, ipm: 75.13, density: 77, note: "Sawit, karet, dan batu bara." },
  { slug: "sumatera-selatan", name: "Sumatera Selatan", island: "Sumatera", capital: "Palembang", pop: 8935870, ipm: 74.76, density: 103, note: "Batu bara dan migas; kota tertua di Indonesia." },
  { slug: "bengkulu", name: "Bengkulu", island: "Sumatera", capital: "Bengkulu", pop: 2140142, ipm: 75.68, density: 106, note: "Provinsi terkecil kedua di Sumatera." },
  { slug: "lampung", name: "Lampung", island: "Sumatera", capital: "Bandar Lampung", pop: 9531282, ipm: 73.98, density: 284, note: "Gerbang Sumatera; kopi robusta dan lada." },
  { slug: "kep-bangka-belitung", name: "Kep. Bangka Belitung", island: "Sumatera", capital: "Pangkal Pinang", pop: 1552391, ipm: 75.26, density: 93, note: "Timah dan pariwisata pantai." },
  { slug: "kepulauan-riau", name: "Kepulauan Riau", island: "Sumatera", capital: "Tanjung Pinang", pop: 2215913, ipm: 80.53, density: 268, note: "IPM tertinggi ke-3 nasional; industri dan pariwisata Batam." },
  { slug: "dki-jakarta", name: "DKI Jakarta", island: "Jawa", capital: "Jakarta", pop: 10724334, ipm: 85.05, density: 16155, note: "IPM tertinggi nasional; pusat pemerintahan dan keuangan." },
  { slug: "jawa-barat", name: "Jawa Barat", island: "Jawa", capital: "Bandung", pop: 50942801, ipm: 75.90, density: 1370, note: "Provinsi terpadat penduduknya: 17,9% penduduk Indonesia." },
  { slug: "jawa-tengah", name: "Jawa Tengah", island: "Jawa", capital: "Semarang", pop: 38261423, ipm: 74.77, density: 1113, note: "Provinsi terpadat ke-3; industri dan pertanian padi." },
  { slug: "di-yogyakarta", name: "DI Yogyakarta", island: "Jawa", capital: "Yogyakarta", pop: 3783309, ipm: 82.48, density: 1193, note: "IPM tertinggi ke-2 nasional; kota pelajar." },
  { slug: "jawa-timur", name: "Jawa Timur", island: "Jawa", capital: "Surabaya", pop: 42111119, ipm: 76.13, density: 876, note: "Provinsi terpadat ke-2; industri pengolahan terbesar." },
  { slug: "banten", name: "Banten", island: "Jawa", capital: "Serang", pop: 12582516, ipm: 77.25, density: 1345, note: "Kawasan industri Cilegon dan penyangga Jakarta." },
  { slug: "bali", name: "Bali", island: "Bali-Nusa Tenggara", capital: "Denpasar", pop: 4463510, ipm: 79.37, density: 798, note: "IPM tertinggi ke-5 nasional; pariwisata dunia." },
  { slug: "nusa-tenggara-barat", name: "Nusa Tenggara Barat", island: "Bali-Nusa Tenggara", capital: "Mataram", pop: 5738081, ipm: 73.97, density: 291, note: "Lombok dan Sumbawa; pariwisata Mandalika." },
  { slug: "nusa-tenggara-timur", name: "Nusa Tenggara Timur", island: "Bali-Nusa Tenggara", capital: "Kupang", pop: 5749684, ipm: 69.89, density: 124, note: "Kepulauan terbanyak; pariwisata Labuan Bajo." },
  { slug: "kalimantan-barat", name: "Kalimantan Barat", island: "Kalimantan", capital: "Pontianak", pop: 5771745, ipm: 72.09, density: 39, note: "Dilintasi garis khatulistiwa; sawit dan bauksit." },
  { slug: "kalimantan-tengah", name: "Kalimantan Tengah", island: "Kalimantan", capital: "Palangka Raya", pop: 2847856, ipm: 74.86, density: 19, note: "Provinsi terluas ke-2; hutan dan sawit." },
  { slug: "kalimantan-selatan", name: "Kalimantan Selatan", island: "Kalimantan", capital: "Banjarbaru", pop: 4327375, ipm: 76.10, density: 116, note: "Batu bara dan intan Martapura." },
  { slug: "kalimantan-timur", name: "Kalimantan Timur", island: "Kalimantan", capital: "Samarinda", pop: 4050637, ipm: 79.39, density: 34, note: "IPM tertinggi ke-4 nasional; lokasi Ibu Kota Nusantara." },
  { slug: "kalimantan-utara", name: "Kalimantan Utara", island: "Kalimantan", capital: "Tanjung Selor", pop: 750146, ipm: 74.04, density: 11, note: "Provinsi termuda di Kalimantan; Kawasan Industri Hijau." },
  { slug: "sulawesi-utara", name: "Sulawesi Utara", island: "Sulawesi", capital: "Manado", pop: 2723020, ipm: 76.32, density: 188, note: "Pariwisata Bunaken; perikanan dan kopra." },
  { slug: "sulawesi-tengah", name: "Sulawesi Tengah", island: "Sulawesi", capital: "Palu", pop: 3158895, ipm: 72.82, density: 51, note: "Nikel Morowali; pertumbuhan ekonomi tertinggi 2024." },
  { slug: "sulawesi-selatan", name: "Sulawesi Selatan", island: "Sulawesi", capital: "Makassar", pop: 9571273, ipm: 75.92, density: 211, note: "Gerbang Indonesia Timur; pertanian dan perikanan." },
  { slug: "sulawesi-tenggara", name: "Sulawesi Tenggara", island: "Sulawesi", capital: "Kendari", pop: 2840318, ipm: 74.25, density: 78, note: "Nikel dan aspal Buton." },
  { slug: "gorontalo", name: "Gorontalo", island: "Sulawesi", capital: "Gorontalo", pop: 1243416, ipm: 72.62, density: 103, note: "Jagung dan perikanan Teluk Tomini." },
  { slug: "sulawesi-barat", name: "Sulawesi Barat", island: "Sulawesi", capital: "Mamuju", pop: 1527159, ipm: 71.16, density: 92, note: "Kakao dan perikanan; provinsi termuda di Sulawesi." },
  { slug: "maluku", name: "Maluku", island: "Maluku", capital: "Ambon", pop: 1972606, ipm: 74.09, density: 43, note: "Kepulauan rempah; perikanan laut dalam." },
  { slug: "maluku-utara", name: "Maluku Utara", island: "Maluku", capital: "Sofifi", pop: 1375306, ipm: 72.52, density: 42, note: "Nikel Halmahera; rempah dan perikanan." },
  { slug: "papua-barat", name: "Papua Barat", island: "Papua", capital: "Manokwari", pop: 588374, ipm: 68.48, density: 10, note: "Gas alam Tangguh; pariwisata Raja Ampat di tetangga." },
  { slug: "papua-barat-daya", name: "Papua Barat Daya", island: "Papua", capital: "Sorong", pop: 637189, ipm: 70.55, density: 16, note: "Gerbang Raja Ampat; migas dan perikanan." },
  { slug: "papua", name: "Papua", island: "Papua", capital: "Jayapura", pop: 1074761, ipm: 74.69, density: 13, note: "Ibu kota provinsi Jayapura; tambang dan kehutanan." },
  { slug: "papua-selatan", name: "Papua Selatan", island: "Papua", capital: "Merauke", pop: 550308, ipm: 69.54, density: 5, note: "Provinsi paling sedikit penduduknya; lumbung pangan Merauke." },
  { slug: "papua-tengah", name: "Papua Tengah", island: "Papua", capital: "Nabire", pop: 1493906, ipm: 60.64, density: 24, note: "Tambang Grasberg di Mimika; pegunungan tengah." },
  { slug: "papua-pegunungan", name: "Papua Pegunungan", island: "Papua", capital: "Wamena", pop: 1486352, ipm: 54.91, density: 29, note: "IPM terendah nasional; Lembah Baliem dan budaya Dani." },
];

export function provinceBySlug(slug) {
  return PROVINCES.find((p) => p.slug === slug) || null;
}

export function islandTotals() {
  const order = ["Jawa", "Sumatera", "Sulawesi", "Kalimantan", "Bali-Nusa Tenggara", "Maluku", "Papua"];
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return order.map((island) => {
    const pop = PROVINCES.filter((p) => p.island === island).reduce((s, p) => s + p.pop, 0);
    return { island, pop, share: (pop / total) * 100, count: PROVINCES.filter((p) => p.island === island).length };
  });
}

export function formatId(n) {
  return new Intl.NumberFormat("id-ID").format(n);
}

export function formatJuta(n) {
  return (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
}

export function pct(n, d) {
  return ((n / d) * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + "%";
}

export function sourceById(id) {
  return SOURCES.find((s) => s.id === id) || null;
}
