// Chapter 1 (thermodynamics) diagrams.
import {
  C, P, svg, text, circle, rect, line, path, poly, arrow, curveArrow, scatter, panelLabel,
  cylinder, box, particle,
} from './lib.mjs';

/** Cylinder head with valves and spark plug/injector, used by the engine figures. */
function engineCylinder(x, y, w, h, pistonY, o = {}) {
  const { gas = P.gas, inlet = 'closed', outlet = 'closed', top = 'plug', flame = false, arrowDir } = o;
  const b = [];
  b.push(rect(x, y, w, Math.max(0, pistonY - 26 - y), { fill: gas, stroke: 'none' }));
  if (flame) b.push(circle(x + w / 2, y + 30, 22, '#fdba74', 'none', 0), circle(x + w / 2, y + 30, 12, '#fde047', 'none', 0));
  b.push(path(`M${x},${y} L${x},${y + h} M${x + w},${y} L${x + w},${y + h}`, { stroke: C.line, sw: 3 }));
  b.push(line(x - 10, y, x + 18, y, { stroke: C.line, sw: 3 }), line(x + w - 18, y, x + w + 10, y, { stroke: C.line, sw: 3 }));
  // valves
  const valve = (cx, open) => {
    const dy = open ? 10 : 0;
    return [line(cx, y - 26, cx, y + dy, { stroke: C.line, sw: 2.5 }), rect(cx - 12, y - 4 + dy, 24, 6, { fill: P.steelD, stroke: C.line, sw: 1 })];
  };
  b.push(valve(x + 22, inlet === 'open'), valve(x + w - 22, outlet === 'open'));
  b.push(line(x + 34, y, x + w - 34, y, { stroke: C.line, sw: 3 }));
  if (top === 'plug') {
    b.push(rect(x + w / 2 - 5, y - 26, 10, 22, { fill: '#e2e8f0', stroke: C.line, sw: 1.5 }));
    b.push(line(x + w / 2, y - 4, x + w / 2, y + 4, { stroke: C.line, sw: 2 }));
  } else if (top === 'injector') {
    b.push(poly([[x + w / 2 - 7, y - 28], [x + w / 2 + 7, y - 28], [x + w / 2 + 3, y + 2], [x + w / 2 - 3, y + 2]], { fill: '#e2e8f0', stroke: C.line, sw: 1.5 }));
  }
  // piston + rod + crank
  b.push(rect(x + 3, pistonY - 26, w - 6, 26, { fill: P.steel, stroke: C.line, sw: 1.5 }));
  const cx = x + w / 2;
  const cy = y + h + 52;
  b.push(circle(cx, cy, 30, 'none', C.mute, 1.5));
  const ang = Math.asin(Math.max(-1, Math.min(1, (pistonY - (y + h - 40)) / 30)));
  const px = cx + 30 * Math.cos(ang);
  const py = cy - 30 * Math.sin(ang) * -1;
  b.push(line(cx, pistonY - 10, px, py, { stroke: C.line, sw: 4 }), line(cx, cy, px, py, { stroke: C.line, sw: 3 }), circle(cx, cy, 4, C.line, C.line));
  if (arrowDir) b.push(arrow(x + w + 22, pistonY + (arrowDir === 'down' ? -20 : 20), x + w + 22, pistonY + (arrowDir === 'down' ? 20 : -20), 'rose'));
  return b;
}

export const FIGS1 = {
  'kinetic-cube': () => {
    const b = [];
    const [x, y, s, d] = [200, 90, 220, 80];
    b.push(poly([[x, y], [x + s, y], [x + s + d, y - d * 0.6], [x + d, y - d * 0.6]], { fill: '#f8fafc', stroke: C.line }));
    b.push(rect(x, y, s, s, { fill: 'none', stroke: C.line, sw: 1.6 }));
    b.push(poly([[x + s, y], [x + s + d, y - d * 0.6], [x + s + d, y + s - d * 0.6], [x + s, y + s]], { fill: '#eef2ff', stroke: C.line }));
    b.push(path(`M${x},${y + s} L${x + d},${y + s - d * 0.6} L${x + d},${y - d * 0.6} M${x + d},${y + s - d * 0.6} L${x + s + d},${y + s - d * 0.6}`, { stroke: C.mute, dash: '5 4' }));
    // molecule path
    const my = y + s / 2;
    b.push(particle(x + 70, my, 9, C.violet));
    b.push(arrow(x + 82, my, x + 150, my, 'violet'));
    b.push(text(x + 115, my - 12, 'v₁', { size: 15, color: C.violet, italic: true }));
    b.push(arrow(x + s - 8, my + 22, x + 120, my + 22, 'rose'));
    b.push(text(x + 165, my + 42, '−v₁ (ក្រោយទង្គិច)', { size: 13, color: C.rose }));
    b.push(text(x + 70, my - 16, 'm₀', { size: 14, italic: true }));
    // labels
    b.push(text(x - 30, my + 5, 'ផ្ទៃ Y', { size: 14 }), text(x + s + d + 40, my - 20, 'ផ្ទៃ X', { size: 14 }));
    b.push(arrow(x + s + d + 10, my - 30, x + s + 10, my - 10, 'mute'));
    b.push(line(x, y + s + 20, x + s, y + s + 20, { stroke: C.mute }), text(x + s / 2, y + s + 40, 'L', { size: 15, italic: true }));
    // axes
    b.push(arrow(x - 60, y + s + 60, x + s + 120, y + s + 60, 'ink'), text(x + s + 130, y + s + 65, 'x', { size: 15, italic: true }));
    return svg(700, 420, b);
  },

  'thermo-system': () => {
    const b = [];
    const panel = (x0, label, title, filler) => {
      b.push(panelLabel(x0 + 110, 30, label));
      b.push(path(`M${x0 + 40},60 L${x0 + 40},270 L${x0 + 180},270 L${x0 + 180},60`, { stroke: C.line, sw: 3 }));
      b.push(filler());
      b.push(rect(x0 + 43, 120, 134, 14, { fill: P.steelD, stroke: C.line, sw: 1.5 }));
      b.push(text(x0 + 205, 132, 'P', { size: 15, weight: 700 }), arrow(x0 + 200, 127, x0 + 180, 127, 'ink'));
      b.push(text(x0 + 110, 205, 'C', { size: 16, weight: 700, color: C.mute }));
      b.push(text(x0 + 110, 300, title, { size: 14 }));
    };
    panel(40, '(ក)', 'ប្រព័ន្ធ៖ ឧស្ម័ន G', () => [rect(83, 134, 134, 133, { fill: P.gas, stroke: 'none' }), ...scatter(18, 95, 145, 110, 110, 18, 3).map(([px, py]) => circle(px, py, 4, C.cyan, 'none', 0))]);
    panel(330, '(ខ)', 'ប្រព័ន្ធ៖ ល្បាយទឹកកក-ទឹក', () => [
      rect(373, 134, 134, 133, { fill: C.water, stroke: 'none' }),
      ...[[400, 170], [450, 200], [420, 235], [475, 160]].map(([px, py]) => rect(px, py, 22, 18, { fill: '#f0f9ff', stroke: C.cyan, rx: 3 })),
    ]);
    b.push(text(350, 340, 'អ្វីៗដែលនៅជុំវិញប្រព័ន្ធ (ស៊ីឡាំង C ពីស្តុង P ខ្យល់…) = មជ្ឈដ្ឋានក្រៅ', { size: 14, color: C.mute }));
    return svg(700, 360, b);
  },

  'piston-work': () => {
    const b = [];
    const [x, y, h] = [80, 90, 140];
    b.push(rect(x, y, 300, h, { fill: P.gas, stroke: 'none' }));
    b.push(path(`M${x + 520},${y} L${x},${y} L${x},${y + h} L${x + 520},${y + h}`, { stroke: C.line, sw: 3 }));
    b.push(scatter(16, x + 15, y + 15, 270, h - 30, 22, 5).map(([px, py]) => circle(px, py, 4, C.cyan, 'none', 0)));
    b.push(rect(x + 300, y + 3, 20, h - 6, { fill: P.steelD, stroke: C.line, sw: 1.5 }));
    b.push(rect(x + 440, y + 3, 20, h - 6, { fill: 'none', stroke: C.mute, dash: '5 4' }));
    b.push(arrow(x + 330, y + h / 2, x + 420, y + h / 2, 'rose'));
    b.push(text(x + 375, y + h / 2 - 12, 'F = PA', { size: 16, color: C.rose, weight: 600 }));
    b.push(text(x + 150, y + h / 2, 'ឧស្ម័ន (P)', { size: 15 }));
    b.push(text(x + 310, y - 10, 'A', { size: 15, italic: true }));
    // positions
    b.push(line(x, y + h + 30, x + 310, y + h + 30, { stroke: C.ink }), line(x + 310, y + h + 22, x + 310, y + h + 38, { stroke: C.ink }));
    b.push(text(x + 155, y + h + 25, 'xᵢ', { size: 15, italic: true }));
    b.push(line(x, y + h + 62, x + 450, y + h + 62, { stroke: C.ink }), line(x + 450, y + h + 54, x + 450, y + h + 70, { stroke: C.ink }));
    b.push(text(x + 225, y + h + 57, 'x_f', { size: 15, italic: true }));
    b.push(text(x + 380, y + h + 100, 'Δx = x_f − xᵢ  ⇒  W = FΔx = PΔV', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 360, b);
  },

  'first-law-signs': () => {
    const b = [];
    b.push(rect(250, 110, 200, 130, { fill: C.violetL, stroke: C.violet, sw: 2.5, rx: 16 }));
    b.push(text(350, 170, 'ប្រព័ន្ធ', { size: 18, weight: 700, color: C.violet }));
    b.push(text(350, 196, 'ΔU = Q − W', { size: 16, color: C.violet }));
    b.push(arrow(80, 140, 240, 140, 'rose', { sw: 3 }), text(150, 128, 'Q > 0 (ស្រូប)', { size: 14, color: C.rose }));
    b.push(arrow(240, 210, 80, 210, 'cyan', { sw: 3 }), text(150, 236, 'Q < 0 (បញ្ចេញ)', { size: 14, color: C.cyan }));
    b.push(arrow(460, 140, 620, 140, 'emerald', { sw: 3 }), text(545, 128, 'W > 0', { size: 14, color: C.emerald }));
    b.push(text(545, 162, 'ប្រព័ន្ធបំពេញកម្មន្ត', { size: 13, color: C.emerald }));
    b.push(arrow(620, 210, 460, 210, 'amber', { sw: 3 }), text(545, 236, 'W < 0', { size: 14, color: C.amber }));
    b.push(text(545, 258, 'កម្មន្តធ្វើលើប្រព័ន្ធ', { size: 13, color: C.amber }));
    b.push(text(350, 50, 'វិធានសញ្ញានៃច្បាប់ទី១ទែម៉ូឌីណាមិច', { size: 17, weight: 700 }));
    b.push(text(350, 305, 'មជ្ឈដ្ឋានក្រៅ', { size: 14, color: C.mute }));
    return svg(700, 330, b);
  },

  'state-paths': () => {
    const b = [];
    b.push(circle(120, 170, 50, C.violetL, C.violet, 2), text(120, 176, 'ភាពដើម', { size: 15, weight: 600 }));
    b.push(circle(580, 170, 50, C.emeraldL, C.emerald, 2), text(580, 176, 'ភាពស្រេច', { size: 15, weight: 600 }));
    b.push(curveArrow(160, 140, 350, 30, 535, 140, 'rose'));
    b.push(text(350, 70, 'បំលែង I (Q₁, W₁)', { size: 14, color: C.rose }));
    b.push(arrow(172, 170, 526, 170, 'blue'), text(350, 162, 'បំលែង II (Q₂, W₂)', { size: 14, color: C.blue }));
    b.push(path('M160,200 C220,260 260,210 300,250 S380,210 420,260 S500,230 540,200', { stroke: C.amber, sw: 2 }));
    b.push(arrow(530, 208, 540, 200, 'amber'));
    b.push(text(350, 285, 'បំលែង III (Q₃, W₃)', { size: 14, color: C.amber }));
    b.push(text(350, 325, 'ΔU = Q₁ − W₁ = Q₂ − W₂ = Q₃ − W₃', { size: 16, weight: 700, color: C.violet }));
    return svg(700, 345, b);
  },

  'heat-engine-flow': () => {
    const b = [];
    b.push(box(230, 30, 240, 60, 'ធុងក្ដៅ Tₕ', { fill: P.hot, stroke: C.rose, color: C.rose }));
    b.push(box(230, 270, 240, 60, 'ធុងត្រជាក់ T_c', { fill: P.cold, stroke: C.blue, color: C.blue }));
    b.push(circle(350, 180, 46, C.violetL, C.violet, 2.5), text(350, 186, 'ម៉ាស៊ីន', { size: 15, weight: 700, color: C.violet }));
    b.push(arrow(350, 92, 350, 132, 'rose', { sw: 6 }), text(385, 118, 'Qₕ', { size: 16, weight: 700, color: C.rose }));
    b.push(arrow(350, 228, 350, 266, 'blue', { sw: 4 }), text(385, 252, 'Q_c', { size: 16, weight: 700, color: C.blue }));
    b.push(arrow(398, 180, 540, 180, 'emerald', { sw: 4 }), text(560, 176, 'W', { size: 18, weight: 700, color: C.emerald }));
    b.push(text(575, 200, '= Qₕ − Q_c', { size: 14, color: C.emerald }));
    b.push(text(150, 186, 'e = W/Qₕ', { size: 16, color: C.violet }));
    return svg(700, 350, b);
  },

  'carnot-steps': () => {
    const b = [];
    const steps = [
      ['(ក)', 'ធុងក្ដៅ Tₕ', P.hot, C.rose, 150, 'up', 'រីកអ៊ីសូទែម'],
      ['(ខ)', 'ទ្រនាប់អ៊ីសូឡង់', '#e5e7eb', C.mute, 115, 'up', 'រីកអាដ្យាបាទិច'],
      ['(គ)', 'ធុងត្រជាក់ T_c', P.cold, C.blue, 150, 'down', 'បង្ហាប់អ៊ីសូទែម'],
      ['(ឃ)', 'ទ្រនាប់អ៊ីសូឡង់', '#e5e7eb', C.mute, 185, 'down', 'បង្ហាប់អាដ្យាបាទិច'],
    ];
    steps.forEach(([lab, base, fill, col, py, dir, cap], i) => {
      const x = 30 + i * 172;
      b.push(panelLabel(x + 60, 30, lab));
      b.push(cylinder(x + 20, 60, 80, 190, py, { gas: P.gas }));
      b.push(line(x + 60, py - 12, x + 60, py - 60, { stroke: C.line, sw: 3 }));
      b.push(arrow(x + 118, py + (dir === 'up' ? 10 : -30), x + 118, py + (dir === 'up' ? -30 : 10), dir === 'up' ? 'emerald' : 'amber'));
      b.push(rect(x, 252, 120, 26, { fill, stroke: col, sw: 1.5, rx: 4 }));
      b.push(text(x + 60, 270, base, { size: 12, color: col, weight: 600 }));
      b.push(text(x + 60, 302, cap, { size: 13 }));
    });
    return svg(720, 320, b);
  },

  'four-stroke-engine': () => {
    const b = [];
    b.push(engineCylinder(250, 90, 150, 170, 190, { top: 'plug' }));
    const lab = (x, y, s, tx, ty) => [line(x, y, tx, ty, { stroke: C.mute, sw: 1 }), text(tx + (tx < x ? -6 : 6), ty + 5, s, { size: 14, anchor: tx < x ? 'end' : 'start' })];
    b.push(lab(325, 66, 'ប៊ូស៊ី', 470, 40));
    b.push(lab(272, 70, 'ស៊ូប៉ាបស្រូប', 140, 50));
    b.push(lab(378, 70, 'ស៊ូប៉ាបបញ្ចេញ', 500, 80));
    b.push(lab(255, 140, 'ស៊ីឡាំង', 140, 140));
    b.push(lab(300, 178, 'ពីស្តុង', 140, 200));
    b.push(lab(325, 250, 'ប្រែល', 140, 262));
    b.push(lab(355, 312, 'ភ្លៅម៉ូទ័រ (វីឡាប្រែកាំង)', 470, 330));
    b.push(text(150, 92, 'ល្បាយសាំង-ខ្យល់ →', { size: 13, color: C.cyan, anchor: 'end' }));
    b.push(text(560, 120, '→ ឧស្ម័នឆេះ', { size: 13, color: C.mute }));
    return svg(700, 360, b);
  },

  'four-strokes': () => {
    const b = [];
    const conf = [
      ['(ក) ស្រូប', 200, { inlet: 'open', arrowDir: 'down' }],
      ['(ខ) បណ្ណែន', 120, { arrowDir: 'up', gas: '#bae6fd' }],
      ['(គ) បន្ទុះ-បន្ធូរ', 150, { arrowDir: 'down', flame: true, gas: '#fed7aa' }],
      ['(ឃ) បញ្ចេញ', 130, { outlet: 'open', arrowDir: 'up', gas: '#e5e7eb' }],
    ];
    conf.forEach(([lab, py, o], i) => {
      const x = 30 + i * 172;
      b.push(engineCylinder(x + 20, 60, 100, 170, py, o));
      b.push(text(x + 70, 330, lab, { size: 14, weight: 600 }));
    });
    return svg(720, 350, b);
  },

  'engine-efficiency-chain': () => {
    const b = [];
    b.push(box(20, 120, 130, 60, 'Qₕ', { fill: P.hot, stroke: C.rose, color: C.rose, sub: 'កម្ដៅពីចំហេះ' }));
    b.push(arrow(152, 150, 222, 150, 'ink', { sw: 3 }));
    b.push(circle(270, 150, 44, C.violetL, C.violet, 2), text(270, 146, 'ស៊ីឡាំង', { size: 13, weight: 600 }), text(270, 166, 'e_C', { size: 14, color: C.violet }));
    b.push(arrow(270, 196, 270, 270, 'blue', { sw: 3 }), text(270, 292, 'Q_c (កម្ដៅបាត់បង់)', { size: 13, color: C.blue }));
    b.push(arrow(316, 150, 386, 150, 'ink', { sw: 3 }), text(350, 136, 'W_M', { size: 15, weight: 700 }));
    b.push(circle(434, 150, 44, C.amberL, C.amber, 2), text(434, 146, 'គ្រឿងបញ្ជូន', { size: 12, weight: 600 }), text(434, 166, 'e_M', { size: 14, color: C.amber }));
    b.push(arrow(434, 196, 434, 270, 'mute', { sw: 2.5 }), text(434, 292, 'កកិត', { size: 13, color: C.mute }));
    b.push(arrow(480, 150, 560, 150, 'emerald', { sw: 3 }));
    b.push(box(562, 120, 120, 60, 'W_u', { fill: C.emeraldL, stroke: C.emerald, color: C.emerald, sub: 'កម្មន្តបានការ' }));
    b.push(text(350, 40, 'e = W_u / Qₕ = e_C × e_M', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 320, b);
  },

  'two-stroke-engine': () => {
    const b = [];
    const panel = (x0, py, title, sub, intakeOpen) => {
      b.push(rect(x0 + 60, 60, 120, py - 60, { fill: '#fed7aa', stroke: 'none' }));
      b.push(path(`M${x0 + 60},60 L${x0 + 60},300 M${x0 + 180},60 L${x0 + 180},300 M${x0 + 60},60 L${x0 + 180},60`, { stroke: C.line, sw: 3 }));
      b.push(rect(x0 + 108, 44, 24, 16, { fill: '#e2e8f0', stroke: C.line, sw: 1.5 }));
      // ports
      b.push(rect(x0 + 20, 200, 40, 22, { fill: intakeOpen ? C.cyanL : '#e5e7eb', stroke: C.line, sw: 1.5 }));
      b.push(rect(x0 + 180, 180, 46, 22, { fill: intakeOpen ? '#e5e7eb' : '#e2e8f0', stroke: C.line, sw: 1.5 }));
      b.push(rect(x0 + 63, py, 114, 50, { fill: P.steel, stroke: C.line, sw: 1.5 }));
      b.push(line(x0 + 120, py + 50, x0 + 120, 330, { stroke: C.line, sw: 4 }));
      b.push(arrow(x0 + 200, py + 40, x0 + 200, py + (intakeOpen ? 80 : 0), intakeOpen ? 'rose' : 'emerald'));
      b.push(text(x0 + 120, 360, title, { size: 14, weight: 600 }), text(x0 + 120, 382, sub, { size: 12, color: C.mute }));
      b.push(text(x0 + 15, 238, 'រន្ធបញ្ចូល', { size: 11, anchor: 'start' }), text(x0 + 232, 196, 'រន្ធបញ្ចេញ', { size: 11, anchor: 'start' }));
    };
    panel(40, 90, 'វគ្គទី១៖ បណ្ណែន និងបន្ទុះ', 'ពីស្តុងឡើង — រន្ធបិទ', false);
    panel(380, 220, 'វគ្គទី២៖ បន្ធូរ ស្រូប និងបញ្ចេញ', 'ពីស្តុងចុះ — រន្ធបើក', true);
    return svg(700, 400, b);
  },

  'diesel-engine': () => {
    const b = [];
    b.push(engineCylinder(250, 90, 150, 170, 170, { top: 'injector', gas: '#bae6fd' }));
    const lab = (x, y, s, tx, ty) => [line(x, y, tx, ty, { stroke: C.mute, sw: 1 }), text(tx + (tx < x ? -6 : 6), ty + 5, s, { size: 14, anchor: tx < x ? 'end' : 'start' })];
    b.push(lab(325, 62, 'បំពង់បាញ់ឥន្ធនៈ (ម៉ាស៊ូត)', 470, 36));
    b.push(lab(272, 70, 'ស៊ូប៉ាបស្រូប (ខ្យល់ចូល)', 150, 50));
    b.push(lab(378, 70, 'ស៊ូប៉ាបបញ្ចេញ', 500, 82));
    b.push(lab(255, 140, 'ស៊ីឡាំង', 140, 140));
    b.push(lab(300, 158, 'ពីស្តុង', 140, 190));
    b.push(text(325, 128, 'ខ្យល់ក្ដៅ ~600 °C', { size: 12, color: C.rose }));
    b.push(text(350, 350, 'គ្មានប៊ូស៊ី — បន្ទុះដោយបណ្ណែន', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 370, b);
  },
};
