// Chapter 4: ការរចនា (graphic and web design, colour, media literacy, dynamic sites,
// CMS and blogs, digital communication, social-media work, blogging, Creative Commons).
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, pill, hub, hflow,
  stepNum, stick, tickMark, crossMark, stairs, paper, scribble, callout, cardGrid, browser, laptop, phone, server, monitor,
} from './lib.mjs';

// ------------------------------------------------------------ shared pieces

function roleLadder(title, steps, free) {
  const h = 450;
  return svg(W, h, [
    head(W, title, ''),
    stairs(20, 380, 520, steps, { bh: 92, rise: 70, gap: 22, size: 12 }),
    carr(370, 230, 520, 250, 588, 300, G.orange, { sw: 2, dash: '6 4' }),
    box(556, 304, 184, 84, free, { pal: P.orange, size: 12, headSize: 13.5, headColor: G.orange, dash: '6 4' }),
    arr(30, 404, 530, 404, C.mute, { sw: 2 }),
    t(280, 426, 'បទពិសោធន៍ ផលប័ត្រ (portfolio) និងទំនួលខុសត្រូវកើនឡើង', { size: 12.5, color: C.mute }),
  ]);
}

/** Document icon with a folded corner. */
function doc(cx, cy, pal = P.slate, s = 1, label) {
  const w = 40 * s;
  const h = 50 * s;
  const x = cx - w / 2;
  const y = cy - h / 2;
  return [
    path(`M${x},${y} L${x + w - 12 * s},${y} L${x + w},${y + 12 * s} L${x + w},${y + h} L${x},${y + h} Z`, { fill: pal[1], stroke: pal[0], sw: 1.6 }),
    path(`M${x + w - 12 * s},${y} L${x + w - 12 * s},${y + 12 * s} L${x + w},${y + 12 * s}`, { stroke: pal[0], sw: 1.2 }),
    label ? t(cx, cy + 6 * s, label, { size: 10 * s, weight: 700, color: pal[0] }) : scribble(x + 7 * s, y + 20 * s, w - 14 * s, 3, { gap: 8 * s, sw: 2.4 }),
  ];
}

/** Database cylinder. */
function dbCyl(cx, cy, s = 1, pal = P.teal) {
  const rx = 26 * s;
  const ry = 8 * s;
  const h = 40 * s;
  const top = cy - h / 2;
  return [
    path(`M${cx - rx},${top} L${cx - rx},${top + h} A${rx},${ry} 0 0 0 ${cx + rx},${top + h} L${cx + rx},${top} Z`, { fill: pal[1], stroke: pal[0], sw: 1.6 }),
    path(`M${cx - rx},${top + h / 2} A${rx},${ry} 0 0 0 ${cx + rx},${top + h / 2}`, { stroke: pal[0], sw: 1.2 }),
    `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="#ffffff" stroke="${pal[0]}" stroke-width="1.6"/>`,
  ];
}

/** Right-pointing chevron band. */
function chevron(x, y, w, h, pal, first = false) {
  const k = h / 3;
  const pts = first ? [[x, y], [x + w - k, y], [x + w, y + h / 2], [x + w - k, y + h], [x, y + h]] : [[x, y], [x + w - k, y], [x + w, y + h / 2], [x + w - k, y + h], [x, y + h], [x + k, y + h / 2]];
  return poly(pts, { fill: pal[0], stroke: '#ffffff', sw: 2 });
}

// ------------------------------------------------------------ figures

function designRoles() {
  return roleLadder('គន្លងការងាររបស់អ្នករចនាក្រាហ្វិក', [
    { lines: ['អ្នករចនាថ្មីថ្មោង', '(junior designer)', 'ធ្វើតាមការណែនាំ', 'រៀនពីអ្នកជំនាញ'], pal: P.slate },
    { lines: ['អ្នករចនាជាន់ខ្ពស់', '(senior designer)', 'ទទួលគម្រោងធំ', 'ណែនាំអ្នកថ្មី'], pal: P.pink },
    { lines: ['នាយករចនាច្នៃប្រឌិត', '(creative director)', 'កំណត់ទិសដៅរចនា', 'ដឹកនាំក្រុម'], pal: P.violet },
  ], ['អ្នករចនាឯករាជ្យ', '(freelance)', 'ធ្វើការឱ្យខ្លួនឯង', 'បទពិសោធន៍ ≥ ៥ ឆ្នាំ']);
}

function posterLayouts() {
  const h = 500;
  const pw = 270;
  const ph = 340;
  const lx = 60;
  const rx = 430;
  const py = 96;
  const face = (cx, cy, s) => [rect(cx - 40 * s, cy - 40 * s, 80 * s, 80 * s, { fill: C.blueL, stroke: C.blue, sw: 1.4, rx: 6 }), stick(cx, cy - 22 * s, 1.15 * s, C.blue)];
  return svg(W, h, [
    head(W, 'ប្លង់ប័ណ្ណប្រកាស៖ ខ្លឹមសារដូចគ្នា ប្លង់ខុសគ្នា', ''),
    pill(lx + pw / 2, 72, 'មិនល្អ', P.red, { solid: true }),
    pill(rx + pw / 2, 72, 'ល្អ', P.green, { solid: true }),
    // bad poster
    paper(lx, py, pw, ph),
    t(lx + 196, py + 52, 'វគ្គកុំព្យូទ័រ', { size: 15, weight: 700, color: '#db2777' }),
    face(lx + 70, py + 120, 0.6),
    t(lx + 60, py + 210, 'ចាប់ផ្ដើម ១ មករា', { size: 15, color: '#16a34a' }),
    t(lx + 190, py + 160, 'ទូរសព្ទ ០១២ ៣៤៥ ៦៧៨', { size: 15, color: '#ea580c' }),
    t(lx + 200, py + 290, 'ចុះឈ្មោះឥឡូវ!', { size: 15, color: '#7c3aed' }),
    t(lx + 90, py + 260, 'គ្រូ៖ លោកគ្រូ វិចិត្រ', { size: 15, color: '#0891b2' }),
    scribble(lx + 150, py + 210, 90, 2, { gap: 10 }),
    scribble(lx + 22, py + 300, 70, 2, { gap: 10 }),
    // good poster
    paper(rx, py, pw, ph),
    rect(rx, py, pw, 64, { fill: C.blue, stroke: 'none', rx: 4 }),
    t(rx + pw / 2, py + 42, 'វគ្គកុំព្យូទ័រ', { size: 26, weight: 700, color: '#ffffff' }),
    face(rx + pw / 2, py + 136, 0.9),
    t(rx + pw / 2, py + 196, 'គ្រូ៖ លោកគ្រូ វិចិត្រ', { size: 14, weight: 700 }),
    line(rx + 24, py + 214, rx + pw - 24, py + 214, { stroke: '#e2e8f0', sw: 1.5 }),
    t(rx + 30, py + 242, 'ចាប់ផ្ដើម ១ មករា', { size: 13.5, anchor: 'start' }),
    t(rx + 30, py + 268, 'ទូរសព្ទ ០១២ ៣៤៥ ៦៧៨', { size: 13.5, anchor: 'start' }),
    rect(rx + 60, py + 286, pw - 120, 34, { fill: G.orange, stroke: 'none', rx: 17 }),
    t(rx + pw / 2, py + 308, 'ចុះឈ្មោះឥឡូវ!', { size: 14, weight: 700, color: '#ffffff' }),
    t(lx + pw / 2, py + ph + 30, 'រាយប៉ាយ ទំហំស្មើៗ ពណ៌ច្រើនពេក', { size: 12.5, color: G.red }),
    t(lx + pw / 2, py + ph + 48, 'ភ្នែកមិនដឹងមើលអ្វីមុន', { size: 12.5, color: G.red }),
    t(rx + pw / 2, py + ph + 30, 'ចំណងជើងធំ រូបលេចធ្លោ ព័ត៌មានតម្រៀបជួរ', { size: 12.5, color: G.green }),
    t(rx + pw / 2, py + ph + 48, 'មានចំណុចផ្ដោត និងលំដាប់អាន', { size: 12.5, color: G.green }),
  ]);
}

const WHEEL = [
  ['លឿង', '#facc15', 'P'], ['លឿង-ទឹកក្រូច', '#f59e0b', 'T'], ['ទឹកក្រូច', '#f97316', 'S'], ['ក្រហម-ទឹកក្រូច', '#ef4b23', 'T'],
  ['ក្រហម', '#dc2626', 'P'], ['ក្រហម-ស្វាយ', '#be185d', 'T'], ['ស្វាយ', '#7c3aed', 'S'], ['ខៀវ-ស្វាយ', '#4f46e5', 'T'],
  ['ខៀវ', '#2563eb', 'P'], ['ខៀវ-បៃតង', '#0d9488', 'T'], ['បៃតង', '#16a34a', 'S'], ['លឿង-បៃតង', '#84cc16', 'T'],
];

function wedge(cx, cy, r0, r1, a0, a1) {
  const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  return `M${p(r0, a0)} L${p(r1, a0)} A${r1},${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 0 0 ${p(r0, a0)} Z`;
}

function wheel(cx, cy, r0, r1, o = {}) {
  const step = (2 * Math.PI) / 12;
  return WHEEL.map(([, col], i) => {
    const a = -Math.PI / 2 + i * step;
    const on = !o.only || o.only.includes(i);
    return path(wedge(cx, cy, r0, r1, a - step / 2, a + step / 2), { fill: col, stroke: '#ffffff', sw: 2, opacity: on ? 1 : 0.18 });
  });
}

function colourWheel() {
  const h = 500;
  const cx = W / 2;
  const cy = 262;
  const step = (2 * Math.PI) / 12;
  return svg(W, h, [
    head(W, 'កង់ពណ៌ ១២ ចម្រៀក', ''),
    wheel(cx, cy, 62, 150),
    WHEEL.map(([name, , k], i) => {
      const a = -Math.PI / 2 + i * step;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const anchor = Math.abs(c) < 0.2 ? 'middle' : c > 0 ? 'start' : 'end';
      return [
        t(cx + 112 * c, cy + 112 * s + 6, k, { size: k === 'T' ? 13 : 16, weight: 700, color: '#ffffff' }),
        t(cx + 164 * c, cy + 164 * s + 5 + (Math.abs(c) < 0.2 ? (s > 0 ? 8 : -2) : 0), name, { size: 13, weight: k === 'P' ? 700 : 400, anchor }),
      ];
    }),
    t(cx, cy + 5, 'កង់ពណ៌', { size: 15, weight: 700 }),
    [['P', 'ពណ៌មេ (ក្រហម លឿង ខៀវ)', G.red], ['S', 'ពណ៌បន្ទាប់បន្សំ (មេ + មេ)', G.orange], ['T', 'ពណ៌លាយ (មេ + បន្ទាប់បន្សំ)', C.violet]].map(([k, s, col], i) => [
      circle(56 + i * 238, 460, 12, col, col, 1),
      t(56 + i * 238, 465, k, { size: 13, weight: 700, color: '#ffffff' }),
      t(74 + i * 238, 465, s, { size: 12, anchor: 'start' }),
    ]),
  ]);
}

function warmCoolNeutral() {
  const h = 400;
  const groups = [
    { head: 'ពណ៌ក្ដៅ', pal: P.red, cols: [['#dc2626', 'ក្រហម'], ['#f97316', 'ទឹកក្រូច'], ['#facc15', 'លឿង']], lines: ['ថាមពល សប្បាយ រំភើប', 'ជំរុញចំណង់អាហារ'] },
    { head: 'ពណ៌ត្រជាក់', pal: P.blue, cols: [['#16a34a', 'បៃតង'], ['#2563eb', 'ខៀវ'], ['#7c3aed', 'ស្វាយ']], lines: ['ស្ងប់ ទុកចិត្តបាន', 'សុខភាព ធនាគារ'] },
    { head: 'ពណ៌កណ្ដាល', pal: P.slate, cols: [['#111827', 'ខ្មៅ'], ['#9ca3af', 'ប្រផេះ'], ['#ffffff', 'ស'], ['#efe6cf', 'ដំណើប'], ['#92400e', 'ត្នោត']], lines: ['សម្រាប់ផ្ទៃខាងក្រោយ', 'ធ្វើឱ្យពណ៌ផ្សេងលេចធ្លោ'] },
  ];
  const gw = (W - 40 - 2 * 16) / 3;
  return svg(W, h, [
    head(W, 'ពណ៌ក្ដៅ ពណ៌ត្រជាក់ និងពណ៌កណ្ដាល', 'ពណ៌នីមួយៗនាំអារម្មណ៍ខុសគ្នា'),
    groups.map((g, i) => {
      const x = 20 + i * (gw + 16);
      const n = g.cols.length;
      const sp = Math.min(54, (gw - 30) / n);
      const x0 = x + gw / 2 - ((n - 1) * sp) / 2;
      return [
        rect(x, 84, gw, 286, { fill: '#ffffff', stroke: g.pal[0], sw: 1.8, rx: 12 }),
        rect(x, 84, gw, 40, { fill: g.pal[1], stroke: 'none', rx: 12 }),
        t(x + gw / 2, 111, g.head, { size: 17, weight: 700, color: g.pal[0] }),
        g.cols.map(([col, name], j) => [circle(x0 + j * sp, 184, n > 3 ? 20 : 26, col, '#94a3b8', 1.2), t(x0 + j * sp, 236, name, { size: n > 3 ? 11.5 : 13 })]),
        line(x + 20, 262, x + gw - 20, 262, { stroke: '#e2e8f0', sw: 1.5 }),
        g.lines.map((s, j) => t(x + gw / 2, 296 + j * 26, s, { size: 13.5 })),
      ];
    }),
  ]);
}

function colourSchemes() {
  const h = 480;
  const L = 200;
  const R = 560;
  const cy = 196;
  const step = (2 * Math.PI) / 12;
  const at = (cx, i, r) => [cx + r * Math.cos(-Math.PI / 2 + i * step), cy + r * Math.sin(-Math.PI / 2 + i * step)];
  const [ox, oy] = at(R, 2, 70);
  const [bx, by] = at(R, 8, 70);
  return svg(W, h, [
    head(W, 'គ្រោងពណ៌ពីរប្រភេទ', ''),
    t(L, 76, 'ពណ៌ស្រដៀងគ្នា (analogous)', { size: 15, weight: 700, color: G.teal }),
    t(R, 76, 'ពណ៌បំពេញគ្នា (complementary)', { size: 15, weight: 700, color: G.orange }),
    wheel(L, cy, 34, 96, { only: [8, 9, 10] }),
    wheel(R, cy, 34, 96, { only: [2, 8] }),
    t(L, cy + 5, 'ជាប់គ្នា', { size: 13, weight: 700 }),
    arr(ox - 6, oy + 10, bx + 6, by - 10, C.ink, { sw: 2, both: true }),
    // sample cards
    rect(L - 130, 316, 260, 120, { fill: '#ccfbf1', stroke: '#0d9488', sw: 1.6, rx: 10 }),
    rect(L - 130, 316, 260, 36, { fill: '#2563eb', stroke: 'none', rx: 10 }),
    t(L, 340, 'មណ្ឌលសុខភាព', { size: 14, weight: 700, color: '#ffffff' }),
    scribble(L - 100, 374, 200, 2, { color: '#5eead4', gap: 12 }),
    rect(L - 50, 400, 100, 26, { fill: '#16a34a', stroke: 'none', rx: 13 }),
    t(L, 418, 'ណាត់ជួប', { size: 12.5, weight: 700, color: '#ffffff' }),
    rect(R - 130, 316, 260, 120, { fill: '#1e3a8a', stroke: '#1e3a8a', sw: 1.6, rx: 10 }),
    t(R, 344, 'ប្រកួតបាល់ទាត់!', { size: 17, weight: 700, color: '#ffffff' }),
    scribble(R - 100, 370, 200, 2, { color: '#93c5fd', gap: 12 }),
    rect(R - 60, 398, 120, 28, { fill: '#f97316', stroke: 'none', rx: 14 }),
    t(R, 417, 'ទិញសំបុត្រ', { size: 13, weight: 700, color: '#ffffff' }),
    t(L, 300, 'ពណ៌ជាប់គ្នាលើកង់', { size: 12.5, color: C.mute }),
    t(R, 300, 'ពណ៌ទល់មុខគ្នាលើកង់', { size: 12.5, color: C.mute }),
    t(L, 462, 'ស្ងប់ ចុះសម្រុង', { size: 13, color: C.mute }),
    t(R, 462, 'រស់រវើក ទាក់ភ្នែក', { size: 13, color: C.mute }),
  ]);
}

function websiteGoodBad() {
  const h = 500;
  const bw = 340;
  const bh = 300;
  const lx = 25;
  const rx = 395;
  const y = 92;
  return svg(W, h, [
    head(W, 'វេបសាយរចនាមិនល្អ និងរចនាល្អ', ''),
    pill(lx + bw / 2, 70, 'មិនល្អ', P.red, { solid: true }),
    pill(rx + bw / 2, 70, 'ល្អ', P.green, { solid: true }),
    // bad
    browser(lx, y, bw, bh, { url: 'bad-shop.example', fill: '#fdf4ff' }),
    rect(lx + 1, y + 25, bw - 2, 40, { fill: '#d946ef', stroke: 'none' }),
    t(lx + 18, y + 52, 'ហាងកុំព្យូទ័រ', { size: 15, weight: 700, color: '#84cc16', anchor: 'start' }),
    t(lx + bw - 16, y + 52, 'NEW!!!', { size: 14, weight: 700, color: '#facc15', anchor: 'end' }),
    scribble(lx + 14, y + 84, bw - 28, 9, { gap: 9, color: '#f0abfc', sw: 2.6 }),
    rect(lx + 18, y + 170, 70, 46, { fill: '#facc15', stroke: '#dc2626', sw: 2 }),
    t(lx + 53, y + 199, 'SALE', { size: 14, weight: 700, color: '#dc2626' }),
    rect(lx + 110, y + 176, 90, 34, { fill: '#22d3ee', stroke: 'none', rx: 4 }),
    rect(lx + 220, y + 168, 100, 50, { fill: '#fb7185', stroke: 'none', rx: 4 }),
    scribble(lx + 14, y + 236, bw - 28, 5, { gap: 9, color: '#f0abfc', sw: 2.6 }),
    [[lx + 300, y + 170], [lx + 96, y + 226]].map(([x, yy]) => t(x, yy, '★', { size: 18, color: '#f59e0b' })),
    // good
    browser(rx, y, bw, bh, { url: 'shop.example' }),
    circle(rx + 24, y + 44, 10, C.blue, C.blue, 1),
    t(rx + 40, y + 49, 'ហាងកុំព្យូទ័រ', { size: 13, weight: 700, anchor: 'start' }),
    ['ទំព័រដើម', 'ផលិតផល', 'ទំនាក់ទំនង'].map((s, i) => t(rx + 182 + i * 56, y + 48, s, { size: 10.5, color: C.mute })),
    line(rx, y + 64, rx + bw, y + 64, { stroke: '#e2e8f0', sw: 1 }),
    rect(rx + 16, y + 78, bw - 32, 26, { fill: '#ffffff', stroke: C.glass, sw: 1.2, rx: 13 }),
    t(rx + 32, y + 96, 'ស្វែងរក…', { size: 11, color: C.mute, anchor: 'start' }),
    t(rx + 20, y + 140, 'កុំព្យូទ័រយួរដៃសម្រាប់សិស្ស', { size: 16, weight: 700, anchor: 'start' }),
    scribble(rx + 20, y + 160, 170, 3, { gap: 10 }),
    laptop(rx + 268, y + 168, 1.4),
    rect(rx + 20, y + 200, 120, 32, { fill: C.blue, stroke: 'none', rx: 16 }),
    t(rx + 80, y + 221, 'មើលផលិតផល', { size: 12.5, weight: 700, color: '#ffffff' }),
    rect(rx + 1, y + bh - 44, bw - 2, 43, { fill: '#f1f5f9', stroke: 'none', rx: 6 }),
    t(rx + bw / 2, y + bh - 18, 'ទំនាក់ទំនង · អាសយដ្ឋាន · ម៉ោងបើក', { size: 11.5, color: C.mute }),
    // notes
    ['អក្សរច្រើនពេក ពណ៌ប្រជែងគ្នា', 'គ្មានម៉ឺនុយ គ្មានការស្វែងរក', 'ចលនា និងស្លាកលោតច្រើន'].map((s, i) => [crossMark(lx + 22, y + bh + 26 + i * 24, 5), t(lx + 36, y + bh + 31 + i * 24, s, { size: 13, anchor: 'start' })]),
    ['ម៉ឺនុយ និងរូបសញ្ញាច្បាស់ខាងលើ', 'ចំណងជើងធំ ប៊ូតុងសកម្មភាពមួយ', 'ព័ត៌មានទំនាក់ទំនងនៅបាតទំព័រ'].map((s, i) => [tickMark(rx + 22, y + bh + 26 + i * 24, 6), t(rx + 36, y + bh + 31 + i * 24, s, { size: 13, anchor: 'start' })]),
  ]);
}

function webRoles() {
  return roleLadder('តួនាទីក្នុងក្រុមរចនាវេបសាយ', [
    { lines: ['អ្នកគ្រប់គ្រងវេបសាយ', '(webmaster)', 'ឬ អ្នករចនាវេប', 'ថ្មីថ្មោង'], pal: P.slate },
    { lines: ['អ្នករចនាវេប', 'ជាន់ខ្ពស់', '(senior web designer)', 'ដឹកនាំការរចនា'], pal: P.teal },
    { lines: ['អ្នកគ្រប់គ្រង', 'គម្រោងវេបសាយ', 'បទពិសោធន៍ ៥–៧ ឆ្នាំ', 'អតិថិជន ថវិកា ក្រុម'], pal: P.violet },
  ], ['អ្នករចនាវេបឯករាជ្យ', '(freelance)', 'ទទួលគម្រោងពី', 'អតិថិជនផ្ទាល់']);
}

function mediaOneTwoWay() {
  const h = 420;
  const people = [[70, 300], [130, 330], [190, 300], [250, 330], [310, 300]];
  const net = [[470, 150], [620, 140], [700, 250], [610, 350], [470, 330], [560, 240]];
  const links = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
  return svg(W, h, [
    head(W, 'មេឌាបុរាណ និងអ៊ីនធឺណិត', ''),
    rect(20, 70, 340, 330, { fill: '#ffffff', stroke: C.glass, sw: 1.4, rx: 12 }),
    rect(400, 70, 340, 330, { fill: '#ffffff', stroke: C.glass, sw: 1.4, rx: 12 }),
    t(190, 96, 'មេឌាបុរាណ៖ ទិសតែមួយ', { size: 15, weight: 700, color: G.orange }),
    t(570, 96, 'អ៊ីនធឺណិត៖ ពីរទិស', { size: 15, weight: 700, color: C.blue }),
    monitor(190, 150, 1.3, C.line, G.orangeL),
    t(190, 196, 'ទូរទស្សន៍ វិទ្យុ កាសែត', { size: 12.5, weight: 700 }),
    people.map(([x, y]) => [arr(190, 206, x, y - 24, G.orange, { sw: 1.8 }), stick(x, y - 12, 0.8)]),
    t(190, 380, 'អ្នកផ្សាយម្នាក់ → អ្នកទស្សនាច្រើន', { size: 12.5, color: C.mute }),
    links.map(([a, b]) => arr(net[a][0], net[a][1], net[b][0], net[b][1], C.blue, { sw: 1.6, both: true })),
    net.map(([x, y], i) => [circle(x, y, 24, i === 5 ? C.blueL : '#ffffff', C.blue, 1.8), stick(x, y - 12, 0.6, C.blue)]),
    t(570, 380, 'អ្នកណាក៏បង្កើតមាតិកា Comment និងចែករំលែកបាន', { size: 12.5, color: C.mute }),
  ]);
}

function evaluateWebsite() {
  const h = 470;
  const qs = [
    ['១ អ្នកណាជាម្ចាស់?', 'មើល «អំពីយើង» ទំនាក់ទំនង'],
    ['២ គោលបំណងអ្វី?', 'ផ្ដល់ព័ត៌មាន លក់ ឬបញ្ចុះបញ្ចូល?'],
    ['៣ ប្រភពគួរទុកចិត្តទេ?', 'ស្ថាប័ន អ្នកជំនាញ ឯកសារយោង'],
    ['៤ កាលបរិច្ឆេទ?', 'សរសេរ ឬកែចុងក្រោយពេលណា?'],
    ['៥ ការពិត ឬមតិ?', 'មានភស្តុតាង តួលេខទេ?'],
    ['៦ ភាសាច្បាស់ទេ?', 'ឆ្លើយ អ្នកណា អ្វី ពេលណា', 'កន្លែងណា ហេតុអ្វី របៀបណា?'],
  ];
  const pal = [P.blue, P.violet, P.teal, P.orange, P.pink, P.green];
  const bw = 214;
  const pos = (i) => (i < 3 ? [20, 84 + i * 120] : [W - 20 - bw, 84 + (i - 3) * 120]);
  return svg(W, h, [
    head(W, 'វាយតម្លៃវេបសាយមួយ', ''),
    browser(262, 120, 236, 250, { url: 'news.example' }),
    rect(278, 160, 204, 18, { fill: '#e2e8f0', stroke: 'none', rx: 3 }),
    scribble(278, 200, 204, 4, { gap: 11 }),
    rect(278, 252, 90, 64, { fill: C.blueL, stroke: 'none', rx: 4 }),
    scribble(380, 258, 102, 5, { gap: 11 }),
    t(380, 350, 'ចុះផ្សាយ៖ ?', { size: 11, color: C.mute }),
    qs.map((q, i) => {
      const [x, y] = pos(i);
      const bh = q.length > 2 ? 84 : 66;
      const ax = i < 3 ? x + bw : x;
      return [
        line(ax, y + bh / 2, i < 3 ? 262 : 498, 170 + (i % 3) * 80, { stroke: pal[i][0], sw: 1.4, dash: '4 3' }),
        box(x, y, bw, bh, q, { pal: pal[i], size: 12, headSize: 14, headColor: pal[i][0] }),
      ];
    }),
  ]);
}

function staticVsDynamic() {
  const h = 500;
  return svg(W, h, [
    head(W, 'ទំព័រស្តាទិក និងទំព័រឌីណាមិក', ''),
    // static row
    rect(20, 70, W - 40, 150, { fill: '#f8fafc', stroke: C.glass, sw: 1.2, rx: 12 }),
    pill(90, 94, 'ស្តាទិក', P.slate, { solid: true }),
    laptop(110, 162, 1.3),
    t(110, 204, 'កម្មវិធីរុករក', { size: 12 }),
    arr(160, 148, 330, 148, C.blue, { sw: 2 }),
    t(245, 140, '១ ស្នើសុំ about.html', { size: 12 }),
    server(380, 160, 1.2),
    t(380, 204, 'ម៉ាស៊ីនមេ', { size: 12 }),
    doc(520, 150, P.slate, 1, 'HTML'),
    t(520, 194, 'ឯកសារមានស្រាប់', { size: 12 }),
    line(412, 150, 494, 150, { stroke: C.glass, sw: 1.5, dash: '3 3' }),
    arr(330, 176, 160, 176, G.green, { sw: 2 }),
    t(245, 194, '២ ផ្ញើឯកសារដដែល', { size: 12, color: G.green }),
    t(660, 150, 'អ្នកទស្សនាគ្រប់គ្នា', { size: 12, color: C.mute }),
    t(660, 168, 'ឃើញដូចគ្នា', { size: 12, color: C.mute }),
    // dynamic row
    rect(20, 236, W - 40, 236, { fill: '#f8fafc', stroke: C.glass, sw: 1.2, rx: 12 }),
    pill(96, 260, 'ឌីណាមិក', P.violet, { solid: true }),
    laptop(110, 352, 1.3),
    t(110, 394, 'កម្មវិធីរុករក', { size: 12 }),
    arr(160, 338, 300, 338, C.blue, { sw: 2 }),
    t(230, 330, '១ ស្នើសុំ', { size: 12 }),
    server(350, 350, 1.2),
    t(350, 394, 'ម៉ាស៊ីនមេ', { size: 12 }),
    doc(470, 292, P.violet, 1, '{ }'),
    t(470, 258, '២ ពុម្ពគំរូ', { size: 12 }),
    dbCyl(470, 402, 1),
    t(520, 406, '៣ មូលដ្ឋានទិន្នន័យ', { size: 12, anchor: 'start' }),
    line(382, 338, 446, 300, { stroke: C.violet, sw: 1.6 }),
    arr(382, 362, 440, 396, G.teal, { sw: 1.6, both: true }),
    doc(660, 350, P.green, 1.1, 'HTML'),
    t(660, 396, '៤ ទំព័រថ្មី', { size: 12, weight: 700, color: G.green }),
    arr(496, 300, 630, 340, C.violet, { sw: 1.6 }),
    arr(498, 388, 630, 362, G.teal, { sw: 1.6 }),
    carr(660, 412, 400, 470, 130, 390, G.green, { sw: 2 }),
    t(400, 452, '៥ ផ្ញើទំព័រដែលទើបផ្សំ', { size: 12, color: G.green }),
  ]);
}

function templateDatabase() {
  const h = 500;
  const cols = [['លេខ', 46], ['ឈ្មោះ', 128], ['រូបភាព', 64], ['តម្លៃ (រៀល)', 82], ['ចំនួន', 56]];
  const rows = [['001', 'មីជាតិសាច់ជ្រូក', '28 000', '30'], ['002', 'មីជាតិសាច់គោ', '30 000', '30'], ['003', 'មីជាតិបង្គា', '32 000', '30'], ['004', 'មីបន្លែ', '26 000', '24']];
  const tx = 20;
  const ty = 100;
  const rh = 32;
  const xs = cols.reduce((a, [, w]) => [...a, a.at(-1) + w], [tx]);
  const tw = xs.at(-1) - tx;
  const bowl = (cx, cy, s = 1) => [path(`M${cx - 14 * s},${cy - 3 * s} Q${cx},${cy + 18 * s} ${cx + 14 * s},${cy - 3 * s} Z`, { fill: G.orangeL, stroke: G.orange, sw: 1.4 }), path(`M${cx - 8 * s},${cy - 6 * s} Q${cx - 4 * s},${cy - 12 * s} ${cx},${cy - 6 * s} Q${cx + 4 * s},${cy - 12 * s} ${cx + 8 * s},${cy - 6 * s}`, { stroke: G.gold, sw: 1.4 })];
  const px = 440;
  return svg(W, h, [
    head(W, 'ពុម្ពគំរូ + កំណត់ត្រា = ទំព័រ', ''),
    t(tx + tw / 2, 88, 'មូលដ្ឋានទិន្នន័យ៖ តារាងផលិតផល', { size: 13.5, weight: 700, color: G.teal }),
    rect(tx, ty, tw, rh, { fill: G.tealL, stroke: G.teal, sw: 1.4 }),
    cols.map(([s], i) => t((xs[i] + xs[i + 1]) / 2, ty + 21, s, { size: 12, weight: 700 })),
    rows.map((r, j) => {
      const y = ty + rh * (j + 1);
      const hi = j === 1;
      return [
        rect(tx, y, tw, rh, { fill: hi ? G.goldL : '#ffffff', stroke: hi ? G.gold : '#cbd5e1', sw: hi ? 2 : 1 }),
        t((xs[0] + xs[1]) / 2, y + 21, r[0], { size: 12, weight: hi ? 700 : 400 }),
        t((xs[1] + xs[2]) / 2, y + 21, r[1], { size: 12, weight: hi ? 700 : 400 }),
        bowl((xs[2] + xs[3]) / 2, y + 16, 0.8),
        t((xs[3] + xs[4]) / 2, y + 21, r[2], { size: 12 }),
        t((xs[4] + xs[5]) / 2, y + 21, r[3], { size: 12 }),
      ];
    }),
    t(tx + 6, ty + rh * 5 + 20, '… រហូតដល់ ២៤០ កំណត់ត្រា', { size: 12, color: C.mute, anchor: 'start' }),
    // template
    t(px + 150, 88, 'ពុម្ពគំរូ (template) តែមួយ', { size: 13.5, weight: 700, color: C.violet }),
    rect(px, ty, 300, 162, { fill: C.violetL, stroke: C.violet, sw: 1.6, rx: 10, dash: '6 4' }),
    [['ចំណងជើង', '{ឈ្មោះ}'], ['រូបភាព', '{រូបភាព}'], ['តម្លៃ', '{តម្លៃ} រៀល'], ['ចំនួន/ប្រអប់', '{ចំនួន}']].map(([k, v], i) => [
      t(px + 20, ty + 34 + i * 34, k, { size: 12.5, anchor: 'start' }),
      rect(px + 128, ty + 16 + i * 34, 150, 26, { fill: '#ffffff', stroke: C.violet, sw: 1.2, rx: 13 }),
      t(px + 203, ty + 34 + i * 34, v, { size: 12.5, weight: 700, color: C.violet }),
    ]),
    // join
    carr(tx + tw, ty + rh * 2.5, 330, 300, 236, 316, G.gold, { sw: 2.2 }),
    carr(px + 150, ty + 166, px + 100, 300, 486, 316, C.violet, { sw: 2.2 }),
    t(W / 2, 300, '+', { size: 30, weight: 700, color: C.mute }),
    browser(230, 318, 300, 150, { url: 'shop.example/product/002' }),
    rect(250, 360, 90, 86, { fill: G.orangeL, stroke: 'none', rx: 6 }),
    bowl(295, 406, 2),
    t(356, 376, 'មីជាតិសាច់គោ', { size: 16, weight: 700, anchor: 'start' }),
    t(356, 404, 'តម្លៃ៖ 30 000 រៀល', { size: 13, anchor: 'start', color: G.red }),
    t(356, 428, '30 កញ្ចប់ / ប្រអប់', { size: 13, anchor: 'start' }),
    t(W / 2, 488, 'កែតម្លៃក្នុងមូលដ្ឋានទិន្នន័យម្ដង — ទំព័រប្ដូរតាមភ្លាម', { size: 12.5, color: C.mute, italic: true }),
  ]);
}

function cmsWorkflow() {
  const h = 380;
  const gap = 26;
  const bw = (W - 40 - gap * 3) / 4;
  const cx = (i) => 20 + i * (bw + gap) + bw / 2;
  const iy = 118;
  return svg(W, h, [
    head(W, 'លំហូរការងាររបស់ CMS', 'មាតិកា និងរចនាត្រូវបានរក្សាទុកដោយឡែក'),
    stick(cx(0) - 26, iy - 22, 0.9), laptop(cx(0) + 22, iy, 1),
    dbCyl(cx(1), iy, 1.1),
    doc(cx(2) - 24, iy, P.slate, 0.8), t(cx(2), iy + 6, '+', { size: 22, weight: 700, color: C.mute }), doc(cx(2) + 24, iy, P.violet, 0.8, 'theme'),
    browser(cx(3) - 44, iy - 30, 88, 62, {}),
    scribble(cx(3) - 32, iy + 8, 64, 2, { gap: 9 }),
    hflow(20, 170, W - 40, 96, [
      { lines: ['១ អ្នកសរសេរ', 'បញ្ចូលអត្ថបទ និងរូបភាព', 'ក្នុងទម្រង់ CMS'], pal: P.blue },
      { lines: ['២ CMS រក្សាទុក', 'ក្នុងមូលដ្ឋានទិន្នន័យ'], pal: P.teal },
      { lines: ['៣ CMS ផ្សំ', 'មាតិកា + ពុម្ពគំរូ', '(theme)'], pal: P.violet },
      { lines: ['៤ អ្នកទស្សនា', 'ឃើញទំព័របណ្ដាញ', 'ដែលរួចរាល់'], pal: P.green },
    ], { gap, size: 12.5, headSize: 14, headColor: true }),
    box(20, 290, bw, 50, ['មិនចាំបាច់ចេះ HTML'], { pal: P.blue, size: 12, bold: false, dash: '5 4', fill: '#ffffff' }),
    box(20 + 2 * (bw + gap), 290, bw, 50, ['ប្ដូរ theme →', 'រូបរាងទាំងមូលប្ដូរ'], { pal: P.violet, size: 12, bold: false, dash: '5 4', fill: '#ffffff' }),
    t(W / 2 + 190, 356, 'ឧ. WordPress Joomla Drupal', { size: 12, color: C.mute }),
  ]);
}

function blogAnatomy() {
  const h = 500;
  const x = 30;
  const y = 66;
  const w = W - 60;
  const tag = (n, tx, ty, pal) => stepNum(tx, ty, n, pal, 11);
  return svg(W, h, [
    head(W, 'ផ្នែកសំខាន់ៗនៃទំព័រប្លុក', ''),
    browser(x, y, w, 380, { url: 'blog.example' }),
    rect(x + 1, y + 25, w - 2, 56, { fill: C.blue, stroke: 'none' }),
    t(x + 40, y + 59, 'ប្លុកកូដស្រុកខ្មែរ', { size: 18, weight: 700, color: '#ffffff', anchor: 'start' }),
    t(x + w - 24, y + 59, 'ទំព័រដើម · អំពីខ្ញុំ · ទំនាក់ទំនង', { size: 11.5, color: '#dbeafe', anchor: 'end' }),
    tag('១', x + 12, y + 36, P.gold),
    // post
    rect(x + 20, y + 98, 440, 150, { fill: '#ffffff', stroke: '#e2e8f0', sw: 1.4, rx: 8 }),
    t(x + 36, y + 122, '១២ មីនា', { size: 11.5, color: C.mute, anchor: 'start' }),
    t(x + 36, y + 148, 'រៀន HTML ក្នុង ៣០ នាទី', { size: 17, weight: 700, anchor: 'start' }),
    scribble(x + 36, y + 170, 400, 3, { gap: 11 }),
    rect(x + 36, y + 206, 104, 28, { fill: C.blue, stroke: 'none', rx: 14 }),
    t(x + 88, y + 225, 'អានបន្ត →', { size: 12.5, weight: 700, color: '#ffffff' }),
    t(x + 444, y + 122, 'ប្រកាសថ្មីបំផុតនៅលើគេ', { size: 11, color: C.mute, anchor: 'end' }),
    tag('២', x + 20, y + 98, P.blue),
    // comments
    t(x + 24, y + 274, 'មតិ (២)', { size: 13.5, weight: 700, anchor: 'start' }),
    [0, 1].map((i) => [circle(x + 40, y + 300 + i * 44, 12, C.violetL, C.violet, 1.2), rect(x + 60, y + 288 + i * 44, 380 - i * 80, 26, { fill: '#f1f5f9', stroke: 'none', rx: 8 }), scribble(x + 72, y + 301 + i * 44, 300 - i * 80, 1)]),
    tag('៣', x + 16, y + 266, P.violet),
    // sidebar
    rect(x + 480, y + 98, w - 500, 270, { fill: '#f8fafc', stroke: '#e2e8f0', sw: 1.2, rx: 8 }),
    t(x + 496, y + 124, 'បណ្ណសារ', { size: 13.5, weight: 700, anchor: 'start' }),
    ['មីនា (៤)', 'កុម្ភៈ (៦)', 'មករា (៥)'].map((s, i) => t(x + 504, y + 150 + i * 22, `▸ ${s}`, { size: 12, anchor: 'start', color: C.blue })),
    tag('៤', x + 480, y + 98, P.teal),
    t(x + 496, y + 240, 'ស្លាក', { size: 13.5, weight: 700, anchor: 'start' }),
    [['HTML', 0, 0], ['Excel', 1, 0], ['សុវត្ថិភាព', 0, 1], ['រចនា', 1, 1]].map(([s, c, r]) => pill(x + 534 + c * 80, y + 268 + r * 32, s, P.orange, { size: 11.5 })),
    tag('៥', x + 480, y + 222, P.orange),
    t(W / 2, 476, '១ ក្បាលទំព័រ · ២ ប្រកាស (កាលបរិច្ឆេទ ចំណងជើង អត្ថបទខ្លី) · ៣ មតិអ្នកអាន · ៤ បណ្ណសារ · ៥ ស្លាក', { size: 12, color: C.mute }),
  ]);
}

function digitalCommTraits() {
  const h = 440;
  const cx = W / 2;
  const cy = 252;
  const bw = 222;
  const bh = 64;
  const items = [
    ['១ ងាយស្រួល', 'ជ្រើសពេល និងអ្នកទទួលបាន', P.blue],
    ['២ លឿនណាស់', 'ល្អ តែក៏មានហានិភ័យ', P.orange],
    ['៣ អន្តរកម្មសង្ខេប', 'គ្មានទឹកមុខ គ្មានកាយវិការ', P.violet],
    ['៤ ទិន្នន័យងាយរងគ្រោះ', 'គេចម្លង កែ ផ្សាយបន្តបាន', P.red],
    ['៥ ជិតស្និទ្ធបានងាយ', 'នឹងអ្នកចំណាប់អារម្មណ៍ដូចគ្នា', P.green],
    ['៦ អាចភ្លេចមនុស្សជុំវិញ', 'ពេលសម្លឹងតែអេក្រង់', P.gold],
  ];
  const nodes = items.map(([a, b, pal], i) => {
    const left = i < 3;
    const row = i % 3;
    return { x: left ? 20 : W - 20 - bw, y: 84 + row * 112, w: bw, h: bh, lines: [a, b], pal, size: 12 };
  });
  return svg(W, h, [
    head(W, 'លក្ខណៈ ៦ នៃទំនាក់ទំនងឌីជីថល', ''),
    hub(cx, cy, 76, [], nodes, { pal: P.slate }),
    phone(cx, cy, 2.2),
    bubbleMini(cx - 6, cy - 16),
  ]);
}

function bubbleMini(x, y) {
  return [rect(x - 10, y - 8, 30, 14, { fill: '#ffffff', stroke: C.blue, sw: 1, rx: 6 }), rect(x - 2, y + 12, 22, 12, { fill: G.greenL, stroke: G.green, sw: 1, rx: 5 })];
}

function chooseChannel() {
  const tools = ['ជួបផ្ទាល់', 'SMS / សារ', 'ទូរសព្ទ', 'អ៊ីមែល', 'បណ្ដាញសង្គម'];
  const rows = [
    ['សារខ្លី សាមញ្ញ', 'YGYYY'],
    ['សារស្មុគស្មាញ', 'GRGGR'],
    ['ដោះស្រាយជម្លោះ', 'GRGYR'],
    ['ទាក់ទងមន្ត្រី ឬគ្រូ', 'YRYGR'],
    ['រឿងបន្ទាន់', 'GYGRR'],
    ['ព័ត៌មានឯកជន', 'GYGYR'],
  ];
  const lx = 20;
  const lw = 196;
  const cw = (W - 40 - lw) / tools.length;
  const top = 76;
  const rh = 46;
  const h = top + 40 + rows.length * rh + 64;
  const pal = { G: [G.green, G.greenL], Y: [G.gold, G.goldL], R: [G.red, G.redL] };
  return svg(W, h, [
    head(W, 'ជ្រើសឧបករណ៍ទំនាក់ទំនងតាមកាលៈទេសៈ', ''),
    tools.map((s, i) => t(lx + lw + i * cw + cw / 2, top + 24, s, { size: 13, weight: 700 })),
    rows.map(([label, code], j) => {
      const y = top + 40 + j * rh;
      return [
        t(lx + 6, y + rh / 2 + 5, label, { size: 13.5, anchor: 'start', weight: 700 }),
        [...code].map((k, i) => {
          const x = lx + lw + i * cw;
          const mx = x + cw / 2;
          const my = y + rh / 2;
          return [
            rect(x + 4, y + 4, cw - 8, rh - 8, { fill: pal[k][1], stroke: pal[k][0], sw: 1.2, rx: 8 }),
            k === 'G' ? tickMark(mx, my, 8, G.green) : k === 'R' ? crossMark(mx, my, 6, G.red) : t(mx, my + 7, '~', { size: 22, weight: 700, color: G.gold }),
          ];
        }),
      ];
    }),
    [['G', 'ស័ក្ដិសម'], ['Y', 'ពេលខ្លះ'], ['R', 'ជៀសវាង']].map(([k, s], i) => [
      rect(200 + i * 140, h - 46, 22, 22, { fill: pal[k][1], stroke: pal[k][0], sw: 1.2, rx: 5 }),
      t(230 + i * 140, h - 29, s, { size: 13, anchor: 'start' }),
    ]),
  ]);
}

function cyberbullyingSteps() {
  const h = 380;
  const n = 4;
  const cw = (W - 40) / n;
  const pals = [P.slate, P.red, P.blue, P.green];
  const steps = [
    ['កុំឆ្លើយតប', ['ការឆ្លើយតបដោយកំហឹង', 'ធ្វើឱ្យកាន់តែធ្ងន់']],
    ['ទប់ស្កាត់ (Block)', ['ទប់ស្កាត់គណនី', 'ហើយកំណត់ភាពឯកជន']],
    ['កត់ត្រាភស្តុតាង', ['ថតអេក្រង់ (screenshot)', 'កាលបរិច្ឆេទ ឈ្មោះគណនី']],
    ['រាយការណ៍', ['វេទិកា ឪពុកម្ដាយ គ្រូ', 'ឬប៉ូលិស បើគ្រោះថ្នាក់']],
  ];
  const icon = (i, cx, cy) => {
    if (i === 0) return [rect(cx - 22, cy - 16, 44, 28, { fill: '#ffffff', stroke: C.line, sw: 1.6, rx: 8 }), crossMark(cx, cy - 2, 7, G.red)];
    if (i === 1) return [circle(cx, cy, 20, '#ffffff', G.red, 3), line(cx - 14, cy + 14, cx + 14, cy - 14, { stroke: G.red, sw: 3 })];
    if (i === 2) return [phone(cx, cy, 1), rect(cx - 6, cy - 9, 12, 10, { fill: '#ffffff', stroke: C.blue, sw: 1, rx: 1 })];
    return [stick(cx - 14, cy - 18, 0.75, G.green), stick(cx + 14, cy - 18, 0.75, G.green)];
  };
  return svg(W, h, [
    head(W, 'ពេលត្រូវគេសម្លុតគំរាមតាមអ៊ីនធឺណិត', 'ធ្វើតាម ៤ ជំហាននេះ'),
    steps.map(([title, sub], i) => {
      const x = 20 + i * cw;
      return [
        chevron(x, 92, cw + (i < n - 1 ? 10 : 0), 56, pals[i], i === 0),
        t(x + cw / 2 + (i ? 6 : -2), 126, `${i + 1}  ${title}`, { size: 14, weight: 700, color: '#ffffff' }),
        circle(x + cw / 2, 206, 36, pals[i][1], pals[i][0], 1.6),
        icon(i, x + cw / 2, 206),
        sub.map((s, j) => t(x + cw / 2, 274 + j * 20, s, { size: 12.5 })),
      ];
    }),
    rect(110, 322, W - 220, 38, { fill: G.goldL, stroke: G.gold, sw: 1.4, rx: 19 }),
    t(W / 2, 346, 'វាមិនមែនជាកំហុសរបស់អ្នកទេ — ប្រាប់មនុស្សពេញវ័យដែលអ្នកទុកចិត្ត', { size: 13, weight: 700 }),
  ]);
}

function socialMediaJobs() {
  const h = 440;
  const bw = 250;
  const bh = 78;
  const nodes = [
    { x: 30, y: 80, lines: ['អ្នកគ្រប់គ្រងប្លុក', 'សរសេរ និងកែសម្រួលមាតិកា'], pal: P.blue },
    { x: W - 30 - bw, y: 80, lines: ['អ្នកវិភាគទិន្នន័យ', 'ស្ថិតិ វាស់លទ្ធផលប្រកាស'], pal: P.teal },
    { x: 30, y: 320, lines: ['អ្នកតំណាងទីផ្សារ', 'ផលិតមាតិកាពាណិជ្ជកម្ម'], pal: P.orange },
    { x: W - 30 - bw, y: 320, lines: ['អ្នកគ្រប់គ្រងទីផ្សារ', 'ដឹកនាំយុទ្ធសាស្ត្រ និងក្រុម'], pal: P.violet },
  ].map((n) => ({ ...n, w: bw, h: bh, size: 12.5, headSize: 14.5 }));
  return svg(W, h, [
    head(W, 'មុខរបរ ៤ ក្នុងប្រព័ន្ធផ្សព្វផ្សាយសង្គម', ''),
    arr(30 + bw + 8, 119, W - 30 - bw - 8, 119, C.mute, { sw: 1.6, both: true, dash: '5 4' }),
    arr(30 + bw + 8, 359, W - 30 - bw - 8, 359, C.mute, { sw: 1.6, both: true, dash: '5 4' }),
    arr(155, 166, 155, 312, C.mute, { sw: 1.6, both: true, dash: '5 4' }),
    arr(W - 155, 166, W - 155, 312, C.mute, { sw: 1.6, both: true, dash: '5 4' }),
    hub(W / 2, 240, 72, ['សហការគ្នា', 'លើយុទ្ធនាការ'], nodes, { pal: P.gold, centreSize: 15 }),
  ]);
}

function socialMediaTypes() {
  const h = 420;
  const a = cardGrid(20, 76, W - 40, [
    { head: 'ប្លុក', lines: ['WordPress · Blogger', 'ប្រកាសវែង មានមតិ'], pal: P.blue },
    { head: 'មីក្រូប្លុក', lines: ['X (Twitter) · Threads', 'ប្រកាសខ្លីៗ លឿន'], pal: P.slate },
    { head: 'វិគី', lines: ['Wikipedia', 'មនុស្សច្រើនសរសេររួមគ្នា'], pal: P.teal },
  ], { cols: 3, h: 118, lh: 22, size: 13 });
  const cw = (W - 40 - 28) / 3;
  const b = cardGrid(20 + cw / 2 + 7, a.y + 16, 2 * cw + 14, [
    { head: 'វេទិកាពិភាក្សា', lines: ['សំណួរ-ចម្លើយតាមប្រធានបទ', 'មានអ្នកសម្របសម្រួល'], pal: P.orange },
    { head: 'ចែករំលែករូប / វីដេអូ', lines: ['Instagram · YouTube · TikTok', 'មាតិកាដែលមើលឃើញ'], pal: P.pink },
  ], { cols: 2, h: 118, lh: 22, size: 13 });
  return svg(W, h, [head(W, 'ប្រភេទសេវាប្រព័ន្ធផ្សព្វផ្សាយសង្គម', ''), a.body, b.body, note(W, h - 18, 'វេទិកាមួយអាចមានលក្ខណៈច្រើនប្រភេទ — ឧ. Facebook មានក្រុម ទំព័រ និងវីដេអូ')]);
}

function blogProcess() {
  const h = 420;
  const cw = (W - 40) / 3;
  const st = [
    ['១ គ្រោង', P.blue, ['គោលបំណង និងអ្នកអាន', 'ប្រធានបទ ពាក្យគន្លឹះ', 'ចំណងជើងទាក់ទាញ', 'កាលវិភាគប្រកាស', 'ការកំណត់ភាពឯកជន']],
    ['២ បង្កើត', P.violet, ['សរសេររឿងឱ្យរស់រវើក', 'ធ្វើឱ្យងាយអាន', 'ចំណងជើងរង បញ្ជីចំណុច', 'បញ្ចូលរូប វីដេអូ សំឡេង', 'ពិនិត្យអក្ខរាវិរុទ្ធ']],
    ['៣ ផ្សព្វផ្សាយ', P.green, ['ជ្រើសអាជ្ញាប័ណ្ណ CC', 'ចូលបណ្ដាញប្លុក', 'ចែករំលែកលើបណ្ដាញសង្គម', 'ឆ្លើយតបមតិអ្នកអាន', 'ប្រកាសជាប្រចាំ']],
  ];
  return svg(W, h, [
    head(W, 'ដំណាក់កាលបង្កើតប្លុក', ''),
    st.map(([title, pal, items], i) => {
      const x = 20 + i * cw;
      return [
        chevron(x, 70, cw + (i < 2 ? 12 : 0), 54, pal, i === 0),
        t(x + cw / 2, 103, title, { size: 16, weight: 700, color: '#ffffff' }),
        rect(x + 8, 140, cw - 16, 250, { fill: pal[1], stroke: pal[0], sw: 1.4, rx: 10 }),
        items.map((s, j) => [circle(x + 26, 172 + j * 46, 4, pal[0], pal[0], 1), t(x + 38, 177 + j * 46, s, { size: 13, anchor: 'start' })]),
      ];
    }),
  ]);
}

function readablePost() {
  const h = 480;
  const lx = 20;
  const rx = 340;
  const pw = 270;
  const ph = 360;
  const py = 96;
  return svg(W, h, [
    head(W, 'ប្រកាសពិបាកអាន និងប្រកាសងាយអាន', ''),
    pill(lx + pw / 2, 72, 'ពិបាកអាន', P.red, { solid: true }),
    pill(rx + pw / 2, 72, 'ងាយអាន', P.green, { solid: true }),
    paper(lx, py, pw, ph),
    scribble(lx + 18, py + 26, pw - 36, 30, { gap: 10.6, sw: 2.6 }),
    paper(rx, py, pw, ph),
    t(rx + 18, py + 34, 'ដាំបាយឱ្យឆ្ងាញ់ ៣ ជំហាន', { size: 16, weight: 700, anchor: 'start' }),
    rect(rx + 18, py + 52, pw - 36, 70, { fill: G.orangeL, stroke: G.orange, sw: 1, rx: 6 }),
    circle(rx + 70, py + 87, 18, G.goldL, G.gold, 1.4),
    path(`M${rx + 120},${py + 112} L${rx + 160},${py + 72} L${rx + 196},${py + 112} Z`, { fill: G.greenL, stroke: G.green, sw: 1.2 }),
    t(rx + 18, py + 148, 'គ្រឿងផ្សំ', { size: 13.5, weight: 700, anchor: 'start', color: C.blue }),
    [0, 1, 2].map((i) => [circle(rx + 26, py + 166 + i * 16, 3, C.ink, C.ink, 1), scribble(rx + 36, py + 166 + i * 16, 120 - i * 20, 1)]),
    t(rx + 18, py + 230, 'វិធីធ្វើ', { size: 13.5, weight: 700, anchor: 'start', color: C.blue }),
    scribble(rx + 18, py + 248, pw - 36, 2, { gap: 10 }),
    scribble(rx + 18, py + 284, pw - 36, 2, { gap: 10 }),
    scribble(rx + 18, py + 320, pw - 36, 2, { gap: 10 }),
    callout(rx + pw - 20, py + 30, 630, py + 30, ['ចំណងជើង', 'ទាក់ទាញ'], { pal: P.violet, w: 110 }),
    callout(rx + pw - 20, py + 86, 630, py + 92, ['រូបភាព'], { pal: P.orange, w: 110 }),
    callout(rx + 110, py + 144, 630, py + 150, ['ចំណងជើងរង'], { pal: P.blue, w: 110 }),
    callout(rx + 160, py + 182, 630, py + 206, ['បញ្ជីចំណុច'], { pal: P.green, w: 110 }),
    callout(rx + pw - 20, py + 290, 630, py + 290, ['កថាខណ្ឌខ្លីៗ'], { pal: P.teal, w: 110 }),
    t(lx + pw / 2, py + ph + 18, 'កថាខណ្ឌវែងមួយ គ្មានចំណងជើងរង', { size: 12.5, color: G.red }),
  ]);
}

function creativeCommons() {
  const h = 440;
  const items = [
    ['BY', 'ត្រូវផ្ដល់កិត្តិយស', 'ដាក់ឈ្មោះម្ចាស់ស្នាដៃ', P.blue],
    ['NC', 'មិនរកប្រាក់', 'មិនប្រើដើម្បីពាណិជ្ជកម្ម', P.orange],
    ['SA', 'ចែករំលែកដូចគ្នា', 'ស្នាដៃកែប្រែប្រើអាជ្ញាប័ណ្ណដដែល', P.green],
    ['ND', 'មិនកែប្រែ', 'ចែករំលែកបានតែទម្រង់ដើម', P.red],
  ];
  const cw = (W - 40 - 16) / 2;
  const sym = (k, cx, cy, col) => {
    if (k === 'BY') return stick(cx, cy - 12, 0.75, col);
    if (k === 'NC') return [t(cx, cy + 9, '$', { size: 26, weight: 700, color: col }), line(cx - 14, cy + 14, cx + 14, cy - 14, { stroke: col, sw: 3 })];
    if (k === 'SA') return [path(`M${cx + 12},${cy - 6} A13,13 0 1 0 ${cx + 12},${cy + 7}`, { stroke: col, sw: 3 }), poly([[cx + 6, cy - 12], [cx + 18, cy - 12], [cx + 12, cy - 2]], { fill: col, stroke: 'none' })];
    return [line(cx - 12, cy - 5, cx + 12, cy - 5, { stroke: col, sw: 3.4 }), line(cx - 12, cy + 5, cx + 12, cy + 5, { stroke: col, sw: 3.4 })];
  };
  return svg(W, h, [
    head(W, 'លក្ខខណ្ឌអាជ្ញាប័ណ្ណ Creative Commons (CC)', 'ម្ចាស់ស្នាដៃជ្រើសលក្ខខណ្ឌដែលអ្នកដទៃត្រូវគោរព'),
    items.map(([k, a, b, pal], i) => {
      const x = 20 + (i % 2) * (cw + 16);
      const y = 84 + Math.floor(i / 2) * 104;
      return [
        rect(x, y, cw, 90, { fill: '#ffffff', stroke: pal[0], sw: 1.6, rx: 12 }),
        circle(x + 48, y + 45, 30, pal[1], pal[0], 2),
        sym(k, x + 48, y + 45, pal[0]),
        t(x + 94, y + 34, k, { size: 17, weight: 700, color: pal[0], anchor: 'start' }),
        t(x + 136, y + 34, a, { size: 14.5, weight: 700, anchor: 'start' }),
        t(x + 94, y + 62, b, { size: 13, anchor: 'start' }),
      ];
    }),
    // example
    rect(20, 312, W - 40, 106, { fill: '#f8fafc', stroke: C.glass, sw: 1.2, rx: 12 }),
    t(40, 340, 'ឧទាហរណ៍', { size: 13, weight: 700, color: C.mute, anchor: 'start' }),
    rect(40, 352, 190, 50, { fill: '#1f2937', stroke: 'none', rx: 8 }),
    t(135, 384, 'CC BY-NC', { size: 20, weight: 700, color: '#ffffff' }),
    t(250, 368, 'អាចចម្លង ចែករំលែក និងកែប្រែបាន', { size: 13.5, anchor: 'start' }),
    t(250, 392, 'តែត្រូវដាក់ឈ្មោះម្ចាស់ (BY) និងមិនយកទៅលក់ (NC)', { size: 13.5, anchor: 'start' }),
  ]);
}

export const FIGS4 = {
  'design-roles': designRoles,
  'poster-layouts': posterLayouts,
  'colour-wheel': colourWheel,
  'warm-cool-neutral': warmCoolNeutral,
  'colour-schemes': colourSchemes,
  'website-good-bad': websiteGoodBad,
  'web-roles': webRoles,
  'media-one-way-two-way': mediaOneTwoWay,
  'evaluate-website': evaluateWebsite,
  'static-vs-dynamic': staticVsDynamic,
  'template-database': templateDatabase,
  'cms-workflow': cmsWorkflow,
  'blog-anatomy': blogAnatomy,
  'digital-comm-traits': digitalCommTraits,
  'choose-channel': chooseChannel,
  'cyberbullying-steps': cyberbullyingSteps,
  'social-media-jobs': socialMediaJobs,
  'social-media-types': socialMediaTypes,
  'blog-process': blogProcess,
  'readable-post': readablePost,
  'creative-commons': creativeCommons,
};
