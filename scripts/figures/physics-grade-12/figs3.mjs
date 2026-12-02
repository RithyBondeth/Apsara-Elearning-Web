// Chapter 3 (electricity and magnetism) diagrams.
import {
  C, P, svg, text, circle, rect, line, path, poly, arrow, curveArrow, panelLabel,
  wave, plot, magnet, coil, inductor, resistor, cell, capacitor, meter, switchOpen, lamp, diode,
  acSource, outOfPage, intoPage, particle, box,
} from './lib.mjs';

const B = C.blue;

/** Field line loop (ellipse arc) from a bar magnet centred at cx. */
function dipoleLines(cx, cy, half, n = 4, color = B) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    const h = 26 * i;
    const w = half + 22 * i;
    out.push(path(`M${cx + half},${cy} C${cx + w * 1.6},${cy - h * 1.3} ${cx - w * 1.6},${cy - h * 1.3} ${cx - half},${cy}`, { stroke: color, sw: 1.3 }));
    out.push(path(`M${cx + half},${cy} C${cx + w * 1.6},${cy + h * 1.3} ${cx - w * 1.6},${cy + h * 1.3} ${cx - half},${cy}`, { stroke: color, sw: 1.3 }));
  }
  return out;
}

/** Simple U-shaped magnet pole pieces with field arrows between them. */
function uMagnet(x, y, w, h) {
  return [
    path(`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`, { stroke: C.line, sw: 26 }).replace('stroke-linecap="round"', 'stroke-linecap="butt"'),
    rect(x - 13, y, 26, 40, { fill: P.red, stroke: 'none' }),
    rect(x + w - 13, y, 26, 40, { fill: B, stroke: 'none' }),
    text(x, y + 26, 'N', { size: 15, weight: 700, color: '#fff' }),
    text(x + w, y + 26, 'S', { size: 15, weight: 700, color: '#fff' }),
  ];
}

export const FIGS3 = {
  'magnet-interactions': () => {
    const b = [];
    const row = (y, l1, l2, kind) => {
      b.push(magnet(120, y, 140, 34, { left: l1 }), magnet(400, y, 140, 34, { left: l2 }));
      if (kind === 'repel') b.push(arrow(115, y + 17, 70, y + 17, 'rose'), arrow(545, y + 17, 590, y + 17, 'rose'));
      else b.push(arrow(300, y + 17, 340, y + 17, 'emerald'), arrow(360, y + 17, 320, y + 17, 'emerald'));
      b.push(text(640, y + 22, kind === 'repel' ? 'ច្រាន' : 'ទាញ', { size: 15, weight: 700, color: kind === 'repel' ? C.rose : C.emerald, anchor: 'start' }).replace('x="640"', 'x="610"'));
    };
    row(50, 'S', 'N', 'repel');
    row(140, 'N', 'S', 'repel');
    row(230, 'S', 'S', 'attract');
    b.push(text(350, 310, 'ប៉ូលដូចគ្នាច្រានគ្នា — ប៉ូលផ្ទុយគ្នាទាញគ្នា', { size: 15, weight: 600 }));
    return svg(700, 330, b);
  },

  'bar-magnet-field': () => {
    const b = [];
    b.push(panelLabel(170, 28, '(ក)'));
    b.push(dipoleLines(170, 170, 60, 4));
    b.push(line(40, 170, 110, 170, { stroke: B, sw: 1.3 }), line(230, 170, 300, 170, { stroke: B, sw: 1.3 }));
    b.push(magnet(110, 155, 120, 30, { left: 'S' }));
    b.push(arrow(268, 170, 290, 170, 'blue'), arrow(170, 105, 160, 104, 'blue'));
    b.push(panelLabel(520, 28, '(ខ)'));
    b.push(uMagnet(430, 80, 180, 200, 0));
    for (let i = 0; i < 5; i++) b.push(arrow(450, 90 + i * 8 + 6, 590, 90 + i * 8 + 6, 'blue').replace('stroke-width="2"', 'stroke-width="1.2"'));
    b.push(text(520, 320, 'ដែនឯកសណ្ឋានចន្លោះប៉ូល', { size: 14 }));
    b.push(text(170, 320, 'ខ្សែដែនចេញពី N ចូល S', { size: 14 }));
    return svg(700, 340, b);
  },

  'earth-magnetic-field': () => {
    const b = [];
    const [cx, cy, r] = [350, 200, 100];
    b.push(dipoleLines(cx, cy, 0, 0));
    for (let i = 1; i <= 3; i++) {
      const s = r + 30 * i;
      b.push(path(`M${cx},${cy + r} C${cx + s * 1.6},${cy + s * 0.9} ${cx + s * 1.6},${cy - s * 0.9} ${cx},${cy - r}`, { stroke: B, sw: 1.2 }));
      b.push(path(`M${cx},${cy + r} C${cx - s * 1.6},${cy + s * 0.9} ${cx - s * 1.6},${cy - s * 0.9} ${cx},${cy - r}`, { stroke: B, sw: 1.2 }));
    }
    b.push(circle(cx, cy, r, '#bbf7d0', '#15803d', 2));
    b.push(magnet(cx - 14, cy - 60, 28, 120, { left: 'S', vertical: true, size: 14 }));
    b.push(line(cx + 20, cy - 130, cx - 20, cy + 130, { stroke: C.mute, dash: '6 5' }));
    b.push(text(cx + 30, cy - 136, 'ប៉ូលជើងភូមិសាស្ត្រ', { size: 13, anchor: 'start' }));
    b.push(text(cx - 30, cy + 150, 'ប៉ូលត្បូងភូមិសាស្ត្រ', { size: 13, anchor: 'end' }));
    b.push(text(cx + 110, cy - 30, 'S ម៉ាញេទិច (ជិតជើងភូមិសាស្ត្រ)', { size: 13, anchor: 'start', color: B }));
    b.push(arrow(cx + 108, cy - 34, cx + 16, cy - 50, 'blue'));
    return svg(700, 380, b);
  },

  'straight-wire-field': () => {
    const b = [];
    const [cx, cy] = [230, 200];
    [30, 60, 95, 130].forEach((r) => b.push(path(`M${cx - r * 1.4},${cy} A${r * 1.4},${r * 0.45} 0 1 0 ${cx + r * 1.4},${cy} A${r * 1.4},${r * 0.45} 0 1 0 ${cx - r * 1.4},${cy}`, { stroke: B, sw: 1.3, dash: '5 4' })));
    b.push(poly([[cx - 200, cy], [cx + 150, cy - 70], [cx + 220, cy], [cx - 130, cy + 70]], { fill: 'none', stroke: C.mute, sw: 1 }));
    b.push(line(cx, 30, cx, 370, { stroke: P.copper, sw: 5 }), arrow(cx, 120, cx, 70, 'rose', { sw: 3 }), text(cx + 12, 80, 'I', { size: 16, weight: 700, color: C.rose, anchor: 'start' }));
    b.push(arrow(cx + 95 * 1.4 - 10, cy + 20, cx + 95 * 1.4 - 40, cy + 38, 'blue'), text(cx + 140, cy + 60, 'B', { size: 16, weight: 700, color: B }));
    b.push(text(cx + 50, cy - 50, 'M', { size: 14 }), circle(cx + 42, cy - 40, 3, C.ink, C.ink));
    // right hand sketch
    const hx = 540;
    b.push(rect(hx - 34, 150, 68, 90, { fill: '#fde7d4', stroke: C.line, rx: 22 }));
    b.push(line(hx, 60, hx, 340, { stroke: P.copper, sw: 4 }));
    b.push(poly([[hx - 12, 150], [hx + 12, 150], [hx + 8, 90], [hx - 8, 90]], { fill: '#fde7d4', stroke: C.line }));
    b.push(arrow(hx, 80, hx, 50, 'rose'), text(hx + 16, 60, 'I (មេដៃ)', { size: 13, color: C.rose, anchor: 'start' }));
    b.push(curveArrow(hx + 50, 200, hx + 70, 240, hx + 20, 260, 'blue'));
    b.push(text(hx, 290, 'ម្រាមដៃ = ទិសដៅ B', { size: 13, color: B }));
    b.push(text(hx, 370, 'វិធានដៃស្ដាំ', { size: 15, weight: 700 }));
    return svg(700, 390, b);
  },

  'circular-loop-field': () => {
    const b = [];
    const [cx, cy] = [350, 190];
    b.push(path(`M${cx},${cy - 110} A28,110 0 1 0 ${cx},${cy + 110} A28,110 0 1 0 ${cx},${cy - 110}`, { stroke: P.copper, sw: 5 }));
    b.push(line(100, cy, 600, cy, { stroke: B, sw: 1.8 }), arrow(560, cy, 610, cy, 'blue'));
    [28, 52, 78].forEach((r) => {
      b.push(path(`M${cx - r},${cy - 110} A${r},${r * 0.8} 0 1 0 ${cx + r},${cy - 110} A${r},${r * 0.8} 0 1 0 ${cx - r},${cy - 110}`, { stroke: B, sw: 1.2, dash: '4 3' }));
      b.push(path(`M${cx - r},${cy + 110} A${r},${r * 0.8} 0 1 0 ${cx + r},${cy + 110} A${r},${r * 0.8} 0 1 0 ${cx - r},${cy + 110}`, { stroke: B, sw: 1.2, dash: '4 3' }));
    });
    b.push(arrow(cx - 30, cy + 108, cx - 10, cy + 112, 'rose', { sw: 3 }), text(cx - 50, cy + 130, 'I', { size: 16, weight: 700, color: C.rose }));
    b.push(text(cx + 14, cy - 8, 'O', { size: 15, weight: 700, anchor: 'start' }), text(600, cy - 12, 'B', { size: 16, weight: 700, color: B }));
    b.push(text(150, 360, 'B = Nμ₀I / 2R (ត្រង់ផ្ចិត)', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 380, b);
  },

  'solenoid-field': () => {
    const b = [];
    const [x0, x1, cy, r] = [200, 500, 180, 50];
    for (let i = 0; i < 5; i++) b.push(line(x0 + 10, cy - 30 + i * 15, x1 - 10, cy - 30 + i * 15, { stroke: B, sw: 1.4 }));
    b.push(arrow(x1 - 40, cy, x1 - 5, cy, 'blue'));
    [1, 2].forEach((i) => {
      const s = 30 + i * 35;
      b.push(path(`M${x1},${cy - 20} C${x1 + 120},${cy - s - 60} ${x0 - 120},${cy - s - 60} ${x0},${cy - 20}`, { stroke: B, sw: 1.2 }));
      b.push(path(`M${x1},${cy + 20} C${x1 + 120},${cy + s + 60} ${x0 - 120},${cy + s + 60} ${x0},${cy + 20}`, { stroke: B, sw: 1.2 }));
    });
    b.push(coil(x0, x1, cy, r, 12));
    b.push(text(x1 + 30, cy + 5, 'N', { size: 18, weight: 700, color: P.red, anchor: 'start' }), text(x0 - 30, cy + 5, 'S', { size: 18, weight: 700, color: B, anchor: 'end' }));
    b.push(line(x0, cy + r, x0 - 20, 330, { stroke: P.copper, sw: 2 }), line(x1, cy + r, x1 + 20, 330, { stroke: P.copper, sw: 2 }));
    b.push(arrow(x0 - 18, 300, x0 - 14, 270, 'rose'), text(x0 - 30, 320, 'I', { size: 15, weight: 700, color: C.rose }));
    b.push(text(350, 355, 'ខាងក្នុង៖ B = μ₀(N/L)I — ដែនឯកសណ្ឋាន', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 375, b);
  },

  'laplace-force': () => {
    const b = [];
    const panel = (x0, up, lab) => {
      b.push(uMagnet(x0 + 40, 150, 180, 140, 0));
      for (let i = 0; i < 3; i++) b.push(arrow(x0 + 56, 158 + i * 12, x0 + 204, 158 + i * 12, 'blue').replace('stroke-width="2"', 'stroke-width="1.1"'));
      b.push(text(x0 + 130, 146, 'B (N → S)', { size: 13, color: B }));
      b.push(circle(x0 + 130, 214, 13, P.copperL, P.copper, 2.5));
      b.push(up ? outOfPage(x0 + 130, 214, 7, C.rose) : intoPage(x0 + 130, 214, 6, C.rose));
      b.push(text(x0 + 152, 220, up ? 'I (ចេញ)' : 'I (ចូល)', { size: 13, color: C.rose, anchor: 'start' }));
      b.push(up ? arrow(x0 + 130, 198, x0 + 130, 100, 'emerald', { sw: 3 }) : arrow(x0 + 130, 230, x0 + 130, 285, 'emerald', { sw: 3 }));
      b.push(text(x0 + 112, up ? 110 : 280, 'F', { size: 18, weight: 700, color: C.emerald, anchor: 'end' }));
      b.push(text(x0 + 130, 335, lab, { size: 14 }));
    };
    panel(20, false, 'កម្លាំងចុះក្រោម');
    panel(360, true, 'ប្ដូរទិសចរន្ត → កម្លាំងឡើងលើ');
    b.push(text(350, 50, 'F = BIℓ sinθ', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 355, b);
  },

  'parallel-wires': () => {
    const b = [];
    const pair = (x0, same, lab) => {
      b.push(line(x0 + 60, 50, x0 + 60, 290, { stroke: P.copper, sw: 5 }), line(x0 + 200, 50, x0 + 200, 290, { stroke: P.copper, sw: 5 }));
      b.push(arrow(x0 + 45, 200, x0 + 45, 150, 'rose'), text(x0 + 35, 175, 'I₁', { size: 14, color: C.rose, anchor: 'end' }));
      b.push(same ? arrow(x0 + 215, 200, x0 + 215, 150, 'rose') : arrow(x0 + 215, 150, x0 + 215, 200, 'rose'));
      b.push(text(x0 + 225, 175, 'I₂', { size: 14, color: C.rose, anchor: 'start' }));
      if (same) b.push(arrow(x0 + 70, 120, x0 + 110, 120, 'emerald', { sw: 3 }), arrow(x0 + 190, 120, x0 + 150, 120, 'emerald', { sw: 3 }));
      else b.push(arrow(x0 + 50, 120, x0 + 10, 120, 'amber', { sw: 3 }), arrow(x0 + 210, 120, x0 + 250, 120, 'amber', { sw: 3 }));
      b.push(text(x0 + 130, 330, lab, { size: 15, weight: 600, color: same ? C.emerald : C.amber }));
    };
    pair(40, true, 'ទិសដៅដូចគ្នា → ទាញ');
    pair(380, false, 'ទិសដៅផ្ទុយគ្នា → ច្រាន');
    return svg(700, 350, b);
  },

  'coil-torque': () => {
    const b = [];
    for (let i = 0; i < 6; i++) b.push(arrow(60, 60 + i * 50, 640, 60 + i * 50, 'blue').replace('stroke-width="2"', 'stroke-width="1"'));
    b.push(text(650, 40, 'B', { size: 16, weight: 700, color: B }));
    const A = [240, 110], Bp = [460, 80], Cp = [460, 270], D = [240, 300];
    b.push(poly([A, Bp, Cp, D], { fill: 'none', stroke: P.copper, sw: 4 }));
    [['A', A, -14, -8], ['B', Bp, 10, -8], ['C', Cp, 10, 14], ['D', D, -14, 14]].forEach(([s, [x, y], dx, dy]) => b.push(text(x + dx, y + dy, s, { size: 15, weight: 700 })));
    b.push(arrow(240, 200, 180, 200, 'emerald', { sw: 3 }), text(170, 190, 'F₁', { size: 15, weight: 700, color: C.emerald, anchor: 'end' }));
    b.push(arrow(460, 175, 520, 175, 'emerald', { sw: 3 }), text(530, 165, 'F₂', { size: 15, weight: 700, color: C.emerald, anchor: 'start' }));
    b.push(arrow(240, 260, 240, 230, 'rose'), text(225, 250, 'I', { size: 14, color: C.rose, anchor: 'end' }));
    b.push(line(350, 40, 350, 340, { stroke: C.mute, dash: '6 5' }), curveArrow(300, 330, 350, 350, 400, 330, 'violet'));
    b.push(text(350, 375, 'គូកម្លាំង F₁, F₂ បង្វិលស៊ុម', { size: 14, weight: 600, color: C.violet }));
    return svg(700, 390, b);
  },

  'electron-beam-tube': () => {
    const b = [];
    b.push(circle(350, 200, 150, '#eef2ff', C.glass, 3));
    b.push(path('M500,200 L620,200', { stroke: C.glass, sw: 18 }), rect(585, 185, 70, 30, { fill: '#334155', stroke: C.line, rx: 4 }), text(620, 205, 'កាណុង', { size: 12, color: '#fff' }));
    b.push(circle(350, 200, 95, 'none', '#3b82f6', 3).replace('/>', ' opacity="0.8"/>'));
    b.push(arrow(445, 200, 448, 180, 'blue'));
    b.push(outOfPage(350, 200, 10));
    b.push(text(350, 235, 'B (ចេញពីទំព័រ)', { size: 13, color: B }));
    b.push(path('M190,60 A40,150 0 0 0 190,340', { stroke: P.copper, sw: 6 }), path('M510,60 A40,150 0 0 1 510,340', { stroke: P.copper, sw: 6 }));
    b.push(text(170, 40, 'បូប៊ីនហ៊ីមហ៊ុល', { size: 13 }));
    b.push(text(350, 380, 'គន្លងអេឡិចត្រុង = រង្វង់ (ពន្លឺខៀវពីចំហាយបារត)', { size: 14 }));
    return svg(700, 395, b);
  },

  'lorentz-right-hand': () => {
    const b = [];
    const O = [220, 230];
    b.push(arrow(O[0], O[1], O[0] + 200, O[1], 'violet', { sw: 3 }), text(O[0] + 210, O[1] + 6, 'v', { size: 18, weight: 700, color: C.violet, anchor: 'start' }));
    b.push(arrow(O[0], O[1], O[0] + 130, O[1] - 110, 'blue', { sw: 3 }), text(O[0] + 140, O[1] - 116, 'B', { size: 18, weight: 700, color: B, anchor: 'start' }));
    b.push(arrow(O[0], O[1], O[0], O[1] - 180, 'emerald', { sw: 3 }), text(O[0] + 10, O[1] - 186, 'F = q(v × B)', { size: 16, weight: 700, color: C.emerald, anchor: 'start' }));
    b.push(particle(O[0], O[1], 8, C.rose, '+', { size: 12 }), text(O[0] - 14, O[1] + 26, 'q > 0', { size: 14 }));
    b.push(curveArrow(O[0] + 120, O[1] - 10, O[0] + 150, O[1] - 50, O[0] + 100, O[1] - 85, 'mute'));
    b.push(text(540, 150, 'q < 0 (អេឡិចត្រុង)៖', { size: 14, anchor: 'start' }).replace('x="540"', 'x="470"'));
    b.push(text(470, 175, 'F មានទិសដៅផ្ទុយ', { size: 14, color: C.rose, anchor: 'start' }));
    b.push(text(470, 220, 'F ⟂ v និង F ⟂ B', { size: 14, anchor: 'start' }));
    b.push(text(470, 245, 'F = |q|vB sin α', { size: 15, weight: 600, color: C.violet, anchor: 'start' }));
    return svg(700, 290, b);
  },

  'charge-circular-motion': () => {
    const b = [];
    const [cx, cy, r] = [300, 190, 130];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) b.push(outOfPage(110 + i * 76, 50 + j * 95, 6));
    b.push(circle(cx, cy, r, 'none', C.violet, 2.5));
    const pts = [[cx + r, cy], [cx, cy - r], [cx - r, cy]];
    pts.forEach(([x, y]) => {
      b.push(particle(x, y, 8, C.rose, '+', { size: 12 }));
      const dx = (cx - x) / r, dy = (cy - y) / r;
      b.push(arrow(x, y, x + dx * 55, y + dy * 55, 'emerald', { sw: 2.5 }));
      b.push(arrow(x, y, x + dy * 55, y - dx * 55, 'violet', { sw: 2.5 }));
    });
    b.push(text(cx + r + 14, cy + 50, 'v', { size: 16, weight: 700, color: C.violet, anchor: 'start' }), text(cx + r - 70, cy - 14, 'Fₘ', { size: 16, weight: 700, color: C.emerald }));
    b.push(line(cx, cy, cx + r * 0.7, cy + r * 0.7, { stroke: C.mute, dash: '4 4' }), text(cx + 50, cy + 60, 'R', { size: 15, italic: true }));
    b.push(text(600, 160, 'R = mv / |q|B', { size: 17, weight: 700, color: C.violet }));
    b.push(text(600, 190, 'T = 2πm / |q|B', { size: 16, color: C.violet }));
    b.push(text(600, 230, 'B ចេញពីទំព័រ', { size: 13, color: B }));
    return svg(720, 380, b);
  },

  'magnetic-deflection': () => {
    const b = [];
    b.push(rect(120, 60, 150, 260, { fill: '#eff6ff', stroke: B, sw: 1.5, dash: '6 4' }));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) b.push(outOfPage(150 + i * 45, 90 + j * 60, 6));
    b.push(text(195, 345, 'ដែន B (ទទឹង ℓ)', { size: 13, color: B }));
    b.push(line(40, 100, 120, 100, { stroke: C.rose, sw: 2.5 }), arrow(60, 100, 100, 100, 'rose'), text(80, 90, 'v₀', { size: 14, color: C.rose }));
    b.push(text(120, 92, 'O', { size: 14, anchor: 'end' }));
    b.push(path('M120,100 Q200,100 270,135', { stroke: C.rose, sw: 2.5 }));
    b.push(line(270, 135, 620, 300, { stroke: C.rose, sw: 2.5 }), text(270, 128, 'A', { size: 14, anchor: 'start' }));
    b.push(line(270, 100, 620, 100, { stroke: C.mute, dash: '5 4' }));
    b.push(rect(620, 40, 10, 300, { fill: '#334155', stroke: 'none' }));
    b.push(text(645, 105, 'O′', { size: 14, anchor: 'start' }), text(645, 305, 'P', { size: 14, anchor: 'start' }));
    b.push(arrow(600, 100, 600, 300, 'violet', { both: true }), text(590, 205, 'Z', { size: 16, italic: true, color: C.violet, anchor: 'end' }));
    b.push(text(330, 125, 'α', { size: 16, color: C.violet }));
    b.push(arrow(195, 360, 620, 360, 'emerald', { both: true }).replace('y1="360"', 'y1="370"').replace('y2="360"', 'y2="370"'), text(400, 392, 'D', { size: 15, italic: true, color: C.emerald }));
    return svg(700, 400, b);
  },

  'mass-spectrograph': () => {
    const b = [];
    b.push(box(20, 160, 110, 70, 'បន្ទប់', { sub: 'អ៊ីយ៉ុងកម្ម', size: 13 }));
    b.push(rect(130, 160, 120, 70, { fill: '#fef3c7', stroke: C.line, sw: 2 }), text(190, 182, 'បន្ទប់ពន្លឿន', { size: 13 }), text(190, 222, 'តង់ស្យុង V', { size: 12, color: C.amber }));
    b.push(arrow(150, 200, 230, 200, 'amber'), text(190, 152, 'E', { size: 13, color: C.amber }));
    b.push(rect(250, 60, 380, 270, { fill: '#eff6ff', stroke: C.line, sw: 2 }));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) b.push(outOfPage(290 + i * 75, 100 + j * 75, 6));
    b.push(line(250, 205, 300, 205, { stroke: C.rose, sw: 2.2 }));
    b.push(path('M300,205 A60,60 0 0 0 300,85 L256,85', { stroke: C.rose, sw: 2.2 }));
    b.push(path('M300,205 A70,70 0 0 0 300,65 L256,65', { stroke: C.cyan, sw: 2.2 }));
    b.push(rect(244, 60, 12, 140, { fill: '#1f2937', stroke: 'none' }), text(236, 120, 'ភីលរូបថត', { size: 13, anchor: 'end' }));
    b.push(text(470, 360, 'បន្ទប់លំងាក (ដែន B)', { size: 14, color: B }));
    b.push(text(470, 390, 'R = √(2Vm/qB²) ∝ √m', { size: 15, weight: 700, color: C.violet }));
    return svg(700, 400, b);
  },

  'faraday-ring': () => {
    const b = [];
    b.push(circle(350, 190, 110, 'none', '#94a3b8', 24));
    b.push(coil(220, 280, 190, 26, 6));
    b.push(coil(420, 480, 190, 26, 6));
    b.push(text(250, 240, 'X', { size: 16, weight: 700 }), text(450, 240, 'Y', { size: 16, weight: 700 }), text(350, 60, 'កងដែក', { size: 13 }));
    b.push(path('M220,215 L120,215 L120,330 L280,330 L280,215', { stroke: C.line, sw: 1.8 }));
    b.push(cell(170, 330, { label: false }), switchOpen(215, 250, 330), text(232, 312, 'K', { size: 13 }));
    b.push(path('M420,215 L420,330 L580,330 L580,215 L480,215', { stroke: C.line, sw: 1.8 }), meter(500, 330, 'G'));
    b.push(text(500, 365, 'កាល់វ៉ាណូម៉ែត្រ', { size: 13 }));
    return svg(700, 380, b);
  },

  'magnet-coil-induction': () => {
    const b = [];
    b.push(coil(300, 470, 150, 45, 9));
    b.push(magnet(90, 135, 150, 30, { left: 'S' }), arrow(250, 120, 290, 120, 'rose', { sw: 3 }), text(270, 110, 'រុញចូល', { size: 13, color: C.rose }));
    b.push(path('M300,195 L300,300 L470,300 L470,195', { stroke: C.line, sw: 1.8 }));
    b.push(rect(345, 262, 80, 60, { fill: '#fff', stroke: C.line, rx: 6 }), path('M357,300 A30,30 0 0 1 413,300', { stroke: C.mute, sw: 1 }), line(385, 302, 400, 275, { stroke: C.rose, sw: 2 }), text(385, 340, 'G', { size: 14, weight: 700 }));
    b.push(text(600, 110, 'រុញចូល → ម្ជុលងាក', { size: 14 }), text(600, 140, 'ទាញចេញ → ងាកទិសផ្ទុយ', { size: 14 }), text(600, 170, 'ស្ងៀម → គ្មានចរន្ត', { size: 14 }));
    return svg(720, 360, b);
  },

  'magnetic-flux-angle': () => {
    const b = [];
    const panel = (x0, deg, lab, val) => {
      for (let i = 0; i < 5; i++) b.push(arrow(x0, 60 + i * 40, x0 + 190, 60 + i * 40, 'blue').replace('stroke-width="2"', 'stroke-width="1.1"'));
      const a = (deg * Math.PI) / 180;
      const cx = x0 + 95, cy = 140;
      const dx = 70 * Math.sin(a), dy = 70 * Math.cos(a);
      b.push(line(cx - dx, cy - dy, cx + dx, cy + dy, { stroke: P.copper, sw: 6 }));
      if (deg !== 90) b.push(arrow(cx, cy, cx + 55 * Math.cos(a), cy - 55 * Math.sin(a), 'emerald'));
      b.push(text(x0 + 95, 270, lab, { size: 14 }), text(x0 + 95, 296, val, { size: 15, weight: 700, color: C.violet }));
    };
    panel(20, 0, 'θ = 0 (កែង)', 'Φ = BA');
    panel(250, 45, 'θ ទ្រេត', 'Φ = BA cos θ');
    panel(480, 90, 'θ = 90° (ស្រប)', 'Φ = 0');
    b.push(text(350, 30, 'θ = មុំរវាង B និងណរម៉ាល់ (ព្រួញបៃតង)', { size: 13, color: C.emerald }));
    return svg(700, 320, b);
  },

  'moving-rod': () => {
    const b = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) b.push(intoPage(120 + i * 85, 70 + j * 70, 6));
    b.push(path('M520,60 L100,60 L100,300 L520,300', { stroke: C.line, sw: 3 }));
    b.push(rect(330, 50, 12, 260, { fill: P.copper, stroke: C.line, rx: 3 }), rect(410, 50, 12, 260, { fill: 'none', stroke: C.mute, dash: '5 4', rx: 3 }));
    b.push(arrow(350, 180, 420, 180, 'rose', { sw: 3 }), text(385, 170, 'v', { size: 16, weight: 700, color: C.rose }));
    b.push(arrow(300, 60, 300, 300, 'violet', { both: true }), text(290, 180, 'ℓ', { size: 16, italic: true, color: C.violet, anchor: 'end' }));
    b.push(text(380, 330, 'vΔt', { size: 14 }), text(600, 160, '|E| = Bvℓ', { size: 18, weight: 700, color: C.violet }), text(600, 190, 'B ចូលក្នុងទំព័រ', { size: 13, color: B }));
    return svg(720, 345, b);
  },

  'lenz-law-cases': () => {
    const b = [];
    const cases = [
      ['(១)', 'N', 'in', 'N'],
      ['(២)', 'N', 'out', 'S'],
      ['(៣)', 'S', 'in', 'S'],
      ['(៤)', 'S', 'out', 'N'],
    ];
    cases.forEach(([lab, pole, dir, face], i) => {
      const x0 = 20 + (i % 2) * 350;
      const y0 = 30 + Math.floor(i / 2) * 170;
      b.push(panelLabel(x0 + 12, y0 + 10, lab));
      b.push(coil(x0 + 30, x0 + 150, y0 + 70, 32, 6));
      b.push(text(x0 + 165, y0 + 76, face, { size: 18, weight: 700, color: face === 'N' ? P.red : B, anchor: 'start' }));
      b.push(magnet(x0 + 205, y0 + 55, 110, 30, { left: pole }));
      b.push(dir === 'in' ? arrow(x0 + 260, y0 + 110, x0 + 220, y0 + 110, 'rose') : arrow(x0 + 220, y0 + 110, x0 + 260, y0 + 110, 'rose'));
      b.push(text(x0 + 175, y0 + 140, dir === 'in' ? `រុញ ${pole} ចូល → មុខបូប៊ីន ${face} (ច្រាន)` : `ទាញ ${pole} ចេញ → មុខបូប៊ីន ${face} (ទាញ)`, { size: 13 }));
    });
    return svg(700, 360, b);
  },

  'eddy-current-brake': () => {
    const b = [];
    const disc = (cx, slotted, lab) => {
      b.push(circle(cx, 180, 110, P.copperL, P.copper, 3));
      if (slotted) for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        b.push(line(cx + 30 * Math.cos(a), 180 + 30 * Math.sin(a), cx + 108 * Math.cos(a), 180 + 108 * Math.sin(a), { stroke: '#fbfaf5', sw: 5 }));
      }
      b.push(rect(cx + 60, 150, 50, 60, { fill: 'none', stroke: 'none' }));
      b.push(rect(cx + 50, 120, 70, 24, { fill: P.red, stroke: C.line }), rect(cx + 50, 216, 70, 24, { fill: B, stroke: C.line }));
      if (!slotted) [[cx + 85, 180, 22], [cx + 85, 180, 12]].forEach(([x, y, r]) => b.push(circle(x, y, r, 'none', C.rose, 1.6)));
      b.push(curveArrow(cx - 60, 60, cx - 110, 120, cx - 100, 200, 'mute'));
      b.push(text(cx, 330, lab, { size: 14 }));
    };
    disc(170, false, 'ចរន្តភូកូលធំ → ប្រាំងខ្លាំង');
    disc(520, true, 'ថាសច្រៀក → ចរន្តតូច');
    return svg(700, 350, b);
  },

  'ac-generator': () => {
    const b = [];
    b.push(poly([[60, 90], [170, 120], [170, 260], [60, 290]], { fill: P.red, stroke: C.line }), text(110, 195, 'N', { size: 22, weight: 700, color: '#fff' }));
    b.push(poly([[530, 120], [640, 90], [640, 290], [530, 260]], { fill: B, stroke: C.line }), text(590, 195, 'S', { size: 22, weight: 700, color: '#fff' }));
    for (let i = 0; i < 4; i++) b.push(arrow(175, 140 + i * 35, 525, 140 + i * 35, 'blue').replace('stroke-width="2"', 'stroke-width="1"'));
    b.push(poly([[290, 120], [410, 100], [410, 280], [290, 300]], { fill: 'none', stroke: P.copper, sw: 4 }));
    b.push(line(350, 60, 350, 340, { stroke: C.mute, dash: '6 5' }), curveArrow(380, 70, 350, 50, 320, 70, 'violet'), text(395, 66, 'ω', { size: 16, color: C.violet, anchor: 'start' }));
    b.push(rect(335, 340, 30, 14, { fill: '#d4d4d8', stroke: C.line }), rect(335, 362, 30, 14, { fill: '#d4d4d8', stroke: C.line }));
    b.push(path('M290,300 L290,347 L335,347 M410,280 L410,369 L365,369', { stroke: P.copper, sw: 2 }));
    b.push(path('M335,347 L250,347 L250,420 L330,420 M365,369 L450,369 L450,420 L370,420', { stroke: C.line, sw: 1.8 }), lamp(350, 420, 14, true));
    b.push(text(470, 360, 'កងលោហៈ + ធ្យូង', { size: 12, anchor: 'start' }));
    b.push(text(350, 30, 'e = NBAω sin ωt', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 450, b);
  },

  'electric-motor': () => {
    const b = [];
    b.push(poly([[60, 90], [170, 120], [170, 260], [60, 290]], { fill: P.red, stroke: C.line }), text(110, 195, 'N', { size: 22, weight: 700, color: '#fff' }));
    b.push(poly([[430, 120], [540, 90], [540, 290], [430, 260]], { fill: B, stroke: C.line }), text(490, 195, 'S', { size: 22, weight: 700, color: '#fff' }));
    b.push(poly([[240, 120], [360, 100], [360, 280], [240, 300]], { fill: 'none', stroke: P.copper, sw: 4 }));
    b.push(arrow(240, 210, 240, 170, 'rose'), arrow(360, 170, 360, 210, 'rose'));
    b.push(arrow(236, 240, 236, 240, 'emerald'), text(210, 280, 'F', { size: 16, weight: 700, color: C.emerald }));
    b.push(line(300, 190, 640, 190, { stroke: C.line, sw: 6 }), circle(620, 190, 50, '#e2e8f0', C.line, 2), circle(620, 190, 8, C.line, C.line));
    b.push(curveArrow(600, 120, 650, 130, 670, 180, 'violet'), text(620, 270, 'ពូលី (កម្មន្តមេកានិច)', { size: 13 }));
    b.push(text(300, 360, 'ចរន្តពីប្រភព → គូកម្លាំង → បង្វិលស៊ុម', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 380, b);
  },

  'mutual-induction': () => {
    const b = [];
    b.push(coil(170, 300, 150, 40, 7), coil(400, 530, 150, 40, 7));
    b.push(text(235, 90, 'បូប៊ីនទី១', { size: 14 }), text(465, 90, 'បូប៊ីនទី២', { size: 14 }));
    b.push(path('M170,190 L170,290 L300,290 L300,190', { stroke: C.line, sw: 1.8 }), cell(215, 290, { label: false }), switchOpen(250, 285, 290), text(268, 272, 'S', { size: 13 }));
    b.push(path('M400,190 L400,290 L530,290 L530,190', { stroke: C.line, sw: 1.8 }), resistor(435, 495, 290));
    b.push(text(435, 315, 'A', { size: 13 }), text(495, 315, 'B', { size: 13 }));
    b.push(arrow(320, 150, 380, 150, 'blue'), text(350, 140, 'B', { size: 14, color: B }));
    b.push(text(350, 360, 'e = −M ΔI/Δt', { size: 17, weight: 700, color: C.violet }));
    return svg(700, 380, b);
  },

  'self-induction-lamps': () => {
    const b = [];
    b.push(path('M80,90 L620,90 M80,250 L620,250 M80,90 L80,330 L620,330 L620,90', { stroke: C.line, sw: 1.8 }));
    b.push(rect(80, 80, 1, 1, { fill: 'none', stroke: 'none' }));
    b.push(resistor(200, 280, 90), text(240, 70, 'Rh', { size: 13 }), lamp(420, 90, 14, true), text(420, 66, 'L₁ (ភ្លឺភ្លាម)', { size: 13, color: C.amber }));
    b.push(coil(180, 320, 250, 18, 8), rect(178, 246, 144, 8, { fill: '#94a3b8', stroke: 'none' }), lamp(420, 250, 14, false), text(420, 226, 'L₂ (ភ្លឺបន្តិចម្ដងៗ)', { size: 13, color: C.mute }));
    b.push(line(80, 90, 80, 250, { stroke: C.line, sw: 1.8 }), line(620, 90, 620, 250, { stroke: C.line, sw: 1.8 }));
    b.push(cell(250, 330), switchOpen(380, 420, 330), text(400, 312, 'K', { size: 13 }));
    return svg(700, 360, b);
  },

  'rl-coil-model': () => {
    const b = [];
    b.push(line(60, 150, 160, 150, { stroke: C.line, sw: 2 }), resistor(160, 260, 150), line(260, 150, 340, 150, { stroke: C.line, sw: 2 }));
    b.push(inductor(340, 500, 150, 5), line(500, 150, 640, 150, { stroke: C.line, sw: 2 }));
    b.push(particle(60, 150, 5, C.ink), particle(640, 150, 5, C.ink), text(60, 135, 'A', { size: 15, weight: 700 }), text(640, 135, 'B', { size: 15, weight: 700 }));
    b.push(text(210, 125, 'r', { size: 16, italic: true }), text(420, 120, 'L', { size: 16, italic: true }), text(300, 135, 'C', { size: 13 }));
    b.push(arrow(80, 170, 130, 170, 'rose'), text(105, 190, 'i', { size: 15, italic: true, color: C.rose }));
    b.push(text(350, 250, 'V_AB = ri + L di/dt', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 280, b);
  },

  'rl-circuit': () => {
    const b = [];
    b.push(path('M100,80 L500,80 L500,320 L100,320 L100,80', { stroke: C.line, sw: 1.8 }));
    b.push(rect(84, 180, 32, 40, { fill: '#fbfaf5', stroke: 'none' }), line(84, 195, 116, 195, { stroke: C.line, sw: 2.5 }), line(92, 205, 108, 205, { stroke: C.line, sw: 4.5 }));
    b.push(switchOpen(200, 240, 80), text(220, 62, 'K', { size: 13 }));
    b.push(rect(470, 100, 60, 90, { fill: '#fbfaf5', stroke: 'none' }), path('M500,100 a12,12 0 0 1 0,24 a12,12 0 0 1 0,24 a12,12 0 0 1 0,24 a12,12 0 0 1 0,18', { stroke: C.line, sw: 2 }));
    b.push(text(540, 145, '(L, r)', { size: 14, anchor: 'start' }), text(510, 96, 'A', { size: 13, anchor: 'start' }), text(510, 205, 'B', { size: 13, anchor: 'start' }));
    b.push(rect(488, 225, 24, 60, { fill: '#fff', stroke: C.line, sw: 2 }), text(540, 260, 'r′', { size: 14, anchor: 'start' }), text(510, 335, 'M', { size: 13, anchor: 'start' }));
    b.push(arrow(620, 300, 620, 220, 'emerald'), text(630, 265, 'V_BM = r′i', { size: 13, color: C.emerald, anchor: 'start' }));
    b.push(text(130, 205, 'E', { size: 16, italic: true, anchor: 'start' }));
    b.push(text(300, 360, 'Y₁ វាស់ V_AM, Y₂ វាស់ V_BM (រូបរាងនៃចរន្ត)', { size: 13 }));
    return svg(720, 380, b);
  },

  'lc-circuit': () => {
    const b = [];
    b.push(path('M140,80 L560,80 L560,300 L140,300 L140,80', { stroke: C.line, sw: 1.8 }));
    b.push(rect(260, 70, 180, 20, { fill: '#fbfaf5', stroke: 'none' }), inductor(260, 440, 80, 6));
    b.push(rect(130, 170, 20, 40, { fill: '#fbfaf5', stroke: 'none' }), line(122, 182, 158, 182, { stroke: C.line, sw: 3 }), line(122, 198, 158, 198, { stroke: C.line, sw: 3 }));
    b.push(text(118, 190, 'C', { size: 16, italic: true, anchor: 'end' }), text(350, 60, 'L', { size: 16, italic: true }));
    b.push(text(170, 176, '+q', { size: 13, color: C.rose, anchor: 'start' }), text(170, 214, '−q', { size: 13, color: B, anchor: 'start' }));
    b.push(arrow(560, 160, 560, 220, 'rose'), text(575, 195, 'i', { size: 15, italic: true, color: C.rose, anchor: 'start' }));
    b.push(text(350, 360, 'T₀ = 2π√(LC)', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 380, b);
  },

  'ac-capacitor-lamp': () => {
    const b = [];
    const panel = (x0, ac, lab) => {
      b.push(path(`M${x0 + 40},80 L${x0 + 280},80 L${x0 + 280},260 L${x0 + 40},260 L${x0 + 40},80`, { stroke: C.line, sw: 1.8 }));
      b.push(rect(x0 + 120, 70, 30, 20, { fill: '#fbfaf5', stroke: 'none' }), capacitor(x0 + 135, 80));
      b.push(rect(x0 + 200, 70, 30, 20, { fill: '#fbfaf5', stroke: 'none' }), lamp(x0 + 215, 80, 13, ac));
      b.push(rect(x0 + 140, 245, 40, 30, { fill: '#fbfaf5', stroke: 'none' }));
      b.push(ac ? acSource(x0 + 160, 260) : cell(x0 + 160, 260));
      b.push(text(x0 + 160, 310, lab, { size: 14, weight: 600, color: ac ? C.amber : C.mute }));
    };
    panel(20, false, 'ចរន្តជាប់ → អំពូលមិនភ្លឺ');
    panel(360, true, 'ចរន្តឆ្លាស់ → អំពូលភ្លឺ');
    return svg(700, 330, b);
  },

  'rlc-series': () => {
    const b = [];
    b.push(path('M80,90 L620,90 L620,260 L80,260 L80,90', { stroke: C.line, sw: 1.8 }));
    b.push(rect(150, 80, 130, 20, { fill: '#fbfaf5', stroke: 'none' }), inductor(150, 280, 90, 5), text(215, 66, 'L', { size: 16, italic: true }));
    b.push(rect(330, 75, 40, 30, { fill: '#fbfaf5', stroke: 'none' }), lamp(350, 90, 14, true), text(350, 66, 'R', { size: 16, italic: true }));
    b.push(rect(440, 75, 40, 30, { fill: '#fbfaf5', stroke: 'none' }), capacitor(460, 90), text(460, 64, 'C', { size: 16, italic: true }));
    b.push(rect(330, 245, 40, 30, { fill: '#fbfaf5', stroke: 'none' }), acSource(350, 260));
    b.push(rect(65, 160, 30, 30, { fill: '#fbfaf5', stroke: 'none' }), meter(80, 175, 'A'));
    b.push(path('M150,90 L150,170 M520,90 L520,170 M150,170 L320,170 M380,170 L520,170', { stroke: C.mute, sw: 1.4, dash: '4 3' }), meter(350, 170, 'V'));
    b.push(text(350, 300, 'សៀគ្វី RLC ស៊េរី', { size: 15, weight: 600 }));
    return svg(700, 320, b);
  },

  'rlc-phasor': () => {
    const b = [];
    const O = [140, 230];
    const RI = 260, LI = 180, CI = 80;
    b.push(arrow(O[0] - 20, O[1], O[0] + 380, O[1], 'ink'), text(O[0] + 392, O[1] + 5, 'i', { size: 15, italic: true }));
    b.push(arrow(O[0], O[1], O[0] + RI, O[1], 'rose', { sw: 3 }), text(O[0] + RI / 2, O[1] + 22, 'RI', { size: 15, weight: 700, color: C.rose }));
    b.push(arrow(O[0] + RI, O[1], O[0] + RI, O[1] - LI, 'violet', { sw: 3 }), text(O[0] + RI + 10, O[1] - LI / 2, 'LωI', { size: 15, weight: 700, color: C.violet, anchor: 'start' }));
    b.push(arrow(O[0] + RI + 40, O[1] - LI, O[0] + RI + 40, O[1] - LI + CI, 'cyan', { sw: 3 }), text(O[0] + RI + 50, O[1] - LI + CI / 2, 'I/(Cω)', { size: 15, weight: 700, color: C.cyan, anchor: 'start' }));
    b.push(arrow(O[0], O[1], O[0] + RI, O[1] - LI + CI, 'emerald', { sw: 3 }), text(O[0] + 100, O[1] - 70, 'V', { size: 17, weight: 700, color: C.emerald }));
    b.push(text(O[0] + 55, O[1] - 10, 'φ', { size: 15, color: C.emerald }));
    b.push(text(O[0] - 10, O[1] + 22, 'O', { size: 14 }), text(O[0] + RI + 6, O[1] + 20, 'A', { size: 14 }), text(O[0] + RI - 12, O[1] - LI + CI - 6, 'D', { size: 14 }));
    b.push(text(560, 300, 'Z = √(R² + (Lω − 1/Cω)²)', { size: 15, weight: 700, color: C.violet }));
    return svg(720, 320, b);
  },

  transformer: () => {
    const b = [];
    b.push(rect(220, 60, 260, 240, { fill: '#cbd5e1', stroke: C.line, sw: 2 }), rect(270, 110, 160, 140, { fill: '#fbfaf5', stroke: C.line, sw: 2 }));
    for (let i = 0; i < 8; i++) b.push(line(222, 64 + i * 30, 268, 64 + i * 30, { stroke: '#94a3b8', sw: 1 }));
    for (let i = 0; i < 5; i++) b.push(line(196, 120 + i * 24, 294, 132 + i * 24, { stroke: P.copper, sw: 3.5 }));
    for (let i = 0; i < 9; i++) b.push(line(406, 116 + i * 14, 504, 122 + i * 14, { stroke: P.copper, sw: 3 }));
    b.push(path('M196,120 L120,120 L120,240 L196,240', { stroke: C.line, sw: 1.8 }), acSource(120, 180));
    b.push(path('M504,116 L590,116 L590,240 L504,240', { stroke: C.line, sw: 1.8 }), lamp(590, 178, 14, true));
    b.push(text(245, 330, 'S₁ របុំបឋម (n₁)', { size: 14 }), text(455, 330, 'S₂ របុំធ្យម (n₂)', { size: 14 }));
    b.push(text(120, 100, 'V₁', { size: 15, weight: 700 }), text(590, 100, 'V₂', { size: 15, weight: 700 }));
    b.push(text(350, 30, 'V₂/V₁ = n₂/n₁ = K', { size: 18, weight: 700, color: C.violet }));
    return svg(700, 350, b);
  },

  'power-transmission': () => {
    const b = [];
    b.push(box(10, 140, 110, 70, 'រោងចក្រ', { sub: '~22 kV', size: 14 }));
    b.push(arrow(122, 175, 160, 175, 'ink'));
    b.push(box(162, 140, 110, 70, 'ត្រង់ស្វូ', { sub: 'ដំឡើង ↑', size: 14, fill: C.amberL }));
    b.push(line(272, 160, 440, 160, { stroke: C.line, sw: 2 }), line(272, 190, 440, 190, { stroke: C.line, sw: 2 }));
    [300, 410].forEach((x) => b.push(path(`M${x},230 L${x + 10},120 L${x + 20},230 M${x - 5},140 L${x + 25},140`, { stroke: C.mute, sw: 2 })));
    b.push(text(356, 110, '115–230 kV', { size: 14, weight: 700, color: C.rose }), text(356, 255, 'ចរន្តតូច → ខាតបង់ rI² តិច', { size: 13, color: C.rose }));
    b.push(box(442, 140, 110, 70, 'ត្រង់ស្វូ', { sub: 'បន្ថយ ↓', size: 14, fill: C.cyanL }));
    b.push(arrow(554, 175, 590, 175, 'ink'));
    b.push(poly([[600, 170], [640, 135], [680, 170]], { fill: '#fecaca', stroke: C.line }), rect(608, 170, 64, 50, { fill: '#fff', stroke: C.line }));
    b.push(text(640, 245, 'ផ្ទះ 220 V', { size: 14, weight: 600 }));
    return svg(700, 280, b);
  },

  'half-wave-rectifier': () => {
    const b = [];
    b.push(path('M80,80 L300,80 L300,240 L80,240', { stroke: C.line, sw: 1.8 }));
    b.push(rect(160, 66, 50, 28, { fill: '#fbfaf5', stroke: 'none' }), diode(185, 80));
    b.push(rect(286, 130, 28, 60, { fill: '#fff', stroke: C.line, sw: 2 }), text(330, 165, 'R', { size: 15, italic: true, anchor: 'start' }));
    b.push(acSource(80, 160), line(80, 80, 80, 144, { stroke: C.line, sw: 1.8 }), line(80, 176, 80, 240, { stroke: C.line, sw: 1.8 }));
    b.push(text(64, 100, 'A', { size: 14, anchor: 'end' }), text(64, 230, 'B', { size: 14, anchor: 'end' }));
    const x0 = 400, y0 = 160;
    b.push(arrow(x0, y0, x0 + 280, y0, 'ink'), arrow(x0, y0 + 70, x0, y0 - 80, 'ink'), text(x0 + 290, y0 + 5, 't', { size: 14, italic: true }), text(x0 - 10, y0 - 84, 'i', { size: 14, italic: true }));
    b.push(wave(x0, x0 + 260, y0, 55, 130, { color: C.mute, dash: '4 4', sw: 1.4 }));
    b.push(plot((x) => y0 - 55 * Math.max(0, Math.sin((2 * Math.PI * (x - x0)) / 130)), x0, x0 + 260, { color: C.violet, sw: 2.6 }));
    return svg(700, 280, b);
  },

  'bridge-rectifier': () => {
    const b = [];
    const [cx, cy, r] = [250, 170, 90];
    const T = [cx, cy - r], R = [cx + r, cy], Bt = [cx, cy + r], L = [cx - r, cy];
    b.push(poly([T, R, Bt, L], { fill: 'none', stroke: C.line, sw: 1.8 }));
    const dmid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    [[L, T], [L, Bt], [T, R], [Bt, R]].forEach(([p, q]) => {
      const [mx, my] = dmid(p, q);
      const ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
      b.push(`<g transform="rotate(${ang.toFixed(1)} ${mx} ${my})">${diode(mx, my, { s: 9 }).join('')}</g>`);
    });
    b.push(path(`M${T[0]},${T[1]} L${T[0]},40 L80,40 L80,140`, { stroke: C.line, sw: 1.8 }), path(`M${Bt[0]},${Bt[1]} L${Bt[0]},300 L80,300 L80,200`, { stroke: C.line, sw: 1.8 }), acSource(80, 170, 22));
    b.push(path(`M${L[0]},${L[1]} L${L[0] - 0},${cy}`, { stroke: C.line }), path(`M${R[0]},${R[1]} L${R[0] + 80},${cy} L${R[0] + 80},${cy + 130} L${L[0]},${cy + 130} L${L[0]},${cy}`, { stroke: C.line, sw: 1.8 }));
    b.push(rect(cx - 30, cy + 118, 60, 24, { fill: '#fff', stroke: C.line, sw: 2 }), text(cx, cy + 165, 'R', { size: 15, italic: true }));
    const x0 = 470, y0 = 200;
    b.push(arrow(x0, y0, x0 + 210, y0, 'ink'), arrow(x0, y0 + 20, x0, y0 - 100, 'ink'), text(x0 + 218, y0 + 5, 't', { size: 14, italic: true }), text(x0 - 10, y0 - 104, 'i', { size: 14, italic: true }));
    b.push(plot((x) => y0 - 70 * Math.abs(Math.sin((2 * Math.PI * (x - x0)) / 130)), x0, x0 + 200, { color: C.violet, sw: 2.6 }));
    b.push(text(x0 + 100, 250, 'ពេញមួយខួប', { size: 14, weight: 600, color: C.violet }));
    return svg(700, 330, b);
  },

  'em-wave': () => {
    const b = [];
    const [ox, oy] = [90, 200];
    b.push(arrow(ox, oy, ox + 560, oy, 'ink'), text(ox + 570, oy + 5, 'y', { size: 15, italic: true }));
    b.push(arrow(ox, oy, ox, oy - 160, 'ink'), text(ox, oy - 168, 'z', { size: 15, italic: true }));
    b.push(arrow(ox, oy, ox - 60, oy + 80, 'ink'), text(ox - 68, oy + 92, 'x', { size: 15, italic: true }));
    b.push(line(ox, oy - 120, ox, oy + 60, { stroke: C.line, sw: 5 }), text(ox + 10, oy - 126, 'អង់តែន', { size: 13, anchor: 'start' }));
    const lam = 200;
    for (let x = ox + 20; x < ox + 540; x += 14) {
      const e = 90 * Math.sin((2 * Math.PI * (x - ox)) / lam);
      b.push(line(x, oy, x, oy - e, { stroke: C.rose, sw: 1 }));
      b.push(line(x, oy, x - 0.5 * e * 0.55, oy + e * 0.6, { stroke: B, sw: 1 }));
    }
    b.push(plot((x) => oy - 90 * Math.sin((2 * Math.PI * (x - ox)) / lam), ox + 20, ox + 540, { color: C.rose, sw: 2.2 }));
    b.push(text(ox + 140, oy - 100, 'E', { size: 18, weight: 700, color: C.rose }), text(ox + 120, oy + 80, 'B', { size: 18, weight: 700, color: B }));
    b.push(arrow(ox + 420, 60, ox + 520, 60, 'violet', { sw: 3 }), text(ox + 470, 48, 'c = 3×10⁸ m/s', { size: 14, color: C.violet }));
    return svg(700, 330, b);
  },

  'hertz-resonator': () => {
    const b = [];
    const panel = (x0, lab, sub, gapTop) => {
      b.push(panelLabel(x0 + 150, 30, lab));
      b.push(arrow(x0 + 40, 250, x0 + 40, 70, 'rose'), text(x0 + 30, 80, 'E', { size: 16, weight: 700, color: C.rose, anchor: 'end' }));
      const cx = x0 + 160, cy = 170, r = 70;
      if (gapTop) {
        b.push(path(`M${cx - 8},${cy - r} A${r},${r} 0 1 0 ${cx + 8},${cy - r}`, { stroke: P.copper, sw: 5 }));
        b.push(text(cx, cy - r - 12, 'ចន្លោះមាត់ ∥ E', { size: 12 }));
        b.push(outOfPage(cx, cy, 8), text(cx, cy + 28, 'B ⟂ ប្លង់', { size: 12, color: B }));
      } else {
        b.push(path(`M${cx - r},${cy - 8} A${r},${r} 0 1 0 ${cx - r},${cy + 8}`, { stroke: P.copper, sw: 5 }).replace(`A${r},${r} 0 1 0`, `A${r},${r} 0 1 1`));
        b.push(text(cx - r - 10, cy + 4, 'ចន្លោះមាត់ ⟂ E', { size: 12, anchor: 'end' }));
        b.push(outOfPage(cx, cy, 8), text(cx, cy + 28, 'ភ្លុចប្រែប្រួល', { size: 12, color: B }));
      }
      b.push(text(x0 + 160, 290, sub, { size: 13 }));
    };
    panel(20, '(១)', 'សិក្សាដែនអគ្គិសនី', true);
    panel(360, '(២)', 'សិក្សាដែនម៉ាញេទិច', false);
    return svg(700, 310, b);
  },

  'em-spectrum': () => {
    const b = [];
    const bands = [
      ['γ', '#7c3aed', 'កាំរស្មី γ'],
      ['X', '#6366f1', 'កាំរស្មី X'],
      ['UV', '#a855f7', 'ស្វាយអ៊ុលត្រា'],
      ['', '', 'ពន្លឺ'],
      ['IR', '#dc2626', 'ក្រហមអាំងប្រា'],
      ['μ', '#f59e0b', 'មីក្រូរលក'],
      ['R', '#10b981', 'រលកវិទ្យុ'],
    ];
    const x0 = 30, w = 92;
    bands.forEach(([, col, name], i) => {
      const x = x0 + i * w;
      if (name === 'ពន្លឺ') {
        ['#8b5cf6', '#3b82f6', '#22c55e', '#eab308', '#f97316', '#ef4444'].forEach((c, j) => b.push(rect(x + j * (w / 6), 120, w / 6 + 0.5, 60, { fill: c, stroke: 'none' })));
      } else b.push(rect(x, 120, w, 60, { fill: col, stroke: '#fff', sw: 1 }).replace('/>', ' opacity="0.85"/>'));
      b.push(text(x + w / 2, 210, name, { size: 12 }));
    });
    b.push(arrow(x0, 90, x0 + 7 * w, 90, 'ink'), text(x0 + 3.5 * w, 75, 'ជំហានរលក λ កើន →', { size: 13 }));
    b.push(arrow(x0 + 7 * w, 250, x0, 250, 'ink'), text(x0 + 3.5 * w, 275, '← ប្រេកង់ f និងថាមពលកើន', { size: 13 }));
    ['10⁻¹²', '10⁻¹⁰', '10⁻⁸', '5×10⁻⁷', '10⁻⁴', '10⁻²', '1 m'].forEach((s, i) => b.push(text(x0 + i * w + w / 2, 112, s, { size: 11, color: C.mute })));
    b.push(text(x0 + 3.5 * w, 310, 'ពន្លឺមើលឃើញ 400–700 nm', { size: 14, weight: 600 }));
    return svg(700, 330, b);
  },
};
