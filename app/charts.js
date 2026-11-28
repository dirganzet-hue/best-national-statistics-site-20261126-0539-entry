// charts.js — grafik digambar sendiri di <canvas>, tanpa pustaka luar.
// Semua grafik membaca data dari data.js dan memakai warna situs.
const INK = "#12263a";
const MUTED = "#5b6b7c";
const GRID = "#e3e9ef";
const RED = "#c0392b";
const TEAL = "#0e7a6d";
const GOLD = "#d9a441";
const BLUE = "#1f5fa8";

function setupCanvas(canvas, height) {  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.font = "12px system-ui, sans-serif";
  return { ctx, width, height };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

export function drawLineChart(canvas, points, opts) {
  const { ctx, width, height } = setupCanvas(canvas, opts.height || 240);
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const lo = Math.min(...points.map((p) => p.value));
  const hi = Math.max(...points.map((p) => p.value));
  // Grid step yang rapi (1 / 2 / 5 x 10^n) agar label sumbu tidak berantakan.
  const rawStep = (hi - lo) / 4 || 1;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
  const min = Math.floor(lo / step) * step;
  const max = Math.ceil(hi / step) * step;
  const x = (i) => padL + (i / (points.length - 1)) * w;
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  ctx.strokeStyle = GRID; ctx.fillStyle = MUTED; ctx.lineWidth = 1;
  ctx.textAlign = "right";
  for (let v = min; v <= max + step / 2; v += step) {
    ctx.beginPath(); ctx.moveTo(padL, y(v)); ctx.lineTo(width - padR, y(v)); ctx.stroke();
    ctx.fillText(opts.format ? opts.format(v) : v, padL - 8, y(v) + 4);
  }
  ctx.textAlign = "center";
  points.forEach((p, i) => ctx.fillText(String(p.label), x(i), height - 10));
  if (min < 0) {
    ctx.strokeStyle = "#b9c4cf";
    ctx.beginPath(); ctx.moveTo(padL, y(0)); ctx.lineTo(width - padR, y(0)); ctx.stroke();
  }
  ctx.strokeStyle = opts.color || TEAL; ctx.lineWidth = 2.5; ctx.lineJoin = "round";
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.stroke();
  ctx.fillStyle = opts.color || TEAL;
  points.forEach((p, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.textAlign = "center";
    ctx.fillText(opts.format ? opts.format(p.value) : p.value, x(i), y(p.value) - 10);
    ctx.fillStyle = opts.color || TEAL;
  });
  if (opts.zeroNote) {
    ctx.fillStyle = MUTED; ctx.textAlign = "left";
    ctx.fillText(opts.zeroNote, padL, height - 10);
  }
}

export function drawBarChart(canvas, items, opts) {
  const { ctx, width, height } = setupCanvas(canvas, opts.height || 260);
  const padL = opts.labelWidth || 150, padR = 56, padT = 8, padB = 8;
  const rowH = (height - padT - padB) / items.length;
  const barH = Math.min(22, rowH * 0.55);
  const max = niceMax(Math.max(...items.map((i) => i.value)) * 1.02);
  const w = width - padL - padR;
  ctx.font = "12px system-ui, sans-serif";
  items.forEach((item, i) => {
    const cy = padT + rowH * i + rowH / 2;
    ctx.fillStyle = INK; ctx.textAlign = "right";
    ctx.fillText(item.label, padL - 10, cy + 4);
    const bw = (item.value / max) * w;
    ctx.fillStyle = item.color || (i === 0 ? RED : i === 1 ? TEAL : BLUE);
    ctx.beginPath();
    ctx.roundRect(padL, cy - barH / 2, Math.max(2, bw), barH, 4);
    ctx.fill();
    ctx.fillStyle = INK; ctx.textAlign = "left";
    ctx.fillText(opts.format ? opts.format(item.value) : String(item.value), padL + bw + 8, cy + 4);
  });
}

export function drawGenBars(canvas, gens) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const padL = 110, padR = 64, padT = 8, padB = 8;
  const rowH = (height - padT - padB) / gens.length;
  const barH = Math.min(24, rowH * 0.55);
  const w = width - padL - padR;
  const max = Math.max(...gens.map((g) => g.pop));
  const colors = [GOLD, TEAL, BLUE, "#7a5fb0", "#c06a3a", "#8a97a5"];
  ctx.font = "12px system-ui, sans-serif";
  gens.forEach((g, i) => {
    const cy = padT + rowH * i + rowH / 2;
    ctx.fillStyle = INK; ctx.textAlign = "right";
    ctx.fillText(g.name, padL - 10, cy - 1);
    ctx.fillStyle = MUTED; ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(g.born, padL - 10, cy + 13);
    ctx.font = "12px system-ui, sans-serif";
    const bw = (g.pop / max) * w;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath(); ctx.roundRect(padL, cy - barH / 2, Math.max(2, bw), barH, 4); ctx.fill();
    ctx.fillStyle = INK; ctx.textAlign = "left";
    ctx.fillText(g.pop.toLocaleString("id-ID") + " jt  (" + g.share.toLocaleString("id-ID") + "%)", padL + bw + 8, cy + 4);
  });
}

export function drawCompareBars(canvas, rows) {
  // rows: [{label, values:[v1,v2,v3], format, max}]
  const { ctx, width, height } = setupCanvas(canvas, rows.length * 64 + 30);
  const padL = 150, padR = 70, padT = 26, padB = 8;
  const groupH = 64;
  const w = width - padL - padR;
  const colors = [RED, TEAL, BLUE];
  ctx.font = "12px system-ui, sans-serif";
  rows.forEach((row, ri) => {
    const top = padT + ri * groupH;
    ctx.fillStyle = INK; ctx.textAlign = "left";
    ctx.fillText(row.label, padL, top - 6);
    const max = row.max || Math.max(...row.values) * 1.05;
    row.values.forEach((v, vi) => {
      const y = top + 6 + vi * 15;
      const bw = (v / max) * w;
      ctx.fillStyle = colors[vi % colors.length];
      ctx.beginPath(); ctx.roundRect(padL, y, Math.max(2, bw), 11, 3); ctx.fill();
      ctx.fillStyle = INK; ctx.textAlign = "left";
      ctx.fillText(row.format ? row.format(v) : String(v), padL + bw + 8, y + 10);
    });
  });
}
