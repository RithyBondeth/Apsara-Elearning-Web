// ជំពូកទី៨៖ អេកូឡូស៊ី — lesson figures (schematic, not to scale). Energy numbers follow the
// worked examples in the lessons; the CO₂ curve uses rounded annual means (approximate).
import { C, G, svg, t, title, rect, line, path, poly, circle, ell, callout, arr, carr, ringCycle, iconFactory } from './lib.mjs';

const r1 = (n) => +Number(n).toFixed(1);

const GREEN = '#16a34a';
const RED = '#dc2626';
const BLUE = '#2563eb';
const ORANGE = '#ea580c';
const GRAY = '#64748b';
const DARK = '#334155';
const WATER = '#dbeafe';

/** Fill / stroke per trophic level (1 = producers … 5 = top). */
const LV = [
  null,
  ['#dcfce7', '#15803d'],
  ['#fef9c3', '#a16207'],
  ['#ffedd5', '#c2410c'],
  ['#fee2e2', '#b91c1c'],
  ['#ede9fe', '#6d28d9'],
];

// ── Small drawing helpers ────────────────────────────────────────────────────

/** Rounded box centred on (cx, cy); returns [svg parts] and stores its geometry. */
function box(cx, cy, w, h, s, o = {}) {
  const { fill = '#fff', stroke = C.line, size = 14, sub, subColor = C.mute, weight = 700 } = o;
  const out = [rect(r1(cx - w / 2), r1(cy - h / 2), w, h, { fill, stroke, sw: 1.6, rx: 10 })];
  if (sub) out.push(t(cx, cy - 3, s, { size, weight }), t(cx, cy + 15, sub, { size: 12, color: subColor }));
  else out.push(t(cx, cy + size * 0.36, s, { size, weight }));
  return out;
}

/** Point where the segment from a box centre towards (tx, ty) leaves the box. */
function edge(b, tx, ty, pad = 3) {
  const [cx, cy, w, h] = b;
  const dx = tx - cx;
  const dy = ty - cy;
  const k = Math.min(dx ? (w / 2 + pad) / Math.abs(dx) : Infinity, dy ? (h / 2 + pad) / Math.abs(dy) : Infinity);
  return [r1(cx + dx * k), r1(cy + dy * k)];
}

/** Arrow between two boxes given as [cx, cy, w, h]. */
function link(a, b, color = DARK, o = {}) {
  const [x1, y1] = edge(a, b[0] + (o.dxB ?? 0), b[1] + (o.dyB ?? 0));
  const [x2, y2] = edge(b, a[0] + (o.dxA ?? 0), a[1] + (o.dyA ?? 0));
  return arr(x1, y1, x2, y2, color, { sw: o.sw ?? 2, dash: o.dash });
}

/** Cubic arrow (uses the same arrow-head markers as arr()). */
function cubic(x1, y1, c1x, c1y, c2x, c2y, x2, y2, color = DARK, o = {}) {
  const id = color.replace('#', '').toLowerCase();
  return `<path d="M${x1},${y1} C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}" fill="none" stroke="${color}" stroke-width="${o.sw ?? 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} marker-end="url(#ax-${id})"/>`;
}

/** Letter in a small circle (diagram keys). */
function badge(x, y, s, color = DARK) {
  return [circle(x, y, 13, '#fff', color, 2), t(x, y + 5, s, { size: 14, weight: 700, color })];
}

function sun(x, y, r = 30) {
  const out = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    out.push(line(r1(x + Math.cos(a) * (r + 6)), r1(y + Math.sin(a) * (r + 6)), r1(x + Math.cos(a) * (r + 16)), r1(y + Math.sin(a) * (r + 16)), { stroke: '#f59e0b', sw: 2.4 }));
  }
  out.push(circle(x, y, r, '#fde047', '#ca8a04', 1.6));
  return out;
}

/** Heat arrow: dashed red arrow with a label at its tip. */
function heat(x1, y1, x2, y2, s = 'កំដៅ', anchor = 'middle', dy = -8) {
  return [arr(x1, y1, x2, y2, RED, { sw: 2, dash: '5 4' }), t(x2, y2 + dy, s, { size: 12, color: RED, anchor })];
}

function rice(x, y, s = 1) {
  const k = (n) => r1(n * s);
  const out = [];
  for (const dx of [-8, 0, 8]) {
    out.push(path(`M${x},${r1(y + 18 * s)} Q${r1(x + dx * 0.4 * s)},${r1(y)} ${r1(x + dx * s)},${r1(y - 18 * s)}`, { stroke: GREEN, sw: 1.8 }));
  }
  for (let i = 0; i < 4; i++) out.push(ell(r1(x + 8 * s + i * 1.5 * s), r1(y - 16 * s + i * 5 * s), k(2.2), k(3.6), { fill: '#facc15', stroke: '#a16207', sw: 0.8, rot: 30 }));
  return out;
}

function grasshopper(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    line(r1(x - 4 * s), y, r1(x - 14 * s), r1(y + 10 * s), { stroke: '#4d7c0f', sw: 1.6 }),
    path(`M${r1(x + 2 * s)},${y} L${r1(x - 6 * s)},${r1(y - 10 * s)} L${r1(x - 12 * s)},${r1(y + 9 * s)}`, { stroke: '#4d7c0f', sw: 1.8 }),
    ell(x, y, k(16), k(5), { fill: '#a3e635', stroke: '#4d7c0f', sw: 1.2 }),
    circle(r1(x + 15 * s), r1(y - 2 * s), k(4.5), '#a3e635', '#4d7c0f', 1.2),
    line(r1(x + 17 * s), r1(y - 5 * s), r1(x + 26 * s), r1(y - 14 * s), { stroke: '#4d7c0f', sw: 1 }),
  ];
}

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

function snake(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    path(`M${r1(x - 26 * s)},${r1(y + 6 * s)} q${k(8)},${k(-14)} ${k(16)},0 t${k(16)},0 t${k(16)},0`, { stroke: '#65a30d', sw: 5 * s }),
    ell(r1(x + 26 * s), r1(y + 2 * s), k(6), k(4), { fill: '#65a30d', stroke: '#3f6212', sw: 1 }),
    circle(r1(x + 28 * s), r1(y + 1 * s), k(1), C.ink, C.ink, 0.5),
  ];
}

function eagle(x, y, s = 1) {
  const k = (n) => r1(n * s);
  return [
    path(`M${r1(x - 28 * s)},${r1(y - 6 * s)} Q${r1(x - 12 * s)},${r1(y - 16 * s)} ${x},${r1(y + 2 * s)} Q${r1(x + 12 * s)},${r1(y - 16 * s)} ${r1(x + 28 * s)},${r1(y - 6 * s)} Q${r1(x + 12 * s)},${r1(y - 2 * s)} ${x},${r1(y + 8 * s)} Q${r1(x - 12 * s)},${r1(y - 2 * s)} ${r1(x - 28 * s)},${r1(y - 6 * s)} Z`, { fill: '#92400e', stroke: '#451a03', sw: 1 }),
    circle(x, r1(y - 3 * s), k(4), '#fff', '#451a03', 1),
    poly([[x, r1(y - 1 * s)], [r1(x + 3 * s), r1(y + 2 * s)], [x, r1(y + 3 * s)]], { fill: '#f59e0b', stroke: '#b45309', sw: 0.6 }),
  ];
}

function fish(x, y, s = 1, color = '#f59e0b', o = {}) {
  const k = (n) => r1(n * s);
  const flip = o.dead ? -1 : 1;
  return [
    poly([[r1(x - 14 * s), y], [r1(x - 24 * s), r1(y - 8 * s * flip)], [r1(x - 24 * s), r1(y + 8 * s * flip)]], { fill: color, stroke: '#78350f', sw: 1 }),
    ell(x, y, k(15), k(8), { fill: color, stroke: '#78350f', sw: 1.2 }),
    o.dead
      ? [line(r1(x + 6 * s), r1(y + 1 * s), r1(x + 10 * s), r1(y + 5 * s), { stroke: C.ink, sw: 1.2 }), line(r1(x + 10 * s), r1(y + 1 * s), r1(x + 6 * s), r1(y + 5 * s), { stroke: C.ink, sw: 1.2 })]
      : circle(r1(x + 8 * s), r1(y - 2 * s), k(1.8), C.ink, C.ink, 1),
  ];
}

function cloud(x, y, s = 1, fill = '#f1f5f9') {
  const k = (n) => r1(n * s);
  return [
    circle(r1(x - 30 * s), r1(y + 6 * s), k(20), fill, '#94a3b8', 1.2),
    circle(r1(x + 30 * s), r1(y + 6 * s), k(20), fill, '#94a3b8', 1.2),
    circle(x, y, k(30), fill, '#94a3b8', 1.2),
    rect(r1(x - 30 * s), r1(y + 4 * s), k(60), k(22), { fill, stroke: 'none' }),
  ];
}

function legend(x, y, items, gap = 200) {
  const out = [];
  items.forEach(([s, color, dash], i) => {
    const xx = x + i * gap;
    out.push(arr(xx, y, xx + 34, y, color, { sw: 2.4, dash }), t(xx + 42, y + 5, s, { size: 13, anchor: 'start' }));
  });
  return out;
}

// ── 1. Ecosystem roles: energy flows, matter cycles ─────────────────────────
function ecosystemRoles() {
  const W = 1000;
  const H = 480;
  const out = [title(W, 'អ្នកផលិត អ្នកស៊ី អ្នកបំបែក៖ ថាមពលហូរ រូបធាតុវិល')];
  const P = [330, 150, 230, 70];
  const Cn = [720, 150, 230, 70];
  const D = [720, 340, 230, 70];
  const E = [330, 340, 250, 70];
  out.push(...sun(90, 150, 32), t(90, 214, 'ព្រះអាទិត្យ', { size: 13, weight: 700, color: '#a16207' }));
  out.push(
    ...box(...P, 'អ្នកផលិត', { fill: LV[1][0], stroke: LV[1][1], sub: 'រុក្ខជាតិ សារាយ' }),
    ...box(...Cn, 'អ្នកស៊ី', { fill: LV[3][0], stroke: LV[3][1], sub: 'តិណាសី មំសាសី សព្វាសី' }),
    ...box(...D, 'អ្នកបំបែក', { fill: '#f5f5f4', stroke: '#78716c', sub: 'ផ្សិត បាក់តេរី' }),
    ...box(...E, 'CO₂ ទឹក អំបិលរ៉ែ', { fill: WATER, stroke: BLUE, sub: 'ក្នុងខ្យល់ ទឹក ដី' }),
  );
  // energy (orange) — one way
  out.push(arr(132, 150, 212, 150, ORANGE, { sw: 3.4 }), t(172, 140, 'ពន្លឺ', { size: 12, color: ORANGE, weight: 700 }));
  out.push(arr(448, 135, 602, 135, ORANGE, { sw: 3.4 }), t(525, 124, 'ថាមពលគីមី (អាហារ)', { size: 12, color: ORANGE, weight: 700 }));
  out.push(arr(745, 188, 745, 302, ORANGE, { sw: 3.4 }));
  // matter (green) — cycle
  out.push(arr(448, 165, 602, 165, GREEN, { sw: 2.4 }), t(525, 184, 'ការស៊ី', { size: 12, color: GREEN, weight: 700 }));
  out.push(arr(705, 188, 705, 302, GREEN, { sw: 2.4 }), t(698, 250, 'សាកសព លាមក', { size: 12, color: GREEN, weight: 700, anchor: 'end' }));
  out.push(arr(602, 340, 458, 340, GREEN, { sw: 2.4 }), t(530, 330, 'បំបែក', { size: 12, color: GREEN, weight: 700 }));
  out.push(arr(330, 302, 330, 188, GREEN, { sw: 2.4 }), t(322, 250, 'ស្រូបយក', { size: 12, color: GREEN, weight: 700, anchor: 'end' }));
  out.push(arr(440, 182, 610, 312, GREEN, { sw: 1.8, dash: '6 4' }), t(560, 262, 'ស្លឹកជ្រុះ', { size: 12, color: GREEN }));
  // heat
  out.push(...heat(330, 112, 330, 70), ...heat(720, 112, 720, 70), ...heat(838, 340, 930, 340, 'កំដៅ', 'start', 18));
  out.push(...legend(140, H - 30, [['ថាមពល (ហូរមួយទិស)', ORANGE], ['រូបធាតុ (វដ្ត)', GREEN], ['ថាមពលចេញជាកំដៅ', RED, '5 4']], 250));
  return svg(W, H, out);
}

// ── 2. Trophic levels staircase ─────────────────────────────────────────────
function trophicLevels() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'កម្រិតអាហារ៖ ពីអ្នកផលិត ដល់អ្នកស៊ីកំពូល')];
  const steps = [
    ['ស្រូវ', 'កម្រិតទី១ · អ្នកផលិត', rice],
    ['កណ្ដូប', 'កម្រិតទី២ · លំដាប់ទី១ (តិណាសី)', grasshopper],
    ['កង្កែប', 'កម្រិតទី៣ · លំដាប់ទី២', frog],
    ['ពស់', 'កម្រិតទី៤ · លំដាប់ទី៣', snake],
    ['ឥន្ទ្រី', 'កម្រិតទី៥ · លំដាប់ទី៤ (កំពូល)', eagle],
  ];
  const sw = 150;
  const sh = 58;
  const x0 = 40;
  const base = 390;
  steps.forEach(([name, lvl, icon], i) => {
    const x = x0 + i * sw;
    const top = base - (i + 1) * sh;
    out.push(rect(x, top, sw, base - top, { fill: LV[i + 1][0], stroke: LV[i + 1][1], sw: 1.6 }));
    out.push(...icon(x + 40, top + 26, 1), t(x + 98, top + 32, name, { size: 15, weight: 700 }));
    out.push(t(x + sw / 2, base + 22, lvl.split(' · ')[0], { size: 12, color: LV[i + 1][1], weight: 700 }));
    out.push(t(x + sw / 2, top - 10, lvl.split(' · ')[1], { size: 11.5, color: C.mute }));
  });
  for (let i = 0; i < 4; i++) {
    const x = x0 + i * sw;
    const top = base - (i + 1) * sh;
    out.push(arr(x + sw - 34, top + 50, x + sw + 18, top - sh + 54, ORANGE, { sw: 2.4 }));
  }
  const dx = 838;
  out.push(...box(dx + 60, 200, 196, 84, 'អ្នកបំបែក', { fill: '#f5f5f4', stroke: '#78716c', sub: 'ផ្សិត បាក់តេរី' }));
  out.push(t(dx + 60, 268, 'ទទួលសាកសព និងលាមក', { size: 12, color: C.mute }), t(dx + 60, 286, 'ពីគ្រប់កម្រិត', { size: 12, color: C.mute }));
  out.push(arr(792, 160, 838, 182, '#78716c', { sw: 1.6, dash: '5 4' }), arr(792, 300, 838, 230, '#78716c', { sw: 1.6, dash: '5 4' }));
  return svg(W, H, out);
}

// ── 3. A rice-field food chain ──────────────────────────────────────────────
function foodChain() {
  const W = 1000;
  const H = 260;
  const out = [title(W, 'ខ្សែអាហារវាលស្រែ')];
  const items = [
    ['ស្រូវ', 'អ្នកផលិត', rice, 1],
    ['កណ្ដូប', 'លំដាប់ទី១', grasshopper, 2],
    ['កង្កែប', 'លំដាប់ទី២', frog, 3],
    ['ពស់', 'លំដាប់ទី៣', snake, 4],
    ['ឥន្ទ្រី', 'លំដាប់ទី៤', eagle, 5],
  ];
  const w = 150;
  const gap = 46;
  const x0 = (W - (5 * w + 4 * gap)) / 2;
  const y = 70;
  items.forEach(([name, role, icon, lv], i) => {
    const x = x0 + i * (w + gap);
    out.push(rect(x, y, w, 130, { fill: LV[lv][0], stroke: LV[lv][1], sw: 1.6, rx: 14 }));
    out.push(...icon(x + w / 2, y + 48, 1.5), t(x + w / 2, y + 100, name, { size: 16, weight: 700 }), t(x + w / 2, y + 120, role, { size: 12, color: LV[lv][1], weight: 700 }));
    if (i < 4) out.push(arr(x + w + 6, y + 65, x + w + gap - 6, y + 65, ORANGE, { sw: 3 }));
  });
  out.push(t(W / 2, H - 22, 'ព្រួញ = «ត្រូវបានស៊ីដោយ» (ទិសដែលថាមពលហូរ)', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 4. Rice-field food web ──────────────────────────────────────────────────
function webFigure(W, H, heading, nodes, edges, keyItems) {
  const out = [title(W, heading)];
  const B = {};
  for (const [k, [cx, cy, lv, label]] of Object.entries(nodes)) B[k] = [cx, cy, label.length > 9 ? 150 : 120, 44, lv, label];
  for (const [a, b] of edges) out.push(link(B[a], B[b], ORANGE, { sw: 2 }));
  for (const [cx, cy, w, h, lv, label] of Object.values(B)) out.push(...box(cx, cy, w, h, label, { fill: LV[lv][0], stroke: LV[lv][1], size: 15 }));
  let x = 60;
  for (const [s, lv] of keyItems) {
    out.push(rect(x, H - 34, 18, 18, { fill: LV[lv][0], stroke: LV[lv][1], rx: 4 }), t(x + 26, H - 20, s, { size: 13, anchor: 'start' }));
    x += 26 + s.length * 8.5 + 30;
  }
  return out;
}

function foodWeb() {
  const W = 1000;
  const H = 580;
  const nodes = {
    eagle: [170, 95, 5, 'ឥន្ទ្រី'],
    snake: [330, 200, 4, 'ពស់'],
    egret: [740, 200, 4, 'ក្រសារ'],
    frog: [520, 300, 3, 'កង្កែប'],
    rat: [150, 330, 2, 'កណ្ដុរ'],
    hopper: [460, 410, 2, 'កណ្ដូប'],
    fish: [830, 380, 2, 'ត្រី'],
    rice: [250, 500, 1, 'ស្រូវ'],
    grass: [560, 500, 1, 'ស្មៅ'],
    algae: [840, 500, 1, 'សារាយ'],
  };
  const edges = [
    ['rice', 'hopper'], ['rice', 'rat'], ['grass', 'hopper'], ['algae', 'fish'],
    ['hopper', 'frog'], ['hopper', 'egret'], ['frog', 'snake'], ['frog', 'egret'],
    ['fish', 'egret'], ['rat', 'snake'], ['rat', 'eagle'], ['snake', 'eagle'],
  ];
  const out = webFigure(W, H, 'បណ្ដាញអាហារវាលស្រែ', nodes, edges, [['អ្នកផលិត', 1], ['ស៊ីអ្នកផលិត', 2], ['ស៊ីសត្វ', 3], ['ស៊ីសត្វ (ខ្ពស់)', 4], ['អ្នកស៊ីកំពូល', 5]]);
  return svg(W, H, out);
}

// ── 5. Where a grasshopper's food energy goes ───────────────────────────────
function energyLoss() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'ថាមពលក្នុងអាហាររបស់កណ្ដូប ទៅណាខ្លះ?')];
  const x0 = 210;
  const y0 = 70;
  const h = 260;
  const x1 = 640;
  out.push(...grasshopper(110, 140, 2.2), t(110, 200, 'កណ្ដូបស៊ីស្លឹក', { size: 13, color: C.mute }), t(110, 220, '= 100%', { size: 15, weight: 700 }));
  out.push(rect(x0 - 30, y0, 30, h, { fill: '#fde68a', stroke: '#a16207', sw: 1.4 }));
  const bands = [
    [0.6, '#fecaca', RED, 'ដង្ហើមកោសិកា → កំដៅ ចលនា', '≈ 60%'],
    [0.3, '#e7d3b8', '#92400e', 'លាមក → អ្នកបំបែក', '≈ 30%'],
    [0.1, '#bbf7d0', GREEN, 'សាច់ថ្មី → ទៅកម្រិតបន្ទាប់', '≈ 10%'],
  ];
  let ya = y0;
  let yb = y0 - 10;
  bands.forEach(([f, fill, stroke, s, pct], i) => {
    const ha = h * f;
    const hb = h * f;
    const yb2 = yb + (i ? 28 : 0);
    out.push(path(`M${x0},${r1(ya)} C${(x0 + x1) / 2},${r1(ya)} ${(x0 + x1) / 2},${r1(yb2)} ${x1},${r1(yb2)} L${x1},${r1(yb2 + hb)} C${(x0 + x1) / 2},${r1(yb2 + hb)} ${(x0 + x1) / 2},${r1(ya + ha)} ${x0},${r1(ya + ha)} Z`, { fill, stroke, sw: 1.2 }));
    const my = yb2 + hb / 2;
    out.push(t(x1 + 14, my - 2, pct, { size: 16, weight: 700, color: stroke, anchor: 'start' }), t(x1 + 14, my + 18, s, { size: 13, anchor: 'start' }));
    ya += ha;
    yb = yb2 + hb;
  });
  out.push(t(W / 2, H - 14, 'តម្លៃប្រហាក់ប្រហែល៖ មានតែប្រហែល ១០% ប៉ុណ្ណោះ ដែលសត្វស៊ីកណ្ដូបអាចទទួលបាន', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 6. Energy pyramid with the 10 % rule ────────────────────────────────────
function energyPyramid() {
  const W = 1000;
  const H = 440;
  const out = [title(W, 'ពីរ៉ាមីតថាមពល (ច្បាប់ ១០%)')];
  const cx = 470;
  const base = 400;
  const lh = 78;
  const hw0 = 300;
  const levels = [
    ['ស្រូវ (អ្នកផលិត)', '50 000 kJ', 1],
    ['កណ្ដូប (លំដាប់ទី១)', '5 000 kJ', 2],
    ['កង្កែប (លំដាប់ទី២)', '500 kJ', 3],
    ['ពស់ (លំដាប់ទី៣)', '50 kJ', 4],
  ];
  const topY = base - 4 * lh - 10;
  const hwAt = (y) => (hw0 * (y - topY)) / (base - topY);
  levels.forEach(([s, kj, lv], i) => {
    const yb = base - i * lh;
    const yt = yb - lh;
    const b = hwAt(yb);
    const tt = hwAt(yt);
    out.push(poly([[cx - b, yb], [cx + b, yb], [cx + tt, yt], [cx - tt, yt]], { fill: LV[lv][0], stroke: LV[lv][1], sw: 1.6 }));
    out.push(t(cx, yb - lh / 2 + (i === 3 ? 6 : -2), i === 3 ? s.split(' ')[0] : s, { size: 14, weight: 700 }), t(cx, yb - lh / 2 + (i === 3 ? 24 : 16), kj, { size: 13, color: LV[lv][1], weight: 700 }));
    if (i === 3) out.push(t(cx + 34, yt + 14, '(លំដាប់ទី៣)', { size: 12, color: C.mute, anchor: 'start' }));
    if (i < 3) out.push(arr(cx - tt - 40, yt + 22, cx - hwAt(yt - lh / 2) - 34, yt - 22, ORANGE, { sw: 2.4 }), t(cx - tt - 46, yt + 5, '× 10%', { size: 13, color: ORANGE, weight: 700, anchor: 'end' }));
    out.push(...heat(cx + (b + tt) / 2 + 8, yb - lh / 2, cx + (b + tt) / 2 + 80, yb - lh / 2, 'កំដៅ ≈ 90%', 'start', 5));
  });
  return svg(W, H, out);
}

// ── 7. Three kinds of pyramid ───────────────────────────────────────────────
function pyramidTypes() {
  const W = 1000;
  const H = 380;
  const out = [title(W, 'ពីរ៉ាមីតថាមពល ចំនួន និងជីវម៉ាស')];
  const panels = [
    ['ពីរ៉ាមីតថាមពល', 'តែងមានរាងពីរ៉ាមីត', [[220, 'ស្មៅ'], [140, 'ប្រើស'], [70, 'ខ្លា']]],
    ['ពីរ៉ាមីតចំនួន (បញ្ច្រាស)', 'ដើមស្វាយមួយ ចិញ្ចឹមដង្កូវច្រើន', [[40, 'ដើមស្វាយ 1'], [230, 'ដង្កូវ 2 000'], [90, 'បក្សី 12']]],
    ['ពីរ៉ាមីតជីវម៉ាស', 'ម៉ាសស្ងួត (g/m²)', [[220, 'រុក្ខជាតិ 800'], [130, 'តិណាសី 70'], [60, 'មំសាសី 8']]],
  ];
  panels.forEach(([head, sub, bars], p) => {
    const cx = 170 + p * 330;
    out.push(t(cx, 70, head, { size: 15, weight: 700 }), t(cx, 330, sub, { size: 13, color: C.mute }));
    bars.forEach(([w, s], i) => {
      const y = 260 - i * 62;
      out.push(rect(r1(cx - w / 2), y, w, 52, { fill: LV[i + 1][0], stroke: LV[i + 1][1], sw: 1.4, rx: 4 }));
      const inside = w >= 110;
      out.push(t(inside ? cx : cx + w / 2 + 8, y + 31, s, { size: 13, weight: 700, anchor: inside ? 'middle' : 'start' }));
    });
  });
  return svg(W, H, out);
}

// ── 8. Lake food web (exercise) ─────────────────────────────────────────────
function lakeWeb() {
  const W = 1000;
  const H = 590;
  const nodes = {
    human: [520, 85, 5, 'មនុស្ស'],
    snakehead: [330, 190, 4, 'ត្រីរ៉ស់'],
    egret: [830, 190, 4, 'ក្រសារ'],
    riel: [450, 295, 3, 'ត្រីរៀល'],
    duck: [720, 295, 3, 'ទា'],
    zoo: [250, 400, 2, 'ផ្លង់តុងសត្វ'],
    snail: [720, 400, 2, 'ខ្យង'],
    algae: [450, 505, 1, 'សារាយ'],
    weed: [800, 505, 1, 'ស្មៅទឹក'],
  };
  const edges = [
    ['algae', 'zoo'], ['algae', 'snail'], ['algae', 'riel'], ['weed', 'snail'], ['zoo', 'riel'], ['snail', 'duck'],
    ['riel', 'snakehead'], ['riel', 'egret'], ['riel', 'human'], ['snakehead', 'human'], ['duck', 'human'],
  ];
  const out = webFigure(W, H, 'បណ្ដាញអាហារបឹងមួយ', nodes, edges, [['អ្នកផលិត', 1], ['ស៊ីអ្នកផលិត', 2], ['ស៊ីរុក្ខជាតិ និង/ឬសត្វតូច', 3], ['ស៊ីត្រី', 4], ['មនុស្ស', 5]]);
  return svg(W, H, out);
}

// ── 9. Energy flows, matter cycles ──────────────────────────────────────────
function matterEnergy() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'ថាមពលហូរកាត់ — រូបធាតុវិលជុំ')];
  out.push(rect(20, 55, 470, 320, { fill: '#fff7ed', stroke: '#fdba74', sw: 1.4, rx: 14 }), rect(510, 55, 470, 320, { fill: '#f0fdf4', stroke: '#86efac', sw: 1.4, rx: 14 }));
  out.push(t(255, 84, 'ថាមពល៖ ហូរមួយទិស', { size: 15, weight: 700, color: ORANGE }), t(745, 84, 'រូបធាតុ៖ វិលជាវដ្ត', { size: 15, weight: 700, color: GREEN }));
  out.push(...sun(70, 210, 24));
  const ys = 210;
  const xs = [175, 300, 420];
  const names = ['អ្នកផលិត', 'អ្នកស៊ី', 'អ្នកបំបែក'];
  out.push(arr(100, ys, 122, ys, ORANGE, { sw: 3 }));
  xs.forEach((x, i) => {
    out.push(...box(x, ys, 104, 46, names[i], { fill: '#fff', stroke: ORANGE, size: 13 }));
    if (i < 2) out.push(arr(x + 54, ys, xs[i + 1] - 54, ys, ORANGE, { sw: 3 }));
    out.push(...heat(x, ys + 26, x, ys + 92, 'កំដៅ', 'middle', 20));
  });
  out.push(t(255, 360, 'កំដៅចេញទៅលំហ មិនត្រឡប់មកវិញ', { size: 13, color: C.mute }));
  const { P, arrows } = ringCycle(745, 218, 150, 80, 4, { hw: 70, hh: 24, color: GREEN, sw: 2.4 });
  out.push(arrows);
  const ring = ['អ្នកផលិត', 'អ្នកស៊ី', 'អ្នកបំបែក', 'ខ្យល់ ទឹក ដី'];
  P.forEach(([x, y], i) => out.push(...box(x, y, 140, 48, ring[i], { fill: i === 3 ? WATER : '#fff', stroke: i === 3 ? BLUE : GREEN, size: 13 })));
  out.push(t(745, 360, 'អាតូមដដែលត្រូវប្រើម្ដងហើយម្ដងទៀត', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 10. Water cycle ─────────────────────────────────────────────────────────
function waterCycle() {
  const W = 1000;
  const H = 480;
  const out = [rect(0, 0, W, H, { fill: '#f0f9ff', stroke: 'none' }), title(W, 'វដ្តទឹក')];
  // ground, mountain, lake
  out.push(path(`M0,330 L160,180 L270,300 L560,330 L640,345 L1000,345 L1000,${H} L0,${H} Z`, { fill: '#d9f99d', stroke: '#65a30d', sw: 1.4 }));
  out.push(path(`M0,400 L1000,420 L1000,${H} L0,${H} Z`, { fill: '#e7e5e4', stroke: 'none' }));
  out.push(t(80, 452, 'ទឹកក្រោមដី', { size: 13, color: BLUE, weight: 700, anchor: 'start' }));
  out.push(path(`M640,345 Q700,410 860,405 Q960,400 1000,380 L1000,345 Z`, { fill: '#93c5fd', stroke: BLUE, sw: 1.4 }));
  out.push(t(870, 375, 'បឹង / សមុទ្រ', { size: 14, weight: 700, color: '#1e3a8a' }));
  // tree
  out.push(rect(452, 270, 12, 56, { fill: '#92400e', stroke: 'none' }), circle(458, 250, 40, '#22c55e', '#15803d', 1.4));
  // sun & clouds
  out.push(...sun(900, 95, 30), ...cloud(330, 100, 1.1), ...cloud(560, 85, 0.9));
  // arrows
  out.push(carr(820, 350, 850, 240, 640, 130, BLUE, { sw: 2.4, dash: '6 4' }), t(870, 250, 'ការហួត', { size: 14, weight: 700, color: BLUE, anchor: 'start' }));
  out.push(arr(470, 205, 520, 128, BLUE, { sw: 2.4, dash: '6 4' }), t(505, 190, 'បញ្ចេញចំហាយទឹក', { size: 13, weight: 700, color: BLUE, anchor: 'start' }), t(505, 208, 'តាមស្លឹក', { size: 13, weight: 700, color: BLUE, anchor: 'start' }));
  out.push(arr(500, 80, 400, 85, GRAY, { sw: 2 }), t(450, 66, 'ខ្យល់នាំពពក', { size: 12, color: GRAY }), t(612, 72, 'ការកកស្លាយ → ពពក', { size: 13, weight: 700, color: GRAY, anchor: 'start' }));
  for (let i = 0; i < 6; i++) out.push(arr(275 + i * 18, 140, 262 + i * 18, 182, BLUE, { sw: 1.6 }));
  out.push(t(195, 160, 'ភ្លៀង', { size: 14, weight: 700, color: BLUE, anchor: 'end' }));
  out.push(arr(250, 300, 610, 345, BLUE, { sw: 2.4 }), t(400, 345, 'ទឹកហូរលើដី', { size: 13, weight: 700, color: BLUE }));
  out.push(arr(330, 330, 330, 408, BLUE, { sw: 2.2 }), t(340, 378, 'ជ្រាបចូលដី', { size: 13, weight: 700, color: BLUE, anchor: 'start' }));
  out.push(arr(480, 430, 790, 412, BLUE, { sw: 1.8, dash: '6 4' }));
  return svg(W, H, out);
}

// ── 11. Carbon cycle ────────────────────────────────────────────────────────
function carbonCycle() {
  const W = 1000;
  const H = 580;
  const out = [title(W, 'វដ្តកាបូន')];
  const A = [500, 85, 320, 50];
  const P = [140, 225, 200, 50];
  const An = [390, 285, 180, 50];
  const D = [330, 405, 220, 50];
  const Dec = [610, 405, 180, 50];
  const F = [570, 515, 240, 50];
  const O = [880, 260, 180, 56];
  const L = [880, 465, 180, 50];
  out.push(
    ...box(...A, 'CO₂ ក្នុងបរិយាកាស', { fill: '#f1f5f9', stroke: GRAY, size: 16 }),
    ...box(...P, 'រុក្ខជាតិ', { fill: LV[1][0], stroke: LV[1][1], sub: 'អ្នកផលិត' }),
    ...box(...An, 'សត្វ', { fill: LV[3][0], stroke: LV[3][1], sub: 'អ្នកស៊ី' }),
    ...box(...D, 'សាកសព កាកសំណល់', { fill: '#fef3c7', stroke: '#a16207' }),
    ...box(...Dec, 'អ្នកបំបែក', { fill: '#f5f5f4', stroke: '#78716c', sub: 'ផ្សិត បាក់តេរី' }),
    ...box(...F, 'ឥន្ធនៈហ្វូស៊ីល', { fill: '#e7e5e4', stroke: '#44403c', sub: 'ធ្យូងថ្ម ប្រេង ឧស្ម័ន' }),
    ...box(...O, 'សមុទ្រ', { fill: WATER, stroke: BLUE, sub: 'CO₂ រលាយ · HCO₃⁻' }),
    ...box(...L, 'ថ្មកំបោរ', { fill: '#f5f5f4', stroke: '#78716c', sub: 'សំបក ផ្កាថ្ម' }),
  );
  out.push(iconFactory(700, 506, 1.2, '#78716c'));
  // absorb (green) / release (gray) / transfer (dark)
  out.push(arr(360, 110, 120, 198, GREEN, { sw: 3 }), t(205, 140, 'រស្មីសំយោគ', { size: 13, weight: 700, color: GREEN, anchor: 'end' }));
  out.push(arr(200, 198, 410, 110, GRAY, { sw: 2.4 }), t(300, 172, 'ដង្ហើម', { size: 13, weight: 700, color: GRAY, anchor: 'start' }));
  out.push(link(P, An, DARK), t(250, 278, 'ការស៊ី', { size: 13, weight: 700, color: DARK, anchor: 'end' }));
  out.push(arr(430, 258, 480, 110, GRAY, { sw: 2.4 }), t(462, 200, 'ដង្ហើម', { size: 13, weight: 700, color: GRAY, anchor: 'start' }));
  out.push(arr(140, 250, 240, 380, DARK, { sw: 2 }), t(176, 330, 'ងាប់', { size: 12, color: DARK, anchor: 'end' }));
  out.push(arr(370, 310, 350, 380, DARK, { sw: 2 }), t(368, 352, 'ងាប់ លាមក', { size: 12, color: DARK, anchor: 'start' }));
  out.push(link(D, Dec, DARK), t(470, 395, 'បំបែក', { size: 12, color: DARK }));
  out.push(arr(620, 380, 600, 110, GRAY, { sw: 2.4 }), t(598, 250, 'ដង្ហើម', { size: 13, weight: 700, color: GRAY, anchor: 'end' }));
  out.push(arr(300, 430, 450, 492, DARK, { sw: 2, dash: '6 4' }), t(300, 480, 'កប់រាប់លានឆ្នាំ', { size: 12, color: DARK, anchor: 'end' }));
  out.push(carr(690, 500, 780, 300, 655, 108, GRAY, { sw: 2.8 }), t(744, 340, 'ចំហេះ', { size: 14, weight: 700, color: RED, anchor: 'start' }));
  out.push(arr(662, 100, 812, 230, BLUE, { sw: 2.2, both: true }), t(780, 150, 'រលាយ / បញ្ចេញ', { size: 12, color: BLUE, anchor: 'start' }));
  out.push(arr(880, 290, 880, 438, DARK, { sw: 2, dash: '6 4' }), t(890, 370, 'កំណក', { size: 12, color: DARK, anchor: 'start' }));
  out.push(...legend(30, H - 92, [['ស្រូប CO₂', GREEN]], 0), ...legend(30, H - 66, [['បញ្ចេញ CO₂', GRAY]], 0), ...legend(30, H - 40, [['ផ្ទេរកាបូនសរីរាង្គ', DARK]], 0));
  return svg(W, H, out);
}

// ── 12. CO₂ in the air since 1960 ───────────────────────────────────────────
function co2Graph() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'កំហាប់ CO₂ ក្នុងបរិយាកាស (ppm)')];
  const data = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414]];
  const x0 = 120;
  const y0 = 350;
  const w = 780;
  const h = 260;
  const X = (v) => r1(x0 + ((v - 1960) / 60) * w);
  const Y = (v) => r1(y0 - ((v - 300) / 120) * h);
  for (const v of [300, 330, 360, 390, 420]) out.push(line(x0, Y(v), x0 + w, Y(v), { stroke: G.grid, sw: 1 }), t(x0 - 10, Y(v) + 5, String(v), { size: 12, anchor: 'end', color: C.mute }));
  for (const [yr] of data) out.push(line(X(yr), y0, X(yr), y0 + 6, { stroke: C.ink, sw: 1.2 }), t(X(yr), y0 + 22, String(yr), { size: 12, color: C.mute }));
  out.push(line(x0, y0, x0 + w, y0, { stroke: C.ink, sw: 1.6 }), line(x0, y0, x0, y0 - h - 8, { stroke: C.ink, sw: 1.6 }));
  out.push(path(`M${x0 - 6},${y0 - 10} l12,-5 M${x0 - 6},${y0 - 4} l12,-5`, { stroke: C.ink, sw: 1.2 }));
  out.push(poly(data.map(([a, b]) => [X(a), Y(b)]), { close: false, stroke: RED, sw: 3 }));
  for (const [a, b] of data) out.push(circle(X(a), Y(b), 4.5, '#fff', RED, 2), t(X(a) + (a === 1960 ? 10 : 0), Y(b) - 12, String(b), { size: 12, weight: 700, color: RED, anchor: a === 1960 ? 'start' : 'middle' }));
  out.push(t(x0, y0 - h - 20, 'CO₂ (ppm)', { size: 13, weight: 700, color: C.mute }), t(x0 + w / 2, y0 + 50, 'ឆ្នាំ (អ័ក្សឈរចាប់ពី 300)', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── 13. Nitrogen cycle ──────────────────────────────────────────────────────
function nitrogenCycle() {
  const W = 1000;
  const H = 590;
  const out = [title(W, 'វដ្តអាសូត')];
  const N2 = [500, 80, 330, 50];
  const Dd = [560, 300, 200, 50];
  const NH = [170, 300, 210, 50];
  const NO2 = [170, 480, 190, 50];
  const NO3 = [500, 480, 190, 50];
  const Pl = [800, 400, 170, 50];
  const An = [800, 230, 170, 50];
  const org = { fill: LV[1][0], stroke: LV[1][1] };
  const inorg = { fill: WATER, stroke: BLUE };
  out.push(
    ...box(...N2, 'N₂ ក្នុងបរិយាកាស (78%)', { fill: '#f1f5f9', stroke: GRAY, size: 16 }),
    ...box(...Dd, 'សាកសព លាមក', { fill: '#fef3c7', stroke: '#a16207', sub: 'ទឹកនោម (ប្រូតេអ៊ីន)' }),
    ...box(...NH, 'អាម៉ូញ៉ាក់', { ...inorg, sub: 'NH₃ / NH₄⁺' }),
    ...box(...NO2, 'នីទ្រីត', { ...inorg, sub: 'NO₂⁻' }),
    ...box(...NO3, 'នីត្រាត', { ...inorg, sub: 'NO₃⁻' }),
    ...box(...Pl, 'រុក្ខជាតិ', { ...org, sub: 'ប្រូតេអ៊ីន ADN' }),
    ...box(...An, 'សត្វ', { fill: LV[3][0], stroke: LV[3][1], sub: 'ប្រូតេអ៊ីន ADN' }),
  );
  out.push(arr(360, 108, 212, 272, GREEN, { sw: 2.6 }), t(262, 170, 'ការភ្ជាប់អាសូត', { size: 13, weight: 700, color: GREEN, anchor: 'end' }), t(262, 188, '(បាក់តេរី កំពកឫស)', { size: 12, color: GREEN, anchor: 'end' }));
  out.push(arr(400, 108, 444, 452, '#ca8a04', { sw: 2.2, dash: '7 4' }));
  out.push(path('M432,170 l-12,18 h10 l-10,20', { stroke: '#ca8a04', sw: 2.4 }), t(438, 232, 'ផ្លេកបន្ទោរ', { size: 13, weight: 700, color: '#a16207', anchor: 'start' }), t(438, 250, '+ ភ្លៀង', { size: 12, color: '#a16207', anchor: 'start' }));
  out.push(arr(457, 300, 278, 300, DARK, { sw: 2.2 }), t(368, 290, 'អ្នកបំបែក', { size: 12, weight: 700, color: DARK }));
  out.push(arr(170, 328, 170, 452, DARK, { sw: 2.2 }), t(180, 392, 'បាក់តេរីនីទ្រីតកម្ម', { size: 12, weight: 700, color: DARK, anchor: 'start' }));
  out.push(arr(268, 480, 402, 480, DARK, { sw: 2.2 }), t(335, 470, 'បាក់តេរី', { size: 12, color: DARK }));
  out.push(arr(598, 466, 713, 418, GREEN, { sw: 2.4 }), t(668, 470, 'ស្រូបតាមឫស', { size: 12, weight: 700, color: GREEN, anchor: 'start' }));
  out.push(arr(800, 374, 800, 258, DARK, { sw: 2.2 }), t(810, 320, 'ការស៊ី', { size: 12, weight: 700, color: DARK, anchor: 'start' }));
  out.push(arr(713, 245, 640, 274, DARK, { sw: 2 }), arr(713, 392, 662, 322, DARK, { sw: 2 }), t(650, 360, 'ងាប់', { size: 12, color: DARK, anchor: 'end' }));
  out.push(cubic(596, 505, 1060, 560, 1060, 40, 668, 78, RED, { sw: 2.4 }));
  out.push(t(985, 560, 'បាក់តេរីបំប្លែងនីត្រាត → N₂', { size: 12, weight: 700, color: RED, anchor: 'end' }));
  out.push(arr(470, 506, 470, 548, BLUE, { sw: 1.8, dash: '5 4' }), t(462, 562, 'ទឹកភ្លៀងលាងទៅទន្លេ', { size: 12, color: BLUE, anchor: 'end' }));
  return svg(W, H, out);
}

// ── 14. Root nodules on a legume ────────────────────────────────────────────
function rootNodules() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'កំពកឫសសណ្ដែក៖ បាក់តេរីភ្ជាប់អាសូត')];
  const gx = 260;
  const gy = 170;
  out.push(rect(20, gy, 480, 230, { fill: '#fde7c7', stroke: 'none' }), line(20, gy, 500, gy, { stroke: '#92400e', sw: 1.6 }));
  // shoot
  out.push(line(gx, gy, gx, 70, { stroke: GREEN, sw: 4 }));
  for (const [dx, dy, rot] of [[-30, 90, -30], [30, 100, 30], [-26, 120, -20], [26, 130, 20]]) out.push(ell(gx + dx, dy, 22, 9, { fill: '#86efac', stroke: '#15803d', sw: 1.2, rot }));
  out.push(t(gx + 60, 70, 'ដើមសណ្ដែក', { size: 14, weight: 700, anchor: 'start' }));
  // roots + nodules
  const roots = [
    `M${gx},${gy} L${gx},${gy + 200}`,
    `M${gx},${gy + 30} Q${gx - 60},${gy + 60} ${gx - 140},${gy + 150}`,
    `M${gx},${gy + 30} Q${gx + 60},${gy + 60} ${gx + 140},${gy + 150}`,
    `M${gx},${gy + 90} Q${gx - 50},${gy + 120} ${gx - 90},${gy + 200}`,
    `M${gx},${gy + 90} Q${gx + 50},${gy + 120} ${gx + 90},${gy + 200}`,
  ];
  for (const d of roots) out.push(path(d, { stroke: '#a16207', sw: 2.4 }));
  const nods = [[gx - 52, gy + 56], [gx - 100, gy + 104], [gx + 54, gy + 58], [gx + 108, gy + 112], [gx - 50, gy + 132], [gx + 60, gy + 150], [gx + 6, gy + 70], [gx - 6, gy + 160]];
  for (const [x, y] of nods) out.push(circle(x, y, 9, '#fda4af', '#be123c', 1.4));
  out.push(...callout(gx + 108, gy + 112, 440, gy + 70, 'កំពកឫស', { size: 14, weight: 700, color: '#be123c' }));
  // zoom
  const zx = 760;
  const zy = 250;
  out.push(line(gx + 117, gy + 108, zx - 140, zy - 60, { stroke: C.mute, sw: 1, dash: '4 4' }), line(gx + 112, gy + 121, zx - 136, zy + 76, { stroke: C.mute, sw: 1, dash: '4 4' }));
  out.push(circle(zx, zy, 140, '#fff1f2', '#be123c', 2));
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39;
    const r = 18 + ((i * 37) % 90);
    const x = zx + Math.cos(a) * r;
    const y = zy + Math.sin(a) * r * 0.8;
    out.push(ell(r1(x), r1(y), 9, 4, { fill: '#c084fc', stroke: '#7e22ce', sw: 1, rot: (i * 47) % 180 }));
  }
  out.push(t(zx, zy - 150, 'ក្នុងកំពកមួយ៖ បាក់តេរីរាប់លាន', { size: 13, color: C.mute }));
  out.push(t(zx, zy + 168, 'N₂ → NH₃ (ឱ្យរុក្ខជាតិ)', { size: 14, weight: 700, color: BLUE }), t(zx, zy + 190, 'ស្ករ + ជម្រក (ឱ្យបាក់តេរី)', { size: 14, weight: 700, color: GREEN }));
  return svg(W, H + 50, out);
}

// ── 15. Eutrophication in four steps ────────────────────────────────────────
function eutrophication() {
  const W = 1000;
  const H = 340;
  const out = [title(W, 'ការរីកដុះសារាយ (ជីហួសកម្រិតក្នុងបឹង)')];
  const pw = 230;
  const xs = [15, 265, 515, 765];
  const y = 60;
  const ph = 200;
  const heads = ['១. ជីហូរចូលបឹង', '២. សារាយដុះពេញផ្ទៃ', '៣. បាក់តេរីប្រើ O₂ អស់', '៤. ត្រីងាប់ ខ្វះ O₂'];
  xs.forEach((x, i) => {
    out.push(rect(x, y, pw, ph, { fill: '#fff', stroke: C.line, sw: 1.2, rx: 12 }));
    out.push(rect(x + 10, y + 70, pw - 20, ph - 80, { fill: i < 2 ? '#bfdbfe' : '#cbd5e1', stroke: 'none', rx: 6 }));
    out.push(t(x + pw / 2, y + ph + 28, heads[i], { size: 14, weight: 700 }));
    if (i < 3) out.push(arr(x + pw + 2, y + ph / 2, x + pw + 18, y + ph / 2, C.mute, { sw: 2.2 }));
  });
  // 1: field + fertiliser running in
  out.push(rect(xs[0] + 10, y + 30, 90, 40, { fill: '#d9f99d', stroke: '#65a30d', rx: 4 }));
  for (let i = 0; i < 5; i++) out.push(circle(xs[0] + 24 + i * 16, y + 46, 3, '#fff', '#2563eb', 1.2));
  out.push(t(xs[0] + 55, y + 24, 'ជី (នីត្រាត)', { size: 12, color: BLUE }), arr(xs[0] + 95, y + 64, xs[0] + 140, y + 100, BLUE, { sw: 2.2 }));
  out.push(...fish(xs[0] + 150, y + 150, 1.2));
  // 2: thick algae mat
  out.push(rect(xs[1] + 10, y + 70, pw - 20, 26, { fill: '#4ade80', stroke: '#15803d', sw: 1.2 }), ...fish(xs[1] + 120, y + 150, 1.2));
  out.push(t(xs[1] + pw / 2, y + 46, 'ពន្លឺចូលបាតមិនដល់', { size: 12, color: C.mute }));
  // 3: dead algae, bacteria, few bubbles
  out.push(rect(xs[2] + 10, y + 168, pw - 20, 22, { fill: '#a8a29e', stroke: '#57534e', sw: 1 }));
  for (let i = 0; i < 10; i++) out.push(ell(xs[2] + 26 + i * 19, y + 160, 5, 2.4, { fill: '#c084fc', stroke: '#7e22ce', sw: 0.8, rot: i * 30 }));
  out.push(t(xs[2] + pw / 2, y + 46, 'សារាយងាប់ → អ្នកបំបែកកើន', { size: 12, color: C.mute }), circle(xs[2] + 70, y + 110, 4, '#fff', BLUE, 1), t(xs[2] + 150, y + 116, 'O₂ ថយ', { size: 13, weight: 700, color: RED }));
  // 4: dead fish floating
  out.push(...fish(xs[3] + 80, y + 82, 1.2, '#d6d3d1', { dead: true }), ...fish(xs[3] + 160, y + 90, 1, '#d6d3d1', { dead: true }));
  out.push(t(xs[3] + pw / 2, y + 46, 'ទឹកស្អុយ គ្មានជីវិត', { size: 12, color: C.mute }));
  return svg(W, H, out);
}

// ── 16. Carbon cycle exercise (letters only) ────────────────────────────────
function carbonQuiz() {
  const W = 1000;
  const H = 500;
  const out = [title(W, 'លំហាត់៖ ដាក់ឈ្មោះដំណើរ A–G ក្នុងវដ្តកាបូន')];
  const A = [500, 85, 300, 50];
  const P = [170, 250, 180, 50];
  const An = [440, 250, 160, 50];
  const D = [440, 410, 220, 50];
  const F = [820, 410, 200, 50];
  out.push(
    ...box(...A, 'CO₂ ក្នុងខ្យល់', { fill: '#f1f5f9', stroke: GRAY, size: 16 }),
    ...box(...P, 'រុក្ខជាតិ', { fill: LV[1][0], stroke: LV[1][1] }),
    ...box(...An, 'សត្វ', { fill: LV[3][0], stroke: LV[3][1] }),
    ...box(...D, 'សាកសព និងកាកសំណល់', { fill: '#fef3c7', stroke: '#a16207' }),
    ...box(...F, 'ឥន្ធនៈហ្វូស៊ីល', { fill: '#e7e5e4', stroke: '#44403c' }),
  );
  const k = DARK;
  out.push(arr(380, 110, 160, 222, k, { sw: 2.4 }), ...badge(255, 158, 'A'));
  out.push(arr(230, 222, 430, 110, k, { sw: 2.4 }), ...badge(345, 175, 'G'));
  out.push(link(P, An, k, { sw: 2.4 }), ...badge(305, 230, 'B'));
  out.push(arr(460, 222, 520, 110, k, { sw: 2.4 }), ...badge(505, 170, 'C'));
  out.push(arr(200, 278, 350, 382, k, { sw: 2.4 }), ...badge(260, 330, 'D'), arr(440, 278, 440, 382, k, { sw: 2.4 }), ...badge(460, 330, 'D'));
  out.push(carr(540, 385, 720, 280, 610, 110, k, { sw: 2.4 }), ...badge(642, 268, 'E'));
  out.push(arr(820, 382, 660, 108, k, { sw: 2.4 }), ...badge(760, 250, 'F'));
  out.push(arr(553, 410, 717, 410, C.mute, { sw: 1.8, dash: '6 4' }), t(635, 400, 'កប់រាប់លានឆ្នាំ', { size: 12, color: C.mute }));
  return svg(W, H, out);
}

export const FIGS8 = {
  'bio-c8-ecosystem-roles': ecosystemRoles,
  'bio-c8-trophic-levels': trophicLevels,
  'bio-c8-food-chain': foodChain,
  'bio-c8-food-web': foodWeb,
  'bio-c8-energy-loss': energyLoss,
  'bio-c8-energy-pyramid': energyPyramid,
  'bio-c8-pyramid-types': pyramidTypes,
  'bio-c8-lake-web': lakeWeb,
  'bio-c8-matter-energy': matterEnergy,
  'bio-c8-water-cycle': waterCycle,
  'bio-c8-carbon-cycle': carbonCycle,
  'bio-c8-co2-graph': co2Graph,
  'bio-c8-nitrogen-cycle': nitrogenCycle,
  'bio-c8-root-nodules': rootNodules,
  'bio-c8-eutrophication': eutrophication,
  'bio-c8-carbon-quiz': carbonQuiz,
};
