// Chapter 1–2 diagrams.
import {
  C, svg, text, lines, circle, atom, rect, line, path, poly, arrow, regular, scatter, beaker, flask, testTube, bubbles, water, panelLabel, bulb, rng,
} from './lib.mjs';

export const FIGS1 = {
  'rate-gas-syringe': () => {
    const b = [];
    // flask with chips + acid
    b.push(flask(150, 90, 170, 130, C.blueL, 0.45));
    const chips = [[118, 236], [140, 240], [162, 238], [184, 241], [130, 228], [172, 229]];
    chips.forEach(([x, y]) => b.push(poly(regular(x, y, 8, 5, 10), { fill: '#e7e5e4', stroke: C.mute, sw: 1 })));
    b.push(bubbles([[135, 214], [158, 206], [176, 218], [149, 196], [166, 190]], 3));
    // stopper + tube
    b.push(rect(136, 80, 28, 16, { fill: '#78716c', stroke: '#57534e', rx: 2 }));
    b.push(path('M150,80 L150,52 L330,52 L330,104', { stroke: C.glass, sw: 4 }));
    // syringe (horizontal)
    b.push(rect(330, 92, 240, 26, { fill: '#f1f5f9', stroke: C.glass, sw: 2, rx: 3 }));
    for (let i = 0; i <= 10; i++) b.push(line(345 + i * 20, 92, 345 + i * 20, i % 5 ? 99 : 104, { stroke: C.mute, sw: 1 }));
    b.push(rect(332, 94, 120, 22, { fill: C.cyanL, stroke: 'none' }));
    b.push(rect(452, 90, 8, 30, { fill: '#64748b', stroke: '#475569', rx: 1 }));
    b.push(line(460, 105, 600, 105, { stroke: '#64748b', sw: 4 }));
    b.push(rect(598, 92, 8, 26, { fill: '#64748b', stroke: '#475569' }));
    b.push(arrow(470, 140, 540, 140, 'cyan'));
    b.push(text(505, 160, 'ឧស្ម័នរុញពីស្តុង', { size: 13, color: C.cyan }));
    b.push(text(390, 84, 'CO₂', { size: 15, weight: 600, color: C.cyan }));
    b.push(text(470, 40, 'សឺរ៉ាំងឧស្ម័ន (cm³)', { size: 14 }));
    // stopwatch
    b.push(circle(620, 230, 30, '#fff', C.line, 2));
    b.push(rect(614, 192, 12, 8, { fill: C.line, stroke: 'none' }));
    b.push(line(620, 230, 620, 208, { stroke: C.rose, sw: 2.5 }));
    b.push(line(620, 230, 636, 236, { stroke: C.line, sw: 2 }));
    b.push(text(620, 285, 'កត់រៀងរាល់ 30 s', { size: 13 }));
    b.push(lines(150, 290, ['CaCO₃ (ដុំ) + HCl'], { size: 14 }));
    return svg(700, 310, b);
  },

  'collision-effective': () => {
    const b = [];
    const H = (x, y) => atom(x, y, 11, C.H, 'H', { size: 10 });
    const I = (x, y) => atom(x, y, 17, '#a855f7', 'I', { size: 13, color: '#fff' });
    // (ក) effective — side by side approach
    b.push(panelLabel(30, 30, '(ក)'));
    b.push(text(360, 30, 'ទង្គិចប្រសិទ្ធ៖ ថាមពលគ្រប់ + ទិសដៅត្រឹមត្រូវ', { size: 15, weight: 600, color: C.emerald }));
    b.push(H(70, 70), H(70, 94), I(150, 66), I(150, 98));
    b.push(arrow(84, 82, 116, 82, 'mute'), arrow(184, 82, 216, 82, 'mute'));
    b.push(text(110, 130, 'H₂ + I₂', { size: 14 }));
    b.push(arrow(230, 82, 280, 82, 'ink'));
    b.push(H(310, 68), I(332, 68), H(310, 98), I(332, 98));
    b.push(path('M296,58 L350,58 L350,108 L296,108 Z', { stroke: C.amber, dash: '4 3' }));
    b.push(text(323, 130, 'ស្មុគស្មាញសកម្ម', { size: 13, color: C.amber }));
    b.push(arrow(370, 82, 420, 82, 'ink'));
    b.push(H(450, 60), I(476, 60), H(470, 104), I(496, 104));
    b.push(arrow(500, 56, 540, 40, 'mute'), arrow(520, 108, 560, 124, 'mute'));
    b.push(text(600, 86, '2HI ✓', { size: 16, weight: 700, color: C.emerald }));
    // (ខ) ineffective — end-on
    const y = 230;
    b.push(panelLabel(30, y - 50, '(ខ)'));
    b.push(text(360, y - 50, 'ទង្គិចមិនប្រសិទ្ធ៖ ទិសដៅខុស ឬថាមពលមិនគ្រប់', { size: 15, weight: 600, color: C.rose }));
    b.push(H(60, y + 10), H(84, y + 10), I(134, y + 10), I(166, y + 10));
    b.push(arrow(98, y + 10, 112, y + 10, 'mute'));
    b.push(arrow(230, y + 10, 280, y + 10, 'ink'));
    b.push(H(306, y + 10), H(330, y + 10), I(358, y + 10), I(390, y + 10));
    b.push(text(344, y - 22, 'ប៉ះតែចុង', { size: 13, color: C.rose }));
    b.push(arrow(420, y + 10, 470, y + 10, 'ink'));
    b.push(H(500, y + 30), H(524, y + 30), I(600, y - 6), I(632, y - 6));
    b.push(arrow(500, y + 46, 470, y + 64, 'mute'), arrow(640, y - 20, 670, y - 38, 'mute'));
    b.push(text(565, y + 70, 'លោតចេញពីគ្នាវិញ ✗', { size: 15, weight: 600, color: C.rose }));
    return svg(720, 320, b);
  },

  'surface-area-particles': () => {
    const b = [];
    const acid = (pts) => pts.map(([x, y]) => circle(x, y, 5, C.cyanL, C.cyan, 1.2));
    // left: one block
    b.push(rect(90, 90, 100, 100, { fill: '#e7e5e4', stroke: C.mute, sw: 2 }));
    const around = [];
    for (let i = 0; i < 5; i++) {
      around.push([100 + i * 20, 80], [100 + i * 20, 200], [80, 100 + i * 20], [200, 100 + i * 20]);
    }
    b.push(acid(around));
    b.push(acid(scatter(10, 30, 40, 240, 30, 16, 3)), acid(scatter(8, 30, 220, 240, 30, 16, 5)));
    b.push(text(140, 285, 'ដុំធំ៖ ផ្ទៃប៉ះតូច', { size: 15, weight: 600 }));
    b.push(arrow(300, 140, 380, 140, 'ink'));
    b.push(text(340, 128, 'បំបែក', { size: 13, color: C.mute }));
    // right: 9 small blocks spaced
    const small = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) small.push([430 + i * 62, 70 + j * 62]);
    small.forEach(([x, y]) => b.push(rect(x, y, 30, 30, { fill: '#e7e5e4', stroke: C.mute, sw: 1.6 })));
    const touch = [];
    small.forEach(([x, y]) => touch.push([x + 15, y - 8], [x + 15, y + 38], [x - 8, y + 15], [x + 38, y + 15]));
    b.push(acid(touch));
    b.push(text(522, 285, 'ដុំតូចៗ៖ ផ្ទៃប៉ះធំ → ទង្គិចច្រើន', { size: 15, weight: 600 }));
    b.push(circle(600, 30, 5, C.cyanL, C.cyan, 1.2), text(612, 35, 'ភាគល្អិតអាស៊ីត', { size: 13, anchor: 'start', color: C.cyan }));
    return svg(720, 300, b);
  },

  'concentration-particles': () => {
    const b = [];
    const box = (x, n, seed, label) => {
      b.push(rect(x, 40, 240, 180, { fill: '#f8fafc', stroke: C.line, sw: 2, rx: 6 }));
      const pts = scatter(n, x + 15, 55, 210, 150, 18, seed);
      pts.forEach(([px, py], i) => b.push(i % 2 ? circle(px, py, 7, C.roseL, C.rose, 1.3) : circle(px, py, 7, C.blueL, C.blue, 1.3)));
      b.push(text(x + 120, 250, label, { size: 15, weight: 600 }));
    };
    box(60, 8, 11, 'កំហាប់ទាប៖ ទង្គិចតិច');
    box(420, 26, 21, 'កំហាប់ខ្ពស់៖ ទង្គិចញឹកញាប់');
    b.push(text(360, 135, '→', { size: 34, color: C.mute }));
    b.push(text(360, 285, 'មាឌដូចគ្នា — ចំនួនភាគល្អិតខុសគ្នា', { size: 14, color: C.mute }));
    return svg(720, 300, b);
  },

  'catalyst-splint-test': () => {
    const b = [];
    const tube = (cx, mn, label) => {
      b.push(testTube(cx, 110, 44, 170, C.blueL, 0.55, mn ? '#1f2937' : null));
      if (mn) b.push(bubbles(scatter(14, cx - 16, 180, 32, 80, 9, 4), 3));
      b.push(lines(cx, 310, label, { size: 14 }));
    };
    tube(200, false, ['បំពង់ ១', 'H₂O₂ តែឯង']);
    tube(500, true, ['បំពង់ ២', 'H₂O₂ + MnO₂']);
    // splints
    b.push(line(200, 40, 200, 100, { stroke: '#a16207', sw: 5 }));
    b.push(circle(200, 102, 4, '#f97316', '#ea580c', 1));
    b.push(text(270, 70, 'រងើកភ្លើង នៅដដែល', { size: 14, anchor: 'start', color: C.mute }));
    b.push(line(500, 40, 500, 92, { stroke: '#a16207', sw: 5 }));
    b.push(path('M500,108 C484,96 492,84 500,74 C508,84 516,96 500,108 Z', { fill: '#fb923c', stroke: '#ea580c', sw: 1 }));
    b.push(path('M500,104 C494,98 497,92 500,86 C503,92 506,98 500,104 Z', { fill: '#fde047', stroke: 'none' }));
    b.push(text(570, 70, 'ឆេះព្រាលឡើងវិញ (O₂)', { size: 14, anchor: 'start', color: C.amber, weight: 600 }));
    b.push(text(560, 250, 'MnO₂ (ខ្មៅ)', { size: 13, anchor: 'start' }));
    b.push(line(522, 246, 556, 246, { stroke: C.mute, sw: 1 }));
    return svg(720, 350, b);
  },

  'heterogeneous-catalysis': () => {
    const b = [];
    const surfY = 200;
    b.push(rect(20, surfY, 680, 40, { fill: '#cbd5e1', stroke: C.mute, sw: 1.5 }));
    for (let x = 34; x < 700; x += 28) b.push(circle(x, surfY + 12, 10, '#94a3b8', C.mute, 1));
    b.push(text(360, surfY + 64, 'ផ្ទៃលោហៈកាតាលីករ (Ni, Pt, Pd)', { size: 14, color: C.mute }));
    const Hh = (x, y) => atom(x, y, 8, C.H, 'H', { size: 9 });
    const Cc = (x, y) => atom(x, y, 12, C.Ccol, 'C', { size: 11, color: '#fff' });
    // stage 1
    b.push(panelLabel(120, 30, '១ ស្រូបជាប់'));
    b.push(Hh(70, 120), Hh(86, 120), Cc(150, 110), Cc(174, 110));
    b.push(arrow(78, 132, 78, 176, 'mute'), arrow(162, 124, 162, 176, 'mute'));
    b.push(text(78, 100, 'H₂', { size: 13 }), text(162, 88, 'C₂H₄', { size: 13 }));
    // stage 2
    b.push(panelLabel(360, 30, '២ ប្រតិកម្មលើផ្ទៃ'));
    b.push(Hh(310, 186), Hh(345, 186), Cc(380, 182), Cc(404, 182));
    b.push(line(310, 176, 370, 150, { stroke: C.violet, dash: '3 3' }), line(345, 176, 404, 150, { stroke: C.violet, dash: '3 3' }));
    b.push(text(360, 130, 'H ផ្ដាច់ជាអាតូម ហើយភ្ជាប់ C', { size: 13, color: C.violet }));
    // stage 3
    b.push(panelLabel(590, 30, '៣ បញ្ចេញផលិតផល'));
    b.push(Cc(580, 110), Cc(604, 110), Hh(566, 92), Hh(618, 92), Hh(566, 128), Hh(618, 128));
    b.push(arrow(592, 176, 592, 146, 'emerald'));
    b.push(text(592, 76, 'C₂H₆', { size: 14, weight: 600, color: C.emerald }));
    b.push(arrow(230, 110, 270, 110, 'ink'), arrow(460, 110, 500, 110, 'ink'));
    return svg(720, 290, b);
  },

  'nacl-dissolving': () => {
    const b = [];
    // crystal
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        const x = 50 + i * 34;
        const y = 70 + j * 34;
        b.push((i + j) % 2 ? atom(x, y, 15, C.emeraldL, 'Cl⁻', { size: 10, stroke: C.emerald }) : atom(x, y, 10, C.violetL, 'Na⁺', { size: 8, stroke: C.violet }));
      }
    b.push(text(118, 270, 'គ្រីស្តាល់ NaCl', { size: 14, weight: 600 }));
    b.push(arrow(240, 150, 300, 150, 'ink'));
    b.push(text(270, 138, 'ទឹក', { size: 13, color: C.mute }));
    // hydrated Na+
    const nx = 400;
    const ny = 150;
    b.push(atom(nx, ny, 12, C.violetL, 'Na⁺', { size: 9, stroke: C.violet }));
    for (let k = 0; k < 6; k++) {
      const a = (k * 60 * Math.PI) / 180;
      const dir = (k * 60);
      b.push(water(nx + Math.cos(a) * 40, ny + Math.sin(a) * 40, dir, 0.9));
    }
    b.push(text(nx, 240, 'O (δ⁻) បែរទៅ Na⁺', { size: 13 }));
    // hydrated Cl-
    const cx = 590;
    b.push(atom(cx, ny, 17, C.emeraldL, 'Cl⁻', { size: 11, stroke: C.emerald }));
    for (let k = 0; k < 6; k++) {
      const a = ((k * 60 + 30) * Math.PI) / 180;
      const dir = k * 60 + 30 + 180;
      b.push(water(cx + Math.cos(a) * 52, ny + Math.sin(a) * 52, dir, 0.9));
    }
    b.push(text(cx, 240, 'H (δ⁺) បែរទៅ Cl⁻', { size: 13 }));
    b.push(text(495, 280, 'អ៊ីយ៉ុងត្រូវបានហ៊ុំព័ទ្ធដោយម៉ូលេគុលទឹក', { size: 14, weight: 600, color: C.blue }));
    b.push(circle(40, 300, 7, C.O, C.line, 1), text(52, 305, 'O', { size: 12, anchor: 'start' }), circle(80, 300, 5, C.H, C.line, 1), text(90, 305, 'H', { size: 12, anchor: 'start' }));
    return svg(700, 320, b);
  },

  'precipitate-colours': () => {
    const b = [];
    const items = [
      ['AgCl', 'ស', '#f8fafc'],
      ['PbI₂', 'លឿង', '#facc15'],
      ['CdS', 'លឿង', '#f59e0b'],
      ['Cu(OH)₂', 'ខៀវ', '#3b82f6'],
      ['Fe(OH)₃', 'ត្នោតក្រហម', '#9a3412'],
      ['CuS', 'ខ្មៅ', '#111827'],
    ];
    items.forEach(([f, col, c], i) => {
      const cx = 70 + i * 112;
      b.push(testTube(cx, 40, 40, 180, '#e0f2fe', 0.6, null));
      b.push(`<path d="M${cx - 18},${170} L${cx + 18},${170} L${cx + 18},${200} A18,18 0 0 1 ${cx - 18},${200} Z" fill="${c}" stroke="${C.mute}" stroke-width="0.8"/>`);
      b.push(text(cx, 250, f, { size: 15, weight: 700 }));
      b.push(text(cx, 272, col, { size: 13, color: C.mute }));
    });
    return svg(700, 290, b);
  },

  'conductivity-test': () => {
    const b = [];
    const set = (x, glow, sol, label, ions) => {
      b.push(beaker(x, 150, 150, 120, C.water, 0.7));
      b.push(rect(x + 40, 120, 8, 130, { fill: '#9ca3af', stroke: C.mute, sw: 1 }), rect(x + 102, 120, 8, 130, { fill: '#9ca3af', stroke: C.mute, sw: 1 }));
      b.push(path(`M${x + 44},120 L${x + 44},70 L${x + 60},70`, { sw: 1.8 }), path(`M${x + 106},120 L${x + 106},70 L${x + 90},70`, { sw: 1.8 }));
      b.push(bulb(x + 75, 60, glow));
      const pts = scatter(ions, x + 12, 196, 126, 64, 12, x);
      pts.forEach(([px, py], i) => b.push(i % 2 ? text(px, py + 4, '+', { size: 13, weight: 700, color: C.rose }) : text(px, py + 4, '−', { size: 13, weight: 700, color: C.blue })));
      b.push(text(x + 75, 300, sol, { size: 14, weight: 700 }));
      b.push(text(x + 75, 322, label, { size: 13, color: C.mute }));
    };
    set(40, 0, 'ទឹកស្ករ', 'មិនអេឡិចត្រូលីត', 0);
    set(275, 1, 'CH₃COOH', 'អេឡិចត្រូលីតខ្សោយ', 4);
    set(510, 2, 'NaCl', 'អេឡិចត្រូលីតខ្លាំង', 16);
    return svg(700, 340, b);
  },

  'dipole-dipole': () => {
    const b = [];
    const hcl = (x, y, flip = false) => {
      const hx = flip ? x + 30 : x;
      const cx = flip ? x : x + 30;
      return [atom(cx, y, 18, C.emeraldL, 'Cl', { size: 12, stroke: C.emerald }), atom(hx, y, 10, C.H, 'H', { size: 10 }), text(hx, y - 16, 'δ⁺', { size: 12, color: C.rose }), text(cx, y - 24, 'δ⁻', { size: 12, color: C.blue })];
    };
    const rows = [70, 160, 250];
    rows.forEach((y, r) => {
      for (let i = 0; i < 4; i++) {
        const x = 80 + i * 150 + (r % 2 ? 40 : 0);
        b.push(hcl(x, y));
        if (i < 3) b.push(line(x + 50, y, x + 140, y, { stroke: C.violet, dash: '4 4', sw: 1.4 }));
      }
    });
    b.push(text(360, 305, 'ចុង δ⁺ (H) ទាញចុង δ⁻ (Cl) នៃម៉ូលេគុលជិតខាង — កម្លាំងឌីប៉ូល-ឌីប៉ូល', { size: 14, color: C.violet }));
    return svg(720, 320, b);
  },

  'water-hydrogen-bonds': () => {
    const b = [];
    b.push(panelLabel(40, 34, '(ក)'));
    b.push(text(140, 120, 'A', { size: 22, weight: 700 }), line(155, 113, 195, 113, { sw: 2.5 }), text(210, 120, 'H', { size: 22, weight: 700 }));
    b.push(line(228, 113, 290, 113, { stroke: C.violet, dash: '5 5', sw: 2.2 }), text(305, 120, 'B', { size: 22, weight: 700 }));
    b.push(text(175, 150, 'សម្ព័ន្ធកូវ៉ាឡង់', { size: 12, color: C.mute }), text(260, 150, 'សម្ព័ន្ធ H', { size: 12, color: C.violet }));
    b.push(lines(225, 190, ['A, B = F, O ឬ N', '(អាតូមតូច អេឡិចត្រូអវិជ្ជមានខ្លាំង)'], { size: 13, color: C.mute }));
    b.push(panelLabel(400, 34, '(ខ)'));
    const cx = 540;
    const cy = 160;
    b.push(water(cx, cy, 90, 1.4));
    const hA = [((90 - 52) * Math.PI) / 180, ((90 + 52) * Math.PI) / 180];
    // neighbours accepting at the two H's
    hA.forEach((a) => {
      const hx = cx + Math.cos(a) * 15.4;
      const hy = cy + Math.sin(a) * 15.4;
      const ox = cx + Math.cos(a) * 62;
      const oy = cy + Math.sin(a) * 62;
      b.push(line(hx, hy, ox - Math.cos(a) * 12, oy - Math.sin(a) * 12, { stroke: C.violet, dash: '4 4', sw: 2 }));
      b.push(water(ox, oy, (a * 180) / Math.PI + 30, 1.2));
    });
    // neighbours donating to the O's lone pairs
    [-38, -142].forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      const ox = cx + Math.cos(a) * 70;
      const oy = cy + Math.sin(a) * 70;
      b.push(line(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14, cx + Math.cos(a) * 46, cy + Math.sin(a) * 46, { stroke: C.violet, dash: '4 4', sw: 2 }));
      b.push(water(ox, oy, deg + 180, 1.2));
    });
    b.push(text(540, 300, 'ម៉ូលេគុលទឹកមួយ ចងសម្ព័ន្ធ H បានរហូតដល់ 4', { size: 14, weight: 600, color: C.violet }));
    return svg(720, 320, b);
  },

  'ice-structure': () => {
    const b = [];
    b.push(panelLabel(180, 28, 'ទឹកកក (រឹង)'));
    const s = 34;
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 3; col++) {
        const cx = 80 + col * s * Math.sqrt(3) + (row % 2) * ((s * Math.sqrt(3)) / 2);
        const cy = 80 + row * s * 1.5;
        const hex = regular(cx, cy, s, 6, -90);
        b.push(poly(hex, { stroke: C.violet, dash: '4 3', sw: 1.4 }));
        hex.forEach(([x, y]) => b.push(circle(x, y, 7, C.O, C.line, 1)));
      }
    b.push(text(180, 280, 'បណ្ដាញឆកោណ មានចន្លោះប្រហោង → ដង់ស៊ីតេតូចជាង', { size: 13 }));
    b.push(line(370, 40, 370, 270, { stroke: '#e2e8f0', sw: 2 }));
    b.push(panelLabel(540, 28, 'ទឹករាវ'));
    const r = rng(9);
    scatter(26, 410, 55, 260, 190, 24, 17).forEach(([x, y]) => b.push(water(x, y, r() * 360, 0.85)));
    b.push(text(540, 280, 'រៀបមិនរបៀប ហាប់ជាង → ទឹកកកអណ្តែត', { size: 13 }));
    return svg(720, 300, b);
  },

  'london-dipoles': () => {
    const b = [];
    const pair = (x0, label, shift1, shift2, attract) => {
      b.push(panelLabel(x0 + 110, 34, label));
      [[x0 + 52, shift1], [x0 + 170, shift2]].forEach(([cx, sh]) => {
        b.push(`<ellipse cx="${cx + sh}" cy="140" rx="40" ry="38" fill="${C.blueL}" stroke="${C.blue}" stroke-width="1.3" opacity="0.9"/>`);
        b.push(circle(cx, 140, 8, '#fecaca', C.rose, 1.2));
        if (sh) {
          b.push(text(cx - 34, 92, sh < 0 ? 'δ⁻' : 'δ⁺', { size: 14, color: sh < 0 ? C.blue : C.rose, weight: 700 }));
          b.push(text(cx + 34, 92, sh < 0 ? 'δ⁺' : 'δ⁻', { size: 14, color: sh < 0 ? C.rose : C.blue, weight: 700 }));
        }
      });
      if (attract) b.push(line(x0 + 82, 140, x0 + 142, 140, { stroke: C.violet, dash: '3 3', sw: 2.4 }));
    };
    pair(10, '(ក)', 0, 0, false);
    pair(250, '(ខ)', 0, -14, false);
    pair(490, '(គ)', -14, -14, true);
    b.push(text(120, 220, 'អេឡិចត្រុងចែកស្មើ', { size: 13 }));
    b.push(text(360, 220, 'ឌីប៉ូលបណ្ដោះអាសន្នកើតឡើង', { size: 13 }));
    b.push(text(600, 220, 'ជំរុញឌីប៉ូលជិតខាង → ទាញគ្នា', { size: 13 }));
    b.push(text(360, 260, 'ពពកអេឡិចត្រុង (ពណ៌ខៀវ) ផ្លាស់ទីភ្លាមៗ ធ្វើឱ្យមានកម្លាំងឡុងដុន', { size: 14, color: C.violet }));
    return svg(720, 280, b);
  },
};
