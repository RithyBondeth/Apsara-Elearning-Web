// Chapter 2 (waves) diagrams.
import {
  C, P, svg, text, circle, rect, line, path, poly, arrow, panelLabel, wave, plot, box, particle,
} from './lib.mjs';

export const FIGS2 = {
  'pulse-superposition': () => {
    const b = [];
    const rows = [
      ['(a)', [[150, 40, 'r'], [450, 40, 'l']]],
      ['(b)', [[260, 40, 'r'], [340, 40, 'l']]],
      ['(c)', [[300, 40, ''], [300, 40, '']]],
      ['(f)', [[450, 40, 'r'], [150, 40, 'l']]],
    ];
    rows.forEach(([lab, ps], i) => {
      const y = 90 + i * 95;
      b.push(panelLabel(40, y - 20, lab));
      const fn = (x) => y - ps.reduce((s, [cx, h]) => s + h * Math.exp(-(((x - cx) / 28) ** 2)), 0);
      b.push(line(80, y, 620, y, { stroke: C.mute, dash: '4 4', sw: 1 }));
      if (lab === '(c)') {
        ps.forEach(([cx, h]) => b.push(plot((x) => y - h * Math.exp(-(((x - cx) / 28) ** 2)), 220, 380, { color: C.mute, dash: '4 3', sw: 1.5 })));
        b.push(text(330, y - 88, 'M₂', { size: 13 }), text(310, y - 44, 'M₁', { size: 13 }), text(300, y + 18, 'M', { size: 13 }));
        b.push(line(300, y, 300, y - 80, { stroke: C.rose, sw: 1.5 }));
        b.push(text(500, y - 40, 'MM₂ = MM₁ + M₁M₂', { size: 14, color: C.rose }));
      }
      b.push(plot(fn, 80, 620, { color: C.violet, sw: 2.4 }));
      ps.forEach(([cx, , dir]) => {
        if (dir === 'r') b.push(arrow(cx - 20, y - 52, cx + 20, y - 52, 'ink'));
        if (dir === 'l') b.push(arrow(cx + 20, y - 52, cx - 20, y - 52, 'ink'));
      });
    });
    return svg(660, 420, b);
  },

  'fresnel-vector': () => {
    const b = [];
    const [ox, oy, r, ang] = [150, 200, 115, 35];
    const a = (ang * Math.PI) / 180;
    const ax = ox + r * Math.cos(a);
    const ay = oy - r * Math.sin(a);
    b.push(arrow(ox - 20, oy, ox + 230, oy, 'ink'), text(ox + 245, oy + 5, 'x', { size: 14, italic: true }));
    b.push(arrow(ox, oy + 20, ox, oy - 190, 'ink'), text(ox, oy - 198, 'y', { size: 14, italic: true }));
    b.push(circle(ox, oy, r, 'none', C.mute, 1).replace('/>', ' stroke-dasharray="4 4"/>'));
    b.push(arrow(ox, oy, ax, ay, 'violet', { sw: 3 }), text(ax + 12, ay - 6, 'A', { size: 16, weight: 700 }));
    b.push(text(ox + 70, oy - 58, 'a', { size: 16, italic: true, color: C.violet }));
    b.push(path(`M${ox + 45},${oy} A45,45 0 0 0 ${ox + 45 * Math.cos(a)},${oy - 45 * Math.sin(a)}`, { stroke: C.rose, sw: 1.6 }));
    b.push(text(ox + 75, oy - 14, 'ωt + φ', { size: 14, color: C.rose }));
    b.push(line(ax, ay, ox, ay, { stroke: C.cyan, dash: '4 4', sw: 1.5 }), text(ox - 10, ay + 5, 'y', { size: 14, color: C.cyan, anchor: 'end' }));
    b.push(text(ox, oy + 22, 'O', { size: 14 }));
    // sinusoid on the right
    const x0 = 420;
    b.push(arrow(x0, oy, x0 + 250, oy, 'ink'), text(x0 + 258, oy + 5, 't', { size: 14, italic: true }));
    b.push(wave(x0, x0 + 240, oy, r * 0.7, 160, { phase: a, color: C.violet }));
    b.push(line(ax, ay, x0, ay, { stroke: C.cyan, dash: '2 4', sw: 1 }));
    b.push(text(x0 + 120, 60, 'y = a sin(ωt + φ)', { size: 16, color: C.violet, weight: 600 }));
    return svg(700, 290, b);
  },

  'fresnel-sum': () => {
    const b = [];
    const [ox, oy] = [90, 300];
    const v1 = [220, -90];
    const v2 = [70, -170];
    b.push(arrow(ox - 20, oy, ox + 420, oy, 'ink'), text(ox + 430, oy + 5, 'x', { size: 14, italic: true }));
    b.push(arrow(ox, oy + 20, ox, oy - 290, 'ink'), text(ox, oy - 298, 'y', { size: 14, italic: true }));
    const A1 = [ox + v1[0], oy + v1[1]];
    const A2 = [ox + v2[0], oy + v2[1]];
    const A = [ox + v1[0] + v2[0], oy + v1[1] + v2[1]];
    b.push(line(A1[0], A1[1], A[0], A[1], { stroke: C.mute, dash: '5 4' }), line(A2[0], A2[1], A[0], A[1], { stroke: C.mute, dash: '5 4' }));
    b.push(arrow(ox, oy, A1[0], A1[1], 'cyan', { sw: 2.6 }), text(A1[0] + 14, A1[1] + 6, 'A₁ (a₁, φ₁)', { size: 14, color: C.cyan, anchor: 'start' }));
    b.push(arrow(ox, oy, A2[0], A2[1], 'amber', { sw: 2.6 }), text(A2[0] - 10, A2[1] - 6, 'A₂ (a₂, φ₂)', { size: 14, color: C.amber, anchor: 'end' }));
    b.push(arrow(ox, oy, A[0], A[1], 'violet', { sw: 3.2 }), text(A[0] + 10, A[1] - 6, 'A (a, φ)', { size: 15, color: C.violet, weight: 700, anchor: 'start' }));
    [A1, A2, A].forEach(([x, y], i) => b.push(line(x, y, ox, y, { stroke: [C.cyan, C.amber, C.violet][i], dash: '2 4', sw: 1 })));
    b.push(text(ox - 8, A1[1] + 5, 'y₁', { size: 13, color: C.cyan, anchor: 'end' }), text(ox - 8, A2[1] + 5, 'y₂', { size: 13, color: C.amber, anchor: 'end' }), text(ox - 8, A[1] + 5, 'y', { size: 13, color: C.violet, anchor: 'end' }));
    b.push(text(530, 120, 'OA = OA₁ + OA₂', { size: 17, weight: 700, color: C.violet }));
    b.push(text(530, 150, 'y = y₁ + y₂', { size: 16, color: C.violet }));
    return svg(700, 330, b);
  },

  'standing-wave-snapshots': () => {
    const b = [];
    const times = [0, 0.25, 0.5, 0.75, 1];
    const labels = ['t = 0', 't = T/4', 't = T/2', 't = 3T/4', 't = T'];
    const k = (2 * Math.PI) / 100;
    times.forEach((t, i) => {
      const x0 = 20 + i * 136;
      const w = 110;
      const ph = 2 * Math.PI * t;
      [[60, 'l', C.cyan], [140, 'r', C.amber]].forEach(([y, dir, col]) => {
        b.push(line(x0, y, x0 + w, y, { stroke: C.mute, sw: 0.8, dash: '3 3' }));
        b.push(plot((x) => y - 18 * Math.sin(k * (x - x0) + (dir === 'r' ? -ph : ph)), x0, x0 + w, { color: col }));
      });
      const y = 240;
      b.push(line(x0, y, x0 + w, y, { stroke: C.mute, sw: 0.8, dash: '3 3' }));
      b.push(plot((x) => y - 36 * Math.sin(k * (x - x0)) * Math.cos(ph), x0, x0 + w, { color: C.violet, sw: 2.4 }));
      [0, 50, 100].forEach((d) => b.push(circle(x0 + d, y, 3.5, C.rose, C.rose)));
      b.push(text(x0 + w / 2, 310, labels[i], { size: 13 }));
    });
    b.push(panelLabel(8, 40, 'a'), panelLabel(8, 120, 'b'), panelLabel(8, 220, 'c'));
    b.push(text(350, 340, 'ចំណុចក្រហម (ថ្នាំង) មិនដែលកម្រើក', { size: 14, color: C.rose }));
    return svg(700, 355, b);
  },

  'string-harmonics': () => {
    const b = [];
    [1, 2, 3].forEach((n, i) => {
      const y = 80 + i * 100;
      const [x0, x1] = [120, 580];
      b.push(rect(x0 - 14, y - 30, 14, 60, { fill: P.steelD, stroke: 'none' }), rect(x1, y - 30, 14, 60, { fill: P.steelD, stroke: 'none' }));
      const L = x1 - x0;
      b.push(plot((x) => y - 30 * Math.sin((n * Math.PI * (x - x0)) / L), x0, x1, { color: C.violet, sw: 2.2 }));
      b.push(plot((x) => y + 30 * Math.sin((n * Math.PI * (x - x0)) / L), x0, x1, { color: C.violet, sw: 1.4, dash: '5 4' }));
      for (let j = 0; j <= n; j++) b.push(circle(x0 + (j * L) / n, y, 4, C.rose, C.rose));
      b.push(text(60, y + 5, `n = ${n}`, { size: 15, weight: 700 }));
      b.push(text(640, y - 6, `L = ${n === 1 ? '' : n}λ/2`, { size: 14, color: C.violet }));
      b.push(text(640, y + 14, `f${['₁', '₂', '₃'][i]} = ${n === 1 ? '' : n}f₁`, { size: 13, color: C.mute }));
    });
    return svg(700, 340, b);
  },

  'resonance-pendulums': () => {
    const b = [];
    b.push(rect(60, 40, 40, 20, { fill: P.steelD, stroke: 'none' }), rect(600, 40, 40, 20, { fill: P.steelD, stroke: 'none' }));
    b.push(line(100, 50, 600, 50, { stroke: C.line, sw: 2 }), text(110, 38, 'A', { size: 14 }), text(590, 38, 'B', { size: 14 }));
    // pendulum E (heavy, long) and R (light)
    b.push(line(200, 50, 200, 260, { stroke: C.line, sw: 1.5 }), circle(200, 275, 22, C.rose, C.line, 1.5), text(200, 281, 'E', { size: 15, weight: 700, color: '#fff' }));
    b.push(path('M200,50 L160,255', { stroke: C.mute, dash: '4 4' }), circle(157, 270, 22, 'none', C.mute, 1).replace('/>', ' stroke-dasharray="4 4"/>'));
    b.push(line(420, 50, 420, 200, { stroke: C.line, sw: 1.5 }), circle(420, 210, 11, C.cyan, C.line, 1.5), text(420, 240, 'R', { size: 15, weight: 700, color: C.cyan }));
    b.push(path('M420,50 L455,195', { stroke: C.mute, dash: '4 4' }));
    b.push(text(200, 320, 'មេភ្លោច (ម៉ាសធំ)', { size: 14, color: C.rose }), text(420, 270, 'រ៉េសូណាទ័រ (ម៉ាសតូច, f₀)', { size: 14, color: C.cyan }));
    b.push(text(350, 350, 'រ៉េសូណង់ ពេល f ≈ f₀ — R យោលខ្លាំងបំផុត', { size: 15, weight: 600, color: C.violet }));
    return svg(700, 370, b);
  },

  'resonance-tube': () => {
    const b = [];
    // tuning fork
    b.push(path('M150,40 L150,90 M180,40 L180,90 M150,90 Q165,110 180,90 M165,103 L165,140', { stroke: C.line, sw: 4 }));
    b.push(text(120, 70, 'ឌ្យាប៉ាសុង', { size: 13, anchor: 'end' }));
    // tube
    const [tx, top, bot] = [140, 150, 400];
    b.push(rect(tx + 4, 290, 42, bot - 290, { fill: C.water, stroke: 'none' }));
    b.push(path(`M${tx},${top} L${tx},${bot} L${tx + 50},${bot} L${tx + 50},${top}`, { stroke: C.glass, sw: 3 }));
    // standing wave envelope in air column
    const L = 290 - top;
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const y = top + (L * i) / 60;
      pts.push([tx + 25 + 16 * Math.cos((Math.PI * 3 * (y - top)) / (2 * L)), y]);
    }
    b.push(poly(pts, { close: false, stroke: C.violet, sw: 1.8 }));
    b.push(poly(pts.map(([x, y]) => [2 * (tx + 25) - x, y]), { close: false, stroke: C.violet, sw: 1.8 }));
    b.push(text(tx + 25, 284, 'ទឹក (ថ្នាំង)', { size: 12, color: C.blue }));
    // reservoir + hose
    b.push(rect(330, 250, 70, 120, { fill: 'none', stroke: C.glass, sw: 2.5 }), rect(332, 290, 66, 78, { fill: C.water, stroke: 'none' }));
    b.push(path(`M${tx + 25},${bot} L${tx + 25},430 L365,430 L365,370`, { stroke: C.mute, sw: 3 }));
    // lengths
    b.push(line(230, top, 230, 196, { stroke: C.rose }), text(240, 178, 'L₁ = λ/4', { size: 14, color: C.rose, anchor: 'start' }));
    b.push(line(270, top, 270, 290, { stroke: C.emerald }), text(280, 240, 'L₂ = 3λ/4', { size: 14, color: C.emerald, anchor: 'start' }));
    b.push(text(540, 160, 'L₂ − L₁ = λ/2', { size: 17, weight: 700, color: C.violet }));
    b.push(text(540, 190, 'v = λf', { size: 16, color: C.violet }));
    b.push(text(540, 360, 'ប្ដូរកម្ពស់ទឹក', { size: 14 }), text(540, 382, 'ដោយលើកចុះធុង', { size: 14 }));
    return svg(700, 450, b);
  },

  'water-interference': () => {
    const b = [];
    const [s1, s2, y0] = [270, 430, 210];
    const lam = 32;
    for (let r = lam; r < 300; r += lam) {
      b.push(circle(s1, y0, r, 'none', C.cyan, 0.8), circle(s2, y0, r, 'none', C.cyan, 0.8));
    }
    // hyperbolae |d2-d1| = const
    const hyper = (delta, color, dash) => {
      const a = delta / 2;
      const c = (s2 - s1) / 2;
      const bb = Math.sqrt(Math.max(c * c - a * a, 1));
      const pts = [];
      for (let t = -2.2; t <= 2.2; t += 0.05) pts.push([350 + a * Math.cosh(t), y0 + bb * Math.sinh(t)]);
      if (delta === 0) return line(350, 20, 350, 400, { stroke: color, sw: 2, dash });
      return poly(pts, { close: false, stroke: color, sw: 2, dash });
    };
    [-2, -1, 0, 1, 2].forEach((k) => b.push(hyper(k * lam, C.violet)));
    [-1.5, -0.5, 0.5, 1.5].forEach((k) => b.push(hyper(k * lam, C.rose, '6 5')));
    b.push(particle(s1, y0, 7, C.ink), particle(s2, y0, 7, C.ink));
    b.push(text(s1, y0 + 26, 'O₁', { size: 15, weight: 700 }), text(s2, y0 + 26, 'O₂', { size: 15, weight: 700 }));
    b.push(rect(20, 360, 230, 50, { fill: '#fff', stroke: C.mute, rx: 6 }));
    b.push(line(32, 376, 70, 376, { stroke: C.violet, sw: 2 }), text(78, 381, 'យោលខ្លាំងបំផុត', { size: 13, anchor: 'start' }));
    b.push(line(32, 398, 70, 398, { stroke: C.rose, sw: 2, dash: '6 5' }), text(78, 403, 'នៅស្ងៀម', { size: 13, anchor: 'start' }));
    return svg(700, 420, b);
  },

  'two-source-paths': () => {
    const b = [];
    const O1 = [120, 300];
    const O2 = [320, 300];
    const M = [520, 90];
    b.push(line(O1[0], O1[1], O2[0], O2[1], { stroke: C.mute, dash: '4 4' }));
    b.push(line(O1[0], O1[1], M[0], M[1], { stroke: C.cyan, sw: 2.2 }), line(O2[0], O2[1], M[0], M[1], { stroke: C.amber, sw: 2.2 }));
    b.push(particle(O1[0], O1[1], 7, C.ink), particle(O2[0], O2[1], 7, C.ink), particle(M[0], M[1], 6, C.violet));
    b.push(text(O1[0], O1[1] + 26, 'O₁', { size: 15, weight: 700 }), text(O2[0], O2[1] + 26, 'O₂', { size: 15, weight: 700 }), text(M[0] + 16, M[1] - 6, 'M', { size: 16, weight: 700, anchor: 'start' }));
    b.push(text(300, 180, 'd₁', { size: 16, color: C.cyan, italic: true }), text(440, 220, 'd₂', { size: 16, color: C.amber, italic: true }));
    b.push(text(350, 360, 'δ = d₂ − d₁ (ផលសងដំណើរ)', { size: 16, weight: 600, color: C.violet }));
    return svg(700, 380, b);
  },

  'sound-interference-setup': () => {
    const b = [];
    const speaker = (x, y, flip) => [
      rect(x - 14, y - 18, 28, 36, { fill: '#334155', stroke: C.line, rx: 3 }),
      poly(flip ? [[x - 14, y - 18], [x - 44, y - 40], [x - 44, y + 40], [x - 14, y + 18]] : [[x + 14, y - 18], [x + 44, y - 40], [x + 44, y + 40], [x + 14, y + 18]], { fill: '#64748b', stroke: C.line }),
    ];
    b.push(speaker(90, 300, false), speaker(610, 300, true));
    b.push(text(90, 360, 'S₁', { size: 16, weight: 700 }), text(610, 360, 'S₂', { size: 16, weight: 700 }));
    // generator
    b.push(box(250, 40, 200, 50, 'ប្រភពសូរ (ម៉ាស៊ីនបង្កើតប្រេកង់)', { size: 13 }));
    b.push(path('M250,65 L90,65 L90,282', { stroke: C.line, sw: 1.6 }), path('M450,65 L610,65 L610,282', { stroke: C.line, sw: 1.6 }));
    // microphone + scope
    b.push(rect(343, 280, 14, 34, { fill: '#1f2937', stroke: C.line, rx: 6 }), line(350, 314, 350, 340, { stroke: C.line, sw: 3 }));
    b.push(arrow(320, 370, 260, 370, 'mute'), arrow(380, 370, 440, 370, 'mute'), text(350, 395, 'រំកិលមីក្រូហ្វូន', { size: 13 }));
    b.push(rect(280, 130, 140, 90, { fill: '#0f172a', stroke: C.line, rx: 6 }));
    b.push(plot((x) => 175 - 25 * Math.sin((x - 290) / 8), 290, 410, { color: '#4ade80', sw: 1.8 }));
    b.push(text(350, 240, 'អូស៊ីយ៉ូស្កុប', { size: 13 }), path('M350,280 Q330,250 350,222', { stroke: C.line, sw: 1.5 }));
    // wave fronts
    [40, 80, 120].forEach((r) => b.push(path(`M${134 + r},${300 - r * 0.6} Q${150 + r * 1.2},300 ${134 + r},${300 + r * 0.6}`, { stroke: C.cyan, sw: 1.2 }), path(`M${566 - r},${300 - r * 0.6} Q${550 - r * 1.2},300 ${566 - r},${300 + r * 0.6}`, { stroke: C.cyan, sw: 1.2 })));
    return svg(700, 410, b);
  },

  'young-setup': () => {
    const b = [];
    b.push(circle(60, 200, 12, '#fde047', C.amber, 2), text(60, 235, 'S', { size: 15, weight: 700 }));
    b.push(rect(240, 40, 10, 320, { fill: '#334155', stroke: 'none' }));
    b.push(rect(240, 165, 10, 18, { fill: '#fbfaf5', stroke: 'none' }), rect(240, 217, 10, 18, { fill: '#fbfaf5', stroke: 'none' }));
    b.push(text(225, 178, 'S₁', { size: 14, anchor: 'end' }), text(225, 232, 'S₂', { size: 14, anchor: 'end' }), text(245, 30, 'P', { size: 15, weight: 700 }));
    b.push(path('M72,200 L245,174 M72,200 L245,226', { stroke: C.amber, sw: 1.4 }));
    // overlapping cones
    b.push(poly([[250, 174], [600, 50], [600, 330]], { fill: '#fde68a', stroke: 'none' }).replace('/>', ' opacity="0.45"/>'));
    b.push(poly([[250, 226], [600, 70], [600, 350]], { fill: '#fde68a', stroke: 'none' }).replace('/>', ' opacity="0.45"/>'));
    // screen with fringes
    for (let i = -6; i <= 6; i++) {
      const y = 200 + i * 22;
      b.push(rect(600, y - 7, 18, 14, { fill: '#f59e0b', stroke: 'none' }).replace('/>', ` opacity="${(0.95 - Math.abs(i) * 0.06).toFixed(2)}"/>`));
      b.push(rect(600, y + 4, 18, 14, { fill: '#1f2937', stroke: 'none' }));
    }
    b.push(text(609, 30, 'E', { size: 15, weight: 700 }));
    b.push(text(450, 390, 'ប្រង់ភ្លឺ និងប្រង់ងងឹតឆ្លាស់គ្នា', { size: 15, weight: 600, color: C.amber }));
    return svg(700, 410, b);
  },

  'young-geometry': () => {
    const b = [];
    const [sx, s1y, s2y, ey] = [100, 160, 240, 620];
    const Iy = (s1y + s2y) / 2;
    const M = [ey, 110];
    b.push(line(sx, 40, sx, 360, { stroke: C.line, sw: 2 }), line(ey, 40, ey, 360, { stroke: C.line, sw: 2 }));
    b.push(particle(sx, s1y, 5, C.ink), particle(sx, s2y, 5, C.ink));
    b.push(text(sx - 10, s1y + 5, 'S₁', { size: 15, anchor: 'end' }), text(sx - 10, s2y + 5, 'S₂', { size: 15, anchor: 'end' }), text(sx - 10, Iy + 5, 'I', { size: 14, anchor: 'end' }));
    b.push(line(sx, Iy, ey, Iy, { stroke: C.mute, dash: '5 4' }), text(ey + 10, Iy + 5, 'O', { size: 15, anchor: 'start' }));
    b.push(line(sx, s1y, M[0], M[1], { stroke: C.cyan, sw: 2 }), line(sx, s2y, M[0], M[1], { stroke: C.amber, sw: 2 }));
    b.push(particle(M[0], M[1], 5, C.violet), text(M[0] + 10, M[1] + 5, 'M', { size: 16, weight: 700, anchor: 'start' }));
    b.push(text(330, 118, 'd₁', { size: 15, color: C.cyan, italic: true }), text(330, 205, 'd₂', { size: 15, color: C.amber, italic: true }));
    // a, D, x
    b.push(arrow(sx - 50, s1y, sx - 50, s2y, 'rose', { both: true }), text(sx - 60, Iy + 5, 'a', { size: 16, italic: true, color: C.rose, anchor: 'end' }));
    b.push(arrow(sx, 330, ey, 330, 'emerald', { both: true }), text((sx + ey) / 2, 350, 'D', { size: 16, italic: true, color: C.emerald }));
    b.push(arrow(ey + 40, Iy, ey + 40, M[1], 'violet', { both: true }), text(ey + 52, (Iy + M[1]) / 2, 'x', { size: 16, italic: true, color: C.violet, anchor: 'start' }));
    b.push(text(360, 30, 'δ = d₂ − d₁ ≈ ax/D', { size: 17, weight: 700, color: C.violet }));
    return svg(700, 370, b);
  },

  'diffraction-water': () => {
    const b = [];
    const panel = (x0, gap, lab, sub) => {
      b.push(panelLabel(x0 + 150, 28, lab));
      for (let i = 0; i < 4; i++) b.push(line(x0 + 30, 60 + i * 26, x0 + 270, 60 + i * 26, { stroke: C.cyan, sw: 1.6 }));
      b.push(arrow(x0 + 15, 60, x0 + 15, 140, 'mute'));
      const cy = 170;
      b.push(rect(x0 + 10, cy - 6, 140 - gap / 2, 12, { fill: '#475569', stroke: 'none' }), rect(x0 + 150 + gap / 2, cy - 6, 140 - gap / 2, 12, { fill: '#475569', stroke: 'none' }));
      for (let i = 1; i <= 5; i++) {
        const r = i * 26;
        if (gap > 80) {
          b.push(path(`M${x0 + 150 - gap / 2 - r * 0.25},${cy + r} L${x0 + 150 + gap / 2 + r * 0.25},${cy + r}`, { stroke: C.cyan, sw: 1.6 }));
        } else {
          b.push(path(`M${x0 + 150 - r},${cy + 4} A${r},${r} 0 0 0 ${x0 + 150 + r},${cy + 4}`, { stroke: C.cyan, sw: 1.6 }));
        }
      }
      b.push(text(x0 + 150, 340, sub, { size: 14 }));
    };
    panel(30, 160, '(ក)', 'd ≫ λ៖ ឌីប្រាក់ស្យុងតិច');
    panel(370, 26, '(ខ)', 'd ≈ λ៖ រលករង្វង់ — ឌីប្រាក់ស្យុងខ្លាំង');
    return svg(700, 360, b);
  },

  'laser-diffraction': () => {
    const b = [];
    b.push(rect(30, 170, 110, 34, { fill: '#334155', stroke: C.line, rx: 4 }), text(85, 192, 'ឡាស៊ែរ', { size: 13, color: '#fff' }));
    b.push(line(140, 187, 300, 187, { stroke: P.red, sw: 3 }));
    b.push(rect(296, 90, 12, 194, { fill: '#475569', stroke: 'none' }), rect(296, 182, 12, 10, { fill: '#fbfaf5', stroke: 'none' }));
    b.push(text(302, 80, 'រង្វះតូច', { size: 13 }));
    b.push(poly([[308, 187], [590, 110], [590, 264]], { fill: '#fecaca', stroke: 'none' }).replace('/>', ' opacity="0.5"/>'));
    b.push(rect(590, 60, 16, 260, { fill: '#0f172a', stroke: 'none' }));
    b.push(rect(590, 162, 16, 50, { fill: '#ef4444', stroke: 'none' }));
    [[132, 14, 0.6], [228, 14, 0.6], [108, 10, 0.35], [252, 10, 0.35], [88, 8, 0.2], [272, 8, 0.2]].forEach(([y, h, o]) => b.push(rect(590, y - h / 2 + 20, 16, h, { fill: '#ef4444', stroke: 'none' }).replace('/>', ` opacity="${o}"/>`)));
    b.push(text(614, 192, 'ស្នាមភ្លឺកណ្ដាល', { size: 13, anchor: 'start' }));
    b.push(text(598, 345, 'អេក្រង់', { size: 13 }));
    return svg(700, 360, b);
  },

  'grating-geometry': () => {
    const b = [];
    const x = 200;
    const ys = [90, 170, 250];
    b.push(line(x, 40, x, 320, { stroke: C.line, sw: 3 }));
    ys.forEach((y) => {
      b.push(rect(x - 3, y - 6, 6, 12, { fill: '#fbfaf5', stroke: 'none' }));
      b.push(arrow(60, y, x - 6, y, 'amber'));
      b.push(arrow(x, y, x + 150, y + 150 * Math.tan((30 * Math.PI) / 180), 'amber'));
    });
    b.push(text(x - 14, 94, 'A', { size: 14, anchor: 'end' }), text(x - 14, 174, 'B', { size: 14, anchor: 'end' }), text(x - 14, 254, 'C', { size: 14, anchor: 'end' }));
    b.push(arrow(x - 40, 90, x - 40, 170, 'rose', { both: true }), text(x - 50, 135, 'd', { size: 16, italic: true, color: C.rose, anchor: 'end' }));
    // path difference
    const t = (30 * Math.PI) / 180;
    const Nx = x + 80 * Math.sin(t) * Math.cos(t);
    const Ny = 90 + 80 * Math.sin(t) * Math.sin(t);
    b.push(line(x, 170, Nx, Ny, { stroke: C.violet, dash: '4 3' }));
    b.push(text(Nx + 8, Ny - 4, 'N', { size: 13, anchor: 'start' }));
    b.push(text(x + 30, 80, 'θ', { size: 15, color: C.violet }));
    b.push(text(470, 60, 'ផលសងដំណើរ = d sin θ', { size: 16, weight: 700, color: C.violet }));
    b.push(text(470, 88, 'អតិបរមា៖ d sin θ = nλ', { size: 15, color: C.violet }));
    return svg(700, 340, b);
  },
};
