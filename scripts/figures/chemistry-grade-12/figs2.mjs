// Chapter 3–5 diagrams.
import {
  C, svg, text, lines, circle, rect, line, path, poly, arrow, curveArrow, eqArrows,
  scatter, beaker, flask, bubbles, water, diatomic, panelLabel, rng,
} from './lib.mjs';

const N2 = (x, y, a = 0) => diatomic(x, y, 8, C.N, 8, C.N, a);
const H2 = (x, y, a = 0) => diatomic(x, y, 5.5, C.H, 5.5, C.H, a);
const O2 = (x, y, a = 0) => diatomic(x, y, 8, C.O, 8, C.O, a);
const NH3 = (x, y) => [
  circle(x - 9, y + 7, 5, C.H, C.line, 1),
  circle(x + 9, y + 7, 5, C.H, C.line, 1),
  circle(x, y - 10, 5, C.H, C.line, 1),
  circle(x, y, 8.5, C.N, C.line, 1.1),
];
const CO2 = (x, y) => [circle(x - 13, y, 7.5, C.O, C.line, 1), circle(x + 13, y, 7.5, C.O, C.line, 1), circle(x, y, 8, '#334155', C.line, 1)];

function cylinder(x, y, w, h, pistonY) {
  return [
    path(`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`, { stroke: C.glass, sw: 3 }),
    rect(x + 2, pistonY - 10, w - 4, 10, { fill: '#94a3b8', stroke: C.line, sw: 1.2 }),
    line(x + w / 2, pistonY - 10, x + w / 2, y - 20, { stroke: '#64748b', sw: 5 }),
  ];
}

export const FIGS2 = {
  'hcl-nh3-smoke': () => {
    const b = [];
    const bottle = (cx, label, col) => {
      b.push(path(`M${cx - 40},300 L${cx - 40},200 Q${cx - 40},180 ${cx - 14},172 L${cx - 14},150 L${cx + 14},150 L${cx + 14},172 Q${cx + 40},180 ${cx + 40},200 L${cx + 40},300 Z`, { fill: col, stroke: C.glass, sw: 2.2 }));
      b.push(text(cx, 255, label, { size: 15, weight: 700 }));
    };
    bottle(140, 'HCl', '#ecfeff');
    bottle(580, 'NH₃', '#f0fdf4');
    b.push(text(140, 320, 'អាស៊ីតក្លរីឌ្រិចខាប់', { size: 13, color: C.mute }), text(580, 320, 'ទឹកអាម៉ូញ៉ាក់ខាប់', { size: 13, color: C.mute }));
    // gas wisps
    for (let k = 0; k < 3; k++) {
      b.push(path(`M${132 + k * 8},146 C${150 + k * 10},${110 - k * 6} ${200 + k * 10},${130 - k * 4} ${250 + k * 14},${100 - k * 6}`, { stroke: C.cyan, sw: 1.6, dash: '5 4' }));
      b.push(path(`M${588 - k * 8},146 C${570 - k * 10},${110 - k * 6} ${520 - k * 10},${130 - k * 4} ${470 - k * 14},${100 - k * 6}`, { stroke: C.emerald, sw: 1.6, dash: '5 4' }));
    }
    // white smoke
    const r = rng(5);
    for (let i = 0; i < 16; i++) b.push(circle(330 + r() * 60, 70 + r() * 50, 14 + r() * 10, '#ffffff', '#cbd5e1', 1));
    b.push(text(360, 45, 'ផ្សែងស NH₄Cl', { size: 16, weight: 700 }));
    b.push(text(360, 165, 'HCl(g) + NH₃(g) → NH₄Cl(s)', { size: 15, weight: 600, color: C.violet }));
    b.push(text(360, 195, 'NH₃ ទទួល H⁺ ពី HCl (បាស-អាស៊ីត ប្រុងស្តេត)', { size: 13, color: C.mute }));
    return svg(720, 340, b);
  },

  'acid-rain': () => {
    const b = [];
    b.push(rect(0, 300, 720, 40, { fill: '#d9f99d', stroke: 'none' }));
    // factory
    b.push(rect(40, 220, 130, 80, { fill: '#e5e7eb', stroke: C.line }), rect(140, 140, 22, 80, { fill: '#cbd5e1', stroke: C.line }));
    b.push(path('M40,220 L70,200 L70,220 L100,200 L100,220 L130,200 L130,220', { fill: '#e5e7eb' }));
    b.push(text(105, 275, 'រោងចក្រ', { size: 13 }));
    // car
    b.push(path('M230,290 L230,272 L250,272 L262,256 L300,256 L314,272 L330,272 L330,290 Z', { fill: C.blueL, stroke: C.line }));
    b.push(circle(250, 292, 8, '#334155', C.line, 1), circle(310, 292, 8, '#334155', C.line, 1));
    b.push(path('M228,284 C212,280 206,270 196,262', { stroke: '#9ca3af', sw: 3 }));
    // smoke
    const smoke = (pts) => pts.map(([x, y, r]) => circle(x, y, r, '#d4d4d8', '#a1a1aa', 1));
    b.push(smoke([[152, 128, 12], [160, 108, 15], [172, 86, 18], [188, 254, 8], [182, 238, 10]]));
    b.push(text(225, 110, 'SO₂, NOₓ', { size: 15, weight: 700, color: C.rose, anchor: 'start' }));
    b.push(curveArrow(200, 90, 260, 40, 330, 60, 'rose'));
    // cloud
    const cloud = [[380, 70, 30], [420, 55, 36], [465, 65, 32], [500, 78, 26], [410, 85, 26], [455, 88, 26]];
    b.push(cloud.map(([x, y, r]) => circle(x, y, r, '#e2e8f0', '#94a3b8', 1)));
    b.push(lines(440, 140, ['+ H₂O, O₂ → H₂SO₄, HNO₃'], { size: 14, weight: 600, color: C.violet }));
    // rain
    for (let i = 0; i < 14; i++) {
      const x = 395 + (i % 7) * 18 + (i > 6 ? 9 : 0);
      const y = 165 + (i > 6 ? 40 : 0) + (i % 3) * 10;
      b.push(line(x, y, x - 4, y + 14, { stroke: C.blue, sw: 2 }));
    }
    // trees + lake
    [[600, 300], [650, 300]].forEach(([x, y]) => b.push(rect(x - 4, y - 30, 8, 30, { fill: '#a16207', stroke: 'none' }), poly([[x - 26, y - 26], [x + 26, y - 26], [x, y - 90]], { fill: '#86efac', stroke: '#15803d' })));
    b.push(`<ellipse cx="470" cy="310" rx="80" ry="12" fill="${C.blueL}" stroke="${C.blue}"/>`);
    b.push(text(470, 262, 'ភ្លៀងអាស៊ីត (pH < 5.6)', { size: 15, weight: 700, color: C.rose }));
    return svg(720, 340, b);
  },

  'water-autoionization': () => {
    const b = [];
    const y = 130;
    b.push(water(90, y, 70, 1.6), water(210, y, 250, 1.6));
    b.push(text(150, y + 6, '+', { size: 22 }));
    b.push(curveArrow(218, y - 24, 190, y - 80, 110, y - 22, 'violet', { sw: 1.8 }));
    b.push(text(165, y - 78, 'H⁺', { size: 14, weight: 700, color: C.violet }));
    b.push(text(90, 215, 'H₂O', { size: 15, weight: 600 }), text(210, 215, 'H₂O', { size: 15, weight: 600 }));
    b.push(text(90, 240, 'បាស (ទទួល H⁺)', { size: 12, color: C.mute }), text(210, 240, 'អាស៊ីត (ផ្ដល់ H⁺)', { size: 12, color: C.mute }));
    b.push(eqArrows(320, y, 60));
    // H3O+
    const hx = 450;
    [90, 210, 330].forEach((d) => {
      const a = (d * Math.PI) / 180;
      b.push(circle(hx + Math.cos(a) * 18, y + Math.sin(a) * 18, 8.8, C.H, C.line, 1));
    });
    b.push(circle(hx, y, 14.4, C.O, C.line, 1), text(hx + 28, y - 18, '+', { size: 18, weight: 700, color: C.rose }));
    b.push(text(540, y + 6, '+', { size: 22 }));
    // OH-
    const ox = 620;
    b.push(circle(ox + 18, y, 8.8, C.H, C.line, 1), circle(ox, y, 14.4, C.O, C.line, 1), text(ox + 34, y - 16, '−', { size: 20, weight: 700, color: C.blue }));
    b.push(text(hx, 215, 'H₃O⁺', { size: 15, weight: 600, color: C.rose }), text(ox, 215, 'OH⁻', { size: 15, weight: 600, color: C.blue }));
    b.push(text(360, 285, 'ក្នុងទឹកសុទ្ធ 25 °C៖ [H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ M', { size: 14, color: C.violet, weight: 600 }));
    return svg(720, 310, b);
  },

  'acid-neutral-base-balance': () => {
    const b = [];
    const seesaw = (cx, tilt, title, sub, rel) => {
      const a = (tilt * Math.PI) / 180;
      const L = 80;
      const lx = cx - Math.cos(a) * L;
      const ly = 150 - Math.sin(a) * L;
      const rx = cx + Math.cos(a) * L;
      const ry = 150 + Math.sin(a) * L;
      b.push(poly([[cx, 150], [cx - 16, 190], [cx + 16, 190]], { fill: '#e2e8f0' }));
      b.push(line(lx, ly, rx, ry, { sw: 4 }));
      b.push(line(lx, ly, lx, ly + 22, { sw: 1.2 }), line(rx, ry, rx, ry + 22, { sw: 1.2 }));
      b.push(rect(lx - 32, ly + 22, 64, 26, { fill: C.roseL, stroke: C.rose, rx: 6 }), text(lx, ly + 41, 'H₃O⁺', { size: 14, weight: 700, color: C.rose }));
      b.push(rect(rx - 32, ry + 22, 64, 26, { fill: C.blueL, stroke: C.blue, rx: 6 }), text(rx, ry + 41, 'OH⁻', { size: 14, weight: 700, color: C.blue }));
      b.push(text(cx, 60, title, { size: 17, weight: 700 }));
      b.push(text(cx, 235, rel, { size: 14, weight: 600, color: C.violet }));
      b.push(text(cx, 262, sub, { size: 14, color: C.mute }));
    };
    seesaw(120, 16, 'អាស៊ីត', 'pH < 7', '[H₃O⁺] > [OH⁻]');
    seesaw(360, 0, 'ណឺត', 'pH = 7', '[H₃O⁺] = [OH⁻]');
    seesaw(600, -16, 'បាស', 'pH > 7', '[H₃O⁺] < [OH⁻]');
    return svg(720, 285, b);
  },

  'titration-setup': () => {
    const b = [];
    b.push(rect(150, 370, 200, 14, { fill: '#94a3b8', stroke: C.line, rx: 3 }), rect(166, 20, 10, 352, { fill: '#cbd5e1', stroke: C.line }));
    b.push(rect(176, 120, 92, 10, { fill: '#94a3b8', stroke: C.line }), rect(262, 112, 18, 26, { fill: '#64748b', stroke: C.line, rx: 3 }));
    // burette
    b.push(rect(282, 30, 22, 240, { fill: '#ffffff', stroke: C.glass, sw: 2 }));
    b.push(rect(284, 80, 18, 188, { fill: '#fecdd3', stroke: 'none' }));
    for (let i = 0; i < 12; i++) b.push(line(282, 40 + i * 20, i % 5 ? 290 : 296, 40 + i * 20, { stroke: C.mute, sw: 1 }));
    b.push(path('M284,270 L290,290 L296,290 L302,270', { fill: '#fecdd3', stroke: C.glass, sw: 2 }));
    b.push(rect(280, 278, 26, 8, { fill: '#475569', stroke: 'none', rx: 2 }), line(306, 282, 322, 282, { stroke: '#475569', sw: 4 }));
    b.push(line(293, 290, 293, 306, { stroke: C.glass, sw: 3 }));
    // flask
    b.push(flask(293, 300, 70, 100, '#fbcfe8', 0.45, { neck: 18 }));
    // labels
    const lab = (x1, y1, x2, y2, s) => [line(x1, y1, x2, y2, { stroke: C.mute, sw: 1 }), text(x2 + 6, y2 + 5, s, { size: 14, anchor: 'start' })];
    b.push(lab(304, 60, 400, 60, 'ប៊ុយរ៉ែត'));
    b.push(lab(302, 160, 400, 140, 'សូលុយស្យុងស្តង់ដា (កំហាប់ដឹង)'));
    b.push(lab(322, 282, 400, 230, 'ក្បាលបើកបិទ'));
    b.push(lab(330, 350, 400, 320, 'កែវអឺឡឺនម៉ាយើ'));
    b.push(lab(300, 358, 400, 350, 'សូលុយស្យុងមិនស្គាល់ + អង្គធាតុចង្អុលពណ៌'));
    b.push(text(120, 70, 'ជើងទម្រ', { size: 14 }), line(150, 76, 166, 96, { stroke: C.mute, sw: 1 }));
    b.push(text(100, 130, 'ដង្កៀប', { size: 14 }), line(126, 126, 176, 125, { stroke: C.mute, sw: 1 }));
    return svg(720, 400, b);
  },

  'hgo-closed-flask': () => {
    const b = [];
    const cx = 220;
    b.push(circle(cx, 200, 80, '#f8fafc', C.glass, 2.4));
    b.push(rect(cx - 18, 80, 36, 50, { fill: '#f8fafc', stroke: C.glass, sw: 2.4 }));
    b.push(rect(cx - 16, 112, 32, 20, { fill: '#f8fafc', stroke: 'none' }));
    b.push(rect(cx - 22, 66, 44, 22, { fill: '#78716c', stroke: '#57534e', rx: 3 }));
    b.push(path(`M${cx - 50},262 Q${cx},290 ${cx + 50},262 L${cx + 40},252 Q${cx},270 ${cx - 40},252 Z`, { fill: '#ea580c', stroke: '#c2410c', sw: 1 }));
    b.push(text(cx + 100, 270, 'HgO(s) ពណ៌ក្រហម', { size: 13, anchor: 'start' }), line(cx + 30, 262, cx + 96, 266, { stroke: C.mute, sw: 1 }));
    [[cx - 60, 180], [cx - 52, 215], [cx + 62, 190], [cx + 56, 225]].forEach(([x, y]) => b.push(circle(x, y, 4, '#d4d4d8', '#71717a', 1)));
    b.push(text(cx + 100, 200, 'Hg(l) តំណក់ប្រាក់', { size: 13, anchor: 'start' }), line(cx + 66, 192, cx + 96, 196, { stroke: C.mute, sw: 1 }));
    [[cx - 20, 170, 20], [cx + 18, 150, -30], [cx + 26, 205, 60], [cx - 30, 215, -10]].forEach(([x, y, a]) => b.push(O2(x, y, a)));
    b.push(text(cx + 100, 140, 'O₂(g) ចេញមិនរួច', { size: 13, anchor: 'start' }), line(cx + 30, 150, cx + 96, 136, { stroke: C.mute, sw: 1 }));
    // flame
    b.push(rect(cx - 14, 330, 28, 40, { fill: '#94a3b8', stroke: C.line }));
    b.push(path(`M${cx},286 C${cx - 22},306 ${cx - 12},326 ${cx},330 C${cx + 12},326 ${cx + 22},306 ${cx},286 Z`, { fill: '#93c5fd', stroke: C.blue, sw: 1 }));
    b.push(text(cx + 100, 330, 'កម្ដៅ', { size: 13, anchor: 'start' }));
    // equation
    b.push(text(470, 60, '2HgO(s)', { size: 17, weight: 700, anchor: 'end' }));
    b.push(eqArrows(510, 54, 60, 'violet'));
    b.push(text(550, 60, '2Hg(l) + O₂(g)', { size: 17, weight: 700, anchor: 'start' }));
    b.push(text(530, 95, 'ល្បឿនទៅ = ល្បឿនមក → លំនឹងឌីណាមិច', { size: 14, color: C.violet }));
    return svg(720, 380, b);
  },

  'pressure-shift-nh3': () => {
    const b = [];
    b.push(cylinder(80, 60, 200, 220, 70));
    b.push(N2(120, 120, 20), N2(230, 230, -30));
    [[170, 100], [250, 120], [110, 200], [200, 170], [150, 250], [250, 175]].forEach(([x, y], i) => b.push(H2(x, y, i * 40)));
    b.push(NH3(130, 160), NH3(210, 250));
    b.push(panelLabel(180, 310, '(ក) 10 ម៉ូលេគុល'));
    b.push(arrow(345, 160, 395, 160, 'ink'));
    b.push(text(370, 140, 'បង្ហាប់', { size: 13, color: C.mute }));
    b.push(cylinder(440, 60, 200, 220, 160));
    b.push(arrow(540, 20, 540, 46, 'rose', { sw: 3 }));
    b.push(N2(480, 200, 10));
    [[600, 190], [520, 260], [620, 250]].forEach(([x, y], i) => b.push(H2(x, y, i * 50)));
    b.push(NH3(540, 190), NH3(480, 250), NH3(570, 235), NH3(610, 220 - 30));
    b.push(panelLabel(540, 310, '(ខ) 8 ម៉ូលេគុល'));
    b.push(text(300, 360, 'N₂(g) + 3H₂(g)', { size: 16, weight: 700, anchor: 'end' }));
    b.push(eqArrows(340, 354, 56, 'violet'));
    b.push(text(378, 360, '2NH₃(g)', { size: 16, weight: 700, anchor: 'start' }));
    b.push(text(360, 390, '4 ម៉ូលឧស្ម័ន → 2 ម៉ូលឧស្ម័ន៖ សម្ពាធកើន លំនឹងរំកិលទៅស្ដាំ', { size: 14, color: C.violet }));
    // legend
    b.push(circle(660, 80, 7, C.N, C.line, 1), text(672, 85, 'N', { size: 12, anchor: 'start' }), circle(660, 104, 5, C.H, C.line, 1), text(672, 109, 'H', { size: 12, anchor: 'start' }));
    return svg(720, 410, b);
  },

  'no2-n2o4-temperature': () => {
    const b = [];
    const set = (cx, bath, gas, label, sub) => {
      b.push(beaker(cx - 80, 120, 160, 150, bath, 0.75));
      b.push(path(`M${cx - 18},60 Q${cx},40 ${cx + 18},60 L${cx + 18},230 Q${cx},250 ${cx - 18},230 Z`, { fill: gas, stroke: C.glass, sw: 2 }));
      b.push(text(cx, 300, label, { size: 17, weight: 700 }));
      b.push(text(cx, 324, sub, { size: 13, color: C.mute }));
    };
    set(130, '#e0f2fe', '#f5e1d3', '0 °C', 'ត្នោតស្រាល (N₂O₄ ច្រើន)');
    b.push([[78, 190], [120, 200], [160, 185], [100, 225], [170, 220]].map(([x, y]) => rect(x, y, 16, 16, { fill: '#ffffff', stroke: '#93c5fd', rx: 3 })));
    set(360, '#f1f5f9', '#c2703d', '25 °C', 'ត្នោតមធ្យម');
    set(590, '#fee2e2', '#7c2d12', '100 °C', 'ត្នោតចាស់ (NO₂ ច្រើន)');
    b.push(bubbles([[560, 210], [620, 230], [575, 245], [610, 200]], 4));
    b.push(text(330, 26, '2NO₂(g) ត្នោត', { size: 15, weight: 700, anchor: 'end' }));
    b.push(eqArrows(368, 20, 56, 'violet'));
    b.push(text(404, 26, 'N₂O₄(g) គ្មានពណ៌   ΔH < 0', { size: 15, weight: 700, anchor: 'start' }));
    return svg(720, 340, b);
  },

  'buffer-ph-meter': () => {
    const b = [];
    const set = (x, lab, add, ph) => {
      b.push(panelLabel(x + 75, 28, lab));
      b.push(beaker(x + 15, 150, 120, 120, '#fef9c3', 0.65));
      b.push(rect(x + 10, 50, 80, 44, { fill: '#1e293b', stroke: C.line, rx: 6 }));
      b.push(rect(x + 18, 58, 64, 28, { fill: '#a7f3d0', stroke: 'none', rx: 3 }));
      b.push(text(x + 50, 78, ph, { size: 18, weight: 700, color: '#064e3b' }));
      b.push(path(`M${x + 90},72 C${x + 120},72 ${x + 105},120 ${x + 105},140`, { stroke: '#334155', sw: 2 }));
      b.push(rect(x + 99, 140, 12, 110, { fill: '#e2e8f0', stroke: C.line, rx: 5 }));
      b.push(text(x + 75, 300, add, { size: 14, weight: 600 }));
    };
    set(20, '(ក)', 'CH₃COOH + CH₃COONa', '4.7');
    set(260, '(ខ)', '+ HCl 1 mL', '4.6');
    set(500, '(គ)', '+ NaOH 1 mL', '4.8');
    b.push(text(360, 335, 'pH ស្ទើរមិនប្រែប្រួល — សូលុយស្យុងតាំប៉ុង', { size: 14, color: C.violet, weight: 600 }));
    return svg(720, 350, b);
  },

  'particle-states': () => {
    const b = [];
    const box = (x, title, sub) => {
      b.push(rect(x, 40, 190, 190, { fill: '#f8fafc', stroke: C.line, sw: 2, rx: 6 }));
      b.push(text(x + 95, 262, title, { size: 16, weight: 700 }), text(x + 95, 286, sub, { size: 13, color: C.mute }));
    };
    box(30, 'រឹង', 'ជិតគ្នាបំផុត រៀបរយ');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) b.push(circle(56 + i * 28, 66 + j * 28, 12, C.violetL, C.violet, 1.2));
    box(265, 'រាវ', 'ជិតគ្នា រំកិលបាន');
    scatter(26, 280, 90, 160, 130, 25, 31).forEach(([x, y]) => b.push(circle(x, y, 12, C.violetL, C.violet, 1.2)));
    box(500, 'ឧស្ម័ន', 'ឆ្ងាយពីគ្នា រត់គ្រប់ទិស');
    const r = rng(3);
    scatter(7, 525, 65, 140, 140, 45, 13).forEach(([x, y]) => {
      const a = r() * Math.PI * 2;
      b.push(circle(x, y, 12, C.violetL, C.violet, 1.2), arrow(x + Math.cos(a) * 15, y + Math.sin(a) * 15, x + Math.cos(a) * 34, y + Math.sin(a) * 34, 'mute', { sw: 1.4 }));
    });
    return svg(720, 300, b);
  },

  barometer: () => {
    const b = [];
    // dish
    b.push(path('M140,300 L140,350 L420,350 L420,300', { stroke: C.glass, sw: 2.4 }));
    b.push(rect(142, 316, 276, 32, { fill: '#9ca3af', stroke: 'none' }));
    // tube
    b.push(path('M266,340 L266,40 Q280,26 294,40 L294,340', { fill: '#ffffff', stroke: C.glass, sw: 2.4 }));
    b.push(rect(268, 100, 24, 238, { fill: '#9ca3af', stroke: 'none' }));
    b.push(text(330, 66, 'សុញ្ញាកាស', { size: 14, anchor: 'start' }), line(296, 62, 326, 62, { stroke: C.mute, sw: 1 }));
    b.push(text(330, 160, 'បារត (Hg)', { size: 14, anchor: 'start' }), line(296, 156, 326, 156, { stroke: C.mute, sw: 1 }));
    // height marker
    b.push(line(230, 100, 260, 100, { stroke: C.violet, sw: 1, dash: '3 3' }), line(230, 316, 260, 316, { stroke: C.violet, sw: 1, dash: '3 3' }));
    b.push(arrow(240, 208, 240, 102, 'violet', { sw: 1.6 }), arrow(240, 208, 240, 314, 'violet', { sw: 1.6 }));
    b.push(text(225, 214, '760 mm', { size: 15, weight: 700, color: C.violet, anchor: 'end' }));
    // atmosphere
    [170, 200, 360, 390].forEach((x) => b.push(arrow(x, 250, x, 308, 'blue', { sw: 2.2 })));
    b.push(text(470, 250, 'សម្ពាធបរិយាកាស', { size: 14, color: C.blue, weight: 600 }), text(470, 272, 'សង្កត់លើផ្ទៃបារត', { size: 13, color: C.blue }));
    b.push(text(560, 330, '1 atm = 760 mmHg = 101.3 kPa', { size: 14, weight: 600 }));
    return svg(720, 370, b);
  },

  'boyle-piston': () => {
    const b = [];
    b.push(cylinder(80, 60, 180, 220, 70));
    scatter(12, 95, 90, 150, 175, 30, 41).forEach(([x, y]) => b.push(circle(x, y, 7, C.cyanL, C.cyan, 1.2)));
    b.push(panelLabel(170, 310, '(ក) មាឌ V, សម្ពាធ P'));
    b.push(arrow(320, 170, 380, 170, 'ink'));
    b.push(cylinder(440, 60, 180, 220, 175));
    b.push(arrow(530, 8, 530, 30, 'rose', { sw: 3 }), text(560, 24, 'F', { size: 15, weight: 700, color: C.rose }));
    scatter(12, 455, 188, 150, 82, 22, 43).forEach(([x, y]) => b.push(circle(x, y, 7, C.cyanL, C.cyan, 1.2)));
    b.push(panelLabel(530, 310, '(ខ) មាឌ V/2, សម្ពាធ 2P'));
    b.push(text(360, 350, 'T និង n ថេរ៖ P × V = ថេរ — មាឌថយ ទង្គិចលើជញ្ជាំងញឹកញាប់ជាង', { size: 14, color: C.violet }));
    return svg(720, 370, b);
  },

  'gay-lussac-flask': () => {
    const b = [];
    const set = (cx, bath, top, label, sub) => {
      if (bath) b.push(beaker(cx - 85, 140, 170, 140, bath, 0.6));
      b.push(flask(cx, 70, 190, 120, null));
      const y = 70;
      const d = top === 'flat' ? `M${cx - 14},${y} L${cx + 14},${y}` : top === 'up' ? `M${cx - 14},${y} Q${cx},${y - 30} ${cx + 14},${y}` : `M${cx - 14},${y} Q${cx},${y + 24} ${cx + 14},${y}`;
      b.push(path(d, { stroke: C.rose, sw: 3 }));
      b.push(panelLabel(cx, 315, label), text(cx, 338, sub, { size: 13, color: C.mute }));
    };
    set(120, null, 'flat', '(ក) សីតុណ្ហភាពបន្ទប់', 'ស្បែករាប');
    set(360, '#fecaca', 'up', '(ខ) ទឹកក្ដៅ', 'P កើន → ស្បែកប៉ោង');
    set(600, '#dbeafe', 'down', '(គ) ទឹកកក', 'P ថយ → ស្បែកផត');
    [[540, 230], [575, 245], [620, 236], [650, 250]].forEach(([x, y]) => b.push(rect(x, y, 16, 16, { fill: '#ffffff', stroke: '#93c5fd', rx: 3 })));
    b.push(text(360, 30, 'មាឌថេរ៖ P / T = ថេរ (T គិតជា K)', { size: 15, weight: 600, color: C.violet }));
    return svg(720, 350, b);
  },

  'avogadro-balloons': () => {
    const b = [];
    const balloon = (cx, col, label, mol) => {
      b.push(`<ellipse cx="${cx}" cy="130" rx="85" ry="100" fill="${col}" stroke="${C.line}" stroke-width="1.5" opacity="0.9"/>`);
      b.push(poly([[cx - 8, 236], [cx + 8, 236], [cx, 228]], { fill: col }));
      b.push(path(`M${cx},236 C${cx - 10},260 ${cx + 10},270 ${cx},290`, { sw: 1.2 }));
      scatter(6, cx - 50, 70, 100, 110, 38, cx).forEach(([x, y], i) => b.push(mol(x, y, i * 35)));
      b.push(text(cx, 318, label, { size: 17, weight: 700 }));
    };
    balloon(130, '#dbeafe', 'N₂', (x, y, a) => N2(x, y, a));
    balloon(360, '#fee2e2', 'O₂', (x, y, a) => O2(x, y, a));
    balloon(590, '#e2e8f0', 'CO₂', (x, y) => CO2(x, y));
    b.push(text(360, 350, 'V, T, P ដូចគ្នា → ចំនួនម៉ូលេគុលស្មើគ្នា (ម៉ាសខុសគ្នា)', { size: 14, weight: 600, color: C.violet }));
    return svg(720, 370, b);
  },

  'water-electrolysis': () => {
    const b = [];
    b.push(beaker(150, 170, 420, 170, C.water, 0.85));
    const tube = (cx, gasTop, label, sign) => {
      b.push(path(`M${cx - 26},330 L${cx - 26},70 A26,26 0 0 1 ${cx + 26},70 L${cx + 26},330`, { fill: C.water, stroke: C.glass, sw: 2.2 }));
      b.push(`<path d="M${cx - 24},${gasTop} L${cx + 24},${gasTop} L${cx + 24},70 A24,24 0 0 0 ${cx - 24},70 Z" fill="#ffffff"/>`);
      b.push(rect(cx - 5, 260, 10, 70, { fill: '#6b7280', stroke: C.line, sw: 1 }));
      b.push(bubbles([[cx - 6, 250], [cx + 5, 230], [cx - 3, 210]], 3));
      b.push(text(cx, 110, label, { size: 18, weight: 700 }));
      b.push(text(cx, 372, sign, { size: 14 }));
    };
    tube(270, 230, 'H₂', 'កាតូត (−)');
    tube(450, 137, 'O₂', 'អាណូត (+)');
    b.push(text(360, 24, 'មាឌ H₂ : O₂ = 2 : 1', { size: 16, weight: 700, color: C.violet }));
    b.push(text(600, 200, '2H₂O(l) → 2H₂(g) + O₂(g)', { size: 14, weight: 600, anchor: 'start' }));
    b.push(line(300, 137, 420, 137, { stroke: C.mute, dash: '3 3', sw: 1 }));
    return svg(820, 390, b);
  },

  'diffusion-tube': () => {
    const b = [];
    const x0 = 100;
    const x1 = 620;
    b.push(rect(x0 - 20, 110, x1 - x0 + 40, 40, { fill: '#f8fafc', stroke: C.glass, sw: 2.2, rx: 18 }));
    b.push(circle(x0, 130, 16, '#ffffff', '#cbd5e1', 1), circle(x1, 130, 16, '#ffffff', '#cbd5e1', 1));
    b.push(text(x0, 90, 'NH₃ (17 g/mol)', { size: 14, weight: 700, color: C.emerald }));
    b.push(text(x1, 90, 'HCl (36.5 g/mol)', { size: 14, weight: 700, color: C.cyan }));
    b.push(text(x0, 185, 'កប្បាសជ្រលក់', { size: 12, color: C.mute }), text(x1, 185, 'កប្បាសជ្រលក់', { size: 12, color: C.mute }));
    const L = x1 - x0;
    const xr = x0 + (L * 1.465) / 2.465;
    b.push(rect(xr - 8, 112, 16, 36, { fill: '#e5e7eb', stroke: '#9ca3af', rx: 4 }));
    b.push(text(xr, 210, 'NH₄Cl (ផ្សែងស)', { size: 14, weight: 700 }), line(xr, 150, xr, 195, { stroke: C.mute, sw: 1 }));
    b.push(arrow(xr, 250, x0 + 4, 250, 'emerald', { both: true }), arrow(xr, 250, x1 - 4, 250, 'cyan', { both: true }));
    b.push(text((x0 + xr) / 2, 240, 'ចម្ងាយ NH₃ ធ្វើដំណើរ', { size: 13, color: C.emerald }));
    b.push(text((xr + x1) / 2, 240, 'ចម្ងាយ HCl', { size: 13, color: C.cyan }));
    b.push(text(360, 290, 'ល្បឿន NH₃ / ល្បឿន HCl = √(36.5 / 17) ≈ 1.47', { size: 15, weight: 600, color: C.violet }));
    return svg(720, 310, b);
  },
};
