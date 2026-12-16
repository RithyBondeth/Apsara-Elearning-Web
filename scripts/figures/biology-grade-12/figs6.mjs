// ជំពូកទី៦៖ ការវិវត្តនៃភាវៈរស់ — lesson figures (schematic, not to scale).
import { C, svg, t, title, rect, line, path, poly, circle, ell, callout, arr, cross } from './lib.mjs';

const r1 = (n) => +Number(n).toFixed(1);

const GREEN = '#16a34a';
const BROWN_L = '#d6b38a';
const SOIL = '#e7d3b1';
const WATER = '#bfdbfe';
const RED = '#dc2626';

// ── Small drawing helpers ────────────────────────────────────────────────────

/** A beetle seen from above, facing right. */
function beetle(x, y, color, o = {}) {
  const { s = 1, dim = false } = o;
  const k = (n) => r1(n * s);
  const legs = [];
  for (const dx of [-6, 0, 6]) legs.push(line(r1(x + dx * s), r1(y - 7 * s), r1(x + (dx - 3) * s), r1(y - 13 * s), { stroke: '#44403c', sw: 1.2 }), line(r1(x + dx * s), r1(y + 7 * s), r1(x + (dx - 3) * s), r1(y + 13 * s), { stroke: '#44403c', sw: 1.2 }));
  return [
    ...legs,
    ell(x, y, k(12), k(8), { fill: color, stroke: '#292524', sw: 1.2, opacity: dim ? 0.35 : undefined }),
    circle(r1(x + 13 * s), y, k(4.5), '#292524', '#292524', 1),
    line(r1(x - 11 * s), y, r1(x + 9 * s), y, { stroke: '#292524', sw: 0.8 }),
  ];
}

/** A simple perching bird facing left (a predator). */
function bird(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    path(`M${r1(x + 20 * s)},${r1(y + 6 * s)} L${r1(x + 46 * s)},${r1(y + 18 * s)} L${r1(x + 40 * s)},${r1(y + 2 * s)} Z`, { fill: '#475569', stroke: '#334155', sw: 1.2 }),
    ell(x, y, k(26), k(16), { fill: '#64748b', stroke: '#334155', sw: 1.4 }),
    ell(r1(x + 4 * s), r1(y + 2 * s), k(16), k(9), { fill: '#475569', stroke: '#334155', sw: 1, rot: -10 }),
    circle(r1(x - 24 * s), r1(y - 12 * s), k(11), '#64748b', '#334155', 1.4),
    poly([[x - 34 * s, y - 15 * s], [x - 48 * s, y - 10 * s], [x - 34 * s, y - 8 * s]], { fill: '#f59e0b', stroke: '#b45309', sw: 1 }),
    circle(r1(x - 27 * s), r1(y - 14 * s), k(2.2), C.ink, C.ink, 1),
  ];
}

/** A fish skeleton lying on its side, facing left. stone = mineralised (grey). */
function skeleton(x, y, s = 1, stone = false) {
  const c = stone ? '#57534e' : '#f8fafc';
  const st = stone ? '#292524' : '#64748b';
  const out = [line(r1(x - 34 * s), y, r1(x + 34 * s), y, { stroke: st, sw: 2.2 })];
  for (let i = -3; i <= 3; i++) {
    const xx = r1(x + i * 8 * s);
    const h = (10 - Math.abs(i) * 1.6) * s;
    out.push(line(xx, y, r1(xx + 3 * s), r1(y - h), { stroke: st, sw: 1.4 }), line(xx, y, r1(xx + 3 * s), r1(y + h), { stroke: st, sw: 1.4 }));
  }
  out.push(poly([[x - 34 * s, y - 9 * s], [x - 52 * s, y], [x - 34 * s, y + 9 * s]], { fill: c, stroke: st, sw: 1.4 }));
  out.push(poly([[x + 34 * s, y], [x + 50 * s, y - 11 * s], [x + 46 * s, y], [x + 50 * s, y + 11 * s]], { fill: c, stroke: st, sw: 1.4 }));
  out.push(circle(r1(x - 41 * s), r1(y - 2 * s), r1(2 * s), st, st, 1));
  return out;
}

/** A fan-shaped scallop shell. mode: 'shell' | 'mold' (hollow) | 'cast' (stone). */
function shell(x, y, s = 1, mode = 'shell') {
  const fill = mode === 'mold' ? '#a8a29e' : mode === 'cast' ? '#d6d3d1' : '#fde68a';
  const st = mode === 'mold' ? '#57534e' : mode === 'cast' ? '#57534e' : '#b45309';
  const R = 34 * s;
  const out = [path(`M${x},${r1(y + 12 * s)} L${r1(x - R)},${r1(y - 14 * s)} A${r1(R)},${r1(R)} 0 0 1 ${r1(x + R)},${r1(y - 14 * s)} Z`, { fill, stroke: st, sw: 1.6, dash: mode === 'mold' ? '4 3' : undefined })];
  for (let i = 1; i < 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    out.push(line(x, r1(y + 12 * s), r1(x + Math.cos(a) * R * 0.98), r1(y - 14 * s + Math.sin(a) * R * 0.98 + 0), { stroke: st, sw: 1 }));
  }
  return out;
}

/** Horizontal band of sediment with a little stipple. */
function layer(x, y, w, h, fill, o = {}) {
  const out = [rect(x, y, w, h, { fill, stroke: o.stroke ?? '#a8a29e', sw: 1 })];
  if (o.dots) for (let i = 0; i < w / 18; i++) out.push(circle(r1(x + 9 + i * 18 + ((i * 7) % 9) - 4), r1(y + h / 2 + ((i * 5) % 7) - 3), 1.3, o.dots, o.dots, 0.5));
  return out;
}

// ── 1. Finch beaks ───────────────────────────────────────────────────────────
function finchHead(x, y, kind) {
  const out = [
    ell(r1(x - 30), r1(y + 34), 44, 26, { fill: '#a16207', stroke: '#713f12', sw: 1.4, rot: -20 }),
    circle(x, y, 32, '#ca8a04', '#713f12', 1.6),
    circle(r1(x + 10), r1(y - 8), 4, C.ink, C.ink, 1),
  ];
  const bx = x + 28;
  if (kind === 'big') out.push(poly([[bx, y - 20], [bx + 38, y + 2], [bx, y + 22]], { fill: '#44403c', stroke: '#1c1917', sw: 1.4 }), line(bx, y + 2, bx + 36, y + 2, { stroke: '#a8a29e', sw: 1 }));
  if (kind === 'small') out.push(poly([[bx, y - 10], [bx + 24, y + 2], [bx, y + 13]], { fill: '#57534e', stroke: '#1c1917', sw: 1.4 }), line(bx, y + 2, bx + 22, y + 2, { stroke: '#a8a29e', sw: 1 }));
  if (kind === 'insect') out.push(poly([[bx, y - 5], [bx + 52, y + 2], [bx, y + 8]], { fill: '#57534e', stroke: '#1c1917', sw: 1.2 }));
  if (kind === 'nectar') out.push(path(`M${bx},${y - 5} Q${bx + 44},${y - 8} ${bx + 70},${y + 26} Q${bx + 38},${y + 4} ${bx},${y + 7} Z`, { fill: '#57534e', stroke: '#1c1917', sw: 1.2 }));
  return out;
}

function finches() {
  const W = 1000;
  const H = 380;
  const out = [title(W, 'ចំពុះបក្សីហ្វីញ បន្សាំតាមប្រភេទអាហារ')];
  const cols = [
    ['big', 'ចំពុះក្រាស់ ខ្លាំង', 'បំបែកគ្រាប់ធំរឹង'],
    ['small', 'ចំពុះខ្លី តូច', 'រើសគ្រាប់តូចៗ'],
    ['insect', 'ចំពុះស្ដើង ស្រួច', 'ចាប់សត្វល្អិត'],
    ['nectar', 'ចំពុះវែង កោង', 'ស្រូបទឹកដមផ្កា'],
  ];
  cols.forEach(([kind, a, b], i) => {
    const cx = 125 + i * 250;
    out.push(rect(cx - 110, 56, 220, 300, { fill: '#fffbeb', stroke: '#fde68a', sw: 1.2, rx: 12 }));
    out.push(finchHead(cx - 20, 130, kind));
    const fy = 262;
    if (kind === 'big') for (let k = 0; k < 3; k++) out.push(ell(cx - 30 + k * 30, fy, 13, 9, { fill: '#a16207', stroke: '#713f12', sw: 1.2 }));
    if (kind === 'small') for (let k = 0; k < 7; k++) out.push(ell(cx - 42 + k * 14, fy + ((k * 5) % 7) - 3, 4, 3, { fill: '#ca8a04', stroke: '#713f12', sw: 0.8 }));
    if (kind === 'insect') out.push(beetle(cx - 26, fy, '#65a30d', { s: 0.9 }), beetle(cx + 22, fy + 4, '#0f766e', { s: 0.9 }));
    if (kind === 'nectar') {
      out.push(line(cx, fy + 24, cx, fy - 2, { stroke: GREEN, sw: 2.4 }));
      for (let k = 0; k < 5; k++) out.push(ell(r1(cx + 12 * Math.cos((k * 2 * Math.PI) / 5)), r1(fy - 12 + 12 * Math.sin((k * 2 * Math.PI) / 5)), 9, 6, { fill: '#fbcfe8', stroke: '#db2777', sw: 1, rot: k * 72 }));
      out.push(circle(cx, fy - 12, 5, '#fde047', '#ca8a04', 1));
    }
    out.push(t(cx, 312, a, { size: 15, weight: 700 }), t(cx, 336, b, { size: 13, color: C.mute }));
  });
  return svg(W, H, out);
}

// ── 2. Natural selection, step by step ──────────────────────────────────────
function naturalSelection() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'ជម្រើសដោយធម្មជាតិ៖ សត្វល្អិតលើដីពណ៌ត្នោត')];
  const pw = 220;
  const xs = [20, 270, 520, 770];
  const heads = ['១. កូនច្រើនហួសប្រមាណ', '២. បម្រែបម្រួល', '៣. ប្រជែងដើម្បីរស់', '៤. ជំនាន់ក្រោយ'];
  const notes = [['មេបាមួយគូ ពងច្រើន', 'កូនច្រើនជាងអាហារគ្រប់គ្រាន់'], ['ពណ៌ខុសគ្នា៖ បៃតង និងត្នោត', 'នៅលើដីត្នោត'], ['បក្សីឃើញ និងចាប់ស៊ី', 'សត្វពណ៌បៃតងច្រើន'], ['សត្វពណ៌ត្នោតរស់ និងបន្តពូជ', 'ពណ៌ត្នោតក្លាយជាភាគច្រើន']];
  xs.forEach((x, i) => {
    out.push(rect(x, 56, pw, 250, { fill: SOIL, stroke: '#a16207', sw: 1.2, rx: 12 }), t(x + pw / 2, 84, heads[i], { size: 15, weight: 700 }));
    out.push(t(x + pw / 2, 332, notes[i][0], { size: 13 }), t(x + pw / 2, 354, notes[i][1], { size: 13, color: C.mute }));
    if (i < 3) out.push(arr(x + pw + 4, 180, x + pw + 26, 180, C.mute));
  });
  // 1. Parents and many eggs.
  out.push(beetle(80, 130, BROWN_L), beetle(160, 130, GREEN));
  for (let k = 0; k < 18; k++) out.push(circle(r1(60 + (k % 6) * 22), r1(190 + Math.floor(k / 6) * 26), 7, '#fefce8', '#a16207', 1.2));
  // 2. Variation.
  const mixed = ['g', 'b', 'g', 'g', 'b', 'g', 'b', 'g', 'g', 'b', 'g', 'g'];
  mixed.forEach((c, k) => out.push(beetle(r1(310 + (k % 4) * 46), r1(130 + Math.floor(k / 4) * 54), c === 'g' ? GREEN : BROWN_L)));
  // 3. Bird eats the conspicuous green ones.
  out.push(bird(690, 118, 0.9));
  mixed.forEach((c, k) => {
    const bx = r1(560 + (k % 4) * 46);
    const by = r1(170 + Math.floor(k / 4) * 44);
    out.push(beetle(bx, by, c === 'g' ? GREEN : BROWN_L, { dim: c === 'g' && k % 3 !== 2 }));
    if (c === 'g' && k % 3 !== 2) out.push(cross(bx, by, 9, RED, 2.4));
  });
  // 4. Next generation, mostly brown.
  const next = ['b', 'b', 'b', 'g', 'b', 'b', 'b', 'b', 'b', 'b', 'g', 'b'];
  next.forEach((c, k) => out.push(beetle(r1(810 + (k % 4) * 46), r1(130 + Math.floor(k / 4) * 54), c === 'g' ? GREEN : BROWN_L)));
  return svg(W, H, out);
}

// ── 3. Pesticide resistance over generations ─────────────────────────────────
function resistance() {
  const W = 1000;
  const H = 370;
  const out = [title(W, 'ការកើនឡើងនៃសត្វល្អិតធន់នឹងថ្នាំ ក្រោយបាញ់ថ្នាំម្ដងៗ')];
  const gens = [
    ['ជំនាន់ ១', 1],
    ['ជំនាន់ ២', 6],
    ['ជំនាន់ ៣', 13],
    ['ជំនាន់ ៤', 19],
  ];
  gens.forEach(([lab, nRes], g) => {
    const x0 = 40 + g * 245;
    out.push(rect(x0, 60, 200, 210, { fill: '#f0fdf4', stroke: '#86efac', sw: 1.2, rx: 12 }), t(x0 + 100, 88, lab, { size: 15, weight: 700 }));
    // 20 insects, resistant ones spread through the grid.
    const order = [7, 13, 2, 18, 10, 5, 15, 0, 11, 17, 3, 8, 19, 14, 1, 6, 12, 16, 4, 9];
    const res = new Set(order.slice(0, nRes));
    for (let k = 0; k < 20; k++) {
      const x = x0 + 30 + (k % 5) * 35;
      const y = 120 + Math.floor(k / 5) * 38;
      out.push(beetle(x, y, res.has(k) ? '#ef4444' : '#a3e635', { s: 0.85 }));
    }
    out.push(t(x0 + 100, 296, `ធន់ ${nRes * 5}%`, { size: 15, weight: 700, color: RED }));
    if (g < 3) {
      out.push(arr(x0 + 204, 165, x0 + 240, 165, C.mute));
      out.push(t(x0 + 222, 150, 'បាញ់', { size: 12, color: C.mute }));
    }
  });
  out.push(beetle(330, 340, '#ef4444'), t(366, 345, 'ធន់នឹងថ្នាំ (មានសែនធន់រួចស្រាប់)', { size: 13, anchor: 'start' }));
  out.push(beetle(640, 340, '#a3e635'), t(676, 345, 'មិនធន់', { size: 13, anchor: 'start' }));
  return svg(W, H, out);
}

// ── 4. Early vertebrate embryos ─────────────────────────────────────────────
function embryo(x, y, o = {}) {
  const { head = 1, buds = false, color = '#fecdd3', st = '#be123c' } = o;
  const out = [];
  // Curled body ending in a tail.
  out.push(path(`M${x - 14},${y - 34} C${x - 46},${y - 10} ${x - 40},${y + 46} ${x - 2},${y + 52} C${x + 26},${y + 56} ${x + 36},${y + 36} ${x + 22},${y + 30} C${x + 12},${y + 26} ${x + 12},${y + 40} ${x - 2},${y + 38} C${x - 22},${y + 34} ${x - 22},${y - 4} ${x + 6},${y - 22} Z`, { fill: color, stroke: st, sw: 1.6 }));
  out.push(circle(x - 2, r1(y - 40), r1(22 * head), color, st, 1.6));
  out.push(circle(r1(x + 6 * head), r1(y - 44), 3.5, st, st, 1));
  // Gill slits on the neck.
  for (let k = 0; k < 3; k++) out.push(path(`M${x + 4 + k * 0},${r1(y - 14 + k * 7)} q8,-2 12,2`, { stroke: st, sw: 1.6 }));
  if (buds) out.push(ell(x - 26, y + 8, 6, 4, { fill: color, stroke: st, sw: 1.2 }), ell(x - 18, y + 38, 6, 4, { fill: color, stroke: st, sw: 1.2 }));
  return out;
}

function embryos() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'ដំណាក់កាលដំបូងនៃអំប្រ៊ីយ៉ុងសត្វឆ្អឹងកង')];
  const cols = [
    ['ត្រី', { head: 0.9 }],
    ['កង្កែប', { head: 0.95, buds: true }],
    ['មាន់', { head: 1.05, buds: true }],
    ['មនុស្ស', { head: 1.2, buds: true }],
  ];
  cols.forEach(([name, o], i) => {
    const cx = 185 + i * 235;
    out.push(rect(cx - 100, 54, 200, 210, { fill: '#fff1f2', stroke: '#fecdd3', sw: 1.2, rx: 12 }));
    out.push(embryo(cx + 6, 160, o));
    out.push(t(cx, 290, name, { size: 16, weight: 700 }));
  });
  out.push(callout(201, 151, 80, 104, 'រន្ធស្រកី', { size: 13, color: '#be123c', weight: 700 }));
  out.push(callout(222, 200, 236, 244, 'កន្ទុយ', { size: 13, color: '#be123c', weight: 700 }));
  // What the shared structures become.
  out.push(rect(40, 316, 920, 108, { fill: '#f8fafc', stroke: C.glass, sw: 1, rx: 10 }));
  out.push(t(60, 346, 'ក្រោយមក៖', { size: 14, weight: 700, anchor: 'start' }));
  out.push(t(60, 374, 'រន្ធស្រកី → ស្រកីពិត (ត្រី) | ផ្នែកនៃត្រចៀក និងក (បក្សី ថនិកសត្វ)', { size: 14, anchor: 'start' }));
  out.push(t(60, 402, 'កន្ទុយ → កន្ទុយ (ត្រី កង្កែបតូច មាន់) | រួមតូចជាឆ្អឹងគូទ (មនុស្ស)', { size: 14, anchor: 'start' }));
  return svg(W, H, out);
}

// ── 5. Homologous forelimbs ─────────────────────────────────────────────────
const BONE = { hum: '#2563eb', fore: '#059669', wrist: '#d97706', hand: '#dc2626' };
const bone = (x1, y1, x2, y2, c, sw) => line(r1(x1), r1(y1), r1(x2), r1(y2), { stroke: c, sw, cap: 'round' });
const wrist = (x, y, n = 5, w = 26) => Array.from({ length: n }, (_, k) => circle(r1(x - w / 2 + (k * w) / (n - 1)), r1(y + (k % 2) * 6), 4.5, '#fde68a', BONE.wrist, 1.4));

function homologous() {
  const W = 1000;
  const H = 470;
  const out = [title(W, 'សរីរាង្គអូម៉ូឡូក៖ ដៃមុខនៃថនិកសត្វ')];
  const heads = [['មនុស្ស', 'ចាប់'], ['ឆ្មា', 'ដើរ'], ['ផ្សោត', 'ហែល'], ['ប្រចៀវ', 'ហើរ']];
  heads.forEach(([a, b], i) => {
    const cx = 125 + i * 250;
    out.push(rect(cx - 112, 50, 224, 344, { fill: '#f8fafc', stroke: '#e2e8f0', sw: 1.2, rx: 12 }), t(cx, 78, a, { size: 16, weight: 700 }), t(cx, 98, `(${b})`, { size: 13, color: C.mute }));
  });
  // Human.
  let x = 125;
  out.push(bone(x, 118, x, 212, BONE.hum, 12), bone(x - 7, 224, x - 10, 300, BONE.fore, 7), bone(x + 7, 224, x + 10, 300, BONE.fore, 7), wrist(x, 314));
  [-22, -11, 0, 11, 22].forEach((d, k) => out.push(bone(x + d * 0.6, 330, x + d * 1.1 - (k === 0 ? 10 : 0), k === 0 ? 362 : 376, BONE.hand, 4.5)));
  // Cat.
  x = 375;
  out.push(bone(x - 24, 118, x + 6, 202, BONE.hum, 12), bone(x + 2, 214, x - 6, 296, BONE.fore, 7), bone(x + 14, 214, x + 8, 296, BONE.fore, 7), wrist(x + 2, 310, 4, 20));
  [-16, -6, 4, 14, 24].forEach((d) => out.push(bone(x + d * 0.5, 324, x + d * 0.9 + 14, 352, BONE.hand, 4.5)));
  // Dolphin flipper.
  x = 625;
  out.push(path(`M${x - 34},130 C${x - 60},220 ${x - 50},330 ${x - 6},380 C${x + 30},350 ${x + 48},240 ${x + 34},130 Z`, { fill: '#e0f2fe', stroke: '#7dd3fc', sw: 1.4 }));
  out.push(bone(x, 128, x, 170, BONE.hum, 16), bone(x - 9, 182, x - 11, 220, BONE.fore, 9), bone(x + 9, 182, x + 11, 220, BONE.fore, 9), wrist(x, 236, 5, 30));
  [-22, -11, 0, 11, 22].forEach((d, k) => out.push(bone(x + d * 0.7, 254, x + d * 0.8 - 6, 290 + [10, 60, 84, 64, 20][k], BONE.hand, 4.5)));
  // Bat wing.
  x = 875;
  const wrX = x - 30;
  const wrY = 214;
  const tips = [[x + 60, 300], [x + 72, 236], [x + 50, 168], [x - 18, 140]];
  out.push(path(`M${x - 80},360 L${tips[0][0]},${tips[0][1]} L${tips[1][0]},${tips[1][1]} L${tips[2][0]},${tips[2][1]} L${tips[3][0]},${tips[3][1]} L${wrX},${wrY} L${x - 74},250 Z`, { fill: '#f1f5f9', stroke: '#cbd5e1', sw: 1.2 }));
  out.push(bone(x - 80, 340, x - 70, 262, BONE.hum, 10), bone(x - 66, 252, wrX, wrY + 4, BONE.fore, 6), bone(x - 70, 256, wrX - 2, wrY + 10, BONE.fore, 3), wrist(wrX, wrY - 4, 3, 14));
  out.push(bone(wrX, wrY - 14, wrX - 10, wrY - 30, BONE.hand, 4));
  tips.forEach(([tx, ty]) => out.push(bone(wrX + 4, wrY - 2, tx, ty, BONE.hand, 3.5)));
  // Legend.
  const key = [[BONE.hum, 'ឆ្អឹងដើមដៃ'], [BONE.fore, 'ឆ្អឹងកំភួនដៃ'], [BONE.wrist, 'ឆ្អឹងកដៃ'], [BONE.hand, 'ឆ្អឹងប្រអប់ដៃ និងម្រាម']];
  let kx = 120;
  key.forEach(([c, s]) => {
    out.push(line(kx, 430, kx + 26, 430, { stroke: c, sw: 8 }), t(kx + 34, 435, s, { size: 14, anchor: 'start' }));
    kx += s.length > 12 ? 270 : 190;
  });
  return svg(W, H, out);
}

// ── 6. Primate branching tree with a time axis ───────────────────────────────
function cladogram(out, tips, joins, o) {
  // tips: [[x, label]]; joins: [[i, j, depthY]] joins subtrees whose root x's are known.
  const { yTop, color = C.ink } = o;
  const node = tips.map(([x]) => ({ x, y: yTop }));
  for (const [a, b, y] of joins) {
    const A = node[a];
    const Bn = node[b];
    out.push(line(A.x, A.y, A.x, y, { stroke: color, sw: 4, cap: 'square' }), line(Bn.x, Bn.y, Bn.x, y, { stroke: color, sw: 4, cap: 'square' }), line(A.x, y, Bn.x, y, { stroke: color, sw: 4, cap: 'square' }));
    const m = { x: (A.x + Bn.x) / 2, y };
    node[a] = m;
    node[b] = m;
    for (let k = 0; k < node.length; k++) if (node[k] === A || node[k] === Bn) node[k] = m;
  }
  return node;
}

function tree() {
  const W = 1000;
  const H = 470;
  const out = [title(W, 'ដើមឈើបែកមែកនៃព្រីម៉ាត (ផ្អែកលើការប្រៀបធៀប ADN)')];
  const yTop = 100;
  const scale = 11; // px per million years
  const tips = [[260, 'មនុស្ស'], [380, 'ស៊ីមប៉ង់ស៊េ'], [500, 'ហ្គោរីល'], [620, 'អូរ៉ង់អ៊ូតង'], [740, 'គីបូន'], [860, 'ម៉ាកាក']];
  tips.forEach(([x, s]) => out.push(rect(x - 56, 60, 112, 30, { fill: '#ede9fe', stroke: C.violet, sw: 1.2, rx: 8 }), t(x, 80, s, { size: 14, weight: 700 })));
  const yAt = (ma) => yTop + ma * scale;
  cladogram(out, tips, [[0, 1, yAt(6.5)], [0, 2, yAt(9)], [0, 3, yAt(15)], [0, 4, yAt(19)], [0, 5, yAt(28)]], { yTop, color: '#4c1d95' });
  // Time axis.
  out.push(line(120, yTop, 120, yAt(30), { stroke: C.mute, sw: 1.4 }));
  for (const ma of [0, 5, 10, 15, 20, 25, 30]) out.push(line(114, yAt(ma), 120, yAt(ma), { stroke: C.mute, sw: 1.4 }), t(106, yAt(ma) + 5, String(ma), { size: 12, color: C.mute, anchor: 'end' }));
  out.push(t(60, yAt(22) - 10, 'លានឆ្នាំ', { size: 13, color: C.mute }), t(60, yAt(22) + 10, 'មុន', { size: 13, color: C.mute }));
  out.push(callout(320, yAt(6.5), 240, yAt(11.5), 'បុព្វបុរសរួមថ្មីបំផុត', { size: 13, color: C.violet, weight: 700 }));
  out.push(t(W / 2, H - 14, 'ចំណុចបែកនីមួយៗ = បុព្វបុរសរួម; ចំណុចបែកនៅជិតចុង = ទំនាក់ទំនងជិត (តួលេខប្រហាក់ប្រហែល)', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 7. Tree from the W–X–Y–Z distance table ─────────────────────────────────
function treeExercise() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'សង់ដើមឈើពីតារាងចម្ងាយ')];
  // Table on the left.
  const names = ['W', 'X', 'Y', 'Z'];
  const D = [[0, 2, 9, 17], [2, 0, 10, 18], [9, 10, 0, 16], [17, 18, 16, 0]];
  const tx = 40;
  const ty = 80;
  const cw = 58;
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) {
    const x = tx + j * cw;
    const y = ty + i * 44;
    const head = i === 0 || j === 0;
    const hot = (i === 1 && j === 2) || (i === 2 && j === 1);
    out.push(rect(x, y, cw, 44, { fill: hot ? '#fde68a' : head ? '#ede9fe' : '#fff', stroke: C.glass, sw: 1 }));
    const s = i === 0 && j === 0 ? '' : i === 0 ? names[j - 1] : j === 0 ? names[i - 1] : i === j ? '—' : String(D[i - 1][j - 1]);
    out.push(t(x + cw / 2, y + 28, s, { size: 16, weight: head || hot ? 700 : 400 }));
  }
  out.push(t(tx + 2.5 * cw, ty + 5 * 44 + 30, 'គូខុសតិចបំផុត W–X (2) ភ្ជាប់មុន', { size: 13, color: '#b45309', weight: 700 }));
  out.push(arr(345, 190, 400, 190, C.mute));
  // Tree on the right.
  const yTop = 90;
  const tips = [[480, 'W'], [580, 'X'], [700, 'Y'], [840, 'Z']];
  tips.forEach(([x, s]) => out.push(circle(x, yTop - 18, 18, '#ede9fe', C.violet, 1.4), t(x, yTop - 12, s, { size: 16, weight: 700 })));
  cladogram(out, tips, [[0, 1, 150], [0, 2, 240], [0, 3, 330]], { yTop: yTop, color: '#4c1d95' });
  out.push(t(545, 140, '2', { size: 14, weight: 700, color: '#b45309', anchor: 'end' }), t(615, 230, '9–10', { size: 14, weight: 700, color: '#b45309', anchor: 'end' }), t(700, 320, '16–18', { size: 14, weight: 700, color: '#b45309', anchor: 'end' }));
  out.push(t(700, 372, 'ឆ្ពោះទៅគល់ = បុព្វបុរសរួមចាស់ជាង', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 8. Speciation by a geographic barrier ───────────────────────────────────
function critter(x, y, color) {
  return [ell(x, y, 10, 7, { fill: color, stroke: '#292524', sw: 1 }), circle(r1(x + 10), r1(y - 4), 5, color, '#292524', 1), circle(r1(x + 9), r1(y - 10), 2.5, color, '#292524', 0.8)];
}

function speciation() {
  const W = 1000;
  const H = 360;
  const out = [title(W, 'ការកើតប្រភេទថ្មីដោយរបាំងភូមិសាស្ត្រ')];
  const pw = 220;
  const xs = [20, 270, 520, 770];
  const heads = ['១. ក្រុមតែមួយ', '២. ទន្លេបំបែក', '៣. ជម្រើសខុសគ្នា', '៤. ប្រភេទពីរ'];
  const notes = ['បន្តពូជជាមួយគ្នា', 'លែងជួបគ្នា', 'ព្រៃ ↔ វាលស្ងួត', 'ជួបគ្នាវិញ តែលែងបន្តពូជ'];
  const pts = [[40, 60], [70, 120], [140, 70], [60, 150], [120, 160], [170, 130], [30, 110], [100, 30], [180, 40]];
  xs.forEach((x, i) => {
    out.push(rect(x, 56, pw, 220, { fill: i === 2 ? 'none' : '#ecfccb', stroke: '#84cc16', sw: 1.2, rx: 12 }));
    if (i === 2) out.push(rect(x, 56, pw / 2, 220, { fill: '#bbf7d0', stroke: 'none' }), rect(x + pw / 2, 56, pw / 2, 220, { fill: '#fde68a', stroke: 'none' }), rect(x, 56, pw, 220, { fill: 'none', stroke: '#84cc16', sw: 1.2, rx: 12 }));
    if (i === 1 || i === 2) out.push(path(`M${x + 100},56 C${x + 130},110 ${x + 90},170 ${x + 120},276`, { stroke: '#3b82f6', sw: 18 }));
    if (i === 3) out.push(path(`M${x + 100},56 C${x + 130},110 ${x + 90},170 ${x + 120},276`, { stroke: '#d6d3d1', sw: 18, dash: '6 6' }));
    out.push(t(x + pw / 2, 300, heads[i], { size: 15, weight: 700 }), t(x + pw / 2, 324, notes[i], { size: 13, color: C.mute }));
    if (i < 3) out.push(arr(x + pw + 4, 166, x + pw + 26, 166, C.mute));
    pts.forEach(([px, py]) => {
      const left = px < 100;
      let c = '#a8a29e';
      if (i >= 2) c = left ? '#15803d' : '#d97706';
      if (i === 1 && Math.abs(px - 110) < 15) return;
      out.push(critter(x + px + (i >= 1 && !left ? 20 : 0), 76 + py, c));
    });
  });
  out.push(line(xs[3] + 82, 192, xs[3] + 168, 146, { stroke: RED, sw: 1.6, dash: '5 4' }), cross(xs[3] + 125, 169, 11, RED, 3.2));
  return svg(W, H, out);
}

// ── 9. How a fossil forms ───────────────────────────────────────────────────
function fossilization() {
  const W = 1000;
  const H = 380;
  const out = [title(W, 'ដំណាក់កាលនៃការកកើតផូស៊ីលក្នុងសិលាកម្ទេចកំណ')];
  const pw = 180;
  const caps = [['① ត្រីងាប់', 'ធ្លាក់ទៅបាតទឹក'], ['② កម្ទេចកំណ', 'គ្របពីលើយ៉ាងឆាប់'], ['③ ច្រើនលានឆ្នាំ', 'រ៉ែជំនួសឆ្អឹង → ថ្ម'], ['④ ចលនាដី', 'លើកស្រទាប់ឡើង'], ['⑤ សំណឹក', 'បើកផូស៊ីលលើផ្ទៃ']];
  caps.forEach(([a, b], i) => {
    const x = 16 + i * 196;
    const y = 60;
    out.push(rect(x, y, pw, 230, { fill: '#fff', stroke: C.glass, sw: 1, rx: 10 }));
    const cols = ['#fde68a', '#e7d3b1', '#d6b38a', '#c4a484'];
    if (i <= 2) {
      // Water on top, layers below.
      out.push(rect(x + 1, y + 1, pw - 2, 120, { fill: WATER, stroke: 'none' }));
      const nL = i === 0 ? 1 : i === 1 ? 2 : 4;
      const h = 108 / nL;
      for (let k = 0; k < nL; k++) out.push(layer(x + 1, y + 229 - (k + 1) * h, pw - 2, h, cols[k % 4], { dots: '#a16207' }));
      const fy = i === 0 ? y + 229 - h - 4 : y + 229 - 1.5 * h;
      out.push(skeleton(x + pw / 2, r1(fy), 0.95, i === 2));
    } else {
      // Raised land with layers; erosion cuts the top in panel 5.
      out.push(rect(x + 1, y + 1, pw - 2, 228, { fill: '#e0f2fe', stroke: 'none' }));
      const top = i === 3 ? y + 70 : y + 70;
      const ridge = i === 3 ? `M${x + 1},${top} L${x + pw - 1},${top}` : `M${x + 1},${top + 40} L${x + 60},${top + 40} L${x + 90},${top + 92} L${x + 130},${top + 92} L${x + pw - 1},${top + 20}`;
      const surface = i === 3 ? [[x + 1, top], [x + pw - 1, top]] : [[x + 1, top + 40], [x + 60, top + 40], [x + 90, top + 92], [x + 130, top + 92], [x + pw - 1, top + 20]];
      out.push(poly([...surface, [x + pw - 1, y + 229], [x + 1, y + 229]], { fill: '#d6b38a', stroke: '#92400e', sw: 1.2 }));
      for (let k = 1; k < 5; k++) out.push(line(x + 1, top + k * 32, x + pw - 1, top + k * 32 - 10, { stroke: '#a16207', sw: 1, dash: '6 3' }));
      out.push(path(ridge, { stroke: '#92400e', sw: 1.6 }));
      out.push(skeleton(x + pw / 2 + 10, top + 98, 0.85, true));
      if (i === 4) out.push(callout(x + 120, top + 92, x + 150, top - 12, 'ផូស៊ីល', { size: 13, weight: 700 }));
    }
    out.push(t(x + pw / 2, 318, a, { size: 15, weight: 700 }), t(x + pw / 2, 342, b, { size: 13, color: C.mute }));
    if (i < 4) out.push(arr(x + pw + 1, 175, x + pw + 15, 175, C.mute));
  });
  return svg(W, H, out);
}

// ── 10. Mold and cast ───────────────────────────────────────────────────────
function molds() {
  const W = 1000;
  const H = 340;
  const out = [title(W, 'ការកកើតពុម្ពក្រៅ និងពុម្ពក្នុង')];
  const caps = [['១. សំបកក្នុងកម្ទេចកំណ', 'កម្ទេចកំណគ្របជុំវិញ'], ['២. ពុម្ពក្រៅ', 'សំបករលាយ ទុកប្រហោង'], ['៣. ពុម្ពក្នុង', 'រ៉ែ/កម្ទេចកំណបំពេញប្រហោង'], ['៤. បំបែកថ្ម', 'ឃើញទាំងពុម្ពក្រៅ និងក្នុង']];
  caps.forEach(([a, b], i) => {
    const x = 20 + i * 245;
    out.push(rect(x, 56, 220, 190, { fill: '#d6b38a', stroke: '#92400e', sw: 1.2, rx: 10 }));
    for (let k = 1; k < 4; k++) out.push(line(x + 2, 56 + k * 48, x + 218, 56 + k * 48, { stroke: '#a16207', sw: 1, dash: '6 3' }));
    const cx = x + 110;
    if (i === 0) out.push(shell(cx, 160, 1.4, 'shell'));
    if (i === 1) out.push(shell(cx, 160, 1.4, 'mold'));
    if (i === 2) out.push(shell(cx, 160, 1.4, 'cast'));
    if (i === 3) {
      out.push(rect(x + 2, 58, 216, 186, { fill: '#fff', stroke: 'none', rx: 8 }));
      out.push(rect(x + 14, 90, 90, 110, { fill: '#d6b38a', stroke: '#92400e', sw: 1.2, rx: 6 }), shell(x + 59, 160, 1.0, 'mold'));
      out.push(shell(x + 160, 160, 1.0, 'cast'));
      out.push(t(x + 59, 226, 'ពុម្ពក្រៅ', { size: 13, weight: 700 }), t(x + 160, 226, 'ពុម្ពក្នុង', { size: 13, weight: 700 }));
    }
    out.push(t(x + 110, 278, a, { size: 15, weight: 700 }), t(x + 110, 302, b, { size: 13, color: C.mute }));
    if (i < 3) out.push(arr(x + 222, 150, x + 243, 150, C.mute));
  });
  return svg(W, H, out);
}

// ── 11. Rock strata and relative age ────────────────────────────────────────
function trilobite(x, y, s = 1) {
  const k = (n) => r1(n * s);
  const out = [ell(x, y, k(16), k(22), { fill: '#a8a29e', stroke: '#44403c', sw: 1.2 }), path(`M${r1(x - 16 * s)},${r1(y - 10 * s)} Q${x},${r1(y - 34 * s)} ${r1(x + 16 * s)},${r1(y - 10 * s)}`, { fill: '#a8a29e', stroke: '#44403c', sw: 1.2 })];
  for (let i = -2; i <= 3; i++) out.push(line(r1(x - 15 * s), r1(y + i * 5 * s), r1(x + 15 * s), r1(y + i * 5 * s), { stroke: '#44403c', sw: 0.8 }));
  out.push(line(r1(x - 5 * s), r1(y - 14 * s), r1(x - 5 * s), r1(y + 20 * s), { stroke: '#44403c', sw: 0.8 }), line(r1(x + 5 * s), r1(y - 14 * s), r1(x + 5 * s), r1(y + 20 * s), { stroke: '#44403c', sw: 0.8 }));
  return out;
}

function leaf(x, y, s = 1, rot = 0) {
  return [ell(x, y, r1(22 * s), r1(9 * s), { fill: '#86efac', stroke: '#15803d', sw: 1.2, rot }), line(r1(x - 22 * s), y, r1(x + 22 * s), y, { stroke: '#15803d', sw: 0.8 })];
}

function fern(x, y, s = 1) {
  const out = [line(x, r1(y + 26 * s), x, r1(y - 26 * s), { stroke: '#166534', sw: 1.6 })];
  for (let i = 0; i < 6; i++) {
    const yy = r1(y + 20 * s - i * 8 * s);
    const w = (14 - i * 1.6) * s;
    out.push(ell(r1(x - w / 2 - 1), yy, r1(w / 2), r1(2.5 * s), { fill: '#4ade80', stroke: '#166534', sw: 0.8, rot: 20 }), ell(r1(x + w / 2 + 1), yy, r1(w / 2), r1(2.5 * s), { fill: '#4ade80', stroke: '#166534', sw: 0.8, rot: -20 }));
  }
  return out;
}

function strata() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'ស្រទាប់សិលា៖ ផូស៊ីលក្នុងស្រទាប់ក្រោម ចាស់ជាងផូស៊ីលក្នុងស្រទាប់លើ')];
  const x0 = 120;
  const w = 620;
  const fills = ['#f5e6c8', '#e7d3b1', '#d6b38a', '#c9a77c', '#b08d62'];
  const names = ['ស្លឹករុក្ខជាតិមានផ្កា', 'សំបកខ្យង', 'ត្រី', 'រុក្ខជាតិដូចស្លឹកគ្រៃ', 'ត្រីឡូប៊ីត'];
  for (let k = 0; k < 5; k++) {
    const y = 60 + k * 70;
    out.push(layer(x0, y, w, 70, fills[k], { dots: '#92400e' }));
    out.push(t(x0 + w + 20, y + 42, names[k], { size: 14, anchor: 'start' }));
    const cy = y + 35;
    for (let j = 0; j < 4; j++) {
      const cx = x0 + 80 + j * 150;
      if (k === 0) out.push(leaf(cx, cy, 0.9, j * 30 - 30));
      if (k === 1) out.push(shell(cx, cy + 6, 0.55, 'cast'));
      if (k === 2) out.push(skeleton(cx, cy, 0.6, true));
      if (k === 3) out.push(fern(cx, cy, 0.9));
      if (k === 4) out.push(trilobite(cx, cy + 4, 0.8));
    }
  }
  out.push(arr(70, 80, 70, 400, '#92400e', { sw: 3 }));
  out.push(t(70, 70, 'ក្មេង', { size: 14, weight: 700, color: '#92400e' }), t(70, 424, 'ចាស់', { size: 14, weight: 700, color: '#92400e' }));
  return svg(W, H, out);
}

// ── 12. Half-life curve ─────────────────────────────────────────────────────
function halfLife() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'ពាក់កណ្ដាលជីវិត៖ បរិមាណ C14 ដែលនៅសល់')];
  const X0 = 120;
  const Y0 = 360;
  const sx = 180;
  const sy = 2.6;
  out.push(line(X0, Y0, X0 + 4.3 * sx, Y0, { stroke: C.ink, sw: 1.6 }), line(X0, Y0, X0, Y0 - 108 * sy, { stroke: C.ink, sw: 1.6 }));
  for (const p of [0, 25, 50, 75, 100]) out.push(line(X0 - 6, Y0 - p * sy, X0, Y0 - p * sy, { stroke: C.ink, sw: 1.2 }), line(X0, Y0 - p * sy, X0 + 4.2 * sx, Y0 - p * sy, { stroke: '#e2e8f0', sw: 1 }), t(X0 - 12, Y0 - p * sy + 5, `${p}%`, { size: 13, anchor: 'end', color: C.mute }));
  const years = ['0', '5 730', '11 460', '17 190', '22 920'];
  for (let n = 0; n <= 4; n++) out.push(line(X0 + n * sx, Y0, X0 + n * sx, Y0 + 6, { stroke: C.ink, sw: 1.2 }), t(X0 + n * sx, Y0 + 24, String(n), { size: 14, weight: 700 }), t(X0 + n * sx, Y0 + 44, years[n], { size: 12, color: C.mute }));
  out.push(t(X0 + 2 * sx, Y0 + 68, 'ចំនួនពាក់កណ្ដាលជីវិត (លើ) និងឆ្នាំ (ក្រោម)', { size: 13, color: C.mute }));
  const pts = [];
  for (let k = 0; k <= 84; k++) {
    const n = k / 20;
    pts.push([X0 + n * sx, Y0 - 100 * Math.pow(0.5, n) * sy]);
  }
  out.push(poly(pts, { close: false, stroke: C.violet, sw: 3 }));
  const labs = ['1', '½', '¼', '⅛', '1/16'];
  for (let n = 0; n <= 4; n++) {
    const y = Y0 - 100 * Math.pow(0.5, n) * sy;
    out.push(line(X0 + n * sx, Y0, X0 + n * sx, y, { stroke: C.violet, sw: 1, dash: '4 3' }), circle(X0 + n * sx, r1(y), 6, '#fff', C.violet, 2.4), t(X0 + n * sx + 14, r1(y - 10), labs[n], { size: 16, weight: 700, color: C.violet, anchor: 'start' }));
  }
  out.push(t(X0 + 3.2 * sx, 120, 'T½ នៃ C14 = 5 730 ឆ្នាំ', { size: 15, weight: 700 }), t(X0 + 3.2 * sx, 146, 'អាយុ = n × T½', { size: 15, weight: 700, color: C.violet }));
  return svg(W, H, out);
}

// ── 13. Strata exercise with dated ash beds ─────────────────────────────────
function strataExercise() {
  const W = 1000;
  const H = 405;
  const out = [title(W, 'លំហាត់៖ ស្រទាប់សិលា និងស្រទាប់ផេះភ្នំភ្លើង')];
  const x0 = 140;
  const w = 520;
  const rows = [
    ['A', '#f5e6c8', 70, 'ផូស៊ីលស្លឹករុក្ខជាតិមានផ្កា'],
    ['B', '#57534e', 30, 'ផេះភ្នំភ្លើង — 66 លានឆ្នាំ'],
    ['C', '#d6b38a', 90, 'ផូស៊ីលឆ្អឹងដាយណូស័រ'],
    ['D', '#57534e', 30, 'ផេះភ្នំភ្លើង — 80 លានឆ្នាំ'],
    ['E', '#b08d62', 80, 'ផូស៊ីលត្រីឡូប៊ីត'],
  ];
  let y = 70;
  rows.forEach(([id, fill, h, s]) => {
    const ash = fill === '#57534e';
    out.push(layer(x0, y, w, h, fill, { dots: ash ? '#e7e5e4' : '#92400e' }));
    out.push(circle(x0 - 34, y + h / 2, 16, '#fff', C.ink, 1.4), t(x0 - 34, y + h / 2 + 6, id, { size: 16, weight: 700 }));
    out.push(t(x0 + w + 20, y + h / 2 + 5, s, { size: 14, anchor: 'start', weight: ash ? 700 : 400, color: ash ? RED : C.ink }));
    const cy = y + h / 2;
    if (id === 'A') for (let j = 0; j < 4; j++) out.push(leaf(x0 + 70 + j * 130, cy, 0.9, j * 25 - 20));
    if (id === 'C') {
      for (let j = 0; j < 2; j++) {
        const bx = x0 + 140 + j * 220;
        out.push(line(bx - 40, cy, bx + 40, cy + 6, { stroke: '#f8fafc', sw: 10 }), circle(bx - 44, cy - 2, 9, '#f8fafc', '#a8a29e', 1.2), circle(bx - 44, cy + 8, 8, '#f8fafc', '#a8a29e', 1.2), circle(bx + 44, cy + 3, 9, '#f8fafc', '#a8a29e', 1.2), circle(bx + 44, cy + 13, 8, '#f8fafc', '#a8a29e', 1.2));
      }
    }
    if (id === 'E') for (let j = 0; j < 4; j++) out.push(trilobite(x0 + 70 + j * 130, cy + 4, 0.75));
    y += h;
  });
  out.push(rect(x0 + w + 14, 70 + 70 + 30 + 4, 300, 82, { fill: '#fef2f2', stroke: '#fecaca', sw: 1.2, rx: 8 }));
  out.push(t(x0 + w + 164, 70 + 70 + 30 + 34, 'ដាយណូស័រ (C)៖', { size: 14, weight: 700 }), t(x0 + w + 164, 70 + 70 + 30 + 62, 'ចន្លោះ 66 និង 80 លានឆ្នាំ', { size: 14, weight: 700, color: RED }));
  out.push(arr(70, 90, 70, 360, '#92400e', { sw: 3 }), t(70, 76, 'ក្មេង', { size: 13, weight: 700, color: '#92400e' }), t(70, 384, 'ចាស់', { size: 13, weight: 700, color: '#92400e' }));
  return svg(W, H, out);
}

// ── 14. Geologic time column ────────────────────────────────────────────────
function geologicTime() {
  const W = 1000;
  const H = 610;
  const out = [title(W, 'ធរណីកាល (លានឆ្នាំមុន — ប្រហាក់ប្រហែល)')];
  const eras = [
    ['សេណូសូអ៊ិច', '#fde68a', '#b45309', [['ក្វាទែនែ', '2,6', 'មនុស្សបច្ចុប្បន្ន'], ['ទែស្យែ', '66', 'ថនិកសត្វ និងរុក្ខជាតិមានផ្ការីកចម្រើន']]],
    ['មេសូសូអ៊ិច', '#bbf7d0', '#15803d', [['ក្រេតាសេ', '145', 'រុក្ខជាតិមានផ្កាដំបូង; ដាយណូស័រផុតពូជ'], ['ស៊ូរ៉ាស៊ិច', '201', 'ដាយណូស័រគ្រប់គ្រង; បក្សីដំបូង'], ['ទ្រីយ៉ាស', '252', 'ដាយណូស័រ និងថនិកសត្វដំបូង']]],
    ['ប៉ាលេអូសូអ៊ិច', '#bfdbfe', '#1d4ed8', [['ពែម្យាង', '299', 'ល្មូនរីករាលដាល; ការផុតពូជធំ'], ['កាបូនីភែ', '359', 'ព្រៃធំៗ (ធ្យូងថ្ម); ល្មូនដំបូង'], ['ដេវ៉ូញ្យាង', '419', 'យុគត្រី; ថលជលិកដំបូង'], ['ស៊ីលុយរ្យាង', '444', 'រុក្ខជាតិដំបូងលើគោក'], ['អរដូវីស្យាង', '485', 'ត្រីគ្មានថ្គាមដំបូង'], ['កំប្រ៊ីយាង', '541', 'សត្វឥតឆ្អឹងកងច្រើន; ត្រីឡូប៊ីត']]],
    ['បុរេកំប្រ៊ីយាង', '#e5e7eb', '#475569', [['—', '4 600', 'បាក់តេរីដំបូង (≈ 3 500); ភាវៈរស់កោសិកាតែមួយ']]],
  ];
  const x = [50, 210, 350, 450];
  const rowH = 36;
  let y = 56;
  out.push(rect(x[0], y, 900, 34, { fill: '#f1f5f9', stroke: C.glass, sw: 1 }));
  [['ស័ក', x[0] + 80], ['សម័យកាល', x[1] + 70], ['ចាប់ផ្ដើម', x[2] + 50], ['ព្រឹត្តិការណ៍សំខាន់', x[3] + 250]].forEach(([s, xx]) => out.push(t(xx, y + 23, s, { size: 14, weight: 700 })));
  y += 34;
  for (const [era, fill, st, periods] of eras) {
    const h = periods.length * rowH;
    out.push(rect(x[0], y, 160, h, { fill, stroke: st, sw: 1.2 }), t(x[0] + 80, y + h / 2 + 6, era, { size: 15, weight: 700, color: st }));
    periods.forEach(([p, ma, ev], k) => {
      const yy = y + k * rowH;
      out.push(rect(x[1], yy, 740, rowH, { fill: k % 2 ? '#fff' : '#f8fafc', stroke: '#e2e8f0', sw: 1 }));
      out.push(t(x[1] + 70, yy + 24, p, { size: 14, weight: 600 }), t(x[2] + 50, yy + 24, ma, { size: 14, weight: 700, color: st }), t(x[3] + 12, yy + 24, ev, { size: 13, anchor: 'start' }));
    });
    y += h;
  }
  // Proportional bar: the Precambrian is ~88 % of Earth's history.
  y += 24;
  const bw = 900;
  const pre = (4600 - 541) / 4600;
  out.push(rect(x[0], y, bw * pre, 26, { fill: '#e5e7eb', stroke: '#475569', sw: 1 }), t(x[0] + (bw * pre) / 2, y + 18, 'បុរេកំប្រ៊ីយាង ≈ 88%', { size: 13, weight: 700, color: '#475569' }));
  const pal = (541 - 252) / 4600;
  const mes = (252 - 66) / 4600;
  const cen = 66 / 4600;
  let bx = x[0] + bw * pre;
  out.push(rect(r1(bx), y, r1(bw * pal), 26, { fill: '#bfdbfe', stroke: '#1d4ed8', sw: 1 }));
  bx += bw * pal;
  out.push(rect(r1(bx), y, r1(bw * mes), 26, { fill: '#bbf7d0', stroke: '#15803d', sw: 1 }));
  bx += bw * mes;
  out.push(rect(r1(bx), y, r1(bw * cen), 26, { fill: '#fde68a', stroke: '#b45309', sw: 1 }));
  out.push(t(x[0] + bw * pre + (bw * (1 - pre)) / 2, y + 46, 'ស័កទាំងបី ≈ 12%', { size: 13, weight: 700 }));
  out.push(t(x[0], y + 46, 'ផែនដីកើត (4 600)', { size: 12, color: C.mute, anchor: 'start' }), t(x[0] + bw, y - 6, 'បច្ចុប្បន្ន', { size: 12, color: C.mute, anchor: 'end' }));
  return svg(W, H, out);
}

export const FIGS6 = {
  'bio-c6-finches': finches,
  'bio-c6-natural-selection': naturalSelection,
  'bio-c6-resistance': resistance,
  'bio-c6-embryos': embryos,
  'bio-c6-homologous': homologous,
  'bio-c6-tree': tree,
  'bio-c6-tree-exercise': treeExercise,
  'bio-c6-speciation': speciation,
  'bio-c6-fossilization': fossilization,
  'bio-c6-molds': molds,
  'bio-c6-strata': strata,
  'bio-c6-half-life': halfLife,
  'bio-c6-strata-exercise': strataExercise,
  'bio-c6-geologic-time': geologicTime,
};
