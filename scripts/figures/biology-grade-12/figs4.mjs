// ជំពូកទី៤៖ នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ — lesson figures (schematic, not to scale).
import { C, svg, t, title, rect, line, path, poly, circle, ell, callout, arr, block, card } from './lib.mjs';

const AMINE = '#2563eb';
const AMINE_L = '#dbeafe';
const ACID = '#dc2626';
const ACID_L = '#fee2e2';
const RGRP = '#059669';
const RGRP_L = '#d1fae5';
const PROT = '#7c3aed';
const PROT_L = '#ede9fe';
const ENZ = '#0891b2';
const ENZ_L = '#cffafe';
const SUB = '#d97706';
const SUB_L = '#fef3c7';
const BEADS = ['#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626'];

const r1 = (n) => +Number(n).toFixed(1);

/** Deterministic pseudo-random numbers, so rebuilt figures don't change. */
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

/** Element symbol centred on (x, y). */
const sym = (x, y, s, o = {}) => t(x, y + 7, s, { size: o.size ?? 20, weight: o.weight ?? 600, color: o.color ?? C.ink });

/** Bond between two symbol centres, trimmed so it stops short of the letters. */
function bond(x1, y1, x2, y2, o = {}) {
  const { trim = 15, trim2 = trim, double = false, stroke = C.ink } = o;
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const a = [r1(x1 + ux * trim), r1(y1 + uy * trim)];
  const b = [r1(x2 - ux * trim2), r1(y2 - uy * trim2)];
  if (!double) return line(a[0], a[1], b[0], b[1], { stroke, sw: 2 });
  const nx = -uy * 3.5;
  const ny = ux * 3.5;
  return [
    line(r1(a[0] + nx), r1(a[1] + ny), r1(b[0] + nx), r1(b[1] + ny), { stroke, sw: 2 }),
    line(r1(a[0] - nx), r1(a[1] - ny), r1(b[0] - nx), r1(b[1] - ny), { stroke, sw: 2 }),
  ];
}

/** R group as a small green disc. */
const rDisc = (x, y, s, r = 20) => [circle(x, y, r, RGRP_L, RGRP, 2), t(x, y + 6, s, { size: 16, weight: 700, color: RGRP })];

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smooth(pts, o = {}) {
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return path(d, o);
}

/** Helix seen from the side: a coil between y0 and y1 centred on x. */
function helix(x, y0, y1, o = {}) {
  const { r = 20, turns = 4, stroke = PROT, sw = 4 } = o;
  const pts = [];
  const n = turns * 24;
  for (let i = 0; i <= n; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push([x + r * Math.cos(a), y0 + ((y1 - y0) * i) / n + 7 * Math.sin(a)]);
  }
  return smooth(pts, { stroke, sw });
}

/** Simple chart axes with ticks. xs/ys map data → px. */
function axes(o) {
  const { x0, x1, y0, y1, ticks, tickLabel = (v) => String(v), xLabel, yLabel, xs } = o;
  const out = [arr(x0, y0, x1 + 16, y0, C.line, { sw: 1.8 }), arr(x0, y0, x0, y1 - 16, C.line, { sw: 1.8 })];
  for (const v of ticks) {
    const x = r1(xs(v));
    out.push(line(x, y0, x, y0 + 6, { stroke: C.line, sw: 1.4 }), t(x, y0 + 24, tickLabel(v), { size: 13, color: C.mute }));
  }
  out.push(t((x0 + x1) / 2, y0 + 52, xLabel, { size: 15, weight: 700 }), t(x0 + 10, y1 - 22, yLabel, { size: 15, weight: 700, anchor: 'start' }));
  return out;
}

// ── General formula of an amino acid ─────────────────────────────────────────
function aminoAcid() {
  const W = 900;
  const H = 390;
  const out = [title(W, 'រូបមន្តទូទៅរបស់អាស៊ីតអាមីណេ')];
  // Group highlights first, so atoms draw on top.
  out.push(rect(100, 100, 130, 140, { fill: AMINE_L, stroke: AMINE, sw: 1.6, rx: 14, dash: '6 4' }));
  out.push(rect(370, 100, 220, 140, { fill: ACID_L, stroke: ACID, sw: 1.6, rx: 14, dash: '6 4' }));
  // Central carbon.
  out.push(sym(300, 200, 'C', { size: 22, weight: 700 }), t(316, 222, 'α', { size: 13, color: C.mute }));
  out.push(bond(300, 200, 300, 130), sym(300, 130, 'H'));
  out.push(bond(300, 200, 300, 290, { trim2: 22 }), rDisc(300, 290, 'R', 22));
  // Amine group.
  out.push(bond(300, 200, 200, 200), sym(200, 200, 'N'), bond(200, 200, 130, 200), sym(130, 200, 'H'), bond(200, 200, 200, 130), sym(200, 130, 'H'));
  // Carboxyl group.
  out.push(bond(300, 200, 400, 200), sym(400, 200, 'C'), bond(400, 200, 400, 128, { double: true }), sym(400, 128, 'O'));
  out.push(bond(400, 200, 480, 200), sym(480, 200, 'O'), bond(480, 200, 555, 200), sym(555, 200, 'H'));
  // Labels.
  out.push(t(165, 270, 'បណ្ដុំអាមីន', { size: 15, weight: 700, color: AMINE }), t(165, 292, '–NH₂ (បាស)', { size: 14, color: AMINE }));
  out.push(t(480, 270, 'បណ្ដុំកាបុកស៊ីល', { size: 15, weight: 700, color: ACID }), t(480, 292, '–COOH (អាស៊ីត)', { size: 14, color: ACID }));
  out.push(t(300, 345, 'រ៉ាឌីកាល់ R — ខុសគ្នាតាមប្រភេទអាស៊ីតអាមីណេ', { size: 15, weight: 700, color: RGRP }));
  out.push(t(300, 72, 'កាបូនកណ្ដាល Cα', { size: 14, color: C.mute }));
  // Examples.
  out.push(
    card(625, 70, 255, 190, 'ឧទាហរណ៍ R', ['គ្លីស៊ីន (Gly)  R = –H', 'អាឡានីន (Ala)  R = –CH₃', 'សេរីន (Ser)  R = –CH₂–OH', 'ស៊ីស្តេអ៊ីន (Cys)  R = –CH₂–SH', 'វ៉ាលីន (Val)  R = –CH(CH₃)₂'], {
      headFill: RGRP_L,
      align: 'start',
      bodySize: 14,
      lh: 31,
    }),
  );
  out.push(t(752, 300, 'នៅ pH 7៖ –NH₃⁺ និង –COO⁻', { size: 14, weight: 700, color: PROT }), t(752, 326, 'សង្ខេប៖ R–CH(NH₂)–COOH', { size: 14 }));
  return svg(W, H, out);
}

// ── Peptide bond formation ───────────────────────────────────────────────────
function peptideBond() {
  const W = 980;
  const H = 490;
  const out = [title(W, 'ការកើតចំណងប៉ិបទីត (សំយោគដោយបញ្ចេញទឹក)')];
  const y = 150;
  // Water that leaves.
  out.push(ell(418, y, 112, 30, { fill: '#fff1f2', stroke: ACID, sw: 2, dash: '6 4' }), t(418, y - 42, 'ចេញជា H₂O', { size: 15, weight: 700, color: ACID }));
  // Amino acid 1.
  out.push(sym(80, y, 'H₂N'), bond(80, y, 170, y, { trim: 26 }), sym(170, y, 'C'), bond(170, y, 170, 95), sym(170, 95, 'H'), bond(170, y, 170, 210, { trim2: 20 }), rDisc(170, 210, 'R₁'));
  out.push(bond(170, y, 250, y), sym(250, y, 'C'), bond(250, y, 250, 95, { double: true }), sym(250, 95, 'O'), bond(250, y, 330, y), sym(330, y, 'O', { color: ACID }), bond(330, y, 385, y), sym(385, y, 'H', { color: ACID }));
  out.push(t(445, y + 8, '+', { size: 24, weight: 700 }));
  // Amino acid 2.
  out.push(sym(500, y, 'H', { color: ACID }), bond(500, y, 560, y), sym(560, y, 'N'), bond(560, y, 560, 210), sym(560, 210, 'H'));
  out.push(bond(560, y, 640, y), sym(640, y, 'C'), bond(640, y, 640, 95), sym(640, 95, 'H'), bond(640, y, 640, 210, { trim2: 20 }), rDisc(640, 210, 'R₂'));
  out.push(bond(640, y, 720, y), sym(720, y, 'C'), bond(720, y, 720, 95, { double: true }), sym(720, 95, 'O'), bond(720, y, 800, y, { trim2: 24 }), sym(805, y, 'OH'));
  out.push(t(170, 262, 'អាស៊ីតអាមីណេ ១', { size: 13, color: C.mute }), t(640, 262, 'អាស៊ីតអាមីណេ ២', { size: 13, color: C.mute }));
  // Reaction arrows.
  out.push(arr(440, 240, 440, 296, C.ink, { sw: 2.4 }), arr(510, 296, 510, 240, ACID, { sw: 2.4 }));
  out.push(t(428, 266, 'សំយោគ', { size: 14, weight: 700, anchor: 'end' }), t(428, 286, '(បញ្ចេញទឹក)', { size: 12, anchor: 'end', color: C.mute }));
  out.push(t(522, 266, 'អ៊ីដ្រូលីស', { size: 14, weight: 700, anchor: 'start', color: ACID }), t(522, 286, '(បន្ថែមទឹក)', { size: 12, anchor: 'start', color: C.mute }));
  // Dipeptide.
  const z = 375;
  out.push(rect(212, 300, 140, 152, { fill: PROT_L, stroke: PROT, sw: 1.8, rx: 12, dash: '6 4' }));
  out.push(sym(80, z, 'H₂N'), bond(80, z, 160, z, { trim: 26 }), sym(160, z, 'C'), bond(160, z, 160, 320), sym(160, 320, 'H'), bond(160, z, 160, 430, { trim2: 20 }), rDisc(160, 430, 'R₁'));
  out.push(bond(160, z, 240, z), sym(240, z, 'C'), bond(240, z, 240, 320, { double: true }), sym(240, 320, 'O'));
  out.push(bond(240, z, 320, z, { stroke: PROT }), sym(320, z, 'N'), bond(320, z, 320, 430), sym(320, 430, 'H'));
  out.push(bond(320, z, 400, z), sym(400, z, 'C'), bond(400, z, 400, 320), sym(400, 320, 'H'), bond(400, z, 400, 430, { trim2: 20 }), rDisc(400, 430, 'R₂'));
  out.push(bond(400, z, 480, z), sym(480, z, 'C'), bond(480, z, 480, 320, { double: true }), sym(480, 320, 'O'), bond(480, z, 555, z, { trim2: 24 }), sym(560, z, 'OH'));
  out.push(t(700, z + 8, '+  H₂O', { size: 22, weight: 700, color: ACID }));
  out.push(t(282, 476, 'ចំណងប៉ិបទីត –CO–NH–', { size: 15, weight: 700, color: PROT }));
  out.push(t(660, 440, 'ឌីប៉ិបទីត', { size: 15, weight: 700, color: C.mute }));
  return svg(W, H, out);
}

// ── Four levels of protein structure ─────────────────────────────────────────
function proteinStructure() {
  const W = 1000;
  const H = 420;
  const out = [title(W, 'ទម្រង់ទាំងបួនរបស់ប្រូតេអ៊ីន')];
  const heads = [
    [125, 'ទម្រង់ទី១', 'លំដាប់អាស៊ីតអាមីណេ', '(ចំណងប៉ិបទីត)'],
    [375, 'ទម្រង់ទី២', 'ផ្នត់រង្វេល α · ផ្នត់សន្លឹក β', '(សម្ព័ន្ធអ៊ីដ្រូសែន)'],
    [625, 'ទម្រង់ទី៣', 'រាងបីវិមាត្រនៃខ្សែមួយ', '(ចំណងរវាង R, ស្ពាន –S–S–)'],
    [875, 'ទម្រង់ទី៤', 'ខ្សែច្រើនផ្គុំគ្នា', '(ឧ. អេម៉ូក្លូប៊ីន ២α + ២β)'],
  ];
  for (const [x, h, a, b] of heads) {
    out.push(rect(x - 115, 52, 230, 340, { fill: '#ffffff', stroke: '#e2e8f0', sw: 1.2, rx: 12 }));
    out.push(t(x, 80, h, { size: 17, weight: 700, color: PROT }), t(x, 350, a, { size: 14, weight: 700 }), t(x, 372, b, { size: 12.5, color: C.mute }));
  }
  for (const x of [240, 490, 740]) out.push(arr(x + 1, 215, x + 19, 215, C.mute, { sw: 2.4 }));
  // 1° — beads on a string.
  const bp = [];
  for (let i = 0; i < 9; i++) bp.push([40 + i * 21, 215 + 38 * Math.sin(i * 0.95)]);
  out.push(smooth(bp, { stroke: C.mute, sw: 2 }));
  bp.forEach(([x, y], i) => out.push(circle(r1(x), r1(y), 10, BEADS[i % 5], '#ffffff', 1.5)));
  out.push(t(125, 300, 'Met–Gly–Ser–Leu–…', { size: 13, color: C.mute }));
  // 2° — α helix and β sheet.
  out.push(helix(315, 120, 290, { r: 22, turns: 5 }), t(315, 318, 'α', { size: 18, weight: 700, color: PROT }));
  out.push(
    block(400, 292, 400, 120, 15, PROT_L, { stroke: PROT, sw: 1.4 }),
    block(436, 120, 436, 292, 15, PROT_L, { stroke: PROT, sw: 1.4 }),
    block(472, 292, 472, 120, 15, PROT_L, { stroke: PROT, sw: 1.4 }),
  );
  for (const y of [150, 185, 220, 255]) out.push(line(409, y, 427, y, { stroke: ACID, sw: 1.4, dash: '3 3' }), line(445, y + 12, 463, y + 12, { stroke: ACID, sw: 1.4, dash: '3 3' }));
  out.push(t(436, 318, 'β', { size: 18, weight: 700, color: PROT }));
  // 3° — folded chain with a helix segment and a disulfide bridge.
  out.push(
    smooth(
      [
        [548, 290],
        [560, 230],
        [600, 200],
        [585, 150],
        [630, 118],
        [690, 135],
        [700, 185],
        [660, 205],
        [690, 250],
        [660, 292],
        [610, 280],
        [600, 245],
        [640, 235],
      ],
      { stroke: PROT, sw: 4 },
    ),
  );
  out.push(helix(722, 205, 290, { r: 10, turns: 4, sw: 3 }), line(690, 250, 712, 208, { stroke: PROT, sw: 3 }));
  out.push(line(600, 200, 640, 235, { stroke: '#ca8a04', sw: 3, dash: '4 3' }), t(583, 228, 'S–S', { size: 13, weight: 700, color: '#a16207' }));
  // 4° — four subunits.
  for (const [x, y, k] of [
    [838, 170, 'α'],
    [912, 170, 'β'],
    [838, 250, 'β'],
    [912, 250, 'α'],
  ]) {
    const a = k === 'α';
    out.push(ell(x, y, 40, 38, { fill: a ? '#fecaca' : '#bfdbfe', stroke: a ? ACID : AMINE, sw: 2 }));
    out.push(t(x - 12, y + 7, k, { size: 18, weight: 700, color: a ? ACID : AMINE }), poly([[x + 12, y - 8], [x + 20, y], [x + 12, y + 8], [x + 4, y]], { fill: '#7f1d1d', stroke: 'none' }));
  }
  out.push(t(875, 312, '◆ ក្រុមហែម (មានដែក)', { size: 12, color: '#7f1d1d' }));
  return svg(W, H, out);
}

// ── Six roles of proteins ────────────────────────────────────────────────────
function proteinFunctions() {
  const W = 960;
  const H = 385;
  const out = [title(W, 'នាទីរបស់ប្រូតេអ៊ីនក្នុងសារពាង្គកាយ')];
  const cards = [
    ['កាតាលីករ', ['បង្កើនល្បឿនប្រតិកម្មគីមី', 'ឧ. អង់ស៊ីមរំលាយអាហារ', 'រូប៊ីស្កូ នីត្រូសែណាស'], ENZ_L],
    ['ទម្រង់', ['ទ្រទ្រង់ ធ្វើឱ្យរឹងមាំ ឬយឺត', 'ឧ. កូឡាសែន អេឡាស្ទីន', 'កេរ៉ាទីន (សក់ ក្រចក)'], SUB_L],
    ['ចលនា', ['កន្ត្រាក់សាច់ដុំ ចលនាកោសិកា', 'ឧ. អាក់ទីន មីយ៉ូស៊ីន', 'ទុយប៊ុយលីន (រោមញី)'], RGRP_L],
    ['ការពារ', ['ប្រឆាំងមេរោគ កកឈាម', 'ឧ. អង់ទីករ', 'ហ្វីប្រីណូសែន ត្រុំប៊ីន'], ACID_L],
    ['អ្នកតម្រូវ (អរម៉ូន)', ['បញ្ជូនសារ តម្រូវសកម្មភាព', 'ឧ. អាំងស៊ុយលីន គ្លុយកាហ្គុន', 'អរម៉ូនលូតលាស់'], PROT_L],
    ['អ្នកដឹកនាំ', ['ដឹកម៉ូលេគុល ឬអ៊ីយ៉ុង', 'ឧ. អេម៉ូក្លូប៊ីន (O₂)', 'ប្រូតេអ៊ីនភ្នាស (Na⁺ K⁺)'], AMINE_L],
  ];
  cards.forEach(([h, body, fill], i) => {
    const x = 30 + (i % 3) * 305;
    const y = 60 + Math.floor(i / 3) * 150;
    out.push(card(x, y, 290, 130, h, body, { headFill: fill, size: 17, bodySize: 14, lh: 26 }));
  });
  out.push(t(W / 2, 368, 'លំដាប់អាស៊ីតអាមីណេ → ទម្រង់ (រាង) → នាទី', { size: 15, weight: 700, color: PROT }));
  return svg(W, H, out);
}

// ── Denaturation ─────────────────────────────────────────────────────────────
function denaturation() {
  const W = 960;
  const H = 400;
  const out = [title(W, 'ការបាត់បង់គុណភាពប្រូតេអ៊ីន')];
  // Native: a folded chain.
  const fold = [];
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 1.9;
    fold.push([190 + 78 * Math.cos(a) + 26 * Math.cos(4 * a + 1), 205 + 62 * Math.sin(a) + 24 * Math.sin(5 * a)]);
  }
  for (const [i, j] of [
    [8, 52],
    [20, 70],
    [33, 95],
    [60, 108],
  ])
    out.push(line(r1(fold[i][0]), r1(fold[i][1]), r1(fold[j][0]), r1(fold[j][1]), { stroke: ACID, sw: 1.4, dash: '3 3' }));
  out.push(smooth(fold, { stroke: PROT, sw: 3 }));
  fold.forEach(([x, y], i) => i % 8 === 0 && out.push(circle(r1(x), r1(y), 6.5, BEADS[(i / 8) % 5], '#ffffff', 1.2)));
  out.push(t(190, 98, 'ប្រូតេអ៊ីនធម្មជាតិ', { size: 16, weight: 700, color: PROT }), t(190, 318, 'បត់ជារាងបីវិមាត្រ — សកម្ម', { size: 14 }));
  out.push(t(190, 340, '- - - ចំណងខ្សោយ (សម្ព័ន្ធ H អ៊ីយ៉ុង S–S)', { size: 12, color: ACID }));
  // Agents.
  out.push(block(330, 205, 610, 205, 46, SUB_L, { stroke: SUB, sw: 1.6 }), t(455, 211, 'បាត់បង់គុណភាព', { size: 16, weight: 700, color: '#92400e' }));
  out.push(t(470, 150, 'កំដៅ · អាស៊ីត ឬបាសខ្លាំង', { size: 14, weight: 700 }), t(470, 270, 'លោហធាតុធ្ងន់ · អាល់កុល · សាប៊ូ', { size: 14, weight: 700 }), t(470, 292, 'អំបិលខ្លាំង · ចលនាមេកានិច', { size: 14, weight: 700 }));
  // Unfolded chain.
  const rnd = rng(7);
  const open = [];
  for (let i = 0; i <= 14; i++) open.push([640 + i * 20, 205 + 42 * Math.sin(i * 1.1) + (rnd() - 0.5) * 30]);
  out.push(smooth(open, { stroke: PROT, sw: 3 }));
  open.forEach(([x, y], i) => out.push(circle(r1(x), r1(y), 6.5, BEADS[i % 5], '#ffffff', 1.2)));
  out.push(t(780, 98, 'ខ្សែលាតចេញ', { size: 16, weight: 700, color: ACID }), t(780, 318, 'បាត់រាង — អសកម្ម', { size: 14 }));
  out.push(t(780, 340, 'ចំណងប៉ិបទីតនៅដដែល (ទម្រង់ទី១)', { size: 12.5, color: C.mute }));
  return svg(W, H, out);
}

/** Enzyme body with a V-shaped active site on top, centred on (cx, cy). */
function enzyme(cx, cy) {
  const d = `M${cx - 75},${cy - 30} Q${cx - 82},${cy + 58} ${cx},${cy + 62} Q${cx + 82},${cy + 58} ${cx + 75},${cy - 30} L${cx + 26},${cy - 30} L${cx},${cy + 6} L${cx - 26},${cy - 30} Z`;
  return [path(d, { fill: ENZ_L, stroke: ENZ, sw: 2.2 }), t(cx, cy + 40, 'E', { size: 20, weight: 700, color: ENZ })];
}
/** Substrate that fits the active site; dy lifts it. half: 'l' | 'r' for products. */
function substrate(cx, cy, dx = 0, dy = 0, half = null, o = {}) {
  const x = cx + dx;
  const y = cy + dy;
  const full = [
    [x - 24, y - 56],
    [x + 24, y - 56],
    [x + 24, y - 30],
    [x, y + 3],
    [x - 24, y - 30],
  ];
  const left = [
    [x - 24, y - 56],
    [x, y - 56],
    [x, y + 3],
    [x - 24, y - 30],
  ];
  const right = [
    [x, y - 56],
    [x + 24, y - 56],
    [x + 24, y - 30],
    [x, y + 3],
  ];
  const pts = half === 'l' ? left : half === 'r' ? right : full;
  const fill = o.fill ?? SUB_L;
  const stroke = o.stroke ?? SUB;
  return [poly(pts, { fill, stroke, sw: 2 }), t(half === 'l' ? x - 12 : half === 'r' ? x + 12 : x, y - 30, o.label ?? 'S', { size: 15, weight: 700, color: stroke })];
}

// ── Enzyme action: E + S → ES → E + P ─────────────────────────────────────────
function enzymeAction() {
  const W = 980;
  const H = 400;
  const cy = 230;
  const out = [title(W, 'អង់ស៊ីមធ្វើការយ៉ាងដូចម្ដេច៖ E + S → ES → E + P')];
  // 1. Enzyme + substrate.
  out.push(enzyme(150, cy), substrate(150, cy, 0, -78), callout(162, cy - 14, 232, 150, 'ទីតាំងសកម្ម', { weight: 700, color: ENZ }));
  out.push(t(150, 330, 'អង់ស៊ីម (E) + ស៊ីបស្ត្រាត (S)', { size: 15, weight: 700 }));
  // 2. ES complex.
  out.push(enzyme(490, cy), substrate(490, cy));
  out.push(t(490, 330, 'កុំផ្លិចអង់ស៊ីម-ស៊ីបស្ត្រាត (ES)', { size: 15, weight: 700 }));
  // 3. Enzyme + products.
  const P = { fill: '#ffe4e6', stroke: '#e11d48', label: 'P' };
  out.push(enzyme(830, cy), substrate(830, cy, -46, -84, 'l', P), substrate(830, cy, 46, -84, 'r', P));
  out.push(t(830, 330, 'អង់ស៊ីម (E) + ផលិតផល (P)', { size: 15, weight: 700 }));
  out.push(arr(250, cy + 10, 385, cy + 10, C.ink, { sw: 3 }), arr(590, cy + 10, 725, cy + 10, C.ink, { sw: 3 }));
  out.push(t(318, cy + 36, 'ភ្ជាប់', { size: 13, color: C.mute }), t(658, cy + 36, 'ប្ដូរ និងបញ្ចេញ', { size: 13, color: C.mute }));
  out.push(t(W / 2, 376, 'អង់ស៊ីមចេញមកវិញដដែល ហើយប្រើឡើងវិញបាន — រាងទីតាំងសកម្មត្រូវនឹងរាងស៊ីបស្ត្រាត', { size: 15, weight: 700, color: ENZ }));
  return svg(W, H, out);
}

// ── Six enzyme classes ───────────────────────────────────────────────────────
function enzymeClasses() {
  const W = 980;
  const H = 410;
  const out = [title(W, 'ចំណាត់ថ្នាក់អង់ស៊ីម ៦ ក្រុម (តាមប្រភេទប្រតិកម្ម)')];
  const cards = [
    ['១ អុកស៊ីដូរេដុកតាស', ['ផ្ទេរអេឡិចត្រុង ឬ H', 'A–H₂ + B → A + B–H₂', 'ឧ. ដេអ៊ីដ្រូសែណាស អុកស៊ីដាស'], ACID_L],
    ['២ ត្រង់ស្វ៊េរ៉ាស', ['ផ្ទេរបណ្ដុំពីម៉ូលេគុលមួយទៅមួយ', 'A–X + B → A + B–X', 'ឧ. ត្រង់សាមីណាស'], SUB_L],
    ['៣ អ៊ីដ្រូឡាស', ['បំបែកដោយបន្ថែមទឹក', 'A–B + H₂O → A–OH + B–H', 'ឧ. អាមីឡាស លីប៉ាស ប្រូតេអាស'], AMINE_L],
    ['៤ លីយ៉ាស', ['ដក/បន្ថែម H₂O CO₂ NH₃', 'ដោយគ្មានទឹកបំបែក', 'ឧ. ដេកាបុកស៊ីឡាស ដេអ៊ីដ្រាតាស'], RGRP_L],
    ['៥ អ៊ីសូមេរ៉ាស', ['រៀបអាតូមក្នុងម៉ូលេគុលឡើងវិញ', 'A → A′ (អ៊ីសូមែរ)', 'ឧ. អេពីមេរ៉ាស មុយតាស'], PROT_L],
    ['៦ លីហ្គាស', ['ភ្ជាប់ម៉ូលេគុលពីរ ដោយប្រើ ATP', 'A + B + ATP → A–B', 'ឧ. ស៊ាំងតេតាស ADN លីហ្គាស'], ENZ_L],
  ];
  cards.forEach(([h, body, fill], i) => {
    const x = 25 + (i % 3) * 315;
    const y = 60 + Math.floor(i / 3) * 155;
    out.push(card(x, y, 300, 135, h, body, { headFill: fill, size: 17, bodySize: 14, lh: 28 }));
  });
  out.push(t(W / 2, 390, 'ឈ្មោះអង់ស៊ីមភាគច្រើនបញ្ចប់ដោយ «-អាស» (-ase)', { size: 15, weight: 700, color: ENZ }));
  return svg(W, H, out);
}

// ── Temperature curve ────────────────────────────────────────────────────────
function temperatureCurve() {
  const W = 760;
  const H = 440;
  const x0 = 90;
  const y0 = 350;
  const xs = (T) => x0 + T * (600 / 70);
  const ys = (a) => y0 - a * 240;
  const act = (T) => (T <= 42 ? 0.04 + 0.96 * (T / 42) ** 2.2 : Math.max(0, 1 - ((T - 42) / 16) ** 1.5));
  const out = [title(W, 'ឥទ្ធិពលសីតុណ្ហភាពលើសកម្មភាពអង់ស៊ីម')];
  out.push(rect(r1(xs(40)), 90, r1(xs(45) - xs(40)), y0 - 90, { fill: SUB_L, stroke: 'none' }));
  out.push(axes({ x0, x1: 690, y0, y1: 90, ticks: [0, 10, 20, 30, 40, 50, 60, 70], xs, xLabel: 'សីតុណ្ហភាព (°C)', yLabel: 'សកម្មភាពអង់ស៊ីម' }));
  const pts = [];
  for (let T = 0; T <= 58; T += 1) pts.push([xs(T), ys(act(T))]);
  out.push(smooth(pts, { stroke: ENZ, sw: 3.5 }));
  out.push(line(r1(xs(42.5)), ys(1) - 6, r1(xs(42.5)), y0, { stroke: SUB, sw: 1.4, dash: '5 4' }), t(r1(xs(42.5)), 82, 'ប្រសើរបំផុត 40–45°C', { size: 14, weight: 700, color: '#b45309' }));
  out.push(t(xs(4), 290, 'ត្រជាក់ — អសកម្ម', { size: 14, weight: 700, color: AMINE, anchor: 'start' }), t(xs(4), 310, '(កម្ដៅវិញ ធ្វើការវិញ)', { size: 12, color: C.mute, anchor: 'start' }));
  out.push(t(625, 140, 'ក្ដៅពេក —', { size: 14, weight: 700, color: ACID }), t(625, 160, 'បាត់បង់គុណភាព', { size: 14, weight: 700, color: ACID }));
  out.push(arr(615, 170, r1(xs(53) + 6), r1(ys(act(53)) - 4), ACID, { sw: 1.6 }));
  return svg(W, H, out);
}

// ── pH curve ─────────────────────────────────────────────────────────────────
function phCurve() {
  const W = 780;
  const H = 440;
  const x0 = 90;
  const y0 = 350;
  const xs = (p) => x0 + p * 43;
  const ys = (a) => y0 - a * 240;
  const bell = (p, c, wl, wr) => Math.max(0, 1 - ((p - c) / (p < c ? wl : wr)) ** 2);
  const out = [title(W, 'ឥទ្ធិពល pH លើសកម្មភាពអង់ស៊ីម')];
  const ticks = [];
  for (let p = 0; p <= 14; p++) ticks.push(p);
  out.push(axes({ x0, x1: 702, y0, y1: 90, ticks, xs, xLabel: 'pH', yLabel: 'សកម្មភាពអង់ស៊ីម' }));
  const curve = (c, wl, wr, color) => {
    const pts = [];
    for (let p = c - wl; p <= c + wr + 1e-9; p += 0.1) pts.push([xs(p), ys(bell(p, c, wl, wr))]);
    return smooth(pts, { stroke: color, sw: 3.5 });
  };
  out.push(curve(2, 1.6, 1.8, ACID), curve(7, 3, 2, ENZ));
  out.push(line(x0, r1(ys(1)), xs(7), r1(ys(1)), { stroke: C.mute, sw: 1.2, dash: '5 4' }), line(xs(7), r1(ys(1)), xs(7), y0, { stroke: C.mute, sw: 1.2, dash: '5 4' }));
  out.push(circle(xs(7), r1(ys(1)), 5, ENZ, '#ffffff', 1.5), t(xs(7) + 14, ys(1) - 8, 'M', { size: 16, weight: 700, color: ENZ, anchor: 'start' }));
  out.push(t(xs(2), ys(1) - 14, 'ប៉ិបស៊ីន (ក្រពះ)', { size: 14, weight: 700, color: ACID }));
  out.push(t(xs(10.2), 170, 'អាមីឡាសទឹកមាត់', { size: 14, weight: 700, color: ENZ, anchor: 'start' }), t(xs(10.2), 190, 'សកម្មភាពអតិបរមា pH ≈ 7', { size: 12.5, color: C.mute, anchor: 'start' }));
  out.push(t(xs(10.2), 212, 'អសកម្មនៅ pH ≈ 4 និង 9', { size: 12.5, color: C.mute, anchor: 'start' }));
  return svg(W, H, out);
}

// ── Substrate and enzyme concentration ───────────────────────────────────────
function substrateCurve() {
  const W = 760;
  const H = 440;
  const x0 = 90;
  const y0 = 350;
  const xs = (s) => x0 + s * 60;
  const ys = (v) => y0 - v * 240;
  const mm = (s, vmax) => (vmax * s) / (1.1 + s);
  const out = [title(W, 'ឥទ្ធិពលកំហាប់ស៊ីបស្ត្រាត និងកំហាប់អង់ស៊ីម')];
  out.push(axes({ x0, x1: 690, y0, y1: 90, ticks: [], xs, xLabel: 'កំហាប់ស៊ីបស្ត្រាត →', yLabel: 'ល្បឿនប្រតិកម្ម' }));
  for (const [vmax, color, label] of [
    [1, ENZ, 'អង់ស៊ីមច្រើន'],
    [0.5, SUB, 'អង់ស៊ីមតិច'],
  ]) {
    const vtop = vmax / 1.0;
    const pts = [];
    for (let s = 0; s <= 10; s += 0.25) pts.push([xs(s), ys(mm(s, vmax * 1.12))]);
    out.push(line(x0, r1(ys(vtop)), 690, r1(ys(vtop)), { stroke: color, sw: 1.2, dash: '5 4' }));
    out.push(smooth(pts, { stroke: color, sw: 3.5 }), t(688, r1(ys(mm(10, vmax * 1.12))) + 24, label, { size: 14, weight: 700, color, anchor: 'end' }));
  }
  out.push(t(xs(5.4), ys(1) - 12, 'ចំណុចកំពូល — ទីតាំងសកម្មពេញ (អង់ស៊ីមជាកត្តាកំណត់)', { size: 13, color: ENZ }));
  out.push(t(xs(2.4), 318, 'ផ្នែកឡើង៖ ស៊ីបស្ត្រាតជាកត្តាកំណត់', { size: 13, color: C.mute, anchor: 'start' }));
  return svg(W, H, out);
}

// ── Catalase test ────────────────────────────────────────────────────────────
function catalaseTest() {
  const W = 960;
  const H = 470;
  const out = [title(W, 'ពិសោធន៍កាតាឡាស៖ ជាលិការស់ + H₂O₂')];
  const tubes = [
    [150, 'A ដំឡូង + H₂O₂', 'ពពុះច្រើន · រងើកឆេះឡើងវិញ', 'potato', 16, true],
    [380, 'B ថ្លើម + H₂O₂', 'ពពុះច្រើនបំផុត · ឆេះឡើងវិញ', 'liver', 26, true],
    [610, 'C ថ្ម + H₂O₂', 'ស្ទើរគ្មានពពុះ', 'stone', 2, false],
    [840, 'D H₂O₂ សុទ្ធ', 'ស្ទើរគ្មានពពុះ (ប្រៀបធៀប)', null, 1, false],
  ];
  const rnd = rng(11);
  for (const [x, label, result, content, bubbles, flame] of tubes) {
    // Liquid, then contents, bubbles, glass on top.
    out.push(path(`M${x - 33},232 L${x - 33},322 A33,33 0 0 0 ${x + 33},322 L${x + 33},232 Z`, { fill: '#e0f2fe', stroke: 'none' }));
    if (content === 'potato') for (const [dx, dy] of [[-18, 330], [2, 338], [16, 326], [-6, 318]]) out.push(rect(x + dx - 7, dy - 7, 14, 14, { fill: '#fde68a', stroke: '#b45309', sw: 1.2, rx: 2 }));
    if (content === 'liver') for (const [dx, dy] of [[-14, 332], [10, 336], [0, 318]]) out.push(ell(x + dx, dy, 13, 8, { fill: '#7f1d1d', stroke: '#450a0a', sw: 1 }));
    if (content === 'stone') for (const [dx, dy] of [[-12, 334], [12, 330]]) out.push(poly([[x + dx - 10, dy + 6], [x + dx - 6, dy - 8], [x + dx + 8, dy - 6], [x + dx + 10, dy + 7]], { fill: '#cbd5e1', stroke: '#64748b', sw: 1.2 }));
    for (let i = 0; i < bubbles; i++) out.push(circle(r1(x - 26 + rnd() * 52), r1(240 + rnd() * 70), r1(2.5 + rnd() * 3.5), '#ffffff', '#38bdf8', 1));
    if (bubbles > 10) for (let i = 0; i < bubbles; i++) out.push(circle(r1(x - 28 + rnd() * 56), r1(198 + rnd() * 32), r1(3 + rnd() * 4), '#ffffff', '#7dd3fc', 1));
    out.push(path(`M${x - 35},140 L${x - 35},322 A35,35 0 0 0 ${x + 35},322 L${x + 35},140`, { stroke: '#64748b', sw: 2.4 }));
    // Glowing splint.
    out.push(line(x - 6, 150, x + 46, 82, { stroke: '#92400e', sw: 6 }));
    if (flame) out.push(path(`M${x - 6},146 Q${x - 26},120 ${x - 10},94 Q${x - 4},116 ${x + 8},120 Q${x + 12},136 ${x - 6},146 Z`, { fill: '#fb923c', stroke: '#ea580c', sw: 1.4 }));
    else out.push(circle(x - 6, 150, 5, '#ef4444', '#991b1b', 1));
    out.push(t(x, 396, label, { size: 15, weight: 700 }), t(x, 420, result, { size: 13, color: flame ? RGRP : C.mute, weight: flame ? 700 : 400 }));
  }
  out.push(t(W / 2, 456, 'កាតាឡាស៖ 2H₂O₂ → 2H₂O + O₂ (O₂ ធ្វើឱ្យឈើគូសមានរងើកឆេះឡើងវិញ)', { size: 15, weight: 700, color: ENZ }));
  return svg(W, H, out);
}

export const FIGS4 = {
  'bio-c4-amino-acid': aminoAcid,
  'bio-c4-peptide-bond': peptideBond,
  'bio-c4-protein-structure': proteinStructure,
  'bio-c4-protein-functions': proteinFunctions,
  'bio-c4-denaturation': denaturation,
  'bio-c4-enzyme-action': enzymeAction,
  'bio-c4-enzyme-classes': enzymeClasses,
  'bio-c4-temperature-curve': temperatureCurve,
  'bio-c4-ph-curve': phCurve,
  'bio-c4-substrate-curve': substrateCurve,
  'bio-c4-catalase-test': catalaseTest,
};
