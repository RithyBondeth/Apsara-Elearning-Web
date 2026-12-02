// Chapter 4 (modern physics) diagrams.
import {
  C, P, svg, text, circle, rect, line, path, poly, arrow, curveArrow, panelLabel, rng,
  wave, cell, diode, particle, intoPage,
} from './lib.mjs';

const SI = '#cbd5e1';

/** 3×3 silicon lattice with a central dopant atom. */
function lattice(cx, cy, centre, centreFill, extra) {
  const b = [];
  const d = 90;
  const pos = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) pos.push([cx + i * d, cy + j * d, i === 0 && j === 0]);
  pos.forEach(([x, y]) => {
    if (x < cx + d) b.push(line(x, y, x + d, y, { stroke: C.mute, sw: 1 }));
    if (y < cy + d) b.push(line(x, y, x, y + d, { stroke: C.mute, sw: 1 }));
  });
  pos.forEach(([x, y]) => {
    if (x < cx + d) b.push(circle(x + d / 2, y - 7, 4, C.ink, C.ink), circle(x + d / 2, y + 7, 4, C.ink, C.ink));
    if (y < cy + d) b.push(circle(x - 7, y + d / 2, 4, C.ink, C.ink), circle(x + 7, y + d / 2, 4, C.ink, C.ink));
  });
  pos.forEach(([x, y, c]) => b.push(particle(x, y, 22, c ? centreFill : SI, c ? centre : 'Si', { size: 14, color: c ? '#fff' : C.ink })));
  b.push(extra);
  return b;
}

/** P–N block with holes (open circles) and electrons (dots). */
function pnBlock(x, y, w, h, depl, seed = 3) {
  const b = [];
  const r = rng(seed);
  b.push(rect(x, y, w / 2, h, { fill: '#fce7f3', stroke: C.line, sw: 1.5 }), rect(x + w / 2, y, w / 2, h, { fill: '#e0f2fe', stroke: C.line, sw: 1.5 }));
  b.push(rect(x + w / 2 - depl, y, depl * 2, h, { fill: '#f1f5f9', stroke: C.mute, dash: '5 4', sw: 1 }));
  for (let i = 0; i < 26; i++) {
    const px = x + 10 + r() * (w / 2 - depl - 20);
    const py = y + 10 + r() * (h - 20);
    b.push(circle(px, py, 5, '#fff', C.rose, 1.5));
    const nx = x + w / 2 + depl + 10 + r() * (w / 2 - depl - 20);
    const ny = y + 10 + r() * (h - 20);
    b.push(circle(nx, ny, 4, C.blue, C.blue));
  }
  for (let i = 0; i < 5; i++) {
    b.push(text(x + w / 2 - depl / 2, y + 22 + i * (h - 30) / 4, '−', { size: 16, weight: 700, color: C.rose }));
    b.push(text(x + w / 2 + depl / 2, y + 22 + i * (h - 30) / 4, '+', { size: 16, weight: 700, color: C.blue }));
  }
  b.push(text(x + w / 4, y - 10, 'P', { size: 18, weight: 700, color: C.rose }), text(x + (3 * w) / 4, y - 10, 'N', { size: 18, weight: 700, color: C.blue }));
  return b;
}

/** Nucleus cluster of protons (red) and neutrons (grey). */
function nucleus(cx, cy, n, r = 7, seed = 1) {
  const g = rng(seed);
  const out = [];
  const R = r * Math.sqrt(n) * 0.95;
  for (let i = 0; i < n; i++) {
    const a = g() * 2 * Math.PI;
    const d = Math.sqrt(g()) * R;
    out.push(circle(cx + d * Math.cos(a), cy + d * Math.sin(a), r, i % 2 ? C.rose : '#94a3b8', C.line, 0.8));
  }
  return out;
}

export const FIGS4 = {
  'si-lattice-n-type': () => svg(640, 320, [
    lattice(200, 160, 'As', C.violet, [circle(245, 125, 6, C.blue, C.blue)]),
    text(470, 130, 'ប្រភេទ N', { size: 18, weight: 700, color: C.blue, anchor: 'start' }),
    text(470, 160, 'As៖ អេឡិចត្រុងវ៉ាឡង់ 5', { size: 14, anchor: 'start' }),
    text(470, 186, '→ អេឡិចត្រុងសេរីមួយ', { size: 14, anchor: 'start', color: C.blue }),
    circle(476, 216, 6, C.blue, C.blue), text(490, 221, 'អេឡិចត្រុងទី៥', { size: 13, anchor: 'start', color: C.blue }),
  ]),

  'si-lattice-p-type': () => svg(640, 320, [
    lattice(200, 160, 'B', C.amber, [circle(207, 205, 7, '#fff', C.rose, 2), text(225, 230, 'រន្ធ (+)', { size: 13, color: C.rose, anchor: 'start' })]),
    text(470, 130, 'ប្រភេទ P', { size: 18, weight: 700, color: C.rose, anchor: 'start' }),
    text(470, 160, 'B៖ អេឡិចត្រុងវ៉ាឡង់ 3', { size: 14, anchor: 'start' }),
    text(470, 186, '→ ខ្វះអេឡិចត្រុងមួយ (រន្ធ)', { size: 14, anchor: 'start', color: C.rose }),
  ]),

  'hole-motion': () => {
    const b = [];
    for (let i = 0; i < 6; i++) {
      const x = 90 + i * 95;
      b.push(particle(x, 140, 26, SI, 'Si', { size: 13, color: C.ink }));
      if (i === 2) b.push(circle(x, 100, 7, '#fff', C.rose, 2));
      else b.push(circle(x, 100, 5, C.blue, C.blue));
    }
    b.push(curveArrow(375, 92, 330, 60, 280, 92, 'blue'), text(330, 50, 'អេឡិចត្រុងផ្លាស់ទី ←', { size: 13, color: C.blue }));
    b.push(arrow(280, 190, 380, 190, 'rose', { sw: 2.5 }), text(330, 212, 'រន្ធផ្លាស់ទី →', { size: 13, color: C.rose }));
    b.push(cell(330, 270), path('M40,270 L320,270 M340,270 L620,270 M40,270 L40,140 M620,270 L620,140', { stroke: C.line, sw: 1.5 }));
    b.push(text(330, 305, 'ទិសដៅចរន្ត = ទិសដៅរន្ធ', { size: 14, weight: 600 }));
    return svg(660, 320, b);
  },

  'pn-junction': () => {
    const b = [];
    b.push(pnBlock(80, 70, 540, 200, 40));
    b.push(text(350, 300, 'តំបន់ខ្វះអ្នកនាំបន្ទុក (ស្រទាប់បញ្ជាប់)', { size: 14 }));
    b.push(arrow(380, 50, 320, 50, 'violet'), text(350, 38, 'របាំង ~0.7 V (Si)', { size: 13, color: C.violet }));
    b.push(circle(110, 300, 5, '#fff', C.rose, 1.5), text(122, 305, 'រន្ធ', { size: 12, anchor: 'start' }), circle(560, 300, 4, C.blue, C.blue), text(572, 305, 'អេឡិចត្រុង', { size: 12, anchor: 'start' }));
    return svg(700, 320, b);
  },

  'pn-bias': () => {
    const b = [];
    const panel = (x0, fwd, lab, sub) => {
      b.push(panelLabel(x0 + 150, 26, lab));
      b.push(pnBlock(x0 + 20, 60, 260, 130, fwd ? 10 : 34, fwd ? 2 : 5));
      b.push(path(`M${x0 + 20},125 L${x0},125 L${x0},250 L${x0 + 300},250 L${x0 + 300},125 L${x0 + 280},125`, { stroke: C.line, sw: 1.6 }));
      b.push(rect(x0 + 134, 234, 32, 32, { fill: '#fbfaf5', stroke: 'none' }));
      b.push(fwd ? cell(x0 + 150, 250) : [line(x0 + 155, 234, x0 + 155, 266, { stroke: C.line, sw: 2.5 }), line(x0 + 145, 241, x0 + 145, 259, { stroke: C.line, sw: 4.5 }), text(x0 + 157, 228, '+', { size: 14 }), text(x0 + 143, 228, '−', { size: 14 })]);
      b.push(text(x0 + 150, 290, sub, { size: 13, color: fwd ? C.emerald : C.rose, weight: 600 }));
      if (fwd) b.push(arrow(x0 + 60, 210, x0 + 240, 210, 'emerald'));
    };
    panel(30, true, '(ក) ប៉ូលកម្មស្រប', 'ចរន្តឆ្លងកាត់');
    panel(380, false, '(ខ) ប៉ូលកម្មច្រាស', 'ស្ទើរគ្មានចរន្ត');
    return svg(720, 310, b);
  },

  'diode-types': () => {
    const b = [];
    const items = [
      ['ឌីយ៉ូតធម្មតា', null],
      ['ឌីយ៉ូតសេណឺ', 'zener'],
      ['LED', 'led'],
      ['ឌីយ៉ូតផូតូ', 'photo'],
    ];
    items.forEach(([name, kind], i) => {
      const x = 100 + i * 165;
      const y = 140;
      b.push(line(x - 55, y, x + 55, y, { stroke: C.line, sw: 2 }), diode(x, y, { s: 16 }));
      if (kind === 'zener') b.push(path(`M${x + 13},${y - 16} L${x + 20},${y - 22} M${x + 13},${y + 16} L${x + 6},${y + 22}`, { stroke: C.line, sw: 2.5 }));
      if (kind === 'led') b.push(arrow(x + 4, y - 24, x + 22, y - 46, 'amber'), arrow(x + 16, y - 20, x + 34, y - 42, 'amber'));
      if (kind === 'photo') b.push(arrow(x + 30, y - 50, x + 10, y - 26, 'amber'), arrow(x + 42, y - 44, x + 22, y - 20, 'amber'));
      b.push(text(x, y + 50, name, { size: 14, weight: 600 }));
    });
    b.push(text(45, 128, 'អាណូត (+)', { size: 12, anchor: 'start' }).replace('x="45"', 'x="30"'), text(170, 128, 'កាតូត (−)', { size: 12 }).replace('x="170"', 'x="160"'));
    b.push(text(350, 240, 'ចរន្តឆ្លងកាត់តាមទិសព្រួញ៖ អាណូត → កាតូត', { size: 14, color: C.violet }));
    return svg(700, 260, b);
  },

  'transistor-npn-pnp': () => {
    const b = [];
    const block = (x0, kind) => {
      const cols = kind === 'NPN' ? ['#e0f2fe', '#fce7f3', '#e0f2fe'] : ['#fce7f3', '#e0f2fe', '#fce7f3'];
      const labs = kind === 'NPN' ? ['N', 'P', 'N'] : ['P', 'N', 'P'];
      const ws = [110, 40, 110];
      let x = x0;
      ws.forEach((w, i) => {
        b.push(rect(x, 80, w, 90, { fill: cols[i], stroke: C.line, sw: 1.5 }), text(x + w / 2, 132, labs[i], { size: 18, weight: 700 }));
        x += w;
      });
      b.push(line(x0, 125, x0 - 30, 125, { stroke: C.line, sw: 2 }), text(x0 - 36, 130, 'E', { size: 15, weight: 700, anchor: 'end' }));
      b.push(line(x0 + 260, 125, x0 + 290, 125, { stroke: C.line, sw: 2 }), text(x0 + 296, 130, 'C', { size: 15, weight: 700, anchor: 'start' }));
      b.push(line(x0 + 130, 170, x0 + 130, 205, { stroke: C.line, sw: 2 }), text(x0 + 130, 222, 'B', { size: 15, weight: 700 }));
      b.push(text(x0 + 130, 60, kind, { size: 18, weight: 700, color: C.violet }));
    };
    block(60, 'NPN');
    block(440, 'PNP');
    b.push(text(380, 262, 'β = I_C / I_B   ·   I_E = I_B + I_C', { size: 16, weight: 600, color: C.violet }));
    return svg(780, 280, b);
  },

  'cathode-ray-tube': () => {
    const b = [];
    b.push(path('M60,160 L60,240 L120,240 L170,200 L560,150 A40,80 0 0 1 560,330 L170,280 L120,240', { stroke: C.glass, sw: 2.5 }).replace(' fill="none"', ' fill="#eef2ff"'));
    b.push(rect(70, 185, 10, 30, { fill: C.line, stroke: 'none' }), text(75, 175, 'កាតូត (−)', { size: 12 }));
    b.push(rect(140, 215, 10, 50, { fill: C.line, stroke: 'none' }).replace('y="215"', 'y="200"'), text(146, 290, 'អាណូត (+)', { size: 12 }));
    b.push(rect(290, 180, 140, 8, { fill: P.red, stroke: 'none' }), rect(290, 292, 140, 8, { fill: C.blue, stroke: 'none' }));
    b.push(text(360, 172, '+', { size: 18, weight: 700, color: P.red }), text(360, 320, '−', { size: 18, weight: 700, color: C.blue }));
    b.push(path('M80,240 L290,240 Q380,240 430,215 L590,170', { stroke: '#3b82f6', sw: 2.5 }));
    b.push(line(430, 240, 590, 240, { stroke: C.mute, dash: '5 4' }));
    b.push(arrow(360, 205, 360, 280, 'rose'), text(375, 270, 'E', { size: 15, color: C.rose, anchor: 'start' }));
    b.push(circle(592, 170, 6, '#a3e635', C.emerald), text(600, 160, 'ពន្លឺលើស្រទាប់ភ្លុយអរេសង់', { size: 12, anchor: 'start' }).replace('x="600"', 'x="470"'));
    b.push(text(350, 380, 'កាំរស្មីកាតូតងាកទៅរកបន្ទះ (+) → បន្ទុកអវិជ្ជមាន', { size: 14, weight: 600 }));
    return svg(700, 400, b);
  },

  'velocity-selector': () => {
    const b = [];
    b.push(rect(150, 60, 380, 10, { fill: P.red, stroke: 'none' }), rect(150, 290, 380, 10, { fill: C.blue, stroke: 'none' }));
    b.push(text(140, 72, '+', { size: 18, weight: 700, color: P.red, anchor: 'end' }), text(140, 302, '−', { size: 18, weight: 700, color: C.blue, anchor: 'end' }));
    [180, 240, 300, 380, 440, 500].forEach((x) => [95, 145, 215, 265].forEach((y) => b.push(intoPage(x, y, 6))));
    b.push(text(620, 95, 'B ⊗', { size: 15, weight: 700, color: C.ink, anchor: 'middle' }));
    b.push(arrow(560, 120, 560, 250, 'rose'), text(575, 190, 'E', { size: 16, weight: 700, color: C.rose, anchor: 'start' }));
    b.push(line(40, 180, 640, 180, { stroke: '#3b82f6', sw: 2.5 }), particle(340, 180, 9, '#3b82f6', '−', { size: 13 }));
    b.push(arrow(352, 180, 420, 180, 'violet'), text(400, 170, 'v₀', { size: 15, color: C.violet }));
    b.push(arrow(340, 168, 340, 110, 'rose', { sw: 3 }), text(328, 125, 'Fₑ = |q|E', { size: 14, color: C.rose, anchor: 'end' }));
    b.push(arrow(340, 192, 340, 250, 'blue', { sw: 3 }), text(328, 245, 'Fₘ = |q|v₀B', { size: 14, color: C.blue, anchor: 'end' }));
    b.push(text(340, 335, 'Fₑ = Fₘ  ⇒  v₀ = E / B', { size: 17, weight: 700, color: C.violet }));
    return svg(680, 350, b);
  },

  'rutherford-scattering': () => {
    const b = [];
    b.push(rect(40, 160, 70, 40, { fill: '#334155', stroke: C.line, rx: 4 }), text(75, 225, 'ប្រភព α', { size: 13 }));
    b.push(rect(330, 40, 10, 280, { fill: '#fde047', stroke: C.amber }), text(335, 30, 'សន្លឹកមាស', { size: 13 }));
    [100, 140, 220, 260].forEach((y) => b.push(arrow(110, y > 180 ? 190 : 170, 640, y, 'mute').replace('stroke-width="2"', 'stroke-width="1.2"')));
    b.push(path('M110,178 L335,178 Q360,170 600,90', { stroke: C.violet, sw: 1.6 }), path('M110,184 L330,184 Q345,186 120,300', { stroke: C.rose, sw: 2 }));
    b.push(arrow(150, 280, 120, 300, 'rose'));
    b.push(circle(500, 290, 60, 'none', C.mute, 1).replace('/>', ' stroke-dasharray="4 4"/>'), circle(500, 290, 6, C.rose, C.rose));
    b.push(text(500, 370, 'ណ្វៃយ៉ូតូច (+) ក្នុងអាតូមភាគច្រើនទទេ', { size: 12 }));
    b.push(text(150, 330, '~1/8000 ខ្ទាតក្រោយ', { size: 13, color: C.rose }));
    b.push(text(580, 185, 'ភាគច្រើនឆ្លងត្រង់', { size: 13, color: C.mute }));
    return svg(680, 385, b);
  },

  'photoelectric-electroscope': () => {
    const b = [];
    const scope = (x0, closed, glass, lab) => {
      b.push(rect(x0 + 40, 170, 140, 140, { fill: 'none', stroke: C.line, sw: 2, rx: 6 }), line(x0 + 110, 120, x0 + 110, 240, { stroke: C.line, sw: 3 }));
      b.push(rect(x0 + 60, 112, 100, 10, { fill: '#a8a29e', stroke: C.line }), text(x0 + 110, 105, 'ស័ង្កសី (−)', { size: 12 }));
      b.push(closed ? [line(x0 + 110, 240, x0 + 104, 285, { stroke: C.amber, sw: 3 }), line(x0 + 110, 240, x0 + 116, 285, { stroke: C.amber, sw: 3 })] : [line(x0 + 110, 240, x0 + 80, 280, { stroke: C.amber, sw: 3 }), line(x0 + 110, 240, x0 + 140, 280, { stroke: C.amber, sw: 3 })]);
      b.push(circle(x0 + 250, 50, 16, '#c4b5fd', C.violet, 2), text(x0 + 250, 30, 'UV', { size: 12, color: C.violet }));
      b.push(arrow(x0 + 238, 64, glass ? x0 + 205 : x0 + 150, glass ? 90 : 108, 'violet'));
      if (glass) b.push(rect(x0 + 180, 70, 8, 60, { fill: '#bae6fd', stroke: C.cyan }), text(x0 + 184, 148, 'កែវ', { size: 12, color: C.cyan }));
      else b.push(arrow(x0 + 68, 108, x0 + 45, 78, 'blue'), text(x0 + 38, 72, 'e⁻', { size: 13, color: C.blue }));
      b.push(text(x0 + 140, 340, lab, { size: 13, weight: 600 }));
    };
    scope(20, true, false, 'បាត់បន្ទុក → ស្លឹកបិទ');
    scope(370, false, true, 'កែវរាំង UV → នៅតែមានបន្ទុក');
    return svg(700, 360, b);
  },

  'radioactive-decay-types': () => {
    const b = [];
    b.push(nucleus(150, 170, 40, 8, 4), text(150, 280, 'ណ្វៃយ៉ូមេ (មិនស៊ីប)', { size: 13 }));
    const emit = (y, col, lab, desc, draw) => {
      b.push(arrow(230, 170, 400, y, col, { sw: 2 }));
      b.push(draw(430, y));
      b.push(text(470, y + 5, lab, { size: 15, weight: 700, color: C[col], anchor: 'start' }), text(470, y + 24, desc, { size: 12, color: C.mute, anchor: 'start' }));
    };
    emit(50, 'rose', 'α = ⁴₂He', 'ប្រូតុង 2 + ណឺត្រុង 2', (x, y) => nucleus(x, y, 4, 7, 2));
    emit(130, 'blue', 'β⁻ = ⁰₋₁e', 'អេឡិចត្រុង', (x, y) => particle(x, y, 7, C.blue, '−', { size: 11 }));
    emit(210, 'amber', 'β⁺ = ⁰₊₁e', 'ប៉ូស៊ីត្រុង', (x, y) => particle(x, y, 7, C.amber, '+', { size: 11 }));
    emit(290, 'violet', 'γ', 'ផូតុងថាមពលខ្ពស់', (x, y) => wave(x - 20, x + 20, y, 6, 10, { color: C.violet }));
    return svg(700, 330, b);
  },

  'radiation-penetration': () => {
    const b = [];
    b.push(rect(30, 80, 60, 200, { fill: '#e2e8f0', stroke: C.line, rx: 6 }), text(60, 300, 'ប្រភព', { size: 13 }));
    b.push(rect(230, 60, 10, 240, { fill: '#fef3c7', stroke: C.amber }), text(235, 50, 'ក្រដាស', { size: 13 }));
    b.push(rect(380, 60, 22, 240, { fill: '#cbd5e1', stroke: C.mute }), text(391, 50, 'អាលុយមីញ៉ូម', { size: 13 }));
    b.push(rect(540, 60, 50, 240, { fill: '#475569', stroke: C.line }), text(565, 50, 'សំណ', { size: 13 }));
    b.push(arrow(92, 120, 226, 120, 'rose', { sw: 3 }), text(150, 108, 'α', { size: 18, weight: 700, color: C.rose }));
    b.push(arrow(92, 180, 376, 180, 'blue', { sw: 3 }), text(150, 168, 'β', { size: 18, weight: 700, color: C.blue }));
    b.push(arrow(92, 240, 536, 240, 'violet', { sw: 3 }), text(150, 228, 'γ', { size: 18, weight: 700, color: C.violet }));
    b.push(line(590, 240, 660, 240, { stroke: C.violet, sw: 1, dash: '3 4' }), text(630, 270, 'ខ្សោយខ្លាំង', { size: 11, color: C.violet }));
    return svg(690, 320, b);
  },

  'nuclear-fission': () => {
    const b = [];
    b.push(particle(60, 180, 7, '#94a3b8', 'n', { size: 10 }), arrow(70, 180, 140, 180, 'mute'), text(70, 160, 'ណឺត្រុងយឺត', { size: 12 }));
    b.push(nucleus(200, 180, 45, 7, 8), text(200, 260, '²³⁵U', { size: 15, weight: 700 }));
    b.push(arrow(260, 180, 320, 180, 'ink', { sw: 2.5 }));
    b.push(nucleus(370, 180, 46, 7, 9).map((s) => s.replace('<circle', '<circle opacity="0.9"')), text(370, 260, '²³⁶U*', { size: 15, weight: 700 }));
    b.push(arrow(430, 160, 500, 100, 'ink'), arrow(430, 200, 500, 260, 'ink'));
    b.push(nucleus(540, 90, 22, 7, 10), text(600, 95, '⁹⁴Sr', { size: 14, weight: 700, anchor: 'start' }));
    b.push(nucleus(540, 270, 26, 7, 11), text(600, 275, '¹⁴⁰Xe', { size: 14, weight: 700, anchor: 'start' }));
    b.push(particle(520, 180, 7, '#94a3b8', 'n', { size: 10 }), particle(560, 180, 7, '#94a3b8', 'n', { size: 10 }), arrow(570, 180, 640, 180, 'mute'));
    b.push(wave(440, 500, 220, 5, 12, { color: C.violet }), text(470, 240, 'γ', { size: 14, color: C.violet }));
    b.push(text(350, 340, 'ថាមពល ~200 MeV ក្នុងមួយបំបែក', { size: 15, weight: 600, color: C.rose }));
    return svg(700, 360, b);
  },

  'chain-reaction': () => {
    const b = [];
    const cy = 210;
    const N = (x, y) => nucleus(x, y, 10, 4.5, Math.round(x + y));
    b.push(particle(40, cy, 5, '#94a3b8'), arrow(48, cy, 85, cy, 'mute'), N(110, cy));
    let gen = [cy];
    let px = 110;
    [[230, 100], [370, 50], [520, 25]].forEach(([x, d]) => {
      const next = [];
      gen.forEach((py) => [-1, 1].forEach((s) => {
        const ny = py + s * d;
        b.push(arrow(px + 20, py, x - 22, ny, 'mute').replace('stroke-width="2"', 'stroke-width="1.3"'), N(x, ny));
        next.push(ny);
      }));
      gen = next;
      px = x;
    });
    [[110, '1'], [230, '2'], [370, '4'], [520, '8']].forEach(([x, t]) => b.push(text(x, 425, t, { size: 16, weight: 700 })));
    b.push(text(620, cy + 8, '…', { size: 26 }));
    return svg(680, 440, b);
  },

  'nuclear-fusion': () => {
    const b = [];
    const deut = (x, y) => [circle(x - 8, y, 12, C.rose, C.line), circle(x + 8, y, 12, '#94a3b8', C.line)];
    b.push(deut(100, 160), text(100, 200, '²H', { size: 15, weight: 700 }));
    b.push(text(170, 166, '+', { size: 24 }));
    b.push(deut(240, 160), text(240, 200, '²H', { size: 15, weight: 700 }));
    b.push(arrow(290, 160, 380, 160, 'ink', { sw: 3 }));
    b.push(circle(440, 150, 12, C.rose, C.line), circle(456, 168, 12, '#94a3b8', C.line), circle(428, 170, 12, '#94a3b8', C.line), text(442, 205, '³H', { size: 15, weight: 700 }));
    b.push(text(500, 166, '+', { size: 24 }));
    b.push(circle(560, 160, 12, C.rose, C.line), text(560, 200, '¹H', { size: 15, weight: 700 }));
    b.push(text(350, 260, 'ណ្វៃយ៉ូស្រាលពីររួមគ្នា → បញ្ចេញថាមពល (ព្រះអាទិត្យ)', { size: 15, weight: 600, color: C.rose }));
    return svg(680, 290, b);
  },

  'photon-metal-energy': () => {
    const b = [];
    const panel = (x0, ok, lab) => {
      b.push(rect(x0 + 20, 190, 280, 70, { fill: '#cbd5e1', stroke: C.line }), text(x0 + 160, 235, 'លោហៈ', { size: 14 }));
      b.push(wave(x0 + 50, x0 + 140, 110, 8, 18, { color: ok ? C.violet : C.rose }).replace(/points="([^"]+)"/, (m) => m));
      b.push(arrow(x0 + 130, 150, x0 + 160, 186, ok ? 'violet' : 'rose'));
      b.push(circle(x0 + 165, 186, 5, C.blue, C.blue));
      if (ok) b.push(arrow(x0 + 172, 180, x0 + 250, 90, 'blue', { sw: 2.5 }), text(x0 + 258, 86, 'e⁻', { size: 14, color: C.blue, anchor: 'start' }));
      else b.push(arrow(x0 + 175, 180, x0 + 250, 110, 'rose'));
      b.push(text(x0 + 90, 90, ok ? 'hf ≥ E₀' : 'hf < E₀', { size: 15, weight: 700, color: ok ? C.violet : C.rose }));
      b.push(text(x0 + 160, 290, lab, { size: 13 }));
    };
    panel(10, false, '(ក) ផូតុងផ្លាតមកវិញ');
    panel(360, true, '(ខ) អេឡិចត្រុងដាច់ចេញ');
    return svg(700, 310, b);
  },

  'photon-counting': () => {
    const b = [];
    b.push(wave(30, 100, 150, 8, 18, { color: C.violet }), text(60, 128, 'hf', { size: 14, color: C.violet }));
    b.push(rect(110, 90, 10, 120, { fill: '#a8a29e', stroke: C.line }), text(115, 236, 'ផូតូកាតូត', { size: 12 }));
    for (let i = 0; i < 4; i++) b.push(rect(150 + i * 50, 100 + (i % 2) * 60, 10, 40, { fill: '#cbd5e1', stroke: C.line }));
    b.push(path('M120,150 L155,130 L205,180 L255,120 L305,170', { stroke: C.blue, sw: 1.5 }));
    b.push(poly([[320, 120], [400, 90], [400, 210], [320, 180]], { fill: '#dbeafe', stroke: C.blue }), text(270, 260, 'ផូតូមុលទីព្លីកាទ័រ', { size: 12 }));
    b.push(rect(400, 80, 10, 140, { fill: '#a3e635', stroke: C.emerald }), text(405, 70, 'អេក្រង់ភ្លុយអរេសង់', { size: 12 }));
    b.push(rect(470, 120, 90, 60, { fill: '#334155', stroke: C.line, rx: 6 }), circle(470, 150, 18, '#1e293b', C.line), text(515, 200, 'កាមេរ៉ាវីដេអូ', { size: 12 }));
    b.push(arrow(565, 150, 640, 150, 'ink'), text(605, 140, 'សញ្ញា', { size: 12 }));
    return svg(680, 280, b);
  },

  'bohr-orbits': () => {
    const b = [];
    const [cx, cy] = [230, 200];
    [50, 100, 160].forEach((r, i) => {
      b.push(circle(cx, cy, r, 'none', C.mute, 1.4));
      b.push(text(cx + r * 0.72 + 6, cy - r * 0.72, `n = ${i + 1}`, { size: 13, anchor: 'start' }));
    });
    b.push(particle(cx, cy, 12, C.rose, '+', { size: 14 }));
    b.push(circle(cx + 100, cy, 6, C.blue, C.blue), arrow(cx + 100, cy + 4, cx + 96, cy + 40, 'blue'));
    b.push(text(500, 120, 'គន្លងកង់ទិច (គន្លងនៃភាពជាប់លាប់)', { size: 14, anchor: 'start' }).replace('x="500"', 'x="420"'));
    b.push(text(420, 150, 'អេឡិចត្រុងមិនបាត់បង់ថាមពល', { size: 13, anchor: 'start', color: C.mute }));
    b.push(text(420, 200, 'Eₙ = −13.6/n² eV', { size: 17, weight: 700, color: C.violet, anchor: 'start' }));
    return svg(700, 380, b);
  },

  'spectra-types': () => {
    const b = [];
    const rainbow = ['#7c3aed', '#3b82f6', '#06b6d4', '#22c55e', '#eab308', '#f97316', '#ef4444'];
    const x0 = 150, w = 480;
    const band = (y, kind) => {
      if (kind === 'line') {
        b.push(rect(x0, y, w, 50, { fill: '#0f172a', stroke: 'none' }));
        [[0.12, '#7c3aed'], [0.32, '#06b6d4'], [0.46, '#22c55e'], [0.8, '#ef4444']].forEach(([f, c]) => b.push(rect(x0 + f * w, y, 5, 50, { fill: c, stroke: 'none' })));
      } else {
        rainbow.forEach((c, i) => b.push(rect(x0 + (i * w) / 7, y, w / 7 + 1, 50, { fill: c, stroke: 'none' })));
        if (kind === 'abs') [0.12, 0.32, 0.46, 0.8].forEach((f) => b.push(rect(x0 + f * w, y, 5, 50, { fill: '#0f172a', stroke: 'none' })));
      }
    };
    band(40, 'cont');
    band(130, 'line');
    band(220, 'abs');
    b.push(text(140, 72, '(ក) ស្ប៉ិចជាប់', { size: 14, anchor: 'end' }), text(140, 162, '(ខ) ស្ប៉ិចឆ្នូត', { size: 14, anchor: 'end' }), text(140, 252, '(គ) ស្ប៉ិចស្រូប', { size: 14, anchor: 'end' }));
    b.push(text(390, 300, 'ឆ្នូតខ្មៅក្នុង (គ) នៅត្រង់ឆ្នូតភ្លឺក្នុង (ខ)', { size: 13, color: C.mute }));
    return svg(700, 320, b);
  },

  'absorption-emission': () => {
    const b = [];
    const lv = [[1, 290, 'E₁'], [2, 180, 'Eₙ'], [3, 80, 'Eₚ']];
    lv.forEach(([, y, s]) => b.push(line(160, y, 560, y, { stroke: C.line, sw: 2 }), text(150, y + 5, s, { size: 15, anchor: 'end' })));
    b.push(arrow(260, 290, 260, 82, 'violet', { sw: 3 }));
    b.push(wave(100, 240, 230, 7, 20, { color: C.violet }), text(170, 210, 'ស្រូប hf', { size: 13, color: C.violet }));
    b.push(arrow(440, 80, 440, 178, 'rose', { sw: 3 }));
    b.push(wave(460, 620, 130, 7, 20, { color: C.rose }), text(540, 110, 'បញ្ចេញ hf′', { size: 13, color: C.rose }));
    b.push(text(350, 335, 'hf = Eₚ − E₁        hf′ = Eₚ − Eₙ', { size: 16, weight: 700, color: C.violet }));
    return svg(680, 355, b);
  },
};
