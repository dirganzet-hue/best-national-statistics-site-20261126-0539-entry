// app.js — router hash dan semua halaman Statistik Indonesia.
// Halaman: Ringkasan, Demografi, Ekonomi, Provinsi (+ detail), Bandingkan,
// Metodologi & Sumber. Semua angka berasal dari data.js (riset BPS/BI/Kemendagri).
import { NATIONAL, YEARLY, HEADLINE_2025, GENERATIONS, PROVINCES, SOURCES, COUNTRIES, provinceBySlug, islandTotals, formatId, formatJuta, pct, sourceById } from "./data.js";
import { drawLineChart, drawBarChart, drawGenBars, drawCompareBars } from "./charts.js";

const view = document.getElementById("view");
const nav = document.getElementById("nav");
const TOTAL_POP = PROVINCES.reduce((s, p) => s + p.pop, 0);

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fmt2(v) {
  return v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function srcNote(id) {
  const s = sourceById(id);
  return s ? `<p class="chart-note">Sumber: ${esc(s.label)} — ${esc(s.note)}</p>` : "";
}
function setActive(route) {
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
}
function card(h) {
  return `<div class="card"><div class="big">${h.value}</div><div class="cap">${h.label}</div><div class="sub">${h.detail}</div><div class="src">Sumber: ${h.sub}</div></div>`;
}
function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
    <strong>Statistik Indonesia</strong> — situs statistik nasional yang disusun dari publikasi resmi.
    Semua angka di situs ini memakai sumber yang tercantum di tiap halaman; tidak ada angka estimasi
    tanpa label. Situs ini berjalan sepenuhnya offline dari file-nya sendiri, tanpa mengambil data
    dari internet saat dibuka.
    <ul>
      <li>BPS — SUPAS 2025, Statistik Indonesia 2026, rilis PDB, IPM, kemiskinan, ketenagakerjaan, dan perdagangan 2025–2026.</li>
      <li>Bank Indonesia — tabel target inflasi (IHK Desember-ke-Desember).</li>
      <li>Kemendagri Ditjen Dukcapil — Data Kependudukan Bersih Semester II 2025.</li>
      <li>Bank Dunia — World Development Indicators 2024 (bagian penutup "Indonesia vs Dunia": penduduk, PDB, PDB per kapita, inflasi, pengangguran ILO, umur harapan hidup 2023); UNDP — Human Development Report 2025 (IPM 2023).</li>
    </ul>
    <a href="#/metodologi">Lihat Metodologi &amp; Sumber selengkapnya →</a>`;
}

// ---------- Ringkasan ----------
function renderOverview() {
  setActive("");
  const top3 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 3);
  const topIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).slice(0, 3);
  const islands = islandTotals();
  view.innerHTML = `
    <p class="kicker">Ringkasan · Indonesia</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Negara kepulauan terbesar di dunia: ${formatId(NATIONAL.islands)} pulau,
    ${NATIONAL.provinces} provinsi, dan ${NATIONAL.populationLabel} penduduk pada 2025.
    Delapan angka kunci di bawah ini adalah potret terbaru dari rilis resmi BPS.</p>
    <div class="grid cards">${HEADLINE_2025.map(card).join("")}</div>

    <h2>Pertumbuhan ekonomi 2020–2025</h2>
    <div class="card"><canvas class="chart" id="ch-growth" aria-label="Grafik pertumbuhan ekonomi"></canvas>
      <p class="chart-note">Pertumbuhan PDB riil tahunan (%, y-on-y). 2020 terkontraksi −2,07% karena pandemi,
      lalu pulih dan stabil di sekitar 5% pada 2022–2025.</p>${srcNote("bps-pdb2025")}</div>

    <h2>Di mana penduduk tinggal</h2>
    <div class="grid cards two">
      <div class="card"><canvas class="chart" id="ch-island" aria-label="Grafik penduduk per pulau"></canvas>
        <p class="chart-note">Pangsa penduduk per gugus pulau, dihitung dari penduduk 38 provinsi (SUPAS 2025).</p>${srcNote("bps-supas2025")}</div>
      <div class="card">
        <h3 style="margin-top:0">Tiga provinsi terbesar</h3>
        ${top3.map((p, i) => `<div class="stat-row"><span><span class="rank-chip">${i + 1}</span> <a href="#/provinsi/${p.slug}">${esc(p.name)}</a></span><b>${formatId(p.pop)} jiwa (${pct(p.pop, TOTAL_POP)})</b></div>`).join("")}
        <h3>IPM tertinggi</h3>
        ${topIpm.map((p, i) => `<div class="stat-row"><span><span class="rank-chip">${i + 1}</span> <a href="#/provinsi/${p.slug}">${esc(p.name)}</a></span><b>${fmt2(p.ipm)}</b></div>`).join("")}
        <p class="chart-note">IPM nasional 2025: 75,90 (kategori Tinggi). Terendah: Papua Pegunungan 54,91.</p>
      </div>
    </div>
    <div class="callout teal"><strong>Baca dulu:</strong> angka di situs ini memakai dua basis sensus yang
    berbeda — SUPAS 2025 BPS (284,67 juta jiwa) untuk tabel provinsi, dan Data Kependudukan Bersih
    Kemendagri (288,3 juta jiwa) yang berbasis administrasi. Keduanya dicantumkan sumbernya agar
    tidak tercampur. <a href="#/metodologi">Penjelasan lengkap →</a></div>
    ${renderWorldSection()}`;
  drawLineChart(document.getElementById("ch-growth"),
    YEARLY.map((y) => ({ label: y.year, value: y.gdpGrowth })),
    { height: 240, format: (v) => fmt2(v) + "%", color: "#0e7a6d" });
  drawBarChart(document.getElementById("ch-island"),
    islands.map((i) => ({ label: i.island, value: Math.round(i.share * 10) / 10 })),
    { height: 260, labelWidth: 140, format: (v) => fmt2(v) + "%" });
  drawBarChart(document.getElementById("ch-gdpcap"),
    [...COUNTRIES].sort((a, b) => b.gdpCap - a.gdpCap).map((c) => ({
      label: c.name, value: c.gdpCap,
      color: c.code === "ID" ? "#b3261e" : c.code === "CH" ? "#d9a441" : c.code === "US" ? "#1f5fa8" : c.code === "NL" ? "#0e7a6d" : c.code === "FR" ? "#7a5fb0" : "#c06a3a",
    })),
    { height: 220, labelWidth: 120, format: (v) => "US$" + v.toLocaleString("id-ID") });
}

// ---------- Penutup: Indonesia vs Dunia ----------
function renderWorldSection() {
  const num1 = (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const cards = COUNTRIES.map((c) => `
      <div class="card country${c.code === "ID" ? " host" : ""}">
        <div class="country-flag">${c.flag}</div>
        <div class="cap" style="font-size:17px">${esc(c.name)}</div>
        ${c.code === "ID" ? `<span class="badge red">Tuan rumah</span>` : `<span class="badge">Peringkat IPM dunia #${c.hdiRank}</span>`}
        <div class="big" style="margin-top:8px">US$${c.gdpCap.toLocaleString("id-ID")}</div>
        <div class="cap">PDB per kapita 2024</div>
        <div class="sub">${esc(c.tagline)}</div>
        <div class="src">Ibu kota: ${esc(c.capital)} · Penduduk ${c.popLabel} · IPM ${c.hdi.toFixed(3).replace(".", ",")}</div>
      </div>`).join("");
  const rows = [
    { label: "Penduduk 2024", val: (c) => c.popLabel },
    { label: "PDB 2024", val: (c) => c.gdp },
    { label: "PDB per kapita 2024", val: (c) => "US$" + c.gdpCap.toLocaleString("id-ID") },
    { label: "Inflasi 2024", val: (c) => num1(c.inflation) + "%" },
    { label: "Pengangguran 2024 (ILO)", val: (c) => num1(c.unemployment) + "%" },
    { label: "IPM 2023", val: (c) => c.hdi.toFixed(3).replace(".", ",") + " (#" + c.hdiRank + ")" },
    { label: "Umur harapan hidup 2023", val: (c) => num1(c.lifeExp) + " th" },
  ];
  const thead = `<tr><th>Indikator</th>${COUNTRIES.map((c) => `<th class="${c.code === "ID" ? "hl" : ""}">${c.flag} ${esc(c.name)}</th>`).join("")}</tr>`;
  const tbody = rows.map((r) => `<tr><td><strong>${esc(r.label)}</strong></td>${COUNTRIES.map((c) => `<td class="${c.code === "ID" ? "hl" : ""}">${r.val(c)}</td>`).join("")}</tr>`).join("");
  return `
    <section class="world" id="dunia">
      <p class="kicker">Penutup · Indonesia vs Dunia</p>
      <h2>Indonesia di antara enam negara</h2>
      <p class="lede">Situs ini bercerita tentang Indonesia — tapi seberapa besar sebenarnya Indonesia kalau
      dibandingkan dengan Swiss, Amerika Serikat, Belanda, Prancis, dan Inggris? Enam negara ini
      memakai indikator yang sama, tahun yang sama, dan sumber yang sama, jadi perbandingannya seimbang.</p>
      <div class="grid cards three">${cards}</div>
      <h2>PDB per kapita 2024</h2>
      <div class="card"><canvas class="chart" id="ch-gdpcap" aria-label="Grafik batang PDB per kapita 2024 enam negara"></canvas>
        <p class="chart-note">PDB per kapita Swiss (US$107.702) hampir 22 kali Indonesia (US$4.925) —
        jarak terbesar di antara enam negara ini.</p>${srcNote("wb-wdi2024")}</div>
      <h2>Perbandingan lengkap</h2>
      <div class="table-wrap"><table class="data world-table">
        <thead>${thead}</thead>
        <tbody>${tbody}</tbody>
      </table></div>
      <p class="chart-note">Kolom Indonesia diberi warna agar mudah ditemukan. Semua angka memakai basis yang
      sama (Bank Dunia 2024 / UNDP 2023) — bukan angka utama situs yang memakai BPS 2025.</p>
      <div class="callout"><strong>Yang terlihat:</strong>
        <ul>
          <li><strong>Indonesia penduduknya besar, ekonominya per orang masih kecil.</strong> Dengan 283,49 juta
          penduduk (terbanyak ke-4 di dunia), PDB per kapita Indonesia US$4.925 — terendah di antara enam
          negara, 22 kali di bawah Swiss.</li>
          <li><strong>Swiss memimpin kualitas hidup.</strong> IPM 0,970 (peringkat 2 dunia) dan umur harapan
          hidup 84,1 tahun — tertinggi di antara enam negara.</li>
          <li><strong>Indonesia paling rendah penganggurannya, tapi IPM-nya paling rendah.</strong> Pengangguran
          (estimasi ILO) Indonesia 3,3% — terendah di antara enam negara — tapi IPM 0,728 (peringkat 113)
          dan umur harapan hidup 71,2 tahun juga terendah.</li>
          <li><strong>Prancis penganggurannya tertinggi</strong> (7,4%), dan Amerika Serikat tetap ekonomi
          terbesar (PDB US$29,3 triliun, 21 kali Indonesia).</li>
        </ul>
      </div>
      ${srcNote("undp-hdr2025")}
      ${srcNote("wb-le2023")}
      <p class="chart-note"><strong>Catatan angka Indonesia:</strong> angka utama situs ini memakai BPS 2025
      (penduduk SUPAS 284,67 juta; inflasi 2,92%; TPT 4,74%), sedangkan tabel di atas memakai Bank Dunia 2024
      (penduduk 283,49 juta; inflasi 2,2%; pengangguran ILO 3,3%) agar sebanding dengan lima negara lain.
      Perbedaan ini wajar — tahun dan metodenya berbeda.</p>
    </section>`;
}

// ---------- Demografi ----------
function renderDemografi() {
  setActive("demografi");
  view.innerHTML = `
    <p class="kicker">Demografi</p>
    <h1>Penduduk Indonesia: 284,67 juta jiwa</h1>
    <p class="lede">Hasil Survei Penduduk Antar Sensus (SUPAS) 2025: penduduk tumbuh 1,08% per tahun,
    melambat dari 1,10% pada Sensus 2020. Setiap 100 penduduk usia produktif menanggung
    45 penduduk usia nonproduktif (rasio ketergantungan 45,05).</p>
    <div class="grid cards">
      <div class="card"><div class="big">284,67 <small>jt</small></div><div class="cap">Penduduk 2025</div><div class="sub">Naik dari 270,20 jt (2020) dan 237,64 jt (2010).</div><div class="src">Sumber: BPS, SUPAS 2025</div></div>
      <div class="card"><div class="big">2,13</div><div class="cap">Angka kelahiran total (TFR)</div><div class="sub">Mendekati ambang pengganti 2,1; turun dari 2,18 pada 2020.</div><div class="src">Sumber: BPS, SUPAS 2025</div></div>
      <div class="card"><div class="big">45,05</div><div class="cap">Rasio ketergantungan</div><div class="sub">100 penduduk produktif menanggung 45 nonproduktif.</div><div class="src">Sumber: BPS, SUPAS 2025</div></div>
      <div class="card"><div class="big">150</div><div class="cap">Jiwa per km²</div><div class="sub">Kepadatan nasional; Jakarta 16.155, Papua Selatan 5.</div><div class="src">Sumber: BPS, Statistik Indonesia 2026</div></div>
    </div>
    <h2>Pertumbuhan penduduk 2010–2025</h2>
    <div class="card"><canvas class="chart" id="ch-pop" aria-label="Grafik jumlah penduduk"></canvas>
      ${srcNote("bps-supas2025")}</div>
    <h2>Generasi: siapa yang paling banyak?</h2>
    <div class="card"><canvas class="chart" id="ch-gen" aria-label="Grafik generasi penduduk"></canvas>
      <p class="chart-note">Gen Z adalah kelompok terbesar (24,9%), diikuti Milenial (24,3%).
      Bersama-sama, penduduk di bawah 45 tahun mencapai 68,8% dari total — bonus demografi Indonesia.</p>${srcNote("bps-supas2025")}</div>
    <h2>Kepadatan: dari Jakarta sampai Papua Selatan</h2>
    <div class="card"><canvas class="chart" id="ch-dense" aria-label="Grafik provinsi terpadat"></canvas>
      <p class="chart-note">Lima provinsi terpadat (jiwa/km²). Di ujung lain, Papua Selatan hanya 5 jiwa/km² —
      luas wilayah besar dengan penduduk 550 ribu jiwa.</p>${srcNote("bps-stat2026")}</div>`;
  drawLineChart(document.getElementById("ch-pop"),
    [{ label: 2010, value: 237.64 }, { label: 2015, value: 255.18 }, { label: 2020, value: 270.20 }, { label: 2025, value: 284.67 }],
    { height: 240, format: (v) => v.toLocaleString("id-ID") + " jt", color: "#b3261e" });
  drawGenBars(document.getElementById("ch-gen"), GENERATIONS);
  const dense = [...PROVINCES].sort((a, b) => b.density - a.density).slice(0, 5);
  drawBarChart(document.getElementById("ch-dense"),
    dense.map((p) => ({ label: p.name, value: p.density })),
    { height: 220, labelWidth: 150, format: (v) => formatId(v) + " /km²" });
}

// ---------- Ekonomi ----------
let ecoYear = 2025;
function renderEkonomi() {
  setActive("ekonomi");
  const y = YEARLY.find((r) => r.year === ecoYear);
  const prev = YEARLY.find((r) => r.year === ecoYear - 1);
  view.innerHTML = `
    <p class="kicker">Ekonomi</p>
    <h1>Ekonomi Indonesia tumbuh 5,11% pada 2025</h1>
    <p class="lede">PDB atas dasar harga berlaku mencapai Rp23.821,1 triliun dan PDB per kapita menembus
    US$5.083,4 — pertama kalinya di atas US$5.000. Konsumsi rumah tangga menyumbang 53,8% PDB
    dan menjadi motor pertumbuhan terbesar (2,62 poin).</p>
    <div class="toolbar" role="group" aria-label="Pilih tahun">
      <strong>Tahun:</strong>
      <span class="seg" id="year-seg">${YEARLY.map((r) => `<button data-year="${r.year}" class="${r.year === ecoYear ? "on" : ""}">${r.year}</button>`).join("")}</span>
      <span class="muted small">Pilih tahun untuk melihat angka tahun itu di kartu bawah.</span>
    </div>
    <div class="grid cards" id="eco-cards">
      <div class="card"><div class="big">${fmt2(y.gdpGrowth)}%</div><div class="cap">Pertumbuhan PDB ${y.year}</div><div class="sub">${prev ? "Tahun sebelumnya: " + fmt2(prev.gdpGrowth) + "%." : ""} PDB nominal Rp${formatId(y.gdpNominal)} triliun.</div><div class="src">Sumber: BPS, rilis pertumbuhan ekonomi</div></div>
      <div class="card"><div class="big">${fmt2(y.inflation)}%</div><div class="cap">Inflasi ${y.year}</div><div class="sub">IHK Desember-ke-Desember. Sasaran BI 2025: 2,5% ± 1%.</div><div class="src">Sumber: Bank Indonesia / BPS</div></div>
      <div class="card"><div class="big">${fmt2(y.ipm)}</div><div class="cap">IPM ${y.year}</div><div class="sub">Kategori Tinggi sejak 2016; naik rata-rata 0,83 poin/tahun 2020–2025.</div><div class="src">Sumber: BPS, IPM ${y.year}</div></div>
      <div class="card"><div class="big">${fmt2(y.poverty)}%</div><div class="cap">Kemiskinan ${y.year}</div><div class="sub">${y.year === 2025 ? "September 2025: 23,36 juta jiwa." : "Posisi September tahun berjalan."} Maret ${y.year}: ${y.povertyMar ? fmt2(y.povertyMar) + "%." : "—"}</div><div class="src">Sumber: BPS, profil kemiskinan</div></div>
    </div>
    <h2>Tren PDB dan inflasi 2020–2025</h2>
    <div class="grid cards two">
      <div class="card"><h3 style="margin-top:0">Pertumbuhan PDB (% per tahun)</h3><canvas class="chart" id="ch-gdp"></canvas>
        <p class="chart-note">Kontraksi 2020 adalah dampak pandemi COVID-19; 2022 mencatat rebound 5,31%.</p>${srcNote("bps-pdb2025")}</div>
      <div class="card"><h3 style="margin-top:0">Inflasi IHK (% Des-ke-Des)</h3><canvas class="chart" id="ch-inf"></canvas>
        <p class="chart-note">Lonjakan 2022 (5,51%) mengikuti penyesuaian harga BBM; 2024 terendah dalam seri ini (1,57%).</p>${srcNote("bi-inflasi")}</div>
    </div>
    <h2>Perdagangan luar negeri: surplus 68 bulan beruntun</h2>
    <div class="card"><canvas class="chart" id="ch-trade" aria-label="Grafik ekspor dan impor"></canvas>
      <p class="chart-note">Ekspor 2025 US$282,91 miliar (+6,15%), impor US$241,86 miliar (+2,83%), surplus US$41,05 miliar.
      Tujuan ekspor nonmigas terbesar: Tiongkok US$64,82 M, Amerika Serikat US$30,96 M, India US$18,32 M.
      Industri pengolahan menyumbang ekspor US$227,10 miliar.</p>${srcNote("bps-dagang2025")}</div>
    <h2>Kemiskinan dan pengangguran terus turun</h2>
    <div class="grid cards two">
      <div class="card"><h3 style="margin-top:0">Kemiskinan (% penduduk, Maret)</h3><canvas class="chart" id="ch-pov"></canvas>
        <p class="chart-note">Dari 10,14% (Mar 2021) ke 8,47% (Mar 2025); September 2025 mencapai 8,25%.</p>${srcNote("bps-kemis2025")}</div>
      <div class="card"><h3 style="margin-top:0">Pengangguran terbuka TPT (%, Agustus)</h3><canvas class="chart" id="ch-tpt"></canvas>
        <p class="chart-note">Dari 7,07% (2020) ke 4,85% (Agu 2025); November 2025 turun lagi ke 4,74%.</p>${srcNote("bps-tpt2025")}</div>
    </div>`;
  document.getElementById("year-seg").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-year]");
    if (!b) return;
    ecoYear = Number(b.dataset.year);
    renderEkonomi();
    window.scrollTo({ top: 0 });
  });
  const yrs = YEARLY.map((r) => r.year);
  drawLineChart(document.getElementById("ch-gdp"), YEARLY.map((r) => ({ label: r.year, value: r.gdpGrowth })), { height: 220, format: (v) => fmt2(v) + "%" });
  drawLineChart(document.getElementById("ch-inf"), YEARLY.map((r) => ({ label: r.year, value: r.inflation })), { height: 220, format: (v) => fmt2(v) + "%", color: "#b3261e" });
  drawLineChart(document.getElementById("ch-trade"), YEARLY.map((r) => ({ label: r.year, value: r.exports })), { height: 220, format: (v) => "US$" + v.toLocaleString("id-ID") + " M", color: "#1f5fa8" });
  drawLineChart(document.getElementById("ch-pov"), YEARLY.filter((r) => r.povertyMar).map((r) => ({ label: r.year, value: r.povertyMar })), { height: 220, format: (v) => fmt2(v) + "%", color: "#0e7a6d" });
  drawLineChart(document.getElementById("ch-tpt"), YEARLY.map((r) => ({ label: r.year, value: r.tptAug })), { height: 220, format: (v) => fmt2(v) + "%", color: "#d9a441" });
}

// ---------- Provinsi ----------
let provQuery = "", provSort = "pop", provDir = -1, provIsland = "Semua";
function renderProvinsi() {
  setActive("provinsi");
  view.innerHTML = `
    <p class="kicker">Provinsi · 38 provinsi</p>
    <h1>Semua provinsi, satu tabel</h1>
    <p class="lede">Penduduk SUPAS 2025 dan IPM 2025 untuk seluruh 38 provinsi. Klik nama provinsi untuk
    halaman detailnya, klik judul kolom untuk mengurutkan, ketik di kotak cari untuk memfilter.</p>
    <div class="toolbar">
      <input type="search" id="prov-search" placeholder="Cari provinsi… contoh: Jawa, Papua, Bali" value="${esc(provQuery)}" aria-label="Cari provinsi">
      <select id="prov-island" aria-label="Filter pulau">
        ${["Semua", "Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali-Nusa Tenggara", "Maluku", "Papua"].map((i) => `<option ${i === provIsland ? "selected" : ""}>${i}</option>`).join("")}
      </select>
      <span class="muted small" id="prov-count"></span>
    </div>
    <div class="table-wrap"><table class="data" id="prov-table">
      <thead><tr>
        <th><button data-sort="name">Provinsi ↕</button></th>
        <th><button data-sort="island">Pulau ↕</button></th>
        <th class="num"><button data-sort="pop">Penduduk 2025 ↕</button></th>
        <th class="num"><button data-sort="share">Pangsa ↕</button></th>
        <th class="num"><button data-sort="density">Kepadatan ↕</button></th>
        <th class="num"><button data-sort="ipm">IPM 2025 ↕</button></th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    <p class="chart-note">Pangsa = penduduk provinsi ÷ 284,67 juta jiwa. Kepadatan dalam jiwa/km².</p>
    ${srcNote("bps-stat2026")}${srcNote("bps-ipm2025")}
    <h2>Provinsi terpadat penduduknya</h2>
    <div class="card"><canvas class="chart" id="ch-top10" aria-label="Grafik 10 provinsi terbesar"></canvas>
      <p class="chart-note">Sepuluh provinsi terbesar menampung 76,4% penduduk Indonesia; tiga provinsi di Jawa saja 46,1%.</p></div>`;
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  function paint() {
    let rows = PROVINCES.filter((p) => (!provQuery || p.name.toLowerCase().includes(provQuery.toLowerCase())) && (provIsland === "Semua" || p.island === provIsland));
    rows = [...rows].sort((a, b) => {
      const av = provSort === "name" ? a.name : provSort === "island" ? a.island : provSort === "share" ? a.pop : a[provSort];
      const bv = provSort === "name" ? b.name : provSort === "island" ? b.island : provSort === "share" ? b.pop : b[provSort];
      return (av < bv ? -1 : av > bv ? 1 : 0) * provDir;
    });
    count.textContent = rows.length + " dari 38 provinsi";
    body.innerHTML = rows.map((p) => `<tr>
      <td><a href="#/provinsi/${p.slug}"><strong>${esc(p.name)}</strong></a><br><span class="muted small">Ibu kota: ${esc(p.capital)}</span></td>
      <td>${esc(p.island)}</td>
      <td class="num">${formatId(p.pop)}</td>
      <td class="num">${pct(p.pop, TOTAL_POP)}</td>
      <td class="num">${formatId(p.density)}</td>
      <td class="num">${fmt2(p.ipm)}</td></tr>`).join("") ||
      `<tr><td colspan="6">Tidak ada provinsi yang cocok dengan “${esc(provQuery)}”. Coba kata lain.</td></tr>`;
  }
  paint();
  document.getElementById("prov-search").addEventListener("input", (e) => { provQuery = e.target.value; paint(); });
  document.getElementById("prov-island").addEventListener("change", (e) => { provIsland = e.target.value; paint(); });
  document.getElementById("prov-table").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-sort]");
    if (!b) return;
    if (provSort === b.dataset.sort) provDir *= -1; else { provSort = b.dataset.sort; provDir = provSort === "name" || provSort === "island" ? 1 : -1; }
    paint();
  });
  drawBarChart(document.getElementById("ch-top10"),
    [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10).map((p) => ({ label: p.name, value: Math.round(p.pop / 1e6 * 10) / 10 })),
    { height: 300, labelWidth: 160, format: (v) => v.toLocaleString("id-ID") + " jt" });
}

// ---------- Detail provinsi ----------
function renderDetail(slug) {
  setActive("provinsi");
  const p = provinceBySlug(slug);
  if (!p) { view.innerHTML = `<h1>Provinsi tidak ditemukan</h1><p><a href="#/provinsi">Kembali ke daftar provinsi →</a></p>`; return; }
  const rankPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.slug === slug) + 1;
  const rankIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).findIndex((x) => x.slug === slug) + 1;
  const sameIsland = PROVINCES.filter((x) => x.island === p.island && x.slug !== slug).sort((a, b) => b.pop - a.pop).slice(0, 4);
  view.innerHTML = `
    <p class="kicker">Provinsi · ${esc(p.island)}</p>
    <h1>${esc(p.name)}</h1>
    <p class="lede">Ibu kota ${esc(p.capital)}. ${esc(p.note)}</p>
    <div class="grid cards">
      <div class="card"><div class="big">${formatJuta(p.pop)}</div><div class="cap">Penduduk 2025</div><div class="sub">Peringkat #${rankPop} dari 38 · pangsa ${pct(p.pop, TOTAL_POP)} penduduk Indonesia.</div><div class="src">Sumber: BPS, SUPAS 2025</div></div>
      <div class="card"><div class="big">${fmt2(p.ipm)}</div><div class="cap">IPM 2025</div><div class="sub">Peringkat #${rankIpm} dari 38 · nasional 75,90 (${p.ipm >= 75.9 ? "di atas" : "di bawah"} rata-rata nasional).</div><div class="src">Sumber: BPS, IPM 2025</div></div>
      <div class="card"><div class="big">${formatId(p.density)}</div><div class="cap">Jiwa per km²</div><div class="sub">Kepadatan nasional 150 jiwa/km² · ${p.density > 150 ? "lebih padat" : "lebih jarang"} dari rata-rata nasional.</div><div class="src">Sumber: BPS, Statistik Indonesia 2026</div></div>
      <div class="card"><div class="big">${esc(p.island)}</div><div class="cap">Gugus pulau</div><div class="sub">${PROVINCES.filter((x) => x.island === p.island).length} provinsi di ${esc(p.island)} menampung ${pct(PROVINCES.filter((x) => x.island === p.island).reduce((s, x) => s + x.pop, 0), TOTAL_POP)} penduduk Indonesia.</div><div class="src">Sumber: BPS, SUPAS 2025</div></div>
    </div>
    <h2>IPM ${esc(p.name)} dibanding nasional</h2>
    <div class="card"><canvas class="chart" id="ch-ipm" aria-label="Grafik IPM provinsi"></canvas>
      <p class="chart-note">Batang merah adalah ${esc(p.name)}; batang teal adalah rata-rata nasional 75,90;
      batang biru adalah provinsi dengan IPM tertinggi (DKI Jakarta, 85,05) dan terendah (Papua Pegunungan, 54,91).</p>${srcNote("bps-ipm2025")}</div>
    <h2>Provinsi lain di ${esc(p.island)}</h2>
    <div class="pill-list">${sameIsland.map((x) => `<a href="#/provinsi/${x.slug}">${esc(x.name)} — ${formatJuta(x.pop)}</a>`).join("")}</div>
    <p><a href="#/provinsi">← Kembali ke semua provinsi</a> · <a href="#/banding">Bandingkan ${esc(p.name)} dengan provinsi lain →</a></p>`;
  drawBarChart(document.getElementById("ch-ipm"), [
    { label: p.name, value: p.ipm, color: "#b3261e" },
    { label: "Nasional", value: 75.9, color: "#0e7a6d" },
    { label: "DKI Jakarta (tertinggi)", value: 85.05, color: "#1f5fa8" },
    { label: "Papua Pegunungan (terendah)", value: 54.91, color: "#1f5fa8" },
  ], { height: 180, labelWidth: 210, format: (v) => fmt2(v) });
}

// ---------- Bandingkan ----------
let cmp = ["jawa-barat", "dki-jakarta", "papua-pegunungan"];
function renderBanding() {
  setActive("banding");
  const picked = cmp.map(provinceBySlug).filter(Boolean);
  const options = PROVINCES.map((p) => `<option value="${p.slug}">${esc(p.name)}</option>`).join("");
  view.innerHTML = `
    <p class="kicker">Bandingkan provinsi</p>
    <h1>Bandingkan hingga tiga provinsi</h1>
    <p class="lede">Pilih provinsi di tiga kolom di bawah. Perbandingan memakai penduduk SUPAS 2025,
    kepadatan, dan IPM 2025 — semua dari BPS.</p>
    <div class="compare-grid">
      ${[0, 1, 2].map((i) => `<div class="card ${picked[i] ? "sel" : ""}">
        <label class="small" for="cmp-${i}">Provinsi ${i + 1}</label>
        <select id="cmp-${i}" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;font-size:15px;margin-top:6px">
          <option value="">— Pilih —</option>
          ${PROVINCES.map((p) => `<option value="${p.slug}" ${cmp[i] === p.slug ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
        </select>
        ${picked[i] ? `<div style="margin-top:12px">
          <div class="big" style="font-size:26px">${formatJuta(picked[i].pop)}</div>
          <div class="cap">Penduduk · pangsa ${pct(picked[i].pop, TOTAL_POP)}</div>
          <div class="stat-row"><span>IPM 2025</span><b>${fmt2(picked[i].ipm)}</b></div>
          <div class="stat-row"><span>Kepadatan</span><b>${formatId(picked[i].density)} /km²</b></div>
          <div class="stat-row"><span>Pulau</span><b>${esc(picked[i].island)}</b></div>
          <div class="stat-row"><span>Ibu kota</span><b>${esc(picked[i].capital)}</b></div>
          <p class="small muted">${esc(picked[i].note)}</p>
          <a href="#/provinsi/${picked[i].slug}">Halaman detail →</a></div>` : `<p class="muted" style="margin-top:12px">Pilih provinsi untuk melihat angkanya.</p>`}
      </div>`).join("")}
    </div>
    ${picked.length >= 2 ? `<h2>Grafik perbandingan</h2>
    <div class="card"><canvas class="chart" id="ch-cmp" aria-label="Grafik perbandingan provinsi"></canvas>
      <p class="chart-note">Setiap kelompok batang memakai skala sendiri (penduduk dalam juta jiwa, kepadatan dalam jiwa/km², IPM dalam poin).
      Warna batang mengikuti urutan kolom: merah = provinsi 1, teal = provinsi 2, biru = provinsi 3.</p>${srcNote("bps-supas2025")}${srcNote("bps-ipm2025")}</div>
    <div class="callout"><strong>Yang terlihat:</strong> ${picked.map((p) => esc(p.name)).join(", ")} —
    ${picked[0] ? `selisih penduduk terbesar ke terkecil ${formatJuta(Math.max(...picked.map((p) => p.pop)) - Math.min(...picked.map((p) => p.pop)))} jiwa, ` : ""}
    selisih IPM ${fmt2(Math.max(...picked.map((p) => p.ipm)) - Math.min(...picked.map((p) => p.ipm)))} poin.</div>` : `<div class="callout teal">Pilih minimal dua provinsi untuk melihat grafik perbandingannya.</div>`}`;
  [0, 1, 2].forEach((i) => {
    document.getElementById("cmp-" + i).addEventListener("change", (e) => { cmp[i] = e.target.value; renderBanding(); });
  });
  if (picked.length >= 2) {
    drawCompareBars(document.getElementById("ch-cmp"), [
      { label: "Penduduk (juta jiwa)", values: picked.map((p) => Math.round(p.pop / 1e6 * 100) / 100), format: (v) => v.toLocaleString("id-ID") + " jt" },
      { label: "Kepadatan (jiwa/km²)", values: picked.map((p) => p.density), format: (v) => formatId(v) },
      { label: "IPM 2025 (poin)", values: picked.map((p) => p.ipm), format: (v) => fmt2(v), max: 100 },
    ]);
  }
}

// ---------- Metodologi ----------
function renderMetodologi() {
  setActive("metodologi");
  view.innerHTML = `
    <p class="kicker">Metodologi &amp; Sumber</p>
    <h1>Dari mana angka-angka ini berasal</h1>
    <p class="lede">Setiap angka di situs ini diambil dari publikasi resmi dan dicatat beserta tanggal
    rilisnya. Tidak ada angka yang dikarang, diperkirakan sendiri, atau diambil dari media sosial.</p>
    <h2>Cara membaca angka</h2>
    <div class="grid cards two">
      <div class="card"><h3 style="margin-top:0">Dua basis penduduk yang berbeda</h3>
        <p class="small">BPS SUPAS 2025 mencatat 284,67 juta jiwa; Kemendagri (Data Kependudukan Bersih Sem. II 2025)
        mencatat 288,3 juta jiwa. Selisihnya wajar: BPS memakai survei, Kemendagri memakai data administrasi
        kependudukan. Situs ini memakai SUPAS 2025 untuk semua tabel provinsi agar konsisten, dan menyebut
        angka Kemendagri hanya sebagai pembanding di halaman ini.</p></div>
      <div class="card"><h3 style="margin-top:0">Tahun data tidak selalu sama</h3>
        <p class="small">Indikator memakai tahun rilis terbarunya masing-masing: penduduk 2025, PDB 2025,
        IPM 2025, kemiskinan September 2025, pengangguran November 2025, perdagangan 2025.
        Setiap kartu mencantumkan tahun dan sumbernya.</p></div>
    </div>
    <h2>Daftar sumber</h2>
    ${SOURCES.map((s) => `<div class="card" style="margin-bottom:12px"><strong>${esc(s.label)}</strong><p class="small muted" style="margin:6px 0 0">${esc(s.note)}</p></div>`).join("")}
    <h2>Definisi singkat</h2>
    <div class="table-wrap"><table class="data"><thead><tr><th>Istilah</th><th>Arti</th></tr></thead><tbody>
      <tr><td><strong>PDB</strong></td><td>Nilai seluruh barang dan jasa yang dihasilkan di Indonesia dalam setahun. ADHB = harga berlaku; pertumbuhan dihitung dari harga konstan.</td></tr>
      <tr><td><strong>IPM</strong></td><td>Indeks Pembangunan Manusia (0–100): gabungan umur harapan hidup, pendidikan, dan pengeluaran riil per kapita. ≥80 sangat tinggi, 70–79,99 tinggi.</td></tr>
      <tr><td><strong>TPT</strong></td><td>Tingkat Pengangguran Terbuka: penganggur ÷ angkatan kerja.</td></tr>
      <tr><td><strong>TFR</strong></td><td>Angka kelahiran total: rata-rata anak yang dilahirkan seorang perempuan selama masa reproduksinya.</td></tr>
      <tr><td><strong>Gini ratio</strong></td><td>Ukuran ketimpangan (0 = merata sempurna, 1 = timpang sempurna).</td></tr>
      <tr><td><strong>SUPAS</strong></td><td>Survei Penduduk Antar Sensus — survei BPS di antara dua sensus penduduk.</td></tr>
    </tbody></table></div>
    <p class="chart-note">Angka-angka di situs ini dicatat pada 28 November 2026 dari sumber-sumber di atas.
    Untuk keperluan resmi, selalu verifikasi ke publikasi asli BPS (bps.go.id), Bank Indonesia (bi.go.id),
    atau Kemendagri (dukcapil.kemendagri.go.id).</p>`;
}

// ---------- Router ----------
function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page, arg] = hash.split("/");
  if (page === "demografi") renderDemografi();
  else if (page === "ekonomi") renderEkonomi();
  else if (page === "provinsi" && arg) renderDetail(arg);
  else if (page === "provinsi") renderProvinsi();
  else if (page === "banding") renderBanding();
  else if (page === "metodologi") renderMetodologi();
  else renderOverview();
  window.scrollTo({ top: 0 });
}
renderFooter();
window.addEventListener("hashchange", route);
route();
