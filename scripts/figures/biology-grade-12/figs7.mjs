// ជំពូកទី៧៖ ពពួក និងសហគមន៍ — lesson figures (schematic, not to scale; graph data are made up).
import { C, G, svg, t, title, rect, line, path, poly, circle, ell, callout, arr } from './lib.mjs';

const r1 = (n) => +Number(n).toFixed(1);

const GREEN = '#16a34a';
const RED = '#dc2626';
const BLUE = '#2563eb';
const ORANGE = '#ea580c';
const WATER = '#dbeafe';
const GRASS = '#ecfccb';

// ── Small drawing helpers ────────────────────────────────────────────────────

/** A small fish facing right. */
function fish(x, y, s = 1, color = '#f59e0b', o = {}) {
  const k = (n) => r1(n * s);
  const out = [
    poly([[x - 14 * s, y], [x - 24 * s, y - 8 * s], [x - 24 * s, y + 8 * s]], { fill: color, stroke: '#78350f', sw: 1 }),
    ell(x, y, k(15), k(8), { fill: color, stroke: '#78350f', sw: 1.2 }),
    circle(r1(x + 8 * s), r1(y - 2 * s), k(1.8), C.ink, C.ink, 1),
  ];
  if (o.mark) out.push(circle(r1(x - 2 * s), r1(y - 1 * s), k(3.4), RED, '#fff', 1.2));
  return out;
}

/** A snail (shell spiral on a foot). */
function snail(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    ell(x, r1(y + 7 * s), k(16), k(4), { fill: '#d6d3d1', stroke: '#57534e', sw: 1 }),
    circle(x, y, k(10), '#fcd34d', '#92400e', 1.2),
    path(`M${x},${y} m${k(-5)},0 a${k(5)},${k(5)} 0 1,0 ${k(10)},0 a${k(3)},${k(3)} 0 1,0 ${k(-6)},0`, { stroke: '#92400e', sw: 1 }),
  ];
}

/** A lotus leaf with a flower. */
function lotus(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    ell(x, y, k(24), k(7), { fill: '#86efac', stroke: '#15803d', sw: 1.2 }),
    line(r1(x + 14 * s), r1(y - 2 * s), r1(x + 14 * s), r1(y - 26 * s), { stroke: '#15803d', sw: 1.6 }),
    ell(r1(x + 14 * s), r1(y - 32 * s), k(6), k(10), { fill: '#f9a8d4', stroke: '#db2777', sw: 1.2 }),
    ell(r1(x + 8 * s), r1(y - 30 * s), k(4), k(8), { fill: '#fbcfe8', stroke: '#db2777', sw: 1, rot: -25 }),
    ell(r1(x + 20 * s), r1(y - 30 * s), k(4), k(8), { fill: '#fbcfe8', stroke: '#db2777', sw: 1, rot: 25 }),
  ];
}

/** A frog seen from above. */
function frog(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    ell(r1(x - 10 * s), r1(y + 6 * s), k(7), k(4), { fill: '#4ade80', stroke: '#166534', sw: 1, rot: 30 }),
    ell(r1(x + 10 * s), r1(y + 6 * s), k(7), k(4), { fill: '#4ade80', stroke: '#166534', sw: 1, rot: -30 }),
    ell(x, y, k(11), k(9), { fill: '#4ade80', stroke: '#166534', sw: 1.2 }),
    circle(r1(x - 5 * s), r1(y - 7 * s), k(2.6), '#fff', '#166534', 1),
    circle(r1(x + 5 * s), r1(y - 7 * s), k(2.6), '#fff', '#166534', 1),
  ];
}

/** A simple five-petal flower on a short stem. */
function flower(x, y, s = 1, color = '#f472b6') {
  const k = (n) => r1(n * s);
  const out = [line(x, y, x, r1(y + 10 * s), { stroke: GREEN, sw: 1.4 })];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    out.push(circle(r1(x + Math.cos(a) * 4 * s), r1(y + Math.sin(a) * 4 * s), k(3.2), color, '#9d174d', 0.6));
  }
  out.push(circle(x, y, k(2.2), '#fde047', '#a16207', 0.6));
  return out;
}

/** Deterministic pseudo-random generator so the figures rebuild identically. */
function rng(seed) {
  let a = seed;
  return () => {
    a = (a * 1103515245 + 12345) % 2147483648;
    return a / 2147483648;
  };
}

/**
 * Line chart. series: [{ pts: [[x, y]], color, dots, dash, axis: 'left' | 'right' }].
 * Right-axis series use ymax2 / yticks2.
 */
function lineChart(o) {
  const { x0, y0, w, h, xmin, xmax, xticks, ymax, yticks, series, xlabel, ylabel, ymax2, yticks2, ylabel2, ycolor = C.mute, ycolor2 = C.mute } = o;
  const X = (v) => r1(x0 + ((v - xmin) / (xmax - xmin)) * w);
  const Y = (v, right) => r1(y0 - (v / (right ? ymax2 : ymax)) * h);
  const out = [];
  for (const v of yticks) out.push(line(x0, Y(v), x0 + w, Y(v), { stroke: G.grid, sw: 1 }), t(x0 - 10, Y(v) + 5, String(v), { size: 12, anchor: 'end', color: ycolor }));
  for (const v of xticks) out.push(line(X(v), y0, X(v), y0 + 6, { stroke: C.ink, sw: 1.2 }), t(X(v), y0 + 22, String(v), { size: 12, color: C.mute }));
  out.push(line(x0, y0, x0 + w, y0, { stroke: C.ink, sw: 1.6 }), line(x0, y0, x0, y0 - h - 8, { stroke: C.ink, sw: 1.6 }));
  if (yticks2) {
    out.push(line(x0 + w, y0, x0 + w, y0 - h - 8, { stroke: C.ink, sw: 1.6 }));
    for (const v of yticks2) out.push(line(x0 + w, Y(v, true), x0 + w + 6, Y(v, true), { stroke: C.ink, sw: 1.2 }), t(x0 + w + 10, Y(v, true) + 5, String(v), { size: 12, anchor: 'start', color: ycolor2 }));
  }
  if (xlabel) out.push(t(x0 + w / 2, y0 + 46, xlabel, { size: 13, color: C.mute }));
  if (ylabel) out.push(t(x0, y0 - h - 22, ylabel, { size: 13, color: ycolor, anchor: 'middle', weight: 700 }));
  if (ylabel2) out.push(t(x0 + w, y0 - h - 22, ylabel2, { size: 13, color: ycolor2, anchor: 'middle', weight: 700 }));
  for (const s of series) {
    const right = s.axis === 'right';
    const pts = s.pts.map(([a, b]) => [X(a), Y(b, right)]);
    out.push(poly(pts, { close: false, stroke: s.color, sw: s.sw ?? 3, dash: s.dash }));
    if (s.dots) for (const [a, b] of pts) out.push(circle(a, b, 4.5, '#fff', s.color, 2));
  }
  return { out, X, Y };
}

/** Legend row: [[label, color, dash?]] starting at (x, y). */
function legend(x, y, items, gap = 160) {
  const out = [];
  items.forEach(([s, color, dash], i) => {
    const xx = x + i * gap;
    out.push(line(xx, y, xx + 34, y, { stroke: color, sw: 3, dash }), t(xx + 42, y + 5, s, { size: 13, anchor: 'start' }));
  });
  return out;
}

// ── 1. Levels of organisation ────────────────────────────────────────────────
function levels() {
  const W = 1000;
  const H = 360;
  const out = [title(W, 'ពីឯកត្តៈ ទៅពពួក សហគមន៍ និងប្រព័ន្ធអេកូឡូស៊ី')];
  const xs = [30, 275, 520, 765];
  const pw = 205;
  const y = 70;
  const ph = 200;
  const heads = [
    ['ឯកត្តៈ', 'ត្រីមួយក្បាល'],
    ['ពពួក', 'ត្រីប្រភេទដូចគ្នា'],
    ['សហគមន៍', 'ពពួកច្រើនប្រភេទ'],
    ['ប្រព័ន្ធអេកូឡូស៊ី', 'សហគមន៍ + ទឹក ដី ពន្លឺ'],
  ];
  xs.forEach((x, i) => {
    out.push(rect(x, y, pw, ph, { fill: WATER, stroke: '#93c5fd', sw: 1.4, rx: 14 }));
    out.push(t(x + pw / 2, y + ph + 30, heads[i][0], { size: 16, weight: 700 }), t(x + pw / 2, y + ph + 54, heads[i][1], { size: 13, color: C.mute }));
    if (i < 3) out.push(arr(x + pw + 6, y + ph / 2, x + pw + 34, y + ph / 2, C.mute, { sw: 2.4 }));
  });
  out.push(...fish(xs[0] + pw / 2, y + ph / 2, 2.2));
  const p2 = [[50, 50], [120, 40], [160, 90], [70, 110], [130, 140], [60, 165], [165, 160]];
  for (const [dx, dy] of p2) out.push(...fish(xs[1] + dx, y + dy, 1.2));
  const p3 = [[50, 60], [150, 50], [100, 130]];
  for (const [dx, dy] of p3) out.push(...fish(xs[2] + dx, y + dy, 1.1));
  out.push(...fish(xs[2] + 160, y + 110, 1.1, '#94a3b8'), ...fish(xs[2] + 40, y + 120, 1.1, '#94a3b8'));
  out.push(...snail(xs[2] + 60, y + 178, 0.9), ...frog(xs[2] + 165, y + 165, 1), ...lotus(xs[2] + 100, y + 30, 0.9));
  const x4 = xs[3];
  out.push(rect(x4, y + ph - 34, pw, 34, { fill: '#d6b38a', stroke: 'none' }), rect(x4, y + ph - 34, pw, 34, { fill: 'none', stroke: '#93c5fd', sw: 1.4, rx: 0 }));
  out.push(circle(x4 + 172, y + 30, 16, '#fde047', '#ca8a04', 1.4));
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    out.push(line(r1(x4 + 172 + Math.cos(a) * 21), r1(y + 30 + Math.sin(a) * 21), r1(x4 + 172 + Math.cos(a) * 28), r1(y + 30 + Math.sin(a) * 28), { stroke: '#ca8a04', sw: 1.6 }));
  }
  out.push(...fish(x4 + 60, y + 80, 1), ...fish(x4 + 120, y + 120, 1, '#94a3b8'), ...snail(x4 + 50, y + ph - 44, 0.8), ...lotus(x4 + 70, y + 40, 0.8));
  out.push(t(x4 + 140, y + ph - 12, 'ដី', { size: 12, weight: 700, color: '#78350f' }), t(x4 + 150, y + 90, 'ទឹក', { size: 12, weight: 700, color: BLUE }), t(x4 + 130, y + 36, 'ពន្លឺ', { size: 12, weight: 700, color: '#a16207' }));
  return svg(W, H, out);
}

// ── 2. Quadrat sampling ──────────────────────────────────────────────────────
function quadrat() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'វិធីក្រឡាគំរូ (Quadrat)')];
  const fx = 40;
  const fy = 60;
  const fw = 600;
  const fh = 320;
  out.push(rect(fx, fy, fw, fh, { fill: GRASS, stroke: '#65a30d', sw: 2, rx: 10 }));
  const rand = rng(7);
  const qs = [[90, 90, 4], [300, 70, 7], [470, 150, 5], [170, 225, 3], [420, 236, 6]];
  const q = 62;
  const inQ = (x, y) => qs.some(([dx, dy]) => x > fx + dx - 12 && x < fx + dx + q + 12 && y > fy + dy - 30 && y < fy + dy + q + 12);
  let placed = 0;
  while (placed < 130) {
    const x = r1(fx + 14 + rand() * (fw - 28));
    const y = r1(fy + 14 + rand() * (fh - 34));
    if (inQ(x, y)) continue;
    out.push(...flower(x, y, 0.9));
    placed++;
  }
  qs.forEach(([dx, dy, n], i) => {
    const x = fx + dx;
    const y = fy + dy;
    out.push(rect(x, y, q, q, { fill: '#fff', stroke: RED, sw: 2.6 }));
    for (let k = 0; k < n; k++) out.push(...flower(r1(x + 12 + (k % 3) * 19), r1(y + 12 + Math.floor(k / 3) * 19), 0.9));
    out.push(t(x + q / 2, y - 8, `Q${i + 1} = ${n}`, { size: 13, weight: 700, color: RED }));
  });
  out.push(t(fx + fw / 2, fy + fh + 26, 'វាល 30 m × 20 m = 600 m²; ក្រឡានីមួយៗ 1 m²', { size: 13, color: C.mute }));
  const bx = 680;
  out.push(rect(bx, 110, 290, 220, { fill: '#fff', stroke: C.line, sw: 1.4, rx: 12 }));
  const lines = [
    ['១. រាប់ក្នុងក្រឡានីមួយៗ', C.ink, 400],
    ['4 + 7 + 5 + 3 + 6 = 25', C.ink, 400],
    ['២. មធ្យមភាគ = 25 ÷ 5', C.ink, 400],
    ['= 5 ដើម/m²', GREEN, 700],
    ['៣. ទំហំពពួក ≈ 5 × 600', C.ink, 400],
    ['≈ 3 000 ដើម', RED, 700],
  ];
  lines.forEach(([s, color, weight], i) => out.push(t(bx + 20, 146 + i * 32, s, { size: 14, anchor: 'start', color, weight })));
  return svg(W, H, out);
}

// ── 3. Mark–recapture ────────────────────────────────────────────────────────
function markRecapture() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'វិធីដាក់សញ្ញាហើយចាប់មកវិញ')];
  const xs = [30, 360, 690];
  const pw = 280;
  const y = 62;
  const ph = 220;
  const heads = [
    ['១. ចាប់ ហើយដាក់សញ្ញា', 'M = ចំនួនដាក់សញ្ញា'],
    ['២. ដោះលែង ឱ្យលាយ', 'រង់ចាំពីរបីថ្ងៃ'],
    ['៣. ចាប់លើកទីពីរ', 'C = ចាប់សរុប; R = មានសញ្ញា'],
  ];
  xs.forEach((x, i) => {
    out.push(rect(x, y, pw, ph, { fill: WATER, stroke: '#93c5fd', sw: 1.4, rx: 14 }));
    out.push(t(x + pw / 2, y + ph + 28, heads[i][0], { size: 15, weight: 700 }), t(x + pw / 2, y + ph + 50, heads[i][1], { size: 13, color: C.mute }));
    if (i < 2) out.push(arr(x + pw + 6, y + ph / 2, x + pw + 44, y + ph / 2, C.mute, { sw: 2.4 }));
  });
  const rand = rng(11);
  // Panel 1: a net holding marked fish.
  out.push(ell(xs[0] + 140, y + 120, 96, 66, { fill: '#fff', stroke: '#64748b', sw: 1.6, dash: '5 4' }));
  for (let i = 0; i < 6; i++) out.push(...fish(r1(xs[0] + 88 + (i % 3) * 52), r1(y + 98 + Math.floor(i / 3) * 44), 1.1, '#f59e0b', { mark: true }));
  // Panel 2: marked fish mixed among unmarked.
  for (let i = 0; i < 20; i++) out.push(...fish(r1(xs[1] + 50 + (i % 4) * 60 + rand() * 14), r1(y + 30 + Math.floor(i / 4) * 40 + rand() * 10), 0.95, '#f59e0b', { mark: i % 4 === (Math.floor(i / 4) % 4) }));
  // Panel 3: the second catch.
  out.push(ell(xs[2] + 140, y + 120, 106, 72, { fill: '#fff', stroke: '#64748b', sw: 1.6, dash: '5 4' }));
  for (let i = 0; i < 8; i++) out.push(...fish(r1(xs[2] + 76 + (i % 4) * 44), r1(y + 96 + Math.floor(i / 4) * 46), 1, '#f59e0b', { mark: i === 2 || i === 5 }));
  out.push(t(W / 2, H - 22, 'R ÷ C = M ÷ N   ⇒   N = (M × C) ÷ R', { size: 17, weight: 700, color: RED }));
  return svg(W, H, out);
}

// ── 4. Quadrat exercise: shade vs sun ────────────────────────────────────────
function quadratExercise() {
  const W = 1000;
  const H = 380;
  const out = [title(W, 'លំហាត់៖ ក្រឡាគំរូ នៅតំបន់ស្រមោល និងតំបន់មានពន្លឺ')];
  const panels = [
    [40, 'តំបន់ស្រមោល (300 m²)', '#d9f99d', [2, 1, 3, 2]],
    [520, 'តំបន់មានពន្លឺ (500 m²)', '#fef9c3', [9, 12, 10, 13]],
  ];
  for (const [x, head, fill, counts] of panels) {
    out.push(rect(x, 64, 440, 256, { fill, stroke: '#65a30d', sw: 1.6, rx: 12 }), t(x + 220, 350, head, { size: 15, weight: 700 }));
    if (x === 40) {
      for (const cx of [90, 250, 390]) out.push(rect(x + cx - 5, 130, 10, 44, { fill: '#78350f', stroke: 'none' }), circle(x + cx, 118, 38, '#4d7c0f', '#365314', 1.4));
    } else {
      out.push(circle(x + 400, 96, 20, '#fde047', '#ca8a04', 1.4));
    }
    const rand = rng(x + 3);
    counts.forEach((n, i) => {
      const qx = x + 30 + i * 102;
      const qy = 204;
      out.push(rect(qx, qy, 84, 84, { fill: '#fff', stroke: RED, sw: 2.2 }));
      for (let k = 0; k < n; k++) {
        const px = r1(qx + 12 + rand() * 60);
        const py = r1(qy + 12 + rand() * 56);
        out.push(ell(px, py, 5, 3, { fill: GREEN, stroke: '#14532d', sw: 0.8, rot: -30 }), ell(r1(px + 5), py, 5, 3, { fill: GREEN, stroke: '#14532d', sw: 0.8, rot: 30 }));
      }
      out.push(t(qx + 42, qy - 8, `ក្រឡា ${i + 1}: ${n}`, { size: 12, weight: 700, color: RED }));
    });
  }
  return svg(W, H, out);
}

// ── 5. S-shaped growth curve ─────────────────────────────────────────────────
function sCurve() {
  const W = 1000;
  const H = 430;
  const out = [title(W, 'ខ្សែកោងលូតលាស់រាង S នៃពពួក')];
  const x0 = 120;
  const y0 = 360;
  const w = 780;
  const h = 260;
  out.push(line(x0, y0, x0 + w, y0, { stroke: C.ink, sw: 1.6 }), line(x0, y0, x0, y0 - h - 20, { stroke: C.ink, sw: 1.6 }));
  out.push(t(x0 + w / 2, y0 + 32, 'ពេលវេលា →', { size: 14, color: C.mute }), t(x0 - 16, y0 - h / 2, 'ទំហំពពួក', { size: 14, color: C.mute, anchor: 'end' }));
  const K = y0 - h + 20;
  out.push(line(x0, K, x0 + w, K, { stroke: RED, sw: 2, dash: '8 6' }), t(x0 + w + 8, K + 5, 'K', { size: 18, weight: 700, color: RED, anchor: 'start' }));
  out.push(t(x0 + 160, K - 12, 'សមត្ថភាពទ្រទ្រង់', { size: 13, weight: 700, color: RED }));
  const pts = [];
  for (let i = 0; i <= 200; i++) {
    const u = i / 200;
    const tt = u * 14;
    let v = 1 / (1 + Math.exp(-(tt - 5)));
    if (tt > 9.2) v = 0.985 + Math.sin((tt - 9.2) * 3.2) * 0.035;
    pts.push([r1(x0 + u * w), r1(y0 - 8 - v * (y0 - 8 - K))]);
  }
  out.push(poly(pts, { close: false, stroke: GREEN, sw: 3.4 }));
  const cuts = [0, 3.2, 6.2, 7.6, 9.2, 14];
  const labels = ['A', 'B', 'C', 'D', 'E'];
  for (let i = 0; i < 5; i++) {
    const xa = x0 + (cuts[i] / 14) * w;
    const xb = x0 + (cuts[i + 1] / 14) * w;
    if (i > 0) out.push(line(r1(xa), y0, r1(xa), y0 - h, { stroke: '#cbd5e1', sw: 1, dash: '4 4' }));
    out.push(t(r1((xa + xb) / 2), y0 - h - 6, labels[i], { size: 18, weight: 700, color: BLUE }));
  }
  out.push(t(x0 + (1.6 / 14) * w, y0 - 30, 'យឺត', { size: 13, color: C.mute }), t(x0 + (4.5 / 14) * w, y0 - 170, 'លឿនបំផុត', { size: 13, color: C.mute }), t(x0 + (11.6 / 14) * w, K + 40, 'ឡើងចុះជុំវិញ K', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 6. Birth, death, immigration, emigration ─────────────────────────────────
function rates() {
  const W = 1000;
  const H = 380;
  const out = [title(W, 'កត្តាបួនដែលប្ដូរទំហំពពួក')];
  const cx = 500;
  const cy = 210;
  out.push(ell(cx, cy, 150, 92, { fill: '#f0fdf4', stroke: GREEN, sw: 2.4 }), t(cx, cy - 6, 'ពពួក (N)', { size: 20, weight: 700 }), t(cx, cy + 22, 'ΔN = ចូល − ចេញ', { size: 14, color: C.mute }));
  const items = [
    [140, 120, cx - 140, cy - 40, 'កំណើត', '+', GREEN, true],
    [140, 300, cx - 140, cy + 40, 'ចំណូលស្រុក', '+', GREEN, true],
    [860, 120, cx + 140, cy - 40, 'ការងាប់', '−', RED, false],
    [860, 300, cx + 140, cy + 40, 'ចំណាកស្រុក', '−', RED, false],
  ];
  for (const [x, y, px, py, s, sign, color, inward] of items) {
    out.push(rect(x - 90, y - 26, 180, 52, { fill: color === GREEN ? '#dcfce7' : '#fee2e2', stroke: color, sw: 1.8, rx: 12 }), t(x, y + 6, `${sign} ${s}`, { size: 16, weight: 700, color }));
    const sx = x + (x < cx ? 92 : -92);
    out.push(inward ? arr(sx, y, px, py, color, { sw: 3 }) : arr(px, py, sx, y, color, { sw: 3 }));
  }
  out.push(t(cx, H - 20, 'កំណើត + ចំណូលស្រុក > ការងាប់ + ចំណាកស្រុក ⇒ ពពួកកើន', { size: 14, weight: 700 }));
  return svg(W, H, out);
}

// ── 7. Deer on an island (exercise graph) ────────────────────────────────────
function deerGraph() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'លំហាត់៖ ពពួកក្ដាន់លើកោះមួយ (ទិន្នន័យសម្មត)')];
  const data = [[0, 40], [2, 90], [4, 210], [6, 380], [8, 240], [10, 170], [12, 180]];
  const { out: g, X, Y } = lineChart({
    x0: 120,
    y0: 340,
    w: 760,
    h: 250,
    xmin: 0,
    xmax: 12,
    xticks: [0, 2, 4, 6, 8, 10, 12],
    ymax: 400,
    yticks: [0, 100, 200, 300, 400],
    series: [{ pts: data, color: ORANGE, dots: true }],
    xlabel: 'ឆ្នាំ',
    ylabel: 'ចំនួនក្ដាន់',
  });
  out.push(...g);
  for (const [a, b] of data) out.push(t(X(a) + (a === 0 ? 10 : 0), Y(b) - 12, String(b), { size: 12, weight: 700, color: ORANGE, anchor: a === 0 ? 'start' : 'middle' }));
  out.push(line(X(0), Y(175), X(12), Y(175), { stroke: RED, sw: 1.6, dash: '6 5' }), t(X(12) + 8, Y(175) + 5, 'K ?', { size: 14, weight: 700, color: RED, anchor: 'start' }));
  return svg(W, H, out);
}

// ── 8. Limiting factor barrel ────────────────────────────────────────────────
function limiting() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'ធនធានដែលខ្វះបំផុត កំណត់ទំហំពពួក')];
  const staves = [
    ['អាហារ', 250],
    ['ទឹក', 230],
    ['ទីកន្លែង', 150],
    ['ពន្លឺ', 240],
    ['អាកាសធាតុ', 210],
  ];
  const x0 = 170;
  const sw = 84;
  const base = 360;
  const level = base - 150 + 6;
  out.push(rect(x0, level, sw * staves.length, base - level, { fill: '#93c5fd', stroke: 'none' }));
  staves.forEach(([s, hgt], i) => {
    const x = x0 + i * sw;
    const short = hgt === 150;
    out.push(rect(x, base - hgt, sw, hgt, { fill: 'none', stroke: short ? RED : '#92400e', sw: short ? 3 : 2 }));
    out.push(t(x + sw / 2, base - hgt - 12, s, { size: 14, weight: 700, color: short ? RED : C.ink }));
  });
  for (const yy of [base - 30, base - 100]) out.push(line(x0 - 6, yy, x0 + sw * staves.length + 6, yy, { stroke: '#57534e', sw: 3 }));
  out.push(t(x0 + (sw * staves.length) / 2, base - 58, 'ទំហំពពួក', { size: 17, weight: 700, color: '#1e3a8a' }));
  const R = x0 + sw * staves.length;
  out.push(...callout(x0 + sw * 2.5, level, R + 40, 150, 'ទឹកឡើងបានត្រឹមបន្ទះខ្លីបំផុត', { color: BLUE, size: 14, weight: 700 }));
  out.push(t(R + 40, 186, 'ទីកន្លែង = កត្តាកំណត់ ក្នុងឧទាហរណ៍នេះ', { size: 13, anchor: 'start', color: RED }));
  out.push(t(R + 40, 214, 'បើបន្ថែមទីកន្លែង កត្តាផ្សេង', { size: 13, anchor: 'start', color: C.mute }), t(R + 40, 236, '(អាកាសធាតុ) នឹងក្លាយជាកត្តាកំណត់', { size: 13, anchor: 'start', color: C.mute }));
  out.push(t(W / 2, H - 12, 'ទោះអាហារ ទឹក ពន្លឺ បរិបូរ ពពួកកើនបានត្រឹមកម្រិតដែល «ទីកន្លែង» អនុញ្ញាត', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 9. Camouflage ────────────────────────────────────────────────────────────
function camouflage() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'ការក្លែងខ្លួន៖ ពណ៌ និងរាងដូចមជ្ឈដ្ឋាន')];
  // Left panel: leaves and a leaf insect.
  out.push(rect(30, 60, 450, 290, { fill: '#f7fee7', stroke: '#a3e635', sw: 1.4, rx: 14 }));
  out.push(path('M60,330 C160,250 260,200 450,90', { stroke: '#78350f', sw: 6 }));
  const leafAt = (x, y, rot, fill = '#4ade80', s = 1) => [
    ell(x, y, r1(34 * s), r1(15 * s), { fill, stroke: '#166534', sw: 1.4, rot }),
    line(r1(x - 30 * s * Math.cos((rot * Math.PI) / 180)), r1(y - 30 * s * Math.sin((rot * Math.PI) / 180)), r1(x + 30 * s * Math.cos((rot * Math.PI) / 180)), r1(y + 30 * s * Math.sin((rot * Math.PI) / 180)), { stroke: '#166534', sw: 1 }),
  ];
  for (const [x, y, rot] of [[120, 250, -50], [200, 230, 30], [270, 190, -40], [350, 150, 25], [420, 120, -35], [180, 300, 20]]) out.push(...leafAt(x, y, rot));
  // The insect: a leaf-shaped body with legs and antennae.
  const ix = 300;
  const iy = 260;
  for (const [dx, dy] of [[-18, -12], [0, -14], [18, -12], [-18, 12], [0, 14], [18, 12]]) out.push(line(ix + dx * 0.5, iy + dy * 0.4, ix + dx, iy + dy * 1.6, { stroke: '#166534', sw: 1.4 }));
  out.push(...leafAt(ix, iy, 8, '#86efac', 1.05), line(ix + 34, iy + 4, ix + 56, iy - 12, { stroke: '#166534', sw: 1.2 }), line(ix + 34, iy + 4, ix + 58, iy + 2, { stroke: '#166534', sw: 1.2 }));
  out.push(...callout(ix + 10, iy + 4, 340, 330, 'សត្វល្អិតរាងស្លឹក', { color: RED, size: 14, weight: 700 }));
  // Right panel: twig caterpillar.
  out.push(rect(520, 60, 450, 290, { fill: '#fafaf9', stroke: '#d6d3d1', sw: 1.4, rx: 14 }));
  out.push(path('M560,320 L900,110', { stroke: '#78350f', sw: 8 }), path('M700,233 L760,300', { stroke: '#78350f', sw: 5 }));
  out.push(path('M820,160 L880,90', { stroke: '#a16207', sw: 7, cap: 'round' }), circle(880, 90, 4, '#a16207', '#78350f', 1));
  out.push(...callout(850, 126, 760, 110, 'ដង្កូវរាងមែកឈើ', { color: RED, size: 14, weight: 700 }));
  out.push(t(255, 380, 'បក្សីមើលរំលងព្រោះដូចស្លឹក', { size: 13, color: C.mute }), t(745, 380, 'រឹងខ្លួន ឈរចេញពីមែក ដូចមែកតូច', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 10. Types of interaction ─────────────────────────────────────────────────
function interactions() {
  const W = 1000;
  const H = 330;
  const out = [title(W, 'ប្រភេទអន្តរអំពើ និងសញ្ញា (+ ទទួលផល, − ខាត, 0 មិនប៉ះពាល់)')];
  const cards = [
    ['ការប្រកួតប្រជែង', '−', '−', 'ស្មៅ ↔ ស្រូវ', G.slate, G.slateL],
    ['ការចាប់រំពា', '+', '−', 'ឆ្មា → កណ្ដុរ', RED, '#fee2e2'],
    ['ភាពប្រជួយ', '+', '+', 'ឃ្មុំ ↔ ផ្កា', GREEN, '#dcfce7'],
    ['ភាពបន្ទួម', '+', '0', 'អរគីដេ / ដើមឈើ', BLUE, '#dbeafe'],
    ['បរាសិតភាព', '+', '−', 'ចៃ / ឆ្កែ', ORANGE, '#ffedd5'],
  ];
  const cw = 176;
  const gap = 18;
  const x0 = (W - (cw * 5 + gap * 4)) / 2;
  cards.forEach(([head, a, b, ex, color, fill], i) => {
    const x = x0 + i * (cw + gap);
    out.push(rect(x, 70, cw, 170, { fill, stroke: color, sw: 2, rx: 14 }), t(x + cw / 2, 100, head, { size: 15, weight: 700, color }));
    for (const [j, sgn] of [[0, a], [1, b]]) {
      const cx = x + cw / 2 + (j ? 34 : -34);
      out.push(circle(cx, 150, 24, '#fff', color, 2), t(cx, 160, sgn, { size: 26, weight: 700, color }));
    }
    out.push(t(x + cw / 2, 212, ex, { size: 13 }));
  });
  const sx = x0 + 2 * (cw + gap);
  const ex = x0 + 4 * (cw + gap) + cw;
  out.push(path(`M${sx},256 L${sx},268 L${ex},268 L${ex},256`, { stroke: C.ink, sw: 1.6 }), t((sx + ex) / 2, 296, 'សហប្រាណ (រស់ជាប់គ្នាយ៉ាងជិតស្និទ្ធ)', { size: 15, weight: 700 }));
  return svg(W, H, out);
}

// ── 11. Gause's Paramecium experiment ────────────────────────────────────────
function gause() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'ពិសោធន៍ Gause៖ ប៉ារ៉ាមេស្យូមពីរប្រភេទ')];
  const logistic = (k, r, mid) => (d) => k / (1 + Math.exp(-r * (d - mid)));
  const days = Array.from({ length: 17 }, (_, i) => i);
  const aur = logistic(100, 0.9, 5);
  const cau = logistic(70, 0.7, 6);
  const mixedC = (d) => (d <= 6 ? cau(d) * 0.9 : Math.max(0, cau(6) * 0.9 * Math.exp(-(d - 6) * 0.3)));
  const mixedA = (d) => logistic(95, 0.85, 5.6)(d);
  const panels = [
    ['ចិញ្ចឹមតែឯង', [[days.map((d) => [d, aur(d)]), BLUE]]],
    ['ចិញ្ចឹមតែឯង', [[days.map((d) => [d, cau(d)]), ORANGE]]],
    ['ចិញ្ចឹមរួមគ្នា', [[days.map((d) => [d, mixedA(d)]), BLUE], [days.map((d) => [d, mixedC(d)]), ORANGE]]],
  ];
  panels.forEach(([head, ss], i) => {
    const x0 = 80 + i * 315;
    const { out: g } = lineChart({ x0, y0: 300, w: 240, h: 190, xmin: 0, xmax: 16, xticks: [0, 8, 16], ymax: 100, yticks: [0, 50, 100], series: ss.map(([pts, color]) => ({ pts, color })) });
    out.push(...g, t(x0 + 120, 352, head, { size: 15, weight: 700 }));
  });
  out.push(t(80 + 120, 92, 'P. aurelia', { size: 13, weight: 700, color: BLUE }), t(395 + 120, 92, 'P. caudatum', { size: 13, weight: 700, color: ORANGE }));
  out.push(t(710 + 236, 168, 'P. aurelia ឈ្នះ', { size: 13, weight: 700, color: BLUE, anchor: 'end' }), t(710 + 236, 270, 'P. caudatum បាត់', { size: 13, weight: 700, color: ORANGE, anchor: 'end' }));
  out.push(t(W / 2, H - 14, 'អ័ក្សដេក៖ ថ្ងៃ; អ័ក្សឈរ៖ ចំនួនកោសិកា (ភាគរយនៃអតិបរមា)', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 12. Predator–prey cycles ─────────────────────────────────────────────────
function predatorPrey() {
  const W = 1000;
  const H = 430;
  const out = [title(W, 'វដ្តពពួកសត្វរំពា និងរំពា')];
  const prey = [];
  const pred = [];
  for (let i = 0; i <= 120; i++) {
    const x = (i / 120) * 24;
    prey.push([x, r1(60 + 40 * Math.sin((x / 8) * Math.PI * 2))]);
    pred.push([x, r1(26 + 12 * Math.sin(((x - 2) / 8) * Math.PI * 2))]);
  }
  const { out: g, X, Y } = lineChart({
    x0: 110,
    y0: 320,
    w: 780,
    h: 230,
    xmin: 0,
    xmax: 24,
    xticks: [0, 4, 8, 12, 16, 20, 24],
    ymax: 110,
    yticks: [0, 50, 100],
    series: [
      { pts: prey, color: GREEN },
      { pts: pred, color: RED },
    ],
    xlabel: 'ពេលវេលា (ឆ្នាំ)',
    ylabel: 'ចំនួន',
  });
  out.push(...g);
  out.push(line(X(2), Y(100), X(2), Y(0), { stroke: '#cbd5e1', sw: 1, dash: '4 4' }), line(X(4), Y(38), X(4), Y(0), { stroke: '#cbd5e1', sw: 1, dash: '4 4' }));
  out.push(arr(X(2), Y(104), X(4) - 2, Y(104), C.mute, { sw: 1.6 }), t(X(3), Y(104) - 10, 'យឺតពេល', { size: 12, color: C.mute }));
  out.push(...legend(330, H - 16, [['រំពា (កណ្ដុរ)', GREEN], ['សត្វរំពា (ទីទុយ)', RED]], 200));
  return svg(W, H, out);
}

// ── 13. Three kinds of symbiosis ─────────────────────────────────────────────
function symbiosis() {
  const W = 1000;
  const H = 390;
  const out = [title(W, 'សហប្រាណបីប្រភេទ')];
  const xs = [30, 360, 690];
  const pw = 280;
  const y = 60;
  const ph = 230;
  const heads = [
    ['ភាពប្រជួយ (+/+)', 'លីកែន៖ សារាយ + ផ្សិត', GREEN, '#f0fdf4'],
    ['ភាពបន្ទួម (+/0)', 'អរគីដេលើមែកឈើ', BLUE, '#eff6ff'],
    ['បរាសិតភាព (+/−)', 'ចៃលើស្បែកឆ្កែ', ORANGE, '#fff7ed'],
  ];
  xs.forEach((x, i) => {
    const [h1, h2, color, fill] = heads[i];
    out.push(rect(x, y, pw, ph, { fill, stroke: color, sw: 1.8, rx: 14 }), t(x + pw / 2, y + ph + 30, h1, { size: 16, weight: 700, color }), t(x + pw / 2, y + ph + 54, h2, { size: 13, color: C.mute }));
  });
  // Lichen: fungal threads around algal cells.
  const lx = xs[0] + 140;
  const ly = y + 110;
  const rand = rng(5);
  for (let i = 0; i < 14; i++) {
    const a = rand() * Math.PI * 2;
    const r = 20 + rand() * 60;
    out.push(path(`M${r1(lx + Math.cos(a) * 8)},${r1(ly + Math.sin(a) * 8)} Q${r1(lx + Math.cos(a + 0.6) * r)},${r1(ly + Math.sin(a + 0.6) * r * 0.7)} ${r1(lx + Math.cos(a) * (r + 30))},${r1(ly + Math.sin(a) * (r + 30) * 0.7)}`, { stroke: '#a8a29e', sw: 2.2 }));
  }
  const cells = [[-40, -20], [10, -36], [40, 4], [-10, 30], [-50, 26], [56, -34], [20, 44]];
  for (const [dx, dy] of cells) out.push(circle(lx + dx, ly + dy, 11, '#4ade80', '#166534', 1.4));
  out.push(...callout(lx + 40, ly + 4, xs[0] + 222, y + 200, 'សារាយ', { color: GREEN, size: 13, weight: 700 }), ...callout(lx - 70, ly - 2, xs[0] + 70, y + 200, 'ផ្សិត', { color: '#57534e', size: 13, weight: 700 }));
  out.push(t(lx, y + 26, 'ស្ករ → ផ្សិត  |  ទឹក អំបិលរ៉ែ → សារាយ', { size: 12, color: C.ink }));
  // Orchid on a branch.
  const ox = xs[1];
  out.push(path(`M${ox + 20},${y + 190} C${ox + 110},${y + 150} ${ox + 190},${y + 120} ${ox + 270},${y + 60}`, { stroke: '#78350f', sw: 9 }));
  const bx = ox + 150;
  const by = y + 136;
  for (const rot of [-60, -20, 20]) out.push(ell(r1(bx + 20 * Math.cos(((rot - 90) * Math.PI) / 180)), r1(by - 30 + 20 * Math.sin(((rot - 90) * Math.PI) / 180) + 20), 22, 7, { fill: '#4ade80', stroke: '#166534', sw: 1.2, rot }));
  for (let k = 0; k < 4; k++) out.push(path(`M${bx - 6 + k * 4},${by - 4} q ${-6 + k * 4},18 ${-2 + k * 3},34`, { stroke: '#a3a3a3', sw: 1.6 }));
  out.push(...flower(bx + 30, by - 62, 2, '#c084fc'), ...flower(bx - 16, by - 70, 1.7, '#c084fc'));
  out.push(...callout(bx + 4, by + 20, ox + 175, y + 205, 'ឫសស្រូបទឹកពីខ្យល់', { size: 13, color: BLUE }));
  // Tick on dog skin.
  const dx = xs[2];
  out.push(rect(dx + 20, y + 140, pw - 40, 70, { fill: '#fde7c7', stroke: '#b45309', sw: 1.4, rx: 8 }));
  for (let k = 0; k < 22; k++) out.push(line(dx + 30 + k * 10, y + 140, dx + 36 + k * 10, y + 122, { stroke: '#92400e', sw: 1.6 }));
  const tx = dx + 140;
  const ty = y + 100;
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) out.push(line(tx, ty + 8, tx + s * 30, ty + 8 + k * 14, { stroke: '#292524', sw: 1.6 }));
  out.push(ell(tx, ty, 22, 28, { fill: '#7c2d12', stroke: '#292524', sw: 1.4 }), path(`M${tx - 3},${ty + 28} L${tx},${y + 150} L${tx + 3},${ty + 28}`, { fill: '#292524', stroke: '#292524', sw: 1 }));
  out.push(...callout(tx, y + 150, dx + 200, y + 196, 'បឺតឈាម', { size: 12, color: RED, weight: 700 }), t(tx, y + 40, 'បរាសិត (+) / ធ្នូល (−)', { size: 13, weight: 700, color: ORANGE }));
  return svg(W, H, out);
}

// ── 14. Field mice and owls (exercise graph) ─────────────────────────────────
function owlMouse() {
  const W = 1000;
  const H = 430;
  const out = [title(W, 'លំហាត់៖ ពពួកកណ្ដុរវាល និងទីទុយ (ទិន្នន័យសម្មត)')];
  const mice = [20, 45, 70, 50, 25, 15, 30, 60, 55, 30, 20].map((v, i) => [i, v]);
  const owls = [6, 8, 12, 18, 14, 9, 6, 9, 15, 13, 8].map((v, i) => [i, v]);
  const { out: g } = lineChart({
    x0: 120,
    y0: 340,
    w: 760,
    h: 240,
    xmin: 0,
    xmax: 10,
    xticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    ymax: 80,
    yticks: [0, 20, 40, 60, 80],
    ymax2: 20,
    yticks2: [0, 5, 10, 15, 20],
    series: [
      { pts: mice, color: GREEN, dots: true },
      { pts: owls, color: RED, dots: true, axis: 'right', dash: '7 5' },
    ],
    xlabel: 'ឆ្នាំ',
    ylabel: 'កណ្ដុរ (រយក្បាល)',
    ylabel2: 'ទីទុយ (ក្បាល)',
    ycolor: GREEN,
    ycolor2: RED,
  });
  out.push(...g);
  out.push(...legend(330, H - 18, [['កណ្ដុរ (អ័ក្សឆ្វេង)', GREEN], ['ទីទុយ (អ័ក្សស្ដាំ)', RED, '7 5']], 220));
  return svg(W, H, out);
}

export const FIGS7 = {
  'bio-c7-levels': levels,
  'bio-c7-quadrat': quadrat,
  'bio-c7-mark-recapture': markRecapture,
  'bio-c7-quadrat-exercise': quadratExercise,
  'bio-c7-s-curve': sCurve,
  'bio-c7-rates': rates,
  'bio-c7-deer-graph': deerGraph,
  'bio-c7-limiting': limiting,
  'bio-c7-camouflage': camouflage,
  'bio-c7-interactions': interactions,
  'bio-c7-gause': gause,
  'bio-c7-predator-prey': predatorPrey,
  'bio-c7-symbiosis': symbiosis,
  'bio-c7-owl-mouse': owlMouse,
};
