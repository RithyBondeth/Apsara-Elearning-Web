// ជំពូកទី៥៖ ព័ត៌មានសេនេទិច និងការសំដែងនៃសែន — lesson figures (schematic, not to scale).
import { C, svg, t, title, rect, line, path, poly, circle, ell, callout, arr, card, cross, tick } from './lib.mjs';

// Base colours used in every figure of the chapter.
const BASE = { A: '#dc2626', T: '#d97706', G: '#059669', C: '#2563eb', U: '#7c3aed' };
const BASE_L = { A: '#fee2e2', T: '#fef3c7', G: '#d1fae5', C: '#dbeafe', U: '#ede9fe' };
const PAIR_DNA = { A: 'T', T: 'A', G: 'C', C: 'G' };
const PAIR_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
const OLD = '#2563eb';
const NEW = '#ea580c';
const RIBO = '#a16207';
const RIBO_L = '#fef3c7';
const PROT = '#7c3aed';
const BEADS = ['#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626', '#0891b2', '#db2777'];

const r1 = (n) => +Number(n).toFixed(1);

/** One base as a coloured square with its letter. */
function baseBox(x, y, b, o = {}) {
  const { w = 26, h = 26, size = 15 } = o;
  return [rect(r1(x - w / 2), r1(y - h / 2), w, h, { fill: BASE_L[b], stroke: BASE[b], sw: 1.4, rx: 4 }), t(x, y + size * 0.36, b, { size, weight: 700, color: BASE[b] })];
}

/** A row of bases centred on y, starting at x0 with the given pitch. */
const baseRow = (x0, y, seq, pitch = 30, o = {}) => [...seq].map((b, i) => (b === ' ' ? '' : baseBox(x0 + i * pitch, y, b, o)));

/** Hydrogen bonds between two paired bases: 2 for A–T / A–U, 3 for G–C. */
function hBonds(x, y1, y2, b, color = C.mute) {
  const n = b === 'G' || b === 'C' ? 3 : 2;
  const out = [];
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 5;
    out.push(line(r1(x + dx), y1, r1(x + dx), y2, { stroke: color, sw: 1.4, dash: '2 2' }));
  }
  return out;
}

/** Simple mouse, facing right, centred at (x, y). dead = lying on its back. */
function mouse(x, y, dead = false) {
  const fill = dead ? '#e5e7eb' : '#f5f5f4';
  const out = [
    path(`M${x - 38},${y + 4} C${x - 60},${y + 10} ${x - 66},${y - 10} ${x - 80},${y - 4}`, { stroke: '#a8a29e', sw: 2 }),
    ell(x, y, 40, 22, { fill, stroke: '#78716c', sw: 1.6 }),
    circle(x + 40, y - 6, 14, fill, '#78716c', 1.6),
    circle(x + 36, y - 22, 7, '#fce7f3', '#78716c', 1.4),
    circle(x + 54, y - 4, 2.5, '#78716c', '#78716c', 1),
  ];
  if (dead) {
    out.push(line(x + 40, y - 12, x + 48, y - 4, { stroke: C.ink, sw: 1.6 }), line(x + 48, y - 12, x + 40, y - 4, { stroke: C.ink, sw: 1.6 }));
    out.push(line(x - 20, y + 20, x - 24, y + 32, { stroke: '#78716c', sw: 2 }), line(x + 18, y + 20, x + 22, y + 32, { stroke: '#78716c', sw: 2 }));
  } else {
    out.push(circle(x + 44, y - 10, 2, C.ink, C.ink, 1));
    out.push(line(x - 20, y + 20, x - 22, y + 28, { stroke: '#78716c', sw: 2 }), line(x + 18, y + 20, x + 20, y + 28, { stroke: '#78716c', sw: 2 }));
  }
  return out;
}

/** Pneumococcus: S has a capsule halo, R does not. heat = killed (grey, dashed). */
function bact(x, y, kind, o = {}) {
  const { heat = false } = o;
  const body = heat ? '#e5e7eb' : kind === 'S' ? '#bbf7d0' : '#fde68a';
  const stroke = heat ? '#9ca3af' : kind === 'S' ? '#15803d' : '#b45309';
  const out = [];
  if (kind === 'S') out.push(ell(x, y, 15, 11, { fill: heat ? '#f3f4f6' : '#ecfdf5', stroke, sw: 1.2, dash: '3 2' }));
  out.push(ell(x, y, 9, 6, { fill: body, stroke, sw: 1.4, dash: heat ? '2 2' : undefined }));
  return out;
}

// ── Griffith ─────────────────────────────────────────────────────────────────
function griffith() {
  const W = 1000;
  const H = 430;
  const out = [title(W, 'ការពិសោធន៍បំប្លែងបាក់តេរីរបស់គ្រីភីត')];
  const cases = [
    ['S រស់', [['S', false]], true, 'កណ្ដុរស្លាប់'],
    ['R រស់', [['R', false]], false, 'កណ្ដុររស់'],
    ['S ស្លាប់ដោយកម្ដៅ', [['S', true]], false, 'កណ្ដុររស់'],
    ['S ស្លាប់ដោយកម្ដៅ + R រស់', [['S', true], ['R', false]], true, 'កណ្ដុរស្លាប់ — រកឃើញ S រស់'],
  ];
  cases.forEach(([head, kinds, dies, res], i) => {
    const x0 = 22 + i * 245;
    const cx = x0 + 112;
    out.push(rect(x0, 56, 225, 352, { fill: i === 3 ? '#fff7ed' : '#ffffff', stroke: i === 3 ? NEW : C.line, sw: i === 3 ? 2 : 1.2, rx: 12 }));
    out.push(t(cx, 82, `ករណីទី${'១២៣៤'[i]}`, { size: 15, weight: 700 }), t(cx, 106, head, { size: 14, color: C.mute, weight: 600 }));
    // Syringe barrel with the bacteria inside.
    out.push(rect(cx - 52, 128, 104, 52, { fill: '#f8fafc', stroke: C.line, sw: 1.4, rx: 8 }), line(cx + 52, 154, cx + 74, 154, { stroke: C.line, sw: 2 }));
    const pts = kinds.length === 1 ? [[cx - 22, 154], [cx + 10, 146], [cx + 30, 162]] : [[cx - 30, 146], [cx - 6, 162], [cx + 18, 146], [cx + 34, 164]];
    pts.forEach(([x, y], k) => {
      const [kind, heat] = kinds[k % kinds.length];
      out.push(bact(x, y, kind, { heat }));
    });
    out.push(arr(cx, 190, cx, 236, C.mute, { sw: 2 }), t(cx + 10, 218, 'ចាក់', { size: 13, color: C.mute, anchor: 'start' }));
    out.push(mouse(cx - 6, 280, dies));
    out.push(dies ? cross(cx, 336, 10, '#dc2626', 3) : tick(cx, 336, 10, '#15803d', 3));
    out.push(t(cx, 372, res, { size: 14, weight: 700, color: dies ? '#dc2626' : '#15803d' }));
    if (i === 3) out.push(t(cx, 394, 'R ត្រូវបានបំប្លែងជា S', { size: 13, color: NEW, weight: 700 }));
  });
  out.push(bact(40, 420, 'S'), t(58, 425, 'S = មានស្រោម (បង្កជំងឺ)', { size: 12, anchor: 'start', color: C.mute }));
  out.push(bact(260, 420, 'R'), t(276, 425, 'R = គ្មានស្រោម (មិនបង្កជំងឺ)', { size: 12, anchor: 'start', color: C.mute }));
  out.push(bact(500, 420, 'S', { heat: true }), t(518, 425, 'ស្លាប់ដោយកម្ដៅ', { size: 12, anchor: 'start', color: C.mute }));
  return svg(W, H + 10, out);
}

/** Bacteriophage: hexagonal head, tail and legs. part highlights 'coat' or 'dna'. */
function phage(x, y, o = {}) {
  const { s = 1, coat = '#e5e7eb', coatStroke = C.line, dna = '#94a3b8' } = o;
  const hx = (a) => [x + 22 * s * Math.cos(a), y + 22 * s * Math.sin(a)];
  const hex = [0, 1, 2, 3, 4, 5].map((k) => hx(Math.PI / 6 + (k * Math.PI) / 3));
  return [
    poly(hex, { fill: coat, stroke: coatStroke, sw: 1.8 }),
    path(`M${r1(x - 10 * s)},${r1(y - 6 * s)} q${r1(6 * s)},${r1(-8 * s)} ${r1(10 * s)},0 t${r1(10 * s)},0 M${r1(x - 10 * s)},${r1(y + 5 * s)} q${r1(6 * s)},${r1(-8 * s)} ${r1(10 * s)},0 t${r1(10 * s)},0`, { stroke: dna, sw: 2.2 }),
    rect(r1(x - 5 * s), r1(y + 22 * s), r1(10 * s), r1(28 * s), { fill: coat, stroke: coatStroke, sw: 1.6 }),
    line(r1(x - 5 * s), r1(y + 50 * s), r1(x - 18 * s), r1(y + 64 * s), { stroke: coatStroke, sw: 1.6 }),
    line(r1(x + 5 * s), r1(y + 50 * s), r1(x + 18 * s), r1(y + 64 * s), { stroke: coatStroke, sw: 1.6 }),
    line(r1(x), r1(y + 50 * s), r1(x), r1(y + 66 * s), { stroke: coatStroke, sw: 1.6 }),
  ];
}

function tube(x, y, o = {}) {
  const { liquid = '#f8fafc', pellet = '#e5e7eb', pelletStroke = C.line, liquidStroke = C.glass } = o;
  return [
    path(`M${x - 22},${y} L${x - 22},${y + 100} Q${x - 22},${y + 130} ${x},${y + 130} Q${x + 22},${y + 130} ${x + 22},${y + 100} L${x + 22},${y}`, { fill: '#ffffff', stroke: C.glass, sw: 1.6 }),
    path(`M${x - 20},${y + 24} L${x - 20},${y + 100} Q${x - 20},${y + 128} ${x},${y + 128} Q${x + 20},${y + 128} ${x + 20},${y + 100} L${x + 20},${y + 24} Z`, { fill: liquid, stroke: liquidStroke, sw: 1 }),
    ell(x, y + 116, 14, 9, { fill: pellet, stroke: pelletStroke, sw: 1.4 }),
  ];
}

// ── Hershey & Chase ──────────────────────────────────────────────────────────
function hersheyChase() {
  const W = 1000;
  const H = 510;
  const out = [title(W, 'ការពិសោធន៍ហឺស៊ី និងឆាស (១៩៥២)')];
  const rows = [
    { y: 70, label: '³⁵S សម្គាល់ស្រោមប្រូតេអ៊ីន', col: '#dc2626', colL: '#fecaca', coatHot: true },
    { y: 270, label: '³²P សម្គាល់ ADN', col: '#2563eb', colL: '#bfdbfe', coatHot: false },
  ];
  out.push(t(110, 62, '១. ផាសសម្គាល់', { size: 14, weight: 700 }), t(340, 62, '២. ចាក់ ADN ចូលបាក់តេរី', { size: 14, weight: 700 }), t(590, 62, '៣. កូរ និងរង្វិល', { size: 14, weight: 700 }), t(840, 62, '៤. លទ្ធផល', { size: 14, weight: 700 }));
  for (const r of rows) {
    const y = r.y + 30;
    out.push(rect(14, r.y + 8, 972, 182, { fill: r.coatHot ? '#fff7f7' : '#f5f9ff', stroke: r.col, sw: 1.2, rx: 12, dash: '5 4' }));
    out.push(t(30, r.y + 30, r.label, { size: 14, weight: 700, color: r.col, anchor: 'start' }));
    // 1. labelled phage
    out.push(phage(110, y + 50, { s: 1.15, coat: r.coatHot ? r.colL : '#f3f4f6', coatStroke: r.coatHot ? r.col : C.line, dna: r.coatHot ? '#94a3b8' : r.col }));
    out.push(arr(170, y + 70, 230, y + 70, C.mute));
    // 2. phage on bacterium injecting DNA
    out.push(rect(270, y + 70, 150, 64, { fill: '#fefce8', stroke: '#a16207', sw: 1.6, rx: 30 }));
    out.push(phage(345, y + 4, { s: 0.9, coat: r.coatHot ? r.colL : '#f3f4f6', coatStroke: r.coatHot ? r.col : C.line, dna: '#cbd5e1' }));
    out.push(path(`M300,${y + 100} q12,-14 24,0 t24,0 t24,0 t24,0`, { stroke: r.coatHot ? '#94a3b8' : r.col, sw: 2.4 }));
    out.push(t(345, y + 152, 'ស្រោមនៅក្រៅ ADN ចូលក្នុង', { size: 12, color: C.mute }));
    out.push(arr(440, y + 70, 540, y + 70, C.mute), t(490, y + 60, 'កូរ', { size: 12, color: C.mute }));
    // 3. centrifuge tube
    out.push(tube(600, y - 4, { liquid: r.coatHot ? '#fee2e2' : '#f8fafc', liquidStroke: r.coatHot ? r.col : C.glass, pellet: r.coatHot ? '#fef9c3' : '#bfdbfe', pelletStroke: r.coatHot ? '#a16207' : r.col }));
    out.push(callout(612, y + 40, 650, y + 30, 'រាវ៖ ស្រោមផាស', { size: 12 }), callout(612, y + 112, 650, y + 126, 'កករ៖ បាក់តេរី', { size: 12 }));
    out.push(arr(760, y + 70, 790, y + 70, C.mute));
    // 4. result
    const res = r.coatHot ? ['វិទ្យុសកម្មនៅក្នុងរាវ', 'ប្រូតេអ៊ីនមិនចូលបាក់តេរី'] : ['វិទ្យុសកម្មនៅក្នុងកករ', 'ADN ចូលបាក់តេរី → ផាសថ្មី'];
    out.push(rect(800, y + 26, 176, 88, { fill: '#ffffff', stroke: r.col, sw: 1.6, rx: 10 }));
    out.push(t(888, y + 62, res[0], { size: 13, weight: 700, color: r.col }), t(888, y + 88, res[1], { size: 12 }));
  }
  out.push(t(W / 2, 500, 'សេចក្ដីសន្និដ្ឋាន៖ ADN (មិនមែនប្រូតេអ៊ីន) ជាសម្ភារៈសេនេទិច', { size: 15, weight: 700, color: C.violet }));
  return svg(W, H + 10, out);
}

/** Pentagon (sugar) centred at x, y. */
function pentagon(x, y, r, o = {}) {
  const pts = [0, 1, 2, 3, 4].map((k) => [x + r * Math.cos(-Math.PI / 2 + (k * 2 * Math.PI) / 5), y + r * Math.sin(-Math.PI / 2 + (k * 2 * Math.PI) / 5)]);
  return poly(pts, o);
}
function hexagon(x, y, r, o = {}) {
  const pts = [0, 1, 2, 3, 4, 5].map((k) => [x + r * Math.cos((k * Math.PI) / 3), y + r * Math.sin((k * Math.PI) / 3)]);
  return poly(pts, o);
}

// ── Nucleotide ───────────────────────────────────────────────────────────────
function nucleotide() {
  const W = 960;
  const H = 400;
  const out = [title(W, 'ធាតុផ្សំនៃនុយក្លេអូទីតមួយ')];
  // Phosphate – sugar – base.
  out.push(circle(110, 200, 36, '#fef3c7', '#d97706', 2), t(110, 206, 'P', { size: 22, weight: 700, color: '#b45309' }));
  out.push(line(146, 200, 196, 200, { stroke: C.line, sw: 2.4 }));
  out.push(pentagon(240, 204, 46, { fill: '#e0f2fe', stroke: '#0284c7', sw: 2 }), t(240, 212, 'ស្ករ', { size: 15, weight: 700, color: '#0369a1' }));
  out.push(line(284, 200, 330, 200, { stroke: C.line, sw: 2.4 }));
  out.push(rect(330, 164, 104, 72, { fill: '#ede9fe', stroke: C.violet, sw: 2, rx: 12 }), t(382, 196, 'បាស', { size: 15, weight: 700, color: C.violet }), t(382, 218, 'អាសូត', { size: 14, color: C.violet }));
  out.push(t(110, 270, 'អាស៊ីតផូស្វរិច', { size: 14, weight: 700 }), t(110, 292, 'H₃PO₄', { size: 14, color: C.mute }));
  out.push(t(240, 286, 'ដេអុកស៊ីរីបូស', { size: 14, weight: 700 }), t(240, 308, 'C₅H₁₀O₄', { size: 14, color: C.mute }));
  out.push(t(382, 270, 'A, T, G ឬ C', { size: 14, weight: 700 }));
  out.push(rect(60, 330, 420, 44, { fill: '#ffffff', stroke: C.line, sw: 1.2, rx: 10 }), t(270, 358, 'នុយក្លេអូទីត = ផូស្វាត + ស្ករ + បាស', { size: 15, weight: 700 }));
  // Purines and pyrimidines.
  out.push(card(520, 70, 410, 140, 'ពួរីន — វង់ពីរ', [], { headFill: '#fee2e2' }));
  [['A', 'អាដេនីន', 600], ['G', 'គ្វានីន', 790]].forEach(([b, n, x]) => {
    out.push(hexagon(x - 18, 150, 24, { fill: BASE_L[b], stroke: BASE[b], sw: 1.8 }), pentagon(x + 22, 150, 20, { fill: BASE_L[b], stroke: BASE[b], sw: 1.8 }));
    out.push(t(x - 18, 156, b, { size: 17, weight: 700, color: BASE[b] }), t(x + 70, 156, n, { size: 14, anchor: 'start' }));
  });
  out.push(card(520, 230, 410, 140, 'ពីរីមីឌីន — វង់មួយ', [], { headFill: '#dbeafe' }));
  [['T', 'ទីមីន', 620], ['C', 'ស៊ីតូស៊ីន', 810]].forEach(([b, n, x]) => {
    out.push(hexagon(x, 310, 24, { fill: BASE_L[b], stroke: BASE[b], sw: 1.8 }), t(x, 316, b, { size: 17, weight: 700, color: BASE[b] }), t(x + 36, 316, n, { size: 14, anchor: 'start' }));
  });
  out.push(t(725, 392, 'ពួរីនផ្គូនឹងពីរីមីឌីន៖ A–T, G–C', { size: 14, weight: 700, color: C.violet }));
  return svg(W, H + 10, out);
}

// ── Double helix ─────────────────────────────────────────────────────────────
function doubleHelix() {
  const W = 980;
  const H = 520;
  const out = [title(W, 'ទម្រង់ខ្សែវង់ទ្វេនៃ ADN (វ៉ាត់សុន និងគ្រីក ១៩៥៣)')];
  // Side view: two sine backbones, x from 80 to 520, one turn = 220 px.
  const x0 = 70;
  const turn = 220;
  const cy = 250;
  const amp = 70;
  const seq = 'ATGCGTACCAGTTGCATGCA';
  const ptsA = [];
  const ptsB = [];
  for (let i = 0; i <= 88; i++) {
    const x = x0 + (i / 88) * turn * 2;
    const a = ((x - x0) / turn) * Math.PI * 2;
    ptsA.push([x, cy + amp * Math.sin(a)]);
    ptsB.push([x, cy + amp * Math.sin(a + Math.PI)]);
  }
  for (let k = 0; k < 20; k++) {
    const x = x0 + 11 + k * 22;
    const a = ((x - x0) / turn) * Math.PI * 2;
    const ya = cy + amp * Math.sin(a);
    const yb = cy + amp * Math.sin(a + Math.PI);
    const b = seq[k];
    const p = PAIR_DNA[b];
    const ym = (ya + yb) / 2;
    out.push(line(r1(x), r1(ya), r1(x), r1(ym), { stroke: BASE[b], sw: 5, cap: 'butt' }), line(r1(x), r1(ym), r1(x), r1(yb), { stroke: BASE[p], sw: 5, cap: 'butt' }));
  }
  const pl = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' L');
  out.push(path(pl(ptsA), { stroke: OLD, sw: 5 }), path(pl(ptsB), { stroke: '#0f766e', sw: 5 }));
  // Dimensions.
  out.push(line(x0 - 30, cy - amp, x0 - 30, cy + amp, { stroke: C.ink, sw: 1.4 }), line(x0 - 36, cy - amp, x0 - 24, cy - amp, { stroke: C.ink }), line(x0 - 36, cy + amp, x0 - 24, cy + amp, { stroke: C.ink }));
  out.push(t(x0 - 30, cy + amp + 26, '2 nm', { size: 14, weight: 700 }));
  const ty = cy + amp + 52;
  out.push(arr(x0 + 55, ty, x0 + 55 + turn, ty, C.ink, { both: true, sw: 1.6 }), t(x0 + 55 + turn / 2, ty + 24, 'មួយជុំ = 3,4 nm = 10 គូបាស', { size: 14, weight: 700 }));
  out.push(t(x0 + 55 + turn / 2, ty + 46, 'ចម្ងាយរវាងគូបាសពីរ = 0,34 nm', { size: 13, color: C.mute }));
  out.push(t(x0 + turn, 86, 'ឆ្អឹងខ្នង៖ ស្ករ–ផូស្វាត', { size: 13, color: C.mute }), t(x0 + turn, 106, 'ជណ្ដើរ៖ គូបាស', { size: 13, color: C.mute }));
  // Flattened ladder.
  const lx = 640;
  out.push(t(790, 70, 'ពង្រាបខ្សែវង់ (ច្រវាក់ផ្ទុយទិសគ្នា)', { size: 15, weight: 700 }));
  out.push(t(lx, 100, "5'", { size: 13, color: OLD, weight: 700 }), t(lx, 470, "3'", { size: 13, color: OLD, weight: 700 }));
  out.push(t(940, 100, "3'", { size: 13, color: '#0f766e', weight: 700 }), t(940, 470, "5'", { size: 13, color: '#0f766e', weight: 700 }));
  out.push(line(lx, 112, lx, 452, { stroke: OLD, sw: 5 }), line(940, 112, 940, 452, { stroke: '#0f766e', sw: 5 }));
  const ladder = 'ATGCTAGC';
  [...ladder].forEach((b, i) => {
    const y = 130 + i * 44;
    const p = PAIR_DNA[b];
    out.push(line(lx, y, 700, y, { stroke: C.line, sw: 2 }), line(880, y, 940, y, { stroke: C.line, sw: 2 }));
    out.push(rect(700, y - 14, 70, 28, { fill: BASE_L[b], stroke: BASE[b], sw: 1.4, rx: 4 }), t(735, y + 6, b, { size: 16, weight: 700, color: BASE[b] }));
    out.push(rect(810, y - 14, 70, 28, { fill: BASE_L[p], stroke: BASE[p], sw: 1.4, rx: 4 }), t(845, y + 6, p, { size: 16, weight: 700, color: BASE[p] }));
    const n = b === 'G' || b === 'C' ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const yy = y + (k - (n - 1) / 2) * 7;
      out.push(line(772, r1(yy), 808, r1(yy), { stroke: C.mute, sw: 1.4, dash: '3 2' }));
    }
  });
  out.push(t(790, 500, 'A = T (២ សម្ព័ន្ធ H)   G ≡ C (៣ សម្ព័ន្ធ H)', { size: 14, weight: 700, color: C.violet }));
  return svg(W, H + 10, out);
}

// ── DNA amount in the cell cycle ─────────────────────────────────────────────
function dnaCycle() {
  const W = 900;
  const H = 400;
  const out = [title(W, 'បរិមាណ ADN ក្នុងណ្វៃយ៉ូពេញមួយវដ្តកោសិកា')];
  const X0 = 110;
  const X1 = 820;
  const Y0 = 320;
  const q = 230;
  const q2 = 120;
  out.push(arr(X0, Y0, X1 + 30, Y0, C.line, { sw: 1.8 }), arr(X0, Y0, X0, 70, C.line, { sw: 1.8 }));
  out.push(t(X1 + 20, Y0 + 30, 'ពេល', { size: 14, weight: 700 }), t(X0, 60, 'បរិមាណ ADN', { size: 14, weight: 700 }));
  out.push(t(X0 - 14, q + 5, 'q', { size: 16, weight: 700, anchor: 'end' }), t(X0 - 14, q2 + 5, '2q', { size: 16, weight: 700, anchor: 'end' }));
  out.push(line(X0, q, X1, q, { stroke: C.glass, sw: 1, dash: '4 4' }), line(X0, q2, X1, q2, { stroke: C.glass, sw: 1, dash: '4 4' }));
  // Phase bands.
  const bands = [['G₁', X0, 300, '#f1f5f9'], ['S', 300, 470, '#ffedd5'], ['G₂', 470, 640, '#f1f5f9'], ['M', 640, 720, '#ede9fe']];
  for (const [n, a, b, f] of bands) out.push(rect(a, Y0 + 6, b - a, 30, { fill: f, stroke: C.glass, sw: 1 }), t((a + b) / 2, Y0 + 27, n, { size: 15, weight: 700 }));
  out.push(t(205, Y0 + 58, 'អន្តរដំណាក់កាល', { size: 13, color: C.mute }), line(X0, Y0 + 44, 640, Y0 + 44, { stroke: C.mute, sw: 1 }), t(680, Y0 + 58, 'មីតូស', { size: 13, color: C.mute }));
  out.push(path(`M${X0},${q} L300,${q} L470,${q2} L640,${q2} L700,${q2} L700,${q} L820,${q}`, { stroke: NEW, sw: 4 }));
  out.push(callout(385, (q + q2) / 2, 430, 180, 'ស្វ័យដំឡើងទ្វេ ADN', { size: 13, color: NEW, weight: 700 }));
  out.push(callout(700, 180, 760, 160, 'ចែកជាកោសិកាកូនពីរ', { size: 13, color: C.violet, weight: 700 }));
  return svg(W, H, out);
}

/** A strand as a thick coloured bar with short base ticks. */
function strand(x1, y, x2, color, o = {}) {
  const { sw = 7, ticks = true, down = true } = o;
  const out = [line(x1, y, x2, y, { stroke: color, sw, cap: 'butt' })];
  if (ticks) for (let x = x1 + 8; x < x2 - 4; x += 16) out.push(line(x, y, x, y + (down ? 12 : -12), { stroke: color, sw: 2.5 }));
  return out;
}

// ── Replication fork ─────────────────────────────────────────────────────────
function replication() {
  const W = 980;
  const H = 420;
  const out = [title(W, 'ស្វ័យដំឡើងទ្វេ ADN តាមរបៀបពាក់កណ្ដាលរក្សាទុក')];
  // Parent duplex on the left.
  out.push(strand(60, 196, 360, OLD), strand(60, 224, 360, OLD, { down: false }));
  out.push(t(200, 170, 'ADN មេ', { size: 15, weight: 700 }));
  // Fork: old strands diverge.
  out.push(path('M360,196 C420,190 460,130 520,110 L900,110', { stroke: OLD, sw: 7 }));
  out.push(path('M360,224 C420,230 460,290 520,310 L900,310', { stroke: OLD, sw: 7 }));
  // New strands built on each template.
  out.push(strand(540, 138, 900, NEW, { down: false }), strand(540, 282, 900, NEW));
  for (let x = 548; x < 900; x += 16) out.push(line(x, 110, x, 124, { stroke: OLD, sw: 2.5 }), line(x, 310, x, 296, { stroke: OLD, sw: 2.5 }));
  // Polymerases.
  out.push(ell(530, 138, 30, 20, { fill: '#e0e7ff', stroke: C.violet, sw: 2 }), ell(530, 282, 30, 20, { fill: '#e0e7ff', stroke: C.violet, sw: 2 }));
  out.push(callout(530, 282, 450, 370, 'ADN ប៉ូលីមេរ៉ាស', { size: 14, color: C.violet, weight: 700 }));
  out.push(t(420, 212, 'ចំណុចបំបែក', { size: 13, color: C.mute }));
  // Free nucleotides.
  const free = [[600, 200, 'A'], [650, 222, 'G'], [700, 196, 'T'], [760, 218, 'C'], [820, 200, 'G'], [580, 236, 'C']];
  for (const [x, y, b] of free) out.push(baseBox(x, y, b, { w: 20, h: 20, size: 12 }));
  out.push(t(720, 252, 'នុយក្លេអូទីតសេរី', { size: 13, color: C.mute }));
  // Results.
  out.push(t(910, 104, 'ADN កូន ១', { size: 14, weight: 700, anchor: 'end' }), t(910, 340, 'ADN កូន ២', { size: 14, weight: 700, anchor: 'end' }));
  out.push(rect(60, 360, 22, 10, { fill: OLD, stroke: OLD, sw: 1 }), t(90, 370, 'ច្រវាក់ចាស់ (ពុម្ពគំរូ)', { size: 13, anchor: 'start' }));
  out.push(rect(60, 386, 22, 10, { fill: NEW, stroke: NEW, sw: 1 }), t(90, 396, 'ច្រវាក់ថ្មី', { size: 13, anchor: 'start' }));
  out.push(t(700, 400, 'ADN កូននីមួយៗ = ច្រវាក់ចាស់ ១ + ច្រវាក់ថ្មី ១', { size: 14, weight: 700, color: C.violet }));
  return svg(W, H + 10, out);
}

// ── Generations ──────────────────────────────────────────────────────────────
function generations() {
  const W = 980;
  const H = 470;
  const out = [title(W, 'ស្វ័យដំឡើងទ្វេ ៣ ដង៖ 1 → 2 → 4 → 8')];
  const mol = (x, y, a, b) => [rect(x - 34, y - 9, 68, 7, { fill: a, stroke: a, sw: 1 }), rect(x - 34, y + 2, 68, 7, { fill: b, stroke: b, sw: 1 })];
  const gens = [];
  // Each molecule as [top colour, bottom colour]; children keep one strand each.
  let cur = [[OLD, OLD]];
  gens.push(cur);
  for (let g = 0; g < 3; g++) {
    const next = [];
    for (const [a, b] of cur) next.push([a, NEW], [NEW, b]);
    cur = next;
    gens.push(cur);
  }
  const ys = [90, 180, 270, 360];
  const pos = [];
  gens.forEach((row, g) => {
    const n = row.length;
    const span = 800;
    const xs = row.map((_, i) => 60 + ((i + 0.5) * span) / n);
    pos.push(xs);
    row.forEach(([a, b], i) => out.push(mol(xs[i], ys[g], a, b)));
    out.push(t(20, ys[g] + 5, `${2 ** g}`, { size: 16, weight: 700, anchor: 'start', color: C.violet }));
  });
  for (let g = 0; g < 3; g++) {
    pos[g].forEach((x, i) => {
      out.push(line(x, ys[g] + 12, pos[g + 1][2 * i], ys[g + 1] - 12, { stroke: C.glass, sw: 1.4 }), line(x, ys[g] + 12, pos[g + 1][2 * i + 1], ys[g + 1] - 12, { stroke: C.glass, sw: 1.4 }));
    });
  }
  out.push(t(965, 95, 'ដើម', { size: 13, anchor: 'end', color: C.mute }), t(965, 185, 'ដងទី១', { size: 13, anchor: 'end', color: C.mute }), t(965, 275, 'ដងទី២', { size: 13, anchor: 'end', color: C.mute }), t(965, 365, 'ដងទី៣', { size: 13, anchor: 'end', color: C.mute }));
  out.push(rect(80, 404, 820, 56, { fill: '#ffffff', stroke: C.line, sw: 1.2, rx: 10 }));
  out.push(t(490, 428, 'ក្រោយ x ដង៖ ADN កូន 2ˣ; មានច្រវាក់ចាស់ក្នុង 2 ម៉ូលេគុល; ម៉ូលេគុលថ្មីទាំងស្រុង 2ˣ − 2', { size: 14, weight: 700 }));
  out.push(t(490, 450, 'x = 3៖ 8 ម៉ូលេគុល = 2 មានច្រវាក់ចាស់ + 6 ថ្មីទាំងស្រុង', { size: 13, color: C.mute }));
  return svg(W, H + 10, out);
}

// ── DNA vs RNA ───────────────────────────────────────────────────────────────
function dnaRna() {
  const W = 960;
  const H = 440;
  const out = [title(W, 'ប្រៀបធៀប ADN និង ARN')];
  // DNA drawing.
  out.push(rect(30, 56, 440, 370, { fill: '#ffffff', stroke: OLD, sw: 1.6, rx: 14 }), t(250, 84, 'ADN', { size: 20, weight: 700, color: OLD }));
  const d = 'ATGCCA';
  [...d].forEach((b, i) => {
    const x = 120 + i * 50;
    out.push(baseBox(x, 128, b), baseBox(x, 174, PAIR_DNA[b]), hBonds(x, 141, 161, b));
  });
  out.push(line(100, 108, 390, 108, { stroke: OLD, sw: 5 }), line(100, 194, 390, 194, { stroke: OLD, sw: 5 }));
  // RNA drawing.
  out.push(rect(490, 56, 440, 370, { fill: '#ffffff', stroke: PROT, sw: 1.6, rx: 14 }), t(710, 84, 'ARN', { size: 20, weight: 700, color: PROT }));
  const r = 'AUGCCA';
  [...r].forEach((b, i) => out.push(baseBox(580 + i * 50, 150, b)));
  out.push(line(560, 130, 850, 130, { stroke: PROT, sw: 5 }));
  const rowsD = ['ច្រវាក់ពីរ (ខ្សែវង់ទ្វេ)', 'ស្ករ៖ ដេអុកស៊ីរីបូស C₅H₁₀O₄', 'បាស៖ A, T, G, C', 'នៅក្នុងណ្វៃយ៉ូ (ក្រូម៉ូសូម)', 'ម៉ូលេគុលវែងណាស់', 'រក្សា និងបញ្ជូនព័ត៌មាន'];
  const rowsR = ['ច្រវាក់មួយ', 'ស្ករ៖ រីបូស C₅H₁₀O₅', 'បាស៖ A, U, G, C', 'ណ្វៃយ៉ូ និងស៊ីតូប្លាស', 'ខ្លីជាង ADN', 'ARNm ARNt ARNr — សំយោគប្រូតេអ៊ីន'];
  rowsD.forEach((s, i) => out.push(t(56, 244 + i * 30, '• ' + s, { size: 14, anchor: 'start', weight: i === 2 ? 700 : 400 })));
  rowsR.forEach((s, i) => out.push(t(516, 244 + i * 30, '• ' + s, { size: 14, anchor: 'start', weight: i === 2 ? 700 : 400 })));
  return svg(W, H + 10, out);
}

// ── Transcription ────────────────────────────────────────────────────────────
function transcription() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'ការចម្លងក្រម៖ ADN → ARNm')];
  const tmpl = 'TACGGATTCCAG';
  const code = [...tmpl].map((b) => PAIR_DNA[b]).join('');
  const mrna = [...tmpl].map((b) => PAIR_RNA[b]).join('');
  const x0 = 250;
  const p = 34;
  // Closed DNA left and right of the bubble.
  out.push(line(40, 150, 230, 150, { stroke: '#0f766e', sw: 6 }), line(40, 190, 230, 190, { stroke: OLD, sw: 6 }));
  out.push(line(660, 150, 960, 150, { stroke: '#0f766e', sw: 6 }), line(660, 190, 960, 190, { stroke: OLD, sw: 6 }));
  const made = 9;
  const px = x0 + 6 + (made - 0.5) * p;
  // Polymerase first, so the bases it covers stay readable.
  out.push(ell(px, 238, 74, 74, { fill: '#e0e7ff', stroke: C.violet, sw: 2 }));
  // Bubble: coding strand pushed up, template strand below with the new ARNm pairing under it.
  out.push(path(`M230,150 C240,110 250,96 ${x0},96 L${x0 + p * 11},96 C${x0 + p * 11 + 20},96 650,110 660,150`, { stroke: '#0f766e', sw: 6 }));
  out.push(path(`M230,190 C238,200 244,205 ${x0},205 L${x0 + p * 11},205 C${x0 + p * 11 + 20},205 652,200 660,190`, { stroke: OLD, sw: 6 }));
  out.push(baseRow(x0 + 6, 116, code, p, { w: 24, h: 24, size: 13 }));
  out.push(baseRow(x0 + 6, 225, tmpl, p, { w: 24, h: 24, size: 13 }));
  out.push(baseRow(x0 + 6, 271, mrna.slice(0, made), p, { w: 24, h: 24, size: 13 }));
  for (let i = 0; i < made; i++) out.push(hBonds(x0 + 6 + i * p, 238, 258, tmpl[i]));
  out.push(path(`M${x0 + 6 + (made - 1) * p + 14},285 L${x0 - 10},285 C${x0 - 60},285 ${x0 - 80},330 ${x0 - 140},345`, { stroke: PROT, sw: 5 }));
  out.push(t(px, 336, 'ARN ប៉ូលីមេរ៉ាស', { size: 14, weight: 700, color: C.violet }));
  out.push(arr(px - 40, 64, px + 50, 64, C.violet, { sw: 2.4 }), t(px - 50, 69, 'ទិសដៅចម្លង', { size: 13, color: C.violet, anchor: 'end' }));
  // Labels.
  out.push(t(40, 136, 'ច្រវាក់មិនចម្លង', { size: 13, anchor: 'start', color: '#0f766e', weight: 700 }), t(40, 216, 'ច្រវាក់ពុម្ពគំរូ', { size: 13, anchor: 'start', color: OLD, weight: 700 }));
  out.push(t(60, 372, 'ARNm', { size: 15, anchor: 'start', color: PROT, weight: 700 }));
  out.push(rect(600, 350, 380, 62, { fill: '#ffffff', stroke: C.line, sw: 1.2, rx: 10 }));
  out.push(t(790, 374, 'ពុម្ព A T G C  →  ARNm U A C G', { size: 14, weight: 700 }), t(790, 398, 'ARNm ដូចច្រវាក់មិនចម្លង ដោយ U ជំនួស T', { size: 13, color: C.mute }));
  return svg(W, H + 10, out);
}

// ── Codon table ──────────────────────────────────────────────────────────────
const CODE = {
  UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu', UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser',
  UAU: 'Tyr', UAC: 'Tyr', UAA: 'Stop', UAG: 'Stop', UGU: 'Cys', UGC: 'Cys', UGA: 'Stop', UGG: 'Trp',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu', CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln', CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', AUG: 'Met', ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys', AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val', GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu', GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

function codonTable() {
  const W = 1000;
  const H = 640;
  const out = [title(W, 'តារាងក្រមសេនេទិច (កូដុងនៃ ARNm)')];
  const N = 'UCAG';
  const X0 = 90;
  const Y0 = 100;
  const cw = 200;
  const rh = 120;
  out.push(t(X0 + 2 * cw, 62, 'បាសទី២', { size: 15, weight: 700 }), t(X0 - 20, Y0 - 8, 'បាសទី១', { size: 13, weight: 700 }), t(X0 + 4 * cw + 34, Y0 - 8, 'បាសទី៣', { size: 13, weight: 700 }));
  [...N].forEach((b, j) => out.push(rect(X0 + j * cw, Y0 - 26, cw, 26, { fill: BASE_L[b], stroke: C.glass, sw: 1 }), t(X0 + j * cw + cw / 2, Y0 - 8, b, { size: 16, weight: 700, color: BASE[b] })));
  [...N].forEach((a, i) => {
    out.push(rect(X0 - 40, Y0 + i * rh, 40, rh, { fill: BASE_L[a], stroke: C.glass, sw: 1 }), t(X0 - 20, Y0 + i * rh + rh / 2 + 6, a, { size: 18, weight: 700, color: BASE[a] }));
    [...N].forEach((b, j) => {
      const x = X0 + j * cw;
      const y = Y0 + i * rh;
      out.push(rect(x, y, cw, rh, { fill: '#ffffff', stroke: C.glass, sw: 1 }));
      [...N].forEach((c, k) => {
        const cod = a + b + c;
        const aa = CODE[cod];
        const yy = y + 22 + k * 28;
        const stop = aa === 'Stop';
        const start = cod === 'AUG';
        if (stop || start) out.push(rect(x + 6, yy - 18, cw - 12, 24, { fill: stop ? '#fee2e2' : '#dcfce7', stroke: 'none', sw: 0, rx: 4 }));
        out.push(t(x + 52, yy, cod, { size: 15, weight: 700, color: C.ink }), t(x + 130, yy, stop ? 'ស្តុប' : start ? 'Met (ផ្ដើម)' : aa, { size: 14, color: stop ? '#dc2626' : start ? '#15803d' : C.ink, weight: stop || start ? 700 : 400 }));
      });
    });
    [...N].forEach((c, k) => out.push(t(X0 + 4 * cw + 34, Y0 + i * rh + 22 + k * 28, c, { size: 14, weight: 700, color: BASE[c] })));
  });
  out.push(rect(X0, 594, 24, 18, { fill: '#dcfce7', stroke: 'none', sw: 0, rx: 3 }), t(X0 + 32, 608, 'កូដុងផ្ដើម AUG', { size: 13, anchor: 'start' }));
  out.push(rect(X0 + 220, 594, 24, 18, { fill: '#fee2e2', stroke: 'none', sw: 0, rx: 3 }), t(X0 + 252, 608, 'កូដុងស្តុប UAA UAG UGA', { size: 13, anchor: 'start' }));
  out.push(t(X0 + 560, 608, '61 កូដុងកំណត់អាស៊ីតអាមីណេ ២០ ប្រភេទ', { size: 13, anchor: 'start', color: C.mute }));
  return svg(W, H, out);
}

/** tRNA cloverleaf centred on x with anticodon loop bottom at y + 230. */
function trnaShape(x, y, o = {}) {
  const { s = 1, fill = '#fdf4ff', stroke = '#a21caf', anticodon = 'UAC', aa = 'Met', aaColor = BEADS[0], size = 14 } = o;
  const S = (v) => r1(v * s);
  const out = [];
  out.push(
    path(
      `M${x - S(10)},${y} L${x - S(10)},${y + S(70)} L${x - S(40)},${y + S(70)} C${x - S(70)},${y + S(40)} ${x - S(110)},${y + S(60)} ${x - S(100)},${y + S(90)} C${x - S(110)},${y + S(120)} ${x - S(70)},${y + S(140)} ${x - S(40)},${y + S(110)} L${x - S(16)},${y + S(110)} L${x - S(16)},${y + S(150)} C${x - S(50)},${y + S(170)} ${x - S(46)},${y + S(230)} ${x},${y + S(230)} C${x + S(46)},${y + S(230)} ${x + S(50)},${y + S(170)} ${x + S(16)},${y + S(150)} L${x + S(16)},${y + S(110)} L${x + S(40)},${y + S(110)} C${x + S(70)},${y + S(140)} ${x + S(110)},${y + S(120)} ${x + S(100)},${y + S(90)} C${x + S(110)},${y + S(60)} ${x + S(70)},${y + S(40)} ${x + S(40)},${y + S(70)} L${x + S(10)},${y + S(70)} L${x + S(10)},${y - S(10)}`,
      { fill, stroke, sw: 2.4 },
    ),
  );
  // Anticodon.
  [...anticodon].forEach((b, i) => out.push(baseBox(x + S((i - 1) * 24), y + S(214), b, { w: S(20), h: S(20), size: S(12) })));
  // Amino acid on the 3' end.
  out.push(circle(x + S(10), y - S(26), S(16), aaColor, aaColor, 1), t(x + S(10), y - S(21), aa, { size: S(size - 2), weight: 700, color: '#ffffff' }));
  return out;
}

// ── tRNA ─────────────────────────────────────────────────────────────────────
function trna() {
  const W = 760;
  const H = 520;
  const out = [title(W, 'ទម្រង់ ARNt (រាងស្លឹកជីរបីសន្លឹក)')];
  const x = 300;
  const y = 110;
  out.push(trnaShape(x, y, { s: 1.3 }), t(x - 30, y + 4, "5'", { size: 14, weight: 700, color: '#a21caf' }));
  out.push(callout(x + 13, y - 34, 470, 74, 'អាស៊ីតអាមីណេ (Met)', { size: 14, weight: 700 }));
  out.push(callout(x + 13, y + 4, 470, 120, "ចុង 3' (CCA) ភ្ជាប់អាស៊ីតអាមីណេ", { size: 13 }));
  out.push(callout(x - 130, y + 117, 90, 230, 'រង្វិល', { size: 13 }));
  out.push(callout(x + 40, y + 295, 470, 330, 'អង់ទីកូដុង UAC', { size: 14, weight: 700, color: '#a21caf' }));
  // mRNA codon below.
  const my = y + 340;
  out.push(line(x - 160, my + 14, x + 160, my + 14, { stroke: PROT, sw: 5 }), baseRow(x - 31, my, 'AUG', 31, { w: 24, h: 24, size: 13 }));
  for (let i = 0; i < 3; i++) out.push(hBonds(x - 31 + i * 31, y + 291, my - 13, 'AUG'[i]));
  out.push(t(x + 175, my + 18, 'កូដុង AUG លើ ARNm', { size: 14, anchor: 'start', color: PROT, weight: 700 }));
  out.push(t(W / 2, 506, 'ARNt មានប្រហែល 70–80 នុយក្លេអូទីត; អង់ទីកូដុងផ្គូបាសនឹងកូដុង', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

// ── Translation ──────────────────────────────────────────────────────────────
/** tRNA drawn as a block whose anticodon sits right above its codon (pitch p). */
function trnaBlock(x, my, p, anti, aa, col) {
  const w = 3 * p - 14;
  return [
    line(x, my - 172, x, my - 196, { stroke: '#a21caf', sw: 3 }),
    rect(r1(x - w / 2), my - 172, w, 110, { fill: '#fdf4ff', stroke: '#a21caf', sw: 2, rx: 16 }),
    t(x, my - 112, 'ARNt', { size: 13, color: '#a21caf', weight: 700 }),
    baseRow(x - p, my - 46, anti, p, { w: 26, h: 26, size: 14 }),
    [...anti].map((b, i) => hBonds(x + (i - 1) * p, my - 33, my - 13, b)),
    circle(x, my - 212, 17, col, col, 1),
    t(x, my - 207, aa, { size: 12, weight: 700, color: '#ffffff' }),
  ];
}

function translation() {
  const W = 1000;
  const H = 500;
  const out = [title(W, 'ការបកប្រែក្រម៖ ដំណាក់កាលពន្លូតខ្សែ')];
  const my = 370;
  const mrna = 'AUGUUCGGAUGGCAU';
  const p = 40;
  const x0 = 180;
  const px = x0 + 4 * p;
  const ax = x0 + 7 * p;
  // Ribosome behind everything.
  out.push(ell((px + ax) / 2, my - 96, 190, 118, { fill: RIBO_L, stroke: RIBO, sw: 2 }), ell((px + ax) / 2, my + 30, 170, 32, { fill: '#fde68a', stroke: RIBO, sw: 2 }));
  out.push(t((px + ax) / 2 + 194, my - 120, 'ធាតុរងធំ', { size: 13, color: RIBO, anchor: 'start', weight: 700 }), t((px + ax) / 2 - 176, my + 54, 'ធាតុរងតូច', { size: 13, color: RIBO, anchor: 'end', weight: 700 }));
  out.push(line(100, my + 14, 900, my + 14, { stroke: PROT, sw: 5 }), t(88, my + 20, "5'", { size: 14, anchor: 'end', weight: 700, color: PROT }), t(912, my + 20, "3'", { size: 14, anchor: 'start', weight: 700, color: PROT }));
  out.push(baseRow(x0, my, mrna, p, { w: 26, h: 26, size: 14 }));
  out.push(trnaBlock(px, my, p, 'AAG', 'Phe', BEADS[1]), trnaBlock(ax, my, p, 'CCU', 'Gly', BEADS[2]));
  out.push(t(px, my - 150, 'P', { size: 22, weight: 700, color: RIBO }), t(ax, my - 150, 'A', { size: 22, weight: 700, color: RIBO }));
  out.push(t(px, my + 86, 'កន្លែង P', { size: 14, weight: 700 }), t(ax, my + 86, 'កន្លែង A', { size: 14, weight: 700 }));
  // Growing chain on the P-site tRNA: Met–Phe, new bond to Gly.
  out.push(circle(px - 42, my - 236, 15, BEADS[0], BEADS[0], 1), t(px - 42, my - 231, 'Met', { size: 11, weight: 700, color: '#ffffff' }), line(px - 30, my - 228, px - 14, my - 220, { stroke: C.ink, sw: 2.4 }));
  out.push(path(`M${px + 18},${my - 218} Q${(px + ax) / 2},${my - 250} ${ax - 18},${my - 218}`, { stroke: '#dc2626', sw: 2.4, dash: '5 3' }));
  out.push(t((px + ax) / 2, my - 252, 'ចំណងប៉ិបទីតថ្មី', { size: 13, weight: 700, color: '#dc2626' }));
  out.push(arr(ax + 230, my - 250, ax + 40, my - 200, C.mute, { sw: 2 }), t(ax + 236, my - 254, 'ARNt-Gly ចូលកន្លែង A', { size: 13, anchor: 'start', color: C.mute }));
  out.push(arr(px - 70, my - 130, px - 160, my - 200, C.mute, { sw: 2, dash: '5 3' }), t(px - 164, my - 208, 'ARNt ទទេចាកចេញ', { size: 13, anchor: 'end', color: C.mute }));
  out.push(arr(ax + 100, my + 80, ax + 180, my + 80, RIBO, { sw: 2.4 }), t(ax + 190, my + 86, 'រីបូសូមរំកិលមួយកូដុង', { size: 13, anchor: 'start', color: RIBO, weight: 700 }));
  out.push(t(W / 2, 490, 'កូដុង AUG UUC GGA … → Met – Phe – Gly …', { size: 14, weight: 700, color: C.violet }));
  return svg(W, H, out);
}

// ── DNA → mRNA → tRNA → peptide ──────────────────────────────────────────────
function flow() {
  const W = 980;
  const H = 440;
  const out = [title(W, 'ពីសែនទៅប៉ិបទីត')];
  const tmpl = 'TACAAGCCTACCATT';
  const mrna = [...tmpl].map((b) => PAIR_RNA[b]).join('');
  const anti = [...mrna].map((b) => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[b]).join('');
  const aas = ['Met', 'Phe', 'Gly', 'Trp', 'Stop'];
  const x0 = 250;
  const p = 40;
  const rows = [
    ['ច្រវាក់ពុម្ពគំរូ ADN', tmpl, 90, OLD],
    ['ARNm (កូដុង)', mrna, 180, PROT],
    ['អង់ទីកូដុង ARNt', anti, 270, '#a21caf'],
  ];
  for (const [lab, seq, y, col] of rows) {
    out.push(t(30, y + 5, lab, { size: 14, weight: 700, anchor: 'start', color: col }));
    for (let c = 0; c < 5; c++) out.push(rect(x0 - 16 + c * 3 * p, y - 18, 3 * p - 8, 36, { fill: 'none', stroke: C.glass, sw: 1, rx: 6, dash: c === 4 && y > 200 ? '4 3' : undefined }));
    out.push(baseRow(x0, y, y > 200 ? seq.slice(0, 12) : seq, p, { w: 28, h: 26, size: 14 }));
  }
  out.push(t(x0 - 16 + 4 * 3 * p + (3 * p - 8) / 2, 275, 'គ្មាន ARNt', { size: 12, color: C.mute }));
  out.push(arr(150, 108, 150, 160, OLD, { sw: 2 }), t(160, 140, 'ចម្លងក្រម', { size: 13, anchor: 'start', color: OLD }));
  out.push(arr(150, 198, 150, 250, '#a21caf', { sw: 2 }), t(160, 230, 'ផ្គូបាស', { size: 13, anchor: 'start', color: '#a21caf' }));
  out.push(arr(150, 288, 150, 340, C.violet, { sw: 2 }), t(160, 320, 'បកប្រែក្រម', { size: 13, anchor: 'start', color: C.violet }));
  out.push(t(30, 365, 'អាស៊ីតអាមីណេ', { size: 14, weight: 700, anchor: 'start', color: C.violet }));
  aas.forEach((a, c) => {
    const x = x0 + 40 + c * 3 * p;
    if (a === 'Stop') {
      out.push(t(x, 366, 'ស្តុប', { size: 15, weight: 700, color: '#dc2626' }));
      return;
    }
    out.push(circle(x, 360, 22, BEADS[c], BEADS[c], 1), t(x, 365, a, { size: 13, weight: 700, color: '#ffffff' }));
    if (c < 3) out.push(line(x + 22, 360, x + 3 * p - 22, 360, { stroke: C.ink, sw: 3 }));
  });
  out.push(t(W / 2, 422, 'ប៉ិបទីត៖ Met – Phe – Gly – Trp (4 អាស៊ីតអាមីណេ, 3 ចំណងប៉ិបទីត)', { size: 14, weight: 700 }));
  return svg(W, H + 10, out);
}

// ── Polysome ─────────────────────────────────────────────────────────────────
function polysome() {
  const W = 1000;
  const H = 400;
  const out = [title(W, 'ប៉ូលីសូម៖ រីបូសូមច្រើនលើ ARNm តែមួយ')];
  const my = 300;
  out.push(path(`M60,${my} C200,${my - 10} 300,${my + 10} 480,${my} S760,${my - 10} 940,${my}`, { stroke: PROT, sw: 5 }));
  out.push(t(50, my + 6, "5'", { size: 14, weight: 700, color: PROT, anchor: 'end' }), t(952, my + 6, "3'", { size: 14, weight: 700, color: PROT, anchor: 'start' }));
  out.push(t(110, my + 34, 'កូដុងផ្ដើម', { size: 13, color: '#15803d', weight: 700 }), t(880, my + 34, 'កូដុងស្តុប', { size: 13, color: '#dc2626', weight: 700 }));
  const xs = [180, 340, 500, 660, 820];
  xs.forEach((x, i) => {
    out.push(ell(x, my - 26, 44, 28, { fill: RIBO_L, stroke: RIBO, sw: 2 }), ell(x, my + 12, 38, 14, { fill: '#fde68a', stroke: RIBO, sw: 2 }));
    // Growing chain: longer further along.
    const n = 2 + i * 2;
    let px = x;
    let py = my - 56;
    for (let k = 0; k < n; k++) {
      const nx = px + (k % 2 ? 9 : -9);
      const ny = py - 15;
      out.push(circle(r1(nx), r1(ny), 7, BEADS[k % BEADS.length], BEADS[k % BEADS.length], 1));
      px = nx;
      py = ny;
    }
  });
  out.push(arr(420, 360, 600, 360, RIBO, { sw: 2.4 }), t(510, 386, 'ទិសដៅដែលរីបូសូមផ្លាស់ទី', { size: 13, color: RIBO, weight: 700 }));
  out.push(callout(820, 120, 900, 90, 'ខ្សែវែងជាងគេ', { size: 13, weight: 700 }));
  out.push(callout(180, my - 72, 110, 120, 'ទើបចាប់ផ្ដើម', { size: 13 }));
  return svg(W, H, out);
}

// ── Point mutations ──────────────────────────────────────────────────────────
function mutations() {
  const W = 1000;
  const H = 520;
  const out = [title(W, 'ប្រភេទមុយតាស្យុងចំណុច (លើ ARNm)')];
  const rows = [
    ['ធម្មតា', 'AUGGAGCCUACC', ['Met', 'Glu', 'Pro', 'Thr'], null],
    ['ជំនួស (A → U)', 'AUGGUGCCUACC', ['Met', 'Val', 'Pro', 'Thr'], 4],
    ['បាត់ (G ទី៦)', 'AUGGACCUACC', ['Met', 'Asp', 'Leu', '…'], 5],
    ['ថែម (C ក្រោយបាសទី៣)', 'AUGCGAGCCUACC', ['Met', 'Arg', 'Ala', 'Tyr…'], 3],
  ];
  const x0 = 250;
  const p = 30;
  rows.forEach(([lab, seq, aas, mark], r) => {
    const y = 90 + r * 104;
    out.push(rect(20, y - 30, 960, 92, { fill: r === 0 ? '#f8fafc' : '#ffffff', stroke: C.glass, sw: 1, rx: 10 }));
    out.push(t(36, y + 5, lab, { size: 14, weight: 700, anchor: 'start', color: r === 0 ? C.ink : '#dc2626' }));
    [...seq].forEach((b, i) => {
      out.push(baseBox(x0 + i * p, y, b, { w: 24, h: 24, size: 13 }));
      if (mark != null && i === mark && r !== 2) out.push(rect(x0 + i * p - 15, y - 15, 30, 30, { fill: 'none', stroke: '#dc2626', sw: 2.4, rx: 5 }));
    });
    if (r === 2) out.push(line(x0 + 5 * p - 15, y - 18, x0 + 5 * p - 15, y + 18, { stroke: '#dc2626', sw: 3 }));
    for (let c = 0; c * 3 < seq.length && c < 4; c++) out.push(line(x0 - 14 + c * 3 * p, y + 20, x0 - 14 + c * 3 * p + 3 * p - 4, y + 20, { stroke: C.mute, sw: 1.4 }));
    aas.forEach((a, c) => {
      const changed = r > 0 && (r === 1 ? c === 1 : c >= 1);
      out.push(t(x0 + 30 + c * 3 * p, y + 44, a, { size: 13, weight: 700, color: changed ? '#dc2626' : C.ink }));
    });
    const note = ['', 'ប្ដូរតែអាស៊ីតអាមីណេមួយ', 'ស៊ុមអានរំកិល → ប្ដូរទាំងអស់', 'ស៊ុមអានរំកិល → ប្ដូរទាំងអស់'][r];
    out.push(t(960, y + 5, note, { size: 13, anchor: 'end', color: '#dc2626', weight: 700 }));
  });
  out.push(t(W / 2, 506, 'ឧទាហរណ៍ពិត៖ ជំងឺឈាមក្រហមរាងកណ្ដៀវ GAG → GUG (Glu → Val)', { size: 14, weight: 700, color: C.violet }));
  return svg(W, H + 10, out);
}

/** Small potted plantlet or shoot. */
function plantlet(x, y, s = 1, o = {}) {
  const { pot = false } = o;
  const out = [];
  if (pot) out.push(poly([[x - 16 * s, y], [x + 16 * s, y], [x + 12 * s, y + 22 * s], [x - 12 * s, y + 22 * s]], { fill: '#fed7aa', stroke: '#c2410c', sw: 1.4 }));
  out.push(line(x, y, x, r1(y - 34 * s), { stroke: '#15803d', sw: 2.4 }));
  out.push(ell(r1(x - 10 * s), r1(y - 22 * s), 10 * s, 5 * s, { fill: '#86efac', stroke: '#15803d', sw: 1.2, rot: -30 }), ell(r1(x + 10 * s), r1(y - 30 * s), 10 * s, 5 * s, { fill: '#86efac', stroke: '#15803d', sw: 1.2, rot: 30 }));
  return out;
}

function flask(x, y, o = {}) {
  const { content = [] } = o;
  return [
    path(`M${x - 14},${y} L${x - 14},${y + 30} L${x - 44},${y + 96} L${x + 44},${y + 96} L${x + 14},${y + 30} L${x + 14},${y} Z`, { fill: '#ffffff', stroke: C.glass, sw: 1.8 }),
    path(`M${x - 34},${y + 74} L${x + 34},${y + 74} L${x + 43},${y + 94} L${x - 43},${y + 94} Z`, { fill: '#fef9c3', stroke: 'none' }),
    rect(x - 16, y - 8, 32, 10, { fill: '#e5e7eb', stroke: C.glass, sw: 1.2, rx: 2 }),
    content,
  ];
}

// ── Plant tissue culture ─────────────────────────────────────────────────────
function tissueCulture() {
  const W = 1000;
  const H = 370;
  const out = [title(W, 'ការបង្កើតក្លូនរុក្ខជាតិដោយបណ្ដុះជាលិកា')];
  const y = 150;
  // 1. Mother plant.
  out.push(line(80, y + 96, 80, y + 6, { stroke: '#15803d', sw: 4 }), ell(58, y + 40, 24, 10, { fill: '#86efac', stroke: '#15803d', rot: -25 }), ell(102, y + 26, 24, 10, { fill: '#86efac', stroke: '#15803d', rot: 25 }), ell(80, y + 2, 12, 16, { fill: '#bbf7d0', stroke: '#15803d' }));
  out.push(circle(80, y + 2, 22, 'none', '#dc2626', 2), t(80, y + 130, 'ដើមមេ', { size: 14, weight: 700 }), t(80, y + 150, 'កាត់យកពន្លក', { size: 12, color: C.mute }));
  out.push(arr(130, y + 50, 180, y + 50, C.mute));
  // 2. Explant on medium.
  out.push(flask(240, y, { content: [ell(240, y + 70, 8, 6, { fill: '#bbf7d0', stroke: '#15803d' })] }), t(240, y + 130, 'មជ្ឈដ្ឋានបណ្ដុះ', { size: 14, weight: 700 }), t(240, y + 150, 'ស្ករ រ៉ែ អរម៉ូន', { size: 12, color: C.mute }));
  out.push(arr(300, y + 50, 350, y + 50, C.mute));
  // 3. Callus.
  const blob = [];
  for (let k = 0; k < 9; k++) blob.push(circle(r1(410 + 12 * Math.cos(k * 0.7) * (k % 3 ? 1 : 0.4)), r1(y + 64 + 7 * Math.sin(k * 1.3)), 6, '#d9f99d', '#65a30d', 1));
  out.push(flask(410, y, { content: blob }), t(410, y + 130, 'ដុំកោសិកា', { size: 14, weight: 700 }), t(410, y + 150, 'កោសិកាចែកដោយមីតូស', { size: 12, color: C.mute }));
  out.push(arr(470, y + 50, 520, y + 50, C.mute));
  // 4. Divide into many flasks.
  [[560, y - 70], [560, y + 50], [652, y - 10]].forEach(([x, yy]) => out.push(flask(x, yy, { content: [circle(x, yy + 66, 6, '#d9f99d', '#65a30d', 1), plantlet(x, yy + 70, 0.6)] })));
  out.push(t(610, y + 172, 'កាត់ចែក ហើយបណ្ដុះបន្ត', { size: 14, weight: 700 }));
  out.push(arr(710, y + 50, 760, y + 50, C.mute));
  // 5. Many plantlets.
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) out.push(plantlet(790 + i * 52, y + 34 + j * 66, 0.9, { pot: true }));
  out.push(t(868, y + 150, 'រុក្ខជាតិតូចរាប់ពាន់', { size: 14, weight: 700 }), t(868, y + 170, 'សែនដូចដើមមេ = ក្លូន', { size: 12, color: '#15803d', weight: 700 }));
  return svg(W, H, out);
}

// ── Restriction enzyme and ligase ────────────────────────────────────────────
function restriction() {
  const W = 1000;
  const H = 500;
  const out = [title(W, 'អង់ស៊ីមបង្រួមកាត់ ADN ហើយ ADN លីកាសភ្ជាប់')];
  const top = 'TCGAATTCAG';
  const bot = [...top].map((b) => PAIR_DNA[b]).join('');
  const p = 34;
  const x0 = 70;
  // 1. Intact site.
  out.push(t(30, 74, '១. លំដាប់ស្គាល់ GAATTC', { size: 15, weight: 700, anchor: 'start' }));
  out.push(rect(x0 + 2 * p - 17, 92, 6 * p, 92, { fill: '#fef3c7', stroke: '#d97706', sw: 1.4, rx: 8, dash: '5 3' }));
  out.push(baseRow(x0, 110, top, p, { w: 26, h: 26, size: 14 }), baseRow(x0, 166, bot, p, { w: 26, h: 26, size: 14 }));
  for (let i = 0; i < top.length; i++) out.push(hBonds(x0 + i * p, 124, 152, top[i]));
  // Cut lines: top after G (index 2), bottom before G (index 7 on bottom = after A at 7).
  const cx1 = x0 + 2.5 * p;
  const cx2 = x0 + 6.5 * p;
  out.push(path(`M${cx1},96 L${cx1},138 L${cx2},138 L${cx2},180`, { stroke: '#dc2626', sw: 2.4, dash: '6 3' }));
  out.push(t(cx1, 90, '✂', { size: 18, color: '#dc2626' }), t(cx2, 200, '✂', { size: 18, color: '#dc2626' }));
  // 2. Cut fragments.
  const x1 = 480;
  out.push(t(x1 - 20, 74, '២. ចុងស្អិតបន្សល់', { size: 15, weight: 700, anchor: 'start' }));
  out.push(baseRow(x1, 110, 'TCG', p, { w: 26, h: 26, size: 14 }), baseRow(x1, 166, 'AGCTTAA', p, { w: 26, h: 26, size: 14 }));
  for (let i = 0; i < 3; i++) out.push(hBonds(x1 + i * p, 124, 152, 'TCG'[i]));
  const x2 = x1 + 11 * p;
  out.push(baseRow(x2 - 4 * p, 110, 'AATTCAG', p, { w: 26, h: 26, size: 14 }), baseRow(x2, 166, 'GTC', p, { w: 26, h: 26, size: 14 }));
  for (let i = 0; i < 3; i++) out.push(hBonds(x2 + i * p, 124, 152, 'CAG'[i]));
  out.push(callout(x1 + 4.5 * p, 180, x1 + 4.5 * p + 30, 216, 'ចុងស្អិត', { size: 13, color: '#dc2626', weight: 700 }));
  // 3. Foreign DNA with the same sticky ends, then joined.
  out.push(t(30, 262, '៣. ADN ពីប្រភពផ្សេង (កាត់ដោយអង់ស៊ីមដូចគ្នា) ផ្គូចុងស្អិត', { size: 15, weight: 700, anchor: 'start' }));
  const y3 = 300;
  const all = 'TCGAATTCGTAGAATTCAG';
  const allB = [...all].map((b) => PAIR_DNA[b]).join('');
  // Strand pieces as [from, to] base indices: plasmid DNA blue, foreign DNA orange.
  const topParts = [[0, 2, OLD], [3, 11, NEW], [12, 18, OLD]];
  const botParts = [[0, 6, OLD], [7, 15, NEW], [16, 18, OLD]];
  for (const [a, b, col] of topParts) out.push(line(x0 + a * p - 12, y3 - 20, x0 + b * p + 12, y3 - 20, { stroke: col, sw: 6, cap: 'butt' }));
  for (const [a, b, col] of botParts) out.push(line(x0 + a * p - 12, y3 + 72, x0 + b * p + 12, y3 + 72, { stroke: col, sw: 6, cap: 'butt' }));
  out.push(baseRow(x0, y3, all, p, { w: 26, h: 26, size: 14 }), baseRow(x0, y3 + 52, allB, p, { w: 26, h: 26, size: 14 }));
  for (let i = 0; i < all.length; i++) out.push(hBonds(x0 + i * p, y3 + 14, y3 + 38, all[i]));
  for (const i of [3, 12]) out.push(circle(x0 + i * p - 17, y3 - 20, 6, '#15803d', '#ffffff', 2));
  for (const i of [7, 16]) out.push(circle(x0 + i * p - 17, y3 + 72, 6, '#15803d', '#ffffff', 2));
  out.push(t(x0 + 19 * p, y3 + 30, '● ADN លីកាសភ្ជាប់', { size: 13, color: '#15803d', weight: 700, anchor: 'start' }));
  out.push(rect(x0 - 15, 405, 22, 10, { fill: OLD, stroke: OLD, sw: 1 }), t(x0 + 14, 412, 'ADN ទី១ (ឧ. ប្លាស្មីត)', { size: 13, anchor: 'start' }));
  out.push(rect(x0 + 230, 405, 22, 10, { fill: NEW, stroke: NEW, sw: 1 }), t(x0 + 259, 412, 'ADN ទី២ (ឧ. សែនមនុស្ស)', { size: 13, anchor: 'start' }));
  out.push(t(W / 2, 470, 'លទ្ធផល៖ ADN បន្សំថ្មី', { size: 16, weight: 700, color: C.violet }));
  return svg(W, H, out);
}

// ── Insulin from bacteria ────────────────────────────────────────────────────
function plasmid() {
  const W = 1000;
  const H = 470;
  const out = [title(W, 'ការផលិតអាំងស៊ុយលីនមនុស្សដោយបាក់តេរី')];
  // Human cell with DNA, gene highlighted.
  out.push(circle(110, 150, 70, '#fff1f2', '#e11d48', 2), circle(110, 150, 34, '#fce7f3', '#be185d', 1.6));
  out.push(path('M86,150 q6,-10 12,0 t12,0 t12,0 t12,0', { stroke: OLD, sw: 3 }), line(98, 150, 122, 150, { stroke: NEW, sw: 5 }));
  out.push(t(110, 246, 'កោសិកាមនុស្ស', { size: 14, weight: 700 }), t(110, 266, 'សែនអាំងស៊ុយលីន', { size: 13, color: NEW, weight: 700 }));
  out.push(arr(190, 150, 260, 150, C.mute), t(225, 140, '✂', { size: 16, color: '#dc2626' }));
  out.push(line(280, 150, 340, 150, { stroke: NEW, sw: 8 }), t(310, 180, 'សែនត្រូវបានកាត់', { size: 12, color: C.mute }));
  // Bacterium with plasmid.
  out.push(rect(40, 320, 150, 90, { fill: '#fefce8', stroke: '#a16207', sw: 2, rx: 44 }), path('M70,366 q10,-18 20,0 t20,0 t20,0 t20,0', { stroke: C.mute, sw: 2 }), circle(160, 350, 12, 'none', OLD, 3));
  out.push(t(115, 432, 'បាក់តេរី', { size: 14, weight: 700 }), callout(160, 338, 220, 300, 'ប្លាស្មីត', { size: 13, color: OLD, weight: 700 }));
  out.push(arr(200, 365, 260, 365, C.mute));
  out.push(path('M300,365 m-30,0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0', { stroke: OLD, sw: 6 }), t(300, 418, 'ញែកប្លាស្មីត ហើយកាត់', { size: 12, color: C.mute }));
  out.push(line(325, 344, 335, 330, { stroke: '#dc2626', sw: 2.4 }), t(345, 330, '✂', { size: 14, color: '#dc2626', anchor: 'start' }));
  // Join.
  out.push(arr(350, 170, 440, 240, C.mute), arr(345, 350, 440, 280, C.mute));
  out.push(path('M500,260 m-44,0 a44,44 0 1,0 88,0 a44,44 0 1,0 -88,0', { stroke: OLD, sw: 6 }));
  out.push(path('M530,228 A44,44 0 0,1 544,260', { stroke: NEW, sw: 9 }));
  out.push(t(500, 334, 'ប្លាស្មីតបន្សំថ្មី', { size: 14, weight: 700 }), t(500, 354, 'ADN លីកាសភ្ជាប់', { size: 12, color: '#15803d' }));
  out.push(arr(560, 260, 620, 260, C.mute));
  // Recipient bacterium.
  out.push(rect(630, 216, 120, 88, { fill: '#fefce8', stroke: '#a16207', sw: 2, rx: 42 }), circle(690, 260, 16, 'none', OLD, 3), path('M700,247 A16,16 0 0,1 706,260', { stroke: NEW, sw: 5 }));
  out.push(t(690, 326, 'បាក់តេរីទទួល', { size: 14, weight: 700 }));
  out.push(arr(760, 260, 800, 260, C.mute));
  // Clone and insulin.
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push(rect(812 + i * 56, 170 + j * 50, 46, 30, { fill: '#fefce8', stroke: '#a16207', sw: 1.4, rx: 14 }), circle(835 + i * 56, 185 + j * 50, 6, 'none', NEW, 2));
  out.push(t(890, 340, 'ក្លូនបាក់តេរី', { size: 14, weight: 700 }));
  for (let k = 0; k < 6; k++) out.push(circle(830 + k * 22, 380, 7, '#ddd6fe', C.violet, 1.4));
  out.push(t(890, 416, 'អាំងស៊ុយលីនមនុស្ស', { size: 14, weight: 700, color: C.violet }));
  out.push(t(W / 2, 458, 'ក្រមសេនេទិចជាសកល៖ បាក់តេរីអានសែនមនុស្ស ហើយសំយោគប្រូតេអ៊ីនដូចគ្នា', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

export const FIGS5 = {
  'bio-c5-griffith': griffith,
  'bio-c5-hershey-chase': hersheyChase,
  'bio-c5-nucleotide': nucleotide,
  'bio-c5-double-helix': doubleHelix,
  'bio-c5-dna-cycle': dnaCycle,
  'bio-c5-replication': replication,
  'bio-c5-generations': generations,
  'bio-c5-dna-rna': dnaRna,
  'bio-c5-transcription': transcription,
  'bio-c5-codon-table': codonTable,
  'bio-c5-trna': trna,
  'bio-c5-translation': translation,
  'bio-c5-flow': flow,
  'bio-c5-polysome': polysome,
  'bio-c5-mutations': mutations,
  'bio-c5-tissue-culture': tissueCulture,
  'bio-c5-restriction': restriction,
  'bio-c5-plasmid': plasmid,
};
