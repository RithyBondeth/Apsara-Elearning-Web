// ជំពូកទី៣៖ តម្រូវផ្សេងៗរបស់សារពាង្គកាយ — lesson figures (schematic, not to scale).
import { B, C, G, svg, t, title, rect, line, path, circle, ell, callout, arr, carr } from './lib.mjs';

const rad = (d) => (d * Math.PI) / 180;
const pol = (cx, cy, r, a) => [+(cx + r * Math.cos(rad(a))).toFixed(1), +(cy + r * Math.sin(rad(a))).toFixed(1)];

const NERVE = '#ca8a04';
const SENS = '#2563eb';
const INTER = '#7c3aed';
const MOTOR = '#dc2626';

/** Rounded box with a bold first line and smaller lines under it, centred on (cx, cy). */
function box(cx, cy, w, h, lines, o = {}) {
  const { fill = '#ffffff', stroke = C.line, color = C.ink, size = 15 } = o;
  const out = [rect(cx - w / 2, cy - h / 2, w, h, { fill, stroke, sw: 1.6, rx: 12 })];
  const lh = 21;
  const y0 = cy - ((lines.length - 1) * lh) / 2 + 5;
  lines.forEach((s, i) => out.push(t(cx, y0 + i * lh, s, { size: i ? 13 : size, weight: i ? 400 : 700, color: i ? C.ink : color })));
  return out;
}

/** Arc of a circle from angle a1 to a2 (degrees, clockwise on screen). */
function arc(cx, cy, r, a1, a2, o = {}) {
  const [x1, y1] = pol(cx, cy, r, a1);
  const [x2, y2] = pol(cx, cy, r, a2);
  const sweep = (((a2 - a1) % 360) + 360) % 360;
  return path(`M${x1},${y1} A${r},${r} 0 ${sweep > 180 ? 1 : 0} 1 ${x2},${y2}`, o);
}

// ── Neuron ─────────────────────────────────────────────────────────────────
function neuron() {
  const W = 960;
  const H = 400;
  const cx = 190;
  const cy = 200;
  const out = [title(W, 'រូបផ្គុំណឺរ៉ូន (ណឺរ៉ូនចលករ)')];
  // Dendrites: main branches that fork twice.
  for (const a of [120, 150, 180, 210, 240, 270, 90]) {
    const [x0, y0] = pol(cx, cy, 40, a);
    const [x1, y1] = pol(cx, cy, 88, a);
    out.push(line(x0, y0, x1, y1, { stroke: INTER, sw: 4 }));
    for (const d of [-22, 22]) {
      const [x2, y2] = pol(x1, y1, 38, a + d);
      out.push(line(x1, y1, x2, y2, { stroke: INTER, sw: 2.6 }));
      for (const e of [-18, 18]) {
        const [x3, y3] = pol(x2, y2, 20, a + d + e);
        out.push(line(x2, y2, x3, y3, { stroke: INTER, sw: 1.6 }));
      }
    }
  }
  // Cell body + nucleus.
  out.push(circle(cx, cy, 44, '#ede9fe', INTER, 2), circle(cx - 4, cy - 2, 16, '#c4b5fd', INTER, 1.6), circle(cx - 4, cy - 2, 5, INTER, INTER, 1));
  // Axon with myelin sheath segments.
  const ax0 = cx + 42;
  const ax1 = 760;
  out.push(line(ax0, cy, ax1, cy, { stroke: INTER, sw: 4 }));
  for (let x = 270; x + 62 < ax1 - 20; x += 80) out.push(rect(x, cy - 13, 64, 26, { fill: '#fef3c7', stroke: NERVE, sw: 1.6, rx: 12 }));
  // Axon terminals.
  for (const [dx, dy] of [
    [70, -70],
    [86, -24],
    [86, 24],
    [70, 70],
  ]) {
    const ex = ax1 + dx;
    const ey = cy + dy;
    out.push(path(`M${ax1},${cy} Q${ax1 + dx * 0.5},${cy + dy * 0.2} ${ex},${ey}`, { stroke: INTER, sw: 2.6 }), circle(ex, ey, 7, '#c4b5fd', INTER, 1.6));
  }
  // Impulse direction.
  out.push(arr(250, cy + 70, 700, cy + 70, MOTOR, { sw: 3 }), t(475, cy + 96, 'ទិសអាំងភ្លុចប្រសាទ៖ ដង់ទ្រីត → តួកោសិកា → អាក់សូន → ចុងអាក់សូន', { size: 14, weight: 700, color: MOTOR }));
  out.push(
    callout(...pol(cx, cy, 118, 120), 160, 382, 'ដង់ទ្រីត (ទទួល)', { weight: 700 }),
    callout(cx + 30, cy - 30, 300, 70, 'តួកោសិកា'),
    callout(cx - 4, cy - 2, 360, 110, 'ណ្វៃយ៉ូ'),
    callout(342, cy - 13, 470, 70, 'ស្រោមមីយ៉េលីន', { color: '#a16207', weight: 700 }),
    callout(560, cy, 600, 120, 'អាក់សូន (នាំចេញ)', { weight: 700 }),
    callout(ax1 + 70, cy - 70, 820, 56, 'ចុងអាក់សូន'),
  );
  return svg(W, H, out);
}

// ── Synapse ────────────────────────────────────────────────────────────────
function synapse() {
  const W = 900;
  const H = 500;
  const cx = 420;
  const out = [title(W, 'ស៊ីណាប់៖ ការបញ្ជូនសារពីណឺរ៉ូនមួយ ទៅណឺរ៉ូនមួយទៀត')];
  // Presynaptic terminal (bulb with stem from the top).
  out.push(path(`M${cx - 40},50 L${cx - 40},110 Q${cx - 180},120 ${cx - 180},200 Q${cx - 180},262 ${cx - 120},262 L${cx + 120},262 Q${cx + 180},262 ${cx + 180},200 Q${cx + 180},120 ${cx + 40},110 L${cx + 40},50`, { fill: '#ede9fe', stroke: INTER, sw: 2.2 }));
  // Vesicles.
  const ves = [
    [cx - 110, 170],
    [cx - 50, 150],
    [cx + 20, 165],
    [cx + 95, 175],
    [cx - 80, 215],
    [cx + 50, 215],
  ];
  for (const [x, y] of ves) {
    out.push(circle(x, y, 18, '#ffffff', INTER, 1.6));
    for (const [dx, dy] of [
      [-6, -4],
      [5, -6],
      [0, 5],
      [7, 4],
      [-6, 7],
    ])
      out.push(circle(x + dx, y + dy, 2.6, B.sugar, 'none', 0));
  }
  // A vesicle fusing with the membrane, releasing transmitter into the cleft.
  out.push(path(`M${cx - 18},262 Q${cx - 18},242 ${cx},242 Q${cx + 18},242 ${cx + 18},262`, { fill: '#ffffff', stroke: INTER, sw: 1.6 }));
  // Cleft with transmitter molecules.
  for (const [x, y] of [
    [cx - 8, 270],
    [cx + 10, 276],
    [cx - 26, 280],
    [cx + 30, 284],
    [cx - 4, 288],
    [cx + 50, 274],
    [cx - 50, 284],
  ])
    out.push(circle(x, y, 3.2, B.sugar, 'none', 0));
  // Postsynaptic dendrite with receptors.
  out.push(rect(cx - 230, 298, 460, 120, { fill: '#dbeafe', stroke: SENS, sw: 2.2, rx: 18 }));
  for (let x = cx - 150; x <= cx + 150; x += 50) {
    out.push(path(`M${x - 9},298 L${x - 9},290 M${x + 9},298 L${x + 9},290`, { stroke: '#0f766e', sw: 4 }));
    if (Math.abs(x - cx) <= 50) out.push(circle(x, 291, 3.2, B.sugar, 'none', 0));
  }
  // Arrows: impulse in, new impulse out.
  out.push(arr(cx - 70, 56, cx - 70, 112, MOTOR, { sw: 3 }), t(cx - 82, 80, 'អាំងភ្លុចមកដល់', { size: 13, anchor: 'end', weight: 700, color: MOTOR }));
  out.push(arr(cx - 120, 384, cx + 120, 384, MOTOR, { sw: 3 }), t(cx, 408, 'អាំងភ្លុចថ្មី', { size: 13, weight: 700, color: MOTOR }));
  const L = 680;
  out.push(
    callout(cx + 150, 150, L, 130, 'ចុងអាក់សូន', { weight: 700, color: INTER }),
    callout(cx + 95, 175, L, 180, 'ថង់តូចៗ (ផ្ទុកណឺរ៉ូនបញ្ជូនសារ)'),
    callout(cx + 50, 274, L, 240, 'ណឺរ៉ូនបញ្ជូនសារ', { color: B.sugar, weight: 700 }),
    callout(cx + 190, 280, L, 290, 'លំហស៊ីណាប់'),
    callout(cx + 150, 292, L, 336, 'ទទួល', { color: '#0f766e', weight: 700 }),
    callout(cx + 200, 400, L, 400, 'ដង់ទ្រីតណឺរ៉ូនបន្ទាប់', { color: SENS, weight: 700 }),
  );
  out.push(t(W / 2, H - 22, 'សញ្ញា៖ អគ្គិសនី → គីមី (ឆ្លងលំហ) → អគ្គិសនី — តែមួយទិស', { size: 15, weight: 700 }));
  return svg(W, H, out);
}

// ── Brain (sagittal, schematic) ────────────────────────────────────────────
function brain() {
  const W = 980;
  const H = 540;
  const out = [title(W, 'ផ្នែកសំខាន់ៗនៃខួរក្បាល (កាត់បណ្ដោយ)')];
  // Cerebrum.
  out.push(path('M300,330 C250,300 250,170 330,120 C410,70 560,70 640,120 C710,165 720,260 680,320 C650,355 600,350 560,330 L360,340 C335,342 315,338 300,330 Z', { fill: '#fce7f3', stroke: '#db2777', sw: 2.2 }));
  // Folds (gyri) as short arcs.
  for (const [x, y, r, a1, a2] of [
    [360, 160, 40, 200, 320],
    [450, 120, 44, 210, 330],
    [550, 125, 42, 200, 330],
    [630, 180, 40, 250, 20],
    [330, 240, 36, 120, 250],
    [660, 270, 32, 300, 60],
  ])
    out.push(arc(x, y, r, a1, a2, { stroke: '#f472b6', sw: 2 }));
  // Corpus callosum.
  out.push(path('M380,255 Q480,200 600,255', { stroke: '#a78bfa', sw: 10 }));
  // Thalamus, hypothalamus, pituitary.
  out.push(ell(480, 285, 42, 22, { fill: '#bfdbfe', stroke: SENS, sw: 1.6 }));
  out.push(ell(438, 320, 24, 14, { fill: '#fed7aa', stroke: B.sugar, sw: 1.6 }));
  out.push(line(430, 333, 424, 352, { stroke: B.sugar, sw: 3 }), circle(422, 362, 10, '#fecaca', MOTOR, 1.6));
  // Brain stem and spinal cord.
  out.push(path('M500,305 L560,305 L566,430 L520,430 Z', { fill: '#ddd6fe', stroke: INTER, sw: 2 }));
  out.push(rect(522, 430, 42, 90, { fill: '#ddd6fe', stroke: INTER, sw: 2, rx: 6 }));
  // Cerebellum.
  out.push(ell(660, 380, 90, 56, { fill: '#fef3c7', stroke: '#ca8a04', sw: 2 }));
  for (const dy of [-30, -15, 0, 15, 30]) out.push(path(`M${600},${380 + dy} Q${660},${380 + dy - 10} ${738},${380 + dy}`, { stroke: '#eab308', sw: 1.4 }));
  // Front marker.
  out.push(arr(300, 72, 230, 72, C.mute, { sw: 2 }), t(310, 77, 'ខាងមុខ (មុខ)', { size: 13, anchor: 'start', color: C.mute }));
  const L = 240;
  const R = 780;
  out.push(
    callout(330, 200, L, 140, 'ខួរធំ (ការគិត ភាសា)', { weight: 700, color: '#be185d' }),
    callout(400, 240, L, 230, 'បាច់ប្រសាទភ្ជាប់អឌ្ឍគោលខួរ', { color: INTER }),
    callout(438, 320, L, 320, 'អ៊ីប៉ូតាឡាមុស — ស្រេក ឃ្លាន សីតុណ្ហភាព', { color: B.sugar, weight: 700 }),
    callout(422, 366, L, 380, 'អ៊ីប៉ូភីស', { color: MOTOR }),
    callout(500, 278, R, 230, 'តាឡាមុស — បញ្ជូនបន្ត', { color: SENS, weight: 700 }),
    callout(740, 360, R, 320, 'ខួរតូច — តុល្យភាព ចលនា', { color: '#a16207', weight: 700 }),
    callout(512, 410, L, 440, 'ខួរកញ្ចឹងក — ដង្ហើម បេះដូង', { color: INTER, weight: 700 }),
    callout(564, 490, R, 490, 'ខួរឆ្អឹងខ្នង'),
  );
  return svg(W, H, out);
}

// ── Reflex arc ─────────────────────────────────────────────────────────────
function reflexArc() {
  const W = 980;
  const H = 540;
  const cx = 690;
  const cy = 260;
  const out = [title(W, 'ធ្នូរេភ្លិច៖ ដកដៃពីវត្ថុក្ដៅ')];
  // Spinal cord cross-section: white matter + butterfly grey matter.
  out.push(ell(cx, cy, 120, 100, { fill: '#ffffff', stroke: C.mute, sw: 2 }));
  for (const [dx, dy, rx, ry, rot] of [
    [-34, -46, 15, 40, -22],
    [34, -46, 15, 40, 22],
    [-40, 42, 24, 40, 22],
    [40, 42, 24, 40, -22],
  ])
    out.push(ell(cx + dx, cy + dy, rx, ry, { fill: '#d1d5db', stroke: 'none', rot }));
  out.push(rect(cx - 44, cy - 12, 88, 24, { fill: '#d1d5db', stroke: 'none', rx: 8 }));
  out.push(t(cx, cy - 112, 'ខាងខ្នង', { size: 12, color: C.mute }), t(cx, cy + 122, 'ខាងពោះ', { size: 12, color: C.mute }));
  out.push(circle(cx, cy, 5, '#ffffff', '#6b7280', 1.2));
  // Skin + receptor (hand on a hot pan, left top), muscle (left bottom).
  out.push(rect(60, 96, 150, 22, { fill: '#fb923c', stroke: '#c2410c', sw: 1.6, rx: 6 }), t(135, 88, 'វត្ថុក្ដៅ', { size: 13, weight: 700, color: '#c2410c' }));
  out.push(rect(70, 118, 130, 34, { fill: '#fde7d4', stroke: '#b45309', sw: 1.4, rx: 14 }), t(135, 172, 'ស្បែកម្រាមដៃ', { size: 12, color: '#b45309' }));
  out.push(circle(150, 128, 7, '#bfdbfe', SENS, 1.8));
  out.push(ell(170, 400, 90, 36, { fill: '#fecaca', stroke: MOTOR, sw: 1.8 }));
  for (const dx of [-50, -25, 0, 25, 50]) out.push(line(170 + dx, 372, 170 + dx, 428, { stroke: '#f87171', sw: 1 }));
  // Sensory neuron: receptor → dorsal root ganglion → dorsal horn.
  const gx = 520;
  const gy = 170;
  out.push(path(`M150,128 C260,110 420,140 ${gx},${gy}`, { stroke: SENS, sw: 3.4 }));
  out.push(ell(gx, gy, 26, 18, { fill: '#dbeafe', stroke: SENS, sw: 1.6 }), circle(gx, gy, 7, SENS, SENS, 1));
  out.push(path(`M${gx + 8},${gy + 2} C${gx + 60},${gy + 10} ${cx - 60},${cy - 70} ${cx - 34},${cy - 40}`, { stroke: SENS, sw: 3.4 }));
  // Interneuron.
  out.push(path(`M${cx - 34},${cy - 40} C${cx - 20},${cy - 10} ${cx - 30},${cy + 20} ${cx - 34},${cy + 44}`, { stroke: INTER, sw: 3.4 }));
  // Motor neuron: cell body in ventral horn → ventral root → muscle.
  out.push(circle(cx - 36, cy + 50, 9, MOTOR, MOTOR, 1));
  out.push(path(`M${cx - 40},${cy + 54} C${cx - 100},${cy + 80} 520,${cy + 80} 440,330 C360,370 300,392 260,398`, { stroke: MOTOR, sw: 3.4 }));
  // Direction arrows on each neuron.
  out.push(arr(300, 117, 340, 121, SENS, { sw: 3 }), arr(410, 345, 370, 362, MOTOR, { sw: 3 }));
  // Step numbers.
  const step = (x, y, n, col) => [circle(x, y, 13, col, 'none', 0), t(x, y + 5, n, { size: 13, weight: 700, color: '#ffffff' })];
  out.push(step(150, 205, '1', SENS), step(380, 100, '2', SENS), step(cx - 76, cy + 2, '3', INTER), step(470, 380, '4', MOTOR), step(170, 455, '5', MOTOR));
  // Legend.
  const lg = [
    ['1 ទទួល (ក្នុងស្បែក)', SENS],
    ['2 ណឺរ៉ូនវិញ្ញាណនាំ', SENS],
    ['3 អន្តរណឺរ៉ូន', INTER],
    ['4 ណឺរ៉ូនចលករ', MOTOR],
    ['5 សាច់ដុំ (ដកដៃ)', MOTOR],
  ];
  lg.forEach(([s, col], i) => out.push(t(40 + i * 186, H - 24, s, { size: 13, anchor: 'start', weight: 700, color: col })));
  const R = 830;
  out.push(
    callout(cx + 38, cy - 60, R, 140, 'សារធាតុប្រផេះ (រាង H)'),
    callout(cx + 100, cy + 40, R, 300, 'សារធាតុស'),
    callout(gx + 14, gy - 14, 560, 96, 'កង់គ្លីយ៉ុងឫសខ្នង', { color: SENS }),
    callout(590, 341, R, 400, 'ឫសពោះ (ចលករ)', { color: MOTOR }),
  );
  return svg(W, H, out);
}

// ── Organisation of the nervous system ─────────────────────────────────────
function nervousOrganisation() {
  const W = 980;
  const H = 520;
  const out = [title(W, 'ការរៀបចំប្រព័ន្ធប្រសាទមនុស្ស')];
  const l = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: C.mute, sw: 1.8 });
  // Links first so boxes sit on top.
  out.push(l(490, 96, 490, 116), l(220, 116, 660, 116), l(220, 116, 220, 140), l(660, 116, 660, 140));
  out.push(l(220, 204, 220, 236), l(120, 236, 320, 236), l(120, 236, 120, 262), l(320, 236, 320, 262));
  out.push(l(660, 204, 660, 236), l(520, 236, 810, 236), l(520, 236, 520, 262), l(810, 236, 810, 262));
  out.push(l(810, 326, 810, 360), l(690, 360, 900, 360), l(690, 360, 690, 384), l(900, 360, 900, 384));
  out.push(box(490, 72, 260, 48, ['ប្រព័ន្ធប្រសាទ'], { fill: '#f1f5f9', size: 17 }));
  out.push(box(220, 172, 300, 64, ['មជ្ឈមណ្ឌលប្រសាទ', 'ទទួល វិភាគ សម្រេចចិត្ត'], { fill: '#ede9fe', stroke: INTER, color: INTER }));
  out.push(box(660, 172, 360, 64, ['បរិមណ្ឌលប្រសាទ', 'សរសៃលលាដ៍ក្បាល ១២ គូ · ឆ្អឹងខ្នង ៣១ គូ'], { fill: '#fef3c7', stroke: NERVE, color: '#a16207' }));
  out.push(box(120, 294, 170, 64, ['ខួរក្បាល', 'ក្នុងលលាដ៍ក្បាល'], { fill: '#ffffff', stroke: INTER }));
  out.push(box(320, 294, 170, 64, ['ខួរឆ្អឹងខ្នង', 'ក្នុងឆ្អឹងខ្នង'], { fill: '#ffffff', stroke: INTER }));
  out.push(box(520, 294, 240, 64, ['សូម៉ាទិច', 'ឆន្ទៈ · សាច់ដុំជាប់ឆ្អឹង'], { fill: '#ffffff', stroke: NERVE }));
  out.push(box(810, 294, 250, 64, ['ស្វ័យប្រវត្តិ', 'អឆន្ទៈ · សរីរាង្គខាងក្នុង'], { fill: '#ffffff', stroke: NERVE }));
  out.push(box(690, 416, 200, 64, ['ស៊ីមប៉ាទិច', 'ប្រយុទ្ធ ឬរត់'], { fill: '#fee2e2', stroke: MOTOR, color: MOTOR }));
  out.push(box(900, 416, 150, 64, ['ប៉ារ៉ាស៊ីមប៉ាទិច', 'សម្រាក រំលាយ'], { fill: '#dcfce7', stroke: B.leaf, color: B.leaf, size: 14 }));
  out.push(t(40, 400, 'បរិមណ្ឌលប្រសាទមានផ្លូវពីរទិស៖', { size: 14, anchor: 'start', weight: 700 }));
  out.push(arr(40, 430, 90, 430, SENS, { sw: 2.6 }), t(100, 435, 'ផ្លូវវិញ្ញាណនាំ៖ សរីរាង្គវិញ្ញាណ → មជ្ឈមណ្ឌល', { size: 13, anchor: 'start', color: SENS }));
  out.push(arr(40, 462, 90, 462, MOTOR, { sw: 2.6 }), t(100, 467, 'ផ្លូវចលករ៖ មជ្ឈមណ្ឌល → សាច់ដុំ ក្រពេញ', { size: 13, anchor: 'start', color: MOTOR }));
  return svg(W, H, out);
}

// ── Eye (sagittal section) ─────────────────────────────────────────────────
function eye() {
  const W = 1000;
  const H = 560;
  const cx = 500;
  const cy = 290;
  const out = [title(W, 'ទម្រង់គ្រាប់ភ្នែក (កាត់បណ្ដោយ)')];
  // Vitreous body.
  out.push(circle(cx, cy, 166, '#f1f5f9', 'none', 0));
  // Three coats, open at the front.
  out.push(arc(cx, cy, 168, 213, 147, { stroke: '#64748b', sw: 8 }));
  out.push(arc(cx, cy, 160, 215, 145, { stroke: '#7c2d12', sw: 5 }));
  out.push(arc(cx, cy, 153, 217, 143, { stroke: '#db2777', sw: 4 }));
  // Cornea + aqueous chamber.
  const [tx, ty] = pol(cx, cy, 168, 213);
  const [bx, by] = pol(cx, cy, 168, 147);
  out.push(path(`M${tx},${ty} Q${cx - 250},${cy} ${bx},${by} Z`, { fill: '#e0f2fe', stroke: 'none' }));
  out.push(path(`M${tx},${ty} Q${cx - 250},${cy} ${bx},${by}`, { stroke: '#0891b2', sw: 4 }));
  // Ciliary bodies, suspensory ligaments, lens, iris.
  const lx = 386;
  out.push(ell(lx - 18, ty + 18, 12, 9, { fill: '#a16207', stroke: '#7c2d12', sw: 1 }), ell(lx - 18, by - 18, 12, 9, { fill: '#a16207', stroke: '#7c2d12', sw: 1 }));
  for (const d of [-6, 0, 6]) {
    out.push(line(lx - 12 + d, ty + 24, lx + d * 0.5, cy - 60, { stroke: '#a8a29e', sw: 1 }));
    out.push(line(lx - 12 + d, by - 24, lx + d * 0.5, cy + 60, { stroke: '#a8a29e', sw: 1 }));
  }
  out.push(ell(lx, cy, 24, 64, { fill: '#fef9c3', stroke: '#ca8a04', sw: 2 }));
  out.push(line(358, ty + 28, 358, cy - 30, { stroke: '#92400e', sw: 8 }), line(358, cy + 30, 358, by - 28, { stroke: '#92400e', sw: 8 }));
  // Fovea, blind spot, optic nerve.
  const [fx, fy] = pol(cx, cy, 153, 0);
  out.push(circle(fx, fy, 7, '#fde047', '#ca8a04', 1.4));
  const [sx, sy] = pol(cx, cy, 158, 20);
  out.push(path(`M${sx},${sy} L${sx + 110},${sy + 40}`, { stroke: '#ca8a04', sw: 30 }), path(`M${sx},${sy} L${sx + 110},${sy + 40}`, { stroke: '#fde68a', sw: 24 }));
  out.push(circle(sx, sy, 8, '#ffffff', '#ca8a04', 1.4));
  // Callouts: front structures left, coats right.
  const L = 230;
  out.push(
    callout(lx - 18, ty + 18, L, 112, 'អង្គស៊ីលីយែ', { color: '#a16207' }),
    callout(358, cy - 60, L, 168, 'ប្រស្រីភ្នែក', { color: '#92400e', weight: 700 }),
    callout(320, cy - 30, L, 224, 'ករនេ (ថ្លា)', { color: '#0891b2', weight: 700 }),
    callout(358, cy, L, 280, 'រន្ធប្រស្រី'),
    callout(338, cy + 40, L, 336, 'អ៊ុយម័រទឹក', { color: '#0891b2' }),
    callout(lx + 4, cy + 50, L, 392, 'កែវភ្នែក', { color: '#a16207', weight: 700 }),
    callout(lx - 4, cy + 72, L, 448, 'សរសៃចំណង'),
  );
  const R = 790;
  out.push(
    callout(...pol(cx, cy, 168, -62), R, 100, 'ស្ក្លេរ៉ូទិច (ស)', { weight: 700 }),
    callout(...pol(cx, cy, 160, -42), R, 150, 'កូរ៉ូអ៊ីត (សរសៃឈាម)', { color: '#7c2d12' }),
    callout(...pol(cx, cy, 153, -22), R, 200, 'រេទីន (កោសិការួសពន្លឺ)', { color: '#db2777', weight: 700 }),
    callout(fx, fy, R, 260, 'ស្នាមលឿង (ឃើញច្បាស់បំផុត)', { color: '#a16207' }),
    callout(sx, sy, R, 330, 'ចំណុចខ្វាក់'),
    callout(sx + 90, sy + 33, R, 400, 'សរសៃប្រសាទអុបទិច', { color: '#a16207', weight: 700 }),
    callout(cx + 40, cy + 90, R, 460, 'អ៊ុយម័រទន់'),
  );
  return svg(W, H, out);
}

// ── Accommodation ──────────────────────────────────────────────────────────
function accommodation() {
  const W = 1000;
  const H = 630;
  const out = [title(W, 'ការសម្របតម្រូវ៖ មើលជិត និងមើលឆ្ងាយ')];
  const ray = '#f59e0b';
  const panel = (cy, near) => {
    const ex = 360;
    const r = 110;
    const lx = 278;
    const o = [];
    o.push(circle(ex, cy, r, '#f8fafc', '#64748b', 3));
    o.push(arc(ex, cy, r - 6, 300, 60, { stroke: '#db2777', sw: 3 }));
    // Ciliary muscles: bigger when contracted (near).
    const cr = near ? [12, 9] : [8, 6];
    const cyl = cy - 74;
    const cyb = cy + 74;
    o.push(ell(lx, cyl, cr[0], cr[1], { fill: '#a16207', stroke: '#7c2d12', sw: 1 }), ell(lx, cyb, cr[0], cr[1], { fill: '#a16207', stroke: '#7c2d12', sw: 1 }));
    const ry = near ? 44 : 54;
    const rx = near ? 24 : 11;
    if (near) {
      o.push(path(`M${lx},${cyl + 8} Q${lx + 14},${cyl + 22} ${lx},${cy - ry}`, { stroke: '#a8a29e', sw: 1.6 }));
      o.push(path(`M${lx},${cyb - 8} Q${lx + 14},${cyb - 22} ${lx},${cy + ry}`, { stroke: '#a8a29e', sw: 1.6 }));
    } else {
      o.push(line(lx, cyl + 6, lx, cy - ry, { stroke: '#57534e', sw: 1.8 }), line(lx, cyb - 6, lx, cy + ry, { stroke: '#57534e', sw: 1.8 }));
    }
    o.push(ell(lx, cy, rx, ry, { fill: '#fef9c3', stroke: '#ca8a04', sw: 2 }));
    // Rays.
    const fx = ex + r - 6;
    if (near) {
      o.push(arr(170, cy - 46, 170, cy, '#0f766e', { sw: 3, both: false }).replace('marker-end', 'marker-start'));
      o.push(t(170, cy + 24, 'វត្ថុជិត', { size: 13, weight: 700, color: '#0f766e' }));
      for (const dy of [-30, 30]) o.push(line(170, cy - 44, lx, cy + dy, { stroke: ray, sw: 2 }), line(lx, cy + dy, fx, cy + 20, { stroke: ray, sw: 2 }));
    } else {
      o.push(t(60, cy - 44, 'វត្ថុឆ្ងាយ (កាំរស្មីស្រប)', { size: 13, weight: 700, color: '#0f766e', anchor: 'start' }));
      for (const dy of [-30, 30]) o.push(arr(60, cy + dy, 150, cy + dy, ray, { sw: 2 }), line(150, cy + dy, lx, cy + dy, { stroke: ray, sw: 2 }), line(lx, cy + dy, fx, cy, { stroke: ray, sw: 2 }));
    }
    o.push(circle(fx, near ? cy + 20 : cy, 4, ray, 'none', 0));
    o.push(callout(lx, cyb, 220, cy + 128, 'អង្គស៊ីលីយែ', { size: 13 }), callout(lx + rx - 2, cy + 20, 420, cy + 128, 'កែវភ្នែក', { size: 13 }));
    // Summary card.
    const x = 560;
    const y = cy - 92;
    const col = near ? MOTOR : SENS;
    o.push(rect(x, y, 400, 184, { fill: near ? '#fef2f2' : '#eff6ff', stroke: col, sw: 1.6, rx: 14 }));
    o.push(t(x + 20, y + 34, near ? 'ក. មើលវត្ថុជិត' : 'ខ. មើលវត្ថុឆ្ងាយ', { size: 16, weight: 700, color: col, anchor: 'start' }));
    const rows = near
      ? ['អង្គស៊ីលីយែ៖ កន្ត្រាក់', 'សរសៃចំណង៖ ធូរ', 'កែវភ្នែក៖ ក្រាស់ (ប៉ោងខ្លាំង)', 'កម្លាំងបត់ពន្លឺ៖ ខ្លាំង']
      : ['អង្គស៊ីលីយែ៖ បន្ធូរ', 'សរសៃចំណង៖ តឹង (ទាញកែវ)', 'កែវភ្នែក៖ ស្ដើង', 'កម្លាំងបត់ពន្លឺ៖ ខ្សោយ'];
    rows.forEach((s, i) => o.push(t(x + 28, y + 72 + i * 30, s, { size: 14, anchor: 'start' })));
    return o;
  };
  out.push(panel(180, true), panel(475, false));
  out.push(line(30, 328, W - 30, 328, { stroke: G.grid, sw: 1 }));
  return svg(W, H, out);
}

// ── Ear ────────────────────────────────────────────────────────────────────
function ear() {
  const W = 1000;
  const H = 560;
  const cy = 270;
  const out = [title(W, 'ទម្រង់ត្រចៀក')];
  // Region headings with brackets.
  const reg = (x1, x2, s, col) => [line(x1 + 4, 70, x2 - 4, 70, { stroke: col, sw: 3 }), t((x1 + x2) / 2, 60, s, { size: 15, weight: 700, color: col })];
  out.push(reg(40, 340, 'ត្រចៀកក្រៅ', '#b45309'), reg(340, 470, 'ត្រចៀកកណ្ដាល', SENS), reg(470, 720, 'ត្រចៀកក្នុង', MOTOR));
  // Temporal bone background.
  out.push(rect(300, 110, 460, 330, { fill: '#f5f5f4', stroke: 'none', rx: 30 }));
  // Pinna.
  out.push(path(`M110,140 C40,160 30,300 80,380 C100,410 130,400 128,370 C120,330 100,300 118,${cy + 20} L118,${cy - 20} C118,200 130,170 110,140 Z`, { fill: '#fde7d4', stroke: '#b45309', sw: 2 }));
  // Ear canal.
  out.push(rect(116, cy - 20, 220, 40, { fill: '#fff7ed', stroke: 'none' }), line(116, cy - 20, 336, cy - 20, { stroke: '#b45309', sw: 2 }), line(116, cy + 20, 336, cy + 20, { stroke: '#b45309', sw: 2 }));
  // Sound waves.
  for (const dy of [-8, 8]) out.push(arr(150, cy + dy, 300, cy + dy, SENS, { sw: 2, dash: '6 4' }));
  out.push(t(225, cy - 30, 'រលកសូរ', { size: 13, color: SENS, weight: 700 }));
  // Middle-ear cavity + eardrum.
  out.push(ell(405, cy - 10, 66, 78, { fill: '#eff6ff', stroke: SENS, sw: 1.4, dash: '6 4' }));
  out.push(line(338, cy - 44, 344, cy + 44, { stroke: INTER, sw: 5 }));
  // Ossicles.
  out.push(path(`M342,${cy - 10} L372,${cy - 44} L404,${cy - 36} L440,${cy - 6} L458,${cy - 6}`, { stroke: '#78716c', sw: 7 }));
  for (const [x, y] of [
    [372, cy - 44],
    [404, cy - 36],
    [440, cy - 6],
  ])
    out.push(circle(x, y, 7, '#d6d3d1', '#78716c', 1.6));
  // Oval window.
  out.push(ell(466, cy - 6, 5, 16, { fill: '#fde68a', stroke: '#a16207', sw: 1.6 }));
  // Eustachian tube.
  out.push(path(`M420,${cy + 60} C430,${cy + 120} 460,${cy + 160} 520,${cy + 210}`, { stroke: '#f9a8d4', sw: 18 }), path(`M420,${cy + 60} C430,${cy + 120} 460,${cy + 160} 520,${cy + 210}`, { stroke: '#fdf2f8', sw: 12 }));
  // Vestibule + semicircular canals.
  out.push(ell(512, cy - 10, 40, 30, { fill: '#fecaca', stroke: MOTOR, sw: 1.8 }));
  out.push(arc(500, cy - 82, 38, 120, 60, { stroke: MOTOR, sw: 9 }), arc(500, cy - 82, 38, 120, 60, { stroke: '#fee2e2', sw: 5 }));
  out.push(arc(552, cy - 74, 32, 150, 90, { stroke: MOTOR, sw: 9 }), arc(552, cy - 74, 32, 150, 90, { stroke: '#fee2e2', sw: 5 }));
  out.push(ell(532, cy - 52, 48, 16, { stroke: MOTOR, sw: 9 }), ell(532, cy - 52, 48, 16, { stroke: '#fee2e2', sw: 5 }));
  // Cochlea spiral.
  const pts = [];
  for (let a = 0; a <= 900; a += 12) {
    const r = 58 - (a / 900) * 50;
    pts.push(pol(600, cy + 50, r, a + 180));
  }
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  out.push(path(`M${540},${cy + 10} L${pts[0][0]},${pts[0][1]}`, { stroke: MOTOR, sw: 14 }), path(d, { stroke: MOTOR, sw: 14 }), path(d, { stroke: '#fee2e2', sw: 9 }));
  // Auditory nerve.
  out.push(path(`M600,${cy + 50} C650,${cy + 30} 700,${cy - 10} 780,${cy - 30}`, { stroke: NERVE, sw: 10 }), path(`M600,${cy + 50} C650,${cy + 30} 700,${cy - 10} 780,${cy - 30}`, { stroke: '#fde68a', sw: 6 }));
  out.push(arr(790, cy - 32, 840, cy - 44, NERVE, { sw: 3 }), t(848, cy - 40, 'ខួរក្បាល', { size: 14, weight: 700, color: '#a16207', anchor: 'start' }));
  out.push(
    callout(60, 300, 60, 470, 'ស្លឹកត្រចៀក', { weight: 700, color: '#b45309' }),
    callout(230, cy + 20, 230, 400, 'ប្រឡាយត្រចៀក (ក្អែលត្រចៀក)'),
    callout(342, cy + 36, 300, 460, 'ក្រដាសត្រចៀក', { color: INTER, weight: 700 }),
    callout(372, cy - 44, 250, 120, 'ឆ្អឹងតូចៗបី', { color: '#57534e', weight: 700 }),
    callout(466, cy + 6, 600, 410, 'បង្អួចរាងពងក្រពើ'),
    callout(520, cy + 200, 600, 490, 'ប្រហោងអឺស្តាស (ទៅបំពង់ក)', { color: '#be185d', weight: 700 }),
    callout(552, cy - 106, 640, 110, 'បំពង់ពាក់កណ្ដាលរង្វង់ — លំនឹង', { color: MOTOR, weight: 700 }),
    callout(650, cy + 60, 780, 350, 'បំពង់រាងគូទខ្យង — ស្ដាប់', { color: MOTOR, weight: 700 }),
    callout(720, cy - 12, 780, 290, 'សរសៃប្រសាទសោតវិញ្ញាណ', { color: '#a16207' }),
  );
  return svg(W, H, out);
}

// ── Skin cross-section ─────────────────────────────────────────────────────
function skin() {
  const W = 1000;
  const H = 580;
  const x0 = 250;
  const x1 = 720;
  const top = 130;
  const ep = 178;
  const de = 400;
  const bot = 500;
  const out = [title(W, 'កាត់ទទឹងស្បែក')];
  // Layers.
  out.push(rect(x0, de, x1 - x0, bot - de, { fill: '#fefce8', stroke: 'none' }));
  for (let x = x0 + 20; x < x1; x += 40) for (const y of [425, 470]) out.push(circle(x + (y % 2 ? 0 : 18), y, 16, '#fef9c3', '#eab308', 1));
  out.push(rect(x0, ep, x1 - x0, de - ep, { fill: '#fff1f2', stroke: 'none' }));
  let wave = `M${x0},${ep}`;
  for (let x = x0; x < x1; x += 40) wave += ` Q${x + 10},${ep + 14} ${x + 20},${ep} Q${x + 30},${ep - 14} ${x + 40},${ep}`;
  out.push(path(`M${x0},${top} L${x1},${top} L${x1},${ep} ${wave.replace(`M${x0},${ep}`, '').split(' ').reverse().join(' ')} Z`, { fill: 'none', stroke: 'none' }));
  out.push(rect(x0, top, x1 - x0, ep - top, { fill: '#fde7d4', stroke: 'none' }), path(wave, { stroke: '#c2410c', sw: 1.6 }));
  out.push(rect(x0, top, x1 - x0, 10, { fill: '#e7c2a0', stroke: 'none' }));
  out.push(rect(x0, top, x1 - x0, bot - top, { fill: 'none', stroke: C.mute, sw: 1.6 }));
  // Blood vessels.
  out.push(path(`M${x0},350 C340,330 420,370 520,345 S660,330 ${x1},352`, { stroke: MOTOR, sw: 5 }), path(`M${x0},365 C340,345 420,385 520,360 S660,345 ${x1},367`, { stroke: SENS, sw: 5 }));
  for (const x of [400, 600]) out.push(path(`M${x},352 C${x - 10},300 ${x + 12},250 ${x},${ep + 16}`, { stroke: MOTOR, sw: 2 }));
  // Hair, follicle and sebaceous gland.
  out.push(ell(310, 300, 20, 52, { fill: '#fde68a', stroke: '#a16207', sw: 1.6 }));
  out.push(line(312, 340, 300, 60, { stroke: '#44403c', sw: 5 }));
  out.push(ell(342, 236, 20, 13, { fill: '#fef08a', stroke: '#ca8a04', sw: 1.6 }), line(328, 240, 314, 246, { stroke: '#ca8a04', sw: 2 }));
  // Sweat gland, duct and pore.
  const sg = [500, 372];
  let coil = `M${sg[0] - 20},${sg[1]}`;
  for (let i = 0; i < 5; i++) coil += ` q10,-16 20,0 q10,16 20,0`;
  out.push(path(coil, { stroke: '#0891b2', sw: 4 }));
  out.push(path(`M${sg[0] - 20},${sg[1]} C${sg[0] - 30},330 ${sg[0] + 10},280 ${sg[0] - 10},240 S${sg[0] + 4},170 ${sg[0]},${top}`, { stroke: '#0891b2', sw: 3 }));
  out.push(path(`M${sg[0] - 6},${top - 6} q6,-14 12,0 q-6,10 -12,0`, { fill: '#7dd3fc', stroke: '#0891b2', sw: 1 }));
  // Receptors and nerves.
  out.push(path(`M${x1},300 C660,290 640,260 620,${ep + 26}`, { stroke: NERVE, sw: 2.4 }));
  out.push(ell(620, ep + 20, 9, 14, { fill: '#fde68a', stroke: NERVE, sw: 1.6 }));
  for (const r of [26, 19, 12, 6]) out.push(ell(640, 330, r, r * 0.62, { fill: r === 26 ? '#fef3c7' : 'none', stroke: NERVE, sw: 1.4 }));
  out.push(path(`M${x1},336 L666,332`, { stroke: NERVE, sw: 2.4 }));
  out.push(path(`M420,300 L425,250 M425,250 L415,${ep + 18} M425,250 L438,${ep + 16} M425,250 L426,${ep + 22}`, { stroke: NERVE, sw: 1.8 }));
  out.push(path(`M${x0},310 C330,312 380,305 420,300`, { stroke: NERVE, sw: 2.4 }));
  // Layer names inside the block (right edge).
  out.push(t(x1 - 8, top + 34, 'អេពីឌែម', { size: 14, weight: 700, anchor: 'end', color: '#9a3412' }), t(x1 - 8, de - 10, 'ឌែម', { size: 14, weight: 700, anchor: 'end', color: '#9f1239' }), t(x1 - 8, bot - 12, 'ជាលិកាខ្លាញ់', { size: 14, weight: 700, anchor: 'end', color: '#a16207' }));
  const L = 220;
  out.push(
    callout(302, 90, L, 90, 'សក់ (កេរ៉ាទីន)', { weight: 700 }),
    callout(276, top + 5, L, 150, 'ស្រទាប់កោសិកាស្លាប់', { size: 13 }),
    callout(342, 236, L, 220, 'ក្រពេញសេបូម (ខ្លាញ់)', { color: '#a16207', weight: 700 }),
    callout(310, 320, L, 290, 'ឫសសក់'),
    callout(425, 250, L, 250, 'ចុងសរសៃប្រសាទ (ឈឺ ក្ដៅ ត្រជាក់)', { color: '#a16207', size: 13 }).map((s) => s),
    callout(x0 + 40, 358, L, 360, 'សរសៃឈាម', { color: MOTOR }),
  );
  const R = 760;
  out.push(
    callout(sg[0], top - 6, R, 90, 'រន្ធញើស', { color: '#0891b2' }),
    callout(620, ep + 20, R, 200, 'ទទួលប៉ះ', { color: '#a16207', weight: 700 }),
    callout(664, 330, R, 300, 'ទទួលសម្ពាធ', { color: '#a16207', weight: 700 }),
    callout(sg[0] + 80, sg[1], R, 380, 'ក្រពេញញើស (ទឹក អំបិល)', { color: '#0891b2', weight: 700 }),
  );
  return svg(W, H, out);
}

// ── Peptide vs steroid hormone action ──────────────────────────────────────
function hormoneAction() {
  const W = 1000;
  const H = 560;
  const out = [title(W, 'យន្តការសកម្មភាពអរម៉ូនពីរប្រភេទ')];
  const cell = (x) => [rect(x, 160, 440, 330, { fill: '#f8fafc', stroke: '#94a3b8', sw: 1 }), line(x, 160, x + 440, 160, { stroke: '#f59e0b', sw: 8 }), line(x, 160, x + 440, 160, { stroke: '#fef3c7', sw: 4 })];
  // Panel A — peptide.
  out.push(t(250, 66, 'ក. អរម៉ូនប៉ិបទីត (ឧ. អាំងស៊ុយលីន អាដ្រេណាលីន)', { size: 15, weight: 700, color: SENS }));
  out.push(cell(30));
  out.push(circle(140, 104, 16, SENS, 'none', 0), t(166, 108, 'អរម៉ូន = អ្នកនាំសារទីមួយ', { size: 13, anchor: 'start', color: SENS, weight: 700 }));
  out.push(arr(140, 122, 140, 142, SENS, { sw: 2.4 }));
  out.push(path('M124,146 L124,176 L156,176 L156,146', { stroke: INTER, sw: 6 }), t(140, 200, 'ទទួលលើភ្នាស', { size: 12, color: INTER }));
  out.push(ell(210, 184, 20, 13, { fill: '#dcfce7', stroke: B.leaf, sw: 1.6 }), t(210, 189, 'G', { size: 13, weight: 700, color: B.leaf }));
  out.push(rect(270, 150, 60, 38, { fill: '#fee2e2', stroke: MOTOR, sw: 1.6, rx: 8 }), t(338, 176, 'អាដេនីឡាតស៊ីក្លាស', { size: 12, color: MOTOR, anchor: 'start' }));
  out.push(arr(160, 184, 188, 184, C.mute, { sw: 1.8 }), arr(232, 180, 266, 172, C.mute, { sw: 1.8 }));
  out.push(t(300, 262, 'ATP → AMPc', { size: 16, weight: 700, color: MOTOR }), arr(300, 192, 300, 242, MOTOR, { sw: 2 }));
  out.push(t(300, 284, 'អ្នកនាំសារទីពីរ', { size: 12, color: MOTOR }));
  out.push(arr(300, 294, 300, 330, C.mute, { sw: 2 }), box(300, 362, 210, 52, ['អង់ស៊ីមសកម្ម'], { fill: '#ffffff', stroke: C.mute, size: 14 }));
  out.push(arr(300, 390, 300, 414, C.mute, { sw: 2 }), t(300, 438, 'គ្លីកូសែន → គ្លុយកូស (ថ្លើម)', { size: 13, weight: 700 }));
  out.push(ell(110, 400, 50, 36, { fill: B.nucleusL, stroke: B.nucleus, sw: 1.4 }), t(110, 405, 'ណ្វៃយ៉ូ', { size: 12, color: B.nucleus }));
  out.push(t(250, 520, 'ទទួលលើភ្នាស · លឿន · ពង្រីកសញ្ញា', { size: 14, weight: 700, color: SENS }));
  // Panel B — steroid.
  out.push(line(500, 80, 500, H - 20, { stroke: G.grid, sw: 1 }));
  out.push(t(750, 66, 'ខ. អរម៉ូនស្តេរ៉ូអ៊ីត (ឧ. អ័រស្ត្រូសែន ក័រទីសូល)', { size: 15, weight: 700, color: B.sugar }));
  out.push(cell(530));
  out.push(rect(604, 90, 32, 26, { fill: B.sugar, stroke: 'none', rx: 6 }), t(646, 108, 'អរម៉ូន (រលាយក្នុងខ្លាញ់)', { size: 13, anchor: 'start', color: B.sugar, weight: 700 }));
  out.push(arr(620, 120, 620, 204, B.sugar, { sw: 2.4 }), t(632, 186, 'ឆ្លងភ្នាស', { size: 12, anchor: 'start', color: B.sugar }));
  out.push(rect(604, 212, 32, 26, { fill: B.sugar, stroke: 'none', rx: 6 }), path('M600,232 L600,250 L640,250 L640,232', { stroke: INTER, sw: 6 }), t(680, 236, 'ភ្ជាប់ទទួលក្នុងកោសិកា', { size: 12, anchor: 'start', color: INTER }));
  out.push(ell(760, 370, 150, 80, { fill: B.nucleusL, stroke: B.nucleus, sw: 1.6 }), t(760, 312, 'ណ្វៃយ៉ូ', { size: 13, weight: 700, color: B.nucleus }));
  out.push(carr(626, 258, 640, 320, 690, 352, INTER, { sw: 2.2 }));
  let dna = 'M650,372';
  for (let x = 650; x < 860; x += 20) dna += ` q5,-10 10,0 q5,10 10,0`;
  out.push(path(dna, { stroke: SENS, sw: 2.4 }), path(dna.replace('M650,372', 'M650,382'), { stroke: SENS, sw: 2.4 }));
  out.push(rect(700, 360, 40, 34, { fill: 'none', stroke: MOTOR, sw: 2, rx: 6 }), t(760, 410, 'ហ្សែនត្រូវបើក', { size: 12, color: MOTOR, weight: 700 }));
  out.push(carr(820, 360, 880, 300, 900, 250, '#0f766e', { sw: 2.2 }), t(905, 280, 'ARNm', { size: 13, anchor: 'start', weight: 700, color: '#0f766e' }));
  out.push(box(860, 206, 140, 44, ['ប្រូតេអ៊ីនថ្មី'], { fill: '#ffffff', stroke: '#0f766e', color: '#0f766e', size: 14 }));
  out.push(t(750, 520, 'ទទួលក្នុងកោសិកា · យឺត · ឥទ្ធិពលយូរ', { size: 14, weight: 700, color: B.sugar }));
  return svg(W, H, out);
}

// ── Main endocrine glands ──────────────────────────────────────────────────
function endocrineGlands() {
  const W = 960;
  const H = 660;
  const cx = 480;
  const body = '#f1f5f9';
  const edge = '#cbd5e1';
  const out = [title(W, 'ក្រពេញអង់ដូគ្រីនសំខាន់ៗ')];
  // Silhouette.
  out.push(line(cx - 72, 200, cx - 120, 420, { stroke: edge, sw: 38 }), line(cx - 72, 200, cx - 120, 420, { stroke: body, sw: 34 }));
  out.push(line(cx + 72, 200, cx + 120, 420, { stroke: edge, sw: 38 }), line(cx + 72, 200, cx + 120, 420, { stroke: body, sw: 34 }));
  out.push(rect(cx - 70, 440, 62, 200, { fill: body, stroke: edge, sw: 2, rx: 26 }), rect(cx + 8, 440, 62, 200, { fill: body, stroke: edge, sw: 2, rx: 26 }));
  out.push(rect(cx - 90, 180, 180, 290, { fill: body, stroke: edge, sw: 2, rx: 44 }));
  out.push(rect(cx - 20, 150, 40, 40, { fill: body, stroke: 'none' }), circle(cx, 104, 54, body, edge, 2));
  // Glands.
  out.push(ell(cx - 2, 98, 12, 8, { fill: '#fed7aa', stroke: B.sugar, sw: 1.4 }));
  out.push(circle(cx, 118, 7, '#fecaca', MOTOR, 1.4));
  out.push(ell(cx - 12, 166, 11, 8, { fill: '#c4b5fd', stroke: INTER, sw: 1.4 }), ell(cx + 12, 166, 11, 8, { fill: '#c4b5fd', stroke: INTER, sw: 1.4 }));
  for (const [x, y] of [
    [cx - 15, 161],
    [cx - 15, 171],
    [cx + 15, 161],
    [cx + 15, 171],
  ])
    out.push(circle(x, y, 2.4, '#7c3aed', 'none', 0));
  out.push(ell(cx, 212, 20, 14, { fill: '#bbf7d0', stroke: B.leaf, sw: 1.4 }));
  out.push(ell(cx - 20, 258, 34, 22, { fill: '#fbcfe8', stroke: '#db2777', sw: 1.4, rot: -15 }));
  out.push(ell(cx - 40, 318, 14, 22, { fill: '#fecaca', stroke: '#b91c1c', sw: 1.2 }), ell(cx + 40, 318, 14, 22, { fill: '#fecaca', stroke: '#b91c1c', sw: 1.2 }));
  out.push(ell(cx - 40, 292, 11, 7, { fill: '#fbbf24', stroke: '#a16207', sw: 1.4 }), ell(cx + 40, 292, 11, 7, { fill: '#fbbf24', stroke: '#a16207', sw: 1.4 }));
  out.push(ell(cx + 6, 276, 40, 8, { fill: '#fde68a', stroke: '#ca8a04', sw: 1.4, rot: -8 }));
  out.push(ell(cx - 30, 410, 9, 6, { fill: '#f9a8d4', stroke: '#be185d', sw: 1.4 }), ell(cx + 30, 410, 9, 6, { fill: '#f9a8d4', stroke: '#be185d', sw: 1.4 }));
  out.push(ell(cx, 470, 22, 14, { fill: 'none', stroke: '#0f766e', sw: 1.8, dash: '4 3' }));
  const L = 330;
  const R = 630;
  out.push(
    callout(cx - 12, 98, L, 70, 'អ៊ីប៉ូតាឡាមុស (ADH អុកស៊ីតូស៊ីន)', { color: B.sugar, weight: 700 }),
    callout(cx - 6, 120, L, 122, 'អ៊ីប៉ូភីស (GH TSH ACTH FSH LH ...)', { color: MOTOR, weight: 700 }),
    callout(cx - 22, 166, L, 174, 'ទីរ៉ូអ៊ីត (ទីរ៉ុកស៊ីន កាល់ស៊ីតូនីន)', { color: INTER, weight: 700 }),
    callout(cx - 15, 171, L, 214, 'ប៉ារ៉ាទីរ៉ូអ៊ីត (PTH)', { color: INTER }),
    callout(cx - 18, 214, L, 254, 'ទីមុស (ទីម៉ូស៊ីន)', { color: B.leaf, weight: 700 }),
    callout(cx - 30, 410, L, 410, 'អូវែ — ស្ត្រី (អ័រស្ត្រូសែន ប្រូសេស្តេរ៉ូន)', { color: '#be185d', weight: 700 }),
  );
  out.push(
    callout(cx - 4, 250, R, 214, 'ក្រពះ (កាស្ទ្រីន)', { color: '#db2777' }),
    callout(cx + 48, 290, R, 260, 'ក្រពេញលើតម្រងនោម (អាដ្រេណាលីន ក័រទីសូល)', { color: '#a16207', weight: 700 }),
    callout(cx + 40, 272, R, 306, 'លំពែង (អាំងស៊ុយលីន គ្លុយកាហ្គុន)', { color: '#ca8a04', weight: 700 }),
    callout(cx + 52, 324, R, 352, 'តម្រងនោម', { color: '#b91c1c', size: 13 }),
    callout(cx + 20, 476, R, 470, 'ពងស្វាស — បុរស (តេស្តូស្តេរ៉ូន)', { color: '#0f766e', weight: 700 }),
  );
  return svg(W, H, out);
}

// ── Blood glucose negative feedback ────────────────────────────────────────
function glucoseFeedback() {
  const W = 1000;
  const H = 540;
  const out = [title(W, 'ការរក្សាគ្លុយកូសក្នុងឈាម (តំណបត្រឡប់អវិជ្ជមាន)')];
  const ins = SENS;
  const glu = B.sugar;
  const yT = 120;
  const yB = 420;
  const yM = 270;
  // Arrows (drawn first).
  out.push(arr(160, yM - 36, 160, yT + 38, C.mute, { sw: 2.4 }), t(172, (yM + yT) / 2 + 5, 'ញ៉ាំអាហារ', { size: 13, anchor: 'start', weight: 700 }));
  out.push(arr(160, yM + 36, 160, yB - 38, C.mute, { sw: 2.4 }), t(172, (yM + yB) / 2 + 5, 'ហាត់ប្រាណ ឬតមអាហារ', { size: 13, anchor: 'start', weight: 700 }));
  out.push(arr(282, yT, 358, yT, ins, { sw: 2.6 }), arr(602, yT, 676, yT, ins, { sw: 2.6 }));
  out.push(arr(282, yB, 358, yB, glu, { sw: 2.6 }), arr(602, yB, 676, yB, glu, { sw: 2.6 }));
  out.push(line(820, yT + 40, 820, yM - 16, { stroke: ins, sw: 2.6 }), arr(820, yM - 16, 282, yM - 16, ins, { sw: 2.6 }));
  out.push(line(820, yB - 40, 820, yM + 16, { stroke: glu, sw: 2.6 }), arr(820, yM + 16, 282, yM + 16, glu, { sw: 2.6 }));
  out.push(rect(440, yM - 12, 230, 24, { fill: '#ffffff', stroke: 'none' }), t(555, yM + 5, 'តំណបត្រឡប់អវិជ្ជមាន', { size: 14, weight: 700, color: C.mute }));
  // Boxes.
  out.push(box(160, yM, 240, 64, ['គ្លុយកូសធម្មតា', 'ប្រហែល 0,9 g/L'], { fill: '#f1f5f9', stroke: C.ink }));
  out.push(box(160, yT, 240, 70, ['គ្លុយកូសកើន', '(ក្រោយបាយ)'], { fill: '#eff6ff', stroke: ins, color: ins }));
  out.push(box(480, yT, 240, 70, ['កោសិកា β (លំពែង)', 'បញ្ចេញអាំងស៊ុយលីន'], { fill: '#eff6ff', stroke: ins, color: ins }));
  out.push(box(820, yT, 280, 80, ['គ្លុយកូសចូលកោសិកា', 'ថ្លើម សាច់ដុំ ស្តុកជាគ្លីកូសែន', '→ គ្លុយកូសធ្លាក់'], { fill: '#eff6ff', stroke: ins, color: ins }));
  out.push(box(160, yB, 240, 70, ['គ្លុយកូសធ្លាក់', '(ឃ្លាន ហត់)'], { fill: '#fff7ed', stroke: glu, color: glu }));
  out.push(box(480, yB, 240, 70, ['កោសិកា α (លំពែង)', 'បញ្ចេញគ្លុយកាហ្គុន'], { fill: '#fff7ed', stroke: glu, color: glu }));
  out.push(box(820, yB, 280, 80, ['ថ្លើមបំបែកគ្លីកូសែន', '→ គ្លុយកូសចូលឈាម', '→ គ្លុយកូសកើន'], { fill: '#fff7ed', stroke: glu, color: glu }));
  out.push(t(W / 2, H - 20, 'ជំងឺទឹកនោមផ្អែម៖ អាំងស៊ុយលីនមិនគ្រប់ ឬមិនមានប្រសិទ្ធភាព → ផ្លូវខាងលើមិនដំណើរការ → គ្លុយកូសខ្ពស់ជាប់', { size: 14, weight: 700, color: MOTOR }));
  return svg(W, H, out);
}

export const FIGS3 = {
  'bio-c3-neuron': neuron,
  'bio-c3-synapse': synapse,
  'bio-c3-brain': brain,
  'bio-c3-reflex-arc': reflexArc,
  'bio-c3-nervous-organisation': nervousOrganisation,
  'bio-c3-eye': eye,
  'bio-c3-accommodation': accommodation,
  'bio-c3-ear': ear,
  'bio-c3-skin': skin,
  'bio-c3-hormone-action': hormoneAction,
  'bio-c3-endocrine-glands': endocrineGlands,
  'bio-c3-glucose-feedback': glucoseFeedback,
};
