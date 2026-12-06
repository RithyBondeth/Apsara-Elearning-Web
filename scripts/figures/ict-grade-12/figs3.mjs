// Chapter 3: អ្នកអភិវឌ្ឍកម្មវិធី (software team roles, sequential thinking, flowcharts).
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, vflow, stick, tickMark,
  fcTerm, fcProc, fcDec, fcIO, elbow, monitor,
} from './lib.mjs';

function devTeamRoles() {
  const h = 420;
  const y = 214;
  const bh = 76;
  const cols = [
    { x: 20, w: 140, lines: ['អតិថិជន', 'មានតម្រូវការ'], pal: P.slate },
    { x: 196, w: 160, lines: ['អ្នកវិភាគកម្មវិធី', 'ស្ដាប់តម្រូវការ', 'សរសេរការណែនាំលម្អិត'], pal: P.teal },
    { x: 392, w: 160, lines: ['អ្នកអភិវឌ្ឍកម្មវិធី', 'សរសេរកូដ', 'តេស្ត និងកែកំហុស'], pal: P.violet },
    { x: 588, w: 152, lines: ['កម្មវិធីរួចរាល់', 'ដំណើរការត្រឹមត្រូវ'], pal: P.green },
  ];
  const labels = ['តម្រូវការ', 'spec', 'កូដ'];
  return svg(W, h, [
    head(W, 'តួនាទីក្នុងគម្រោងអភិវឌ្ឍកម្មវិធី', ''),
    box(200, 66, 360, 62, ['អ្នកគ្រប់គ្រងគម្រោង (project manager)', 'គ្រប់គ្រងកាលវិភាគ ថវិកា និងក្រុម'], { pal: P.orange, size: 12.5, headSize: 14.5, headColor: G.orange }),
    [276, 472].map((x) => line(x, 128, x, y - 4, { stroke: G.orange, sw: 1.6, dash: '5 4' })),
    stick(90, 154, 1.1),
    cols.map((c) => box(c.x, y, c.w, bh, c.lines, { pal: c.pal, size: 12.5, headSize: 14, headColor: c.pal[0] })),
    cols.slice(0, -1).map((c, i) => [arr(c.x + c.w + 3, y + bh / 2, cols[i + 1].x - 3, y + bh / 2, C.mute, { sw: 2.2 }), t((c.x + c.w + cols[i + 1].x) / 2, y + bh / 2 - 8, labels[i], { size: 11, color: C.mute })]),
    monitor(664, 168, 1, C.line, G.greenL),
    tickMark(664, 164, 7, G.green),
    carr(664, y + bh + 4, 380, 400, 90, y + bh + 6, G.green, { sw: 2.2, dash: '6 4' }),
    t(380, 384, 'ប្រគល់ឱ្យអតិថិជនប្រើ ហើយទទួលមតិកែលម្អ', { size: 12.5, weight: 700, color: G.green }),
  ]);
}

/** Simple side-view car; stage 1 shell, 2 + engine, 3 + wheels, 4 painted. */
function car(cx, cy, stage) {
  const paint = stage >= 4;
  const body = `M${cx - 60},${cy - 14} L${cx - 60},${cy - 32} L${cx - 36},${cy - 34} L${cx - 20},${cy - 54} L${cx + 18},${cy - 54} L${cx + 36},${cy - 34} L${cx + 58},${cy - 30} L${cx + 60},${cy - 14} Z`;
  return [
    stage < 3 ? [rect(cx - 44, cy - 14, 8, 14, { fill: C.glass, stroke: 'none' }), rect(cx + 34, cy - 14, 8, 14, { fill: C.glass, stroke: 'none' })] : '',
    path(body, { fill: paint ? G.red : '#e5e7eb', stroke: paint ? '#991b1b' : C.line, sw: 1.8 }),
    poly([[cx - 15, cy - 49], [cx + 14, cy - 49], [cx + 28, cy - 35], [cx - 28, cy - 35]], { fill: '#ffffff', stroke: C.line, sw: 1.2 }),
    stage >= 2 ? [rect(cx + 34, cy - 30, 20, 13, { fill: G.orange, stroke: '#9a3412', sw: 1.2, rx: 2 }), line(cx + 38, cy - 26, cx + 50, cy - 26, { stroke: '#ffffff', sw: 1.2 })] : '',
    stage >= 3 ? [-34, 34].map((dx) => [circle(cx + dx, cy - 10, 11, '#1f2937', '#111827', 1), circle(cx + dx, cy - 10, 4, C.glass, 'none', 0)]) : '',
  ];
}

function assemblyLine() {
  const h = 400;
  const xs = [92, 236, 380, 524, 668];
  const st = [['១', 'ដាក់តួ'], ['២', 'ដាក់ម៉ាស៊ីន'], ['៣', 'ដាក់កង់'], ['៤', 'បាញ់ថ្នាំ']];
  const pals = [P.slate, P.orange, P.blue, P.red];
  return svg(W, h, [
    head(W, 'ខ្សែសង្វាក់ផលិតកម្ម', 'ភារកិច្ចធំមួយ បំបែកជាជំហានតូចៗតាមលំដាប់'),
    st.map(([n, s], i) => [box(xs[i] - 62, 84, 124, 52, [`ស្ថានីយ ${n}`, s], { pal: pals[i], size: 13, headSize: 12.5, headColor: pals[i][0] }), line(xs[i], 136, xs[i], 196, { stroke: pals[i][0], sw: 2, dash: '4 3' })]),
    box(xs[4] - 62, 84, 124, 52, ['រថយន្ត', 'រួចរាល់'], { pal: P.green, size: 13, headSize: 13, headColor: G.green }),
    tickMark(xs[4] + 44, 110, 7, G.green),
    // conveyor
    rect(20, 280, W - 40, 12, { fill: C.glass, stroke: C.line, sw: 1.4, rx: 6 }),
    Array.from({ length: 18 }, (_, i) => circle(38 + i * 40, 286, 4, '#ffffff', C.line, 1.2)),
    xs.map((x, i) => car(x, 280, i + 1)),
    arr(40, 318, W - 40, 318, C.mute, { sw: 2.2 }),
    t(W / 2, 340, 'តួរថយន្តរំកិលពីស្ថានីយមួយទៅស្ថានីយមួយ', { size: 12.5, color: C.mute }),
    note(W, h - 18, 'ស្ថានីយនីមួយៗធ្វើការងារតែមួយ ហើយលំដាប់សំខាន់ — មិនអាចបាញ់ថ្នាំមុនដាក់តួទេ'),
  ]);
}

function flowchartSymbols() {
  const rows = [
    [(cx, cy) => fcTerm(cx, cy, 130, 40, 'ចាប់ផ្ដើម'), 'ពងក្រពើ', '(terminator)', 'ចាប់ផ្ដើម ឬបញ្ចប់'],
    [(cx, cy) => fcProc(cx, cy, 130, 42, 'ដាក់កង់'), 'ចតុកោណ', '(process)', 'ភារកិច្ច ឬសកម្មភាពមួយ'],
    [(cx, cy) => fcDec(cx, cy, 130, 56, 'បាទ / ទេ?'), 'ពេជ្រ', '(decision)', 'សួរសំណួរ ហើយជ្រើសផ្លូវតាមចម្លើយ'],
    [(cx, cy) => fcIO(cx, cy, 116, 42, 'សួរអាយុ'), 'ប្រលេឡូក្រាម', '(input / output)', 'ទទួល ឬបង្ហាញទិន្នន័យ'],
    [(cx, cy) => arr(cx - 56, cy, cx + 56, cy, C.ink, { sw: 2.4 }), 'ព្រួញ', '(flow line)', 'បង្ហាញទិសដៅនៃលំហូរ'],
  ];
  const top = 72;
  const rh = 70;
  const h = top + 36 + rows.length * rh + 20;
  return svg(W, h, [
    head(W, 'និមិត្តសញ្ញាគំនូសតាងលំហូរ', ''),
    rect(20, top, W - 40, 36, { fill: C.violetL, stroke: 'none', rx: 8 }),
    t(130, top + 23, 'រូបរាង', { size: 14, weight: 700 }),
    t(320, top + 23, 'ឈ្មោះ', { size: 14, weight: 700 }),
    t(560, top + 23, 'អត្ថន័យ', { size: 14, weight: 700 }),
    rows.map(([draw, name, en, mean], i) => {
      const y = top + 36 + i * rh;
      const cy = y + rh / 2;
      return [
        i % 2 ? rect(20, y, W - 40, rh, { fill: '#f8fafc', stroke: 'none' }) : '',
        line(20, y + rh, W - 20, y + rh, { stroke: '#e2e8f0', sw: 1 }),
        draw(130, cy),
        t(320, cy - 3, name, { size: 14.5, weight: 700 }),
        t(320, cy + 16, en, { size: 12, color: C.mute }),
        t(560, cy + 5, mean, { size: 13.5 }),
      ];
    }),
  ]);
}

function carFlowchart() {
  const h = 470;
  const cx = 170;
  const ys = [92, 154, 216, 278, 340, 402];
  const labels = ['ចាប់ផ្ដើម', 'ដាក់តួ', 'ដាក់ម៉ាស៊ីន', 'ដាក់កង់', 'បាញ់ថ្នាំ', 'បញ្ចប់'];
  const ex = { x: 410, y: 130, w: 320, h: 300 };
  const f = vflow(ex.x + 70, ex.y + 50, 180, ['យកកង់', 'ដាក់លើអ័ក្ស', 'មួលខៅ', 'ពិនិត្យ'].map((s) => ({ lines: [s], pal: P.orange, h: 40 })), { gap: 20, size: 13.5 });
  return svg(W, h, [
    head(W, 'ភារកិច្ចធំ ពង្រីកជាគំនូសតាងតូច', ''),
    ys.map((y, i) => {
      const last = i === ys.length - 1;
      const shape = i === 0 || last ? fcTerm(cx, y, 150, 38, labels[i]) : fcProc(cx, y, 170, 38, labels[i], i === 3 ? P.orange : P.blue);
      return [shape, last ? '' : arr(cx, y + 20, cx, ys[i + 1] - 21, C.mute, { sw: 2 })];
    }),
    t(cx, h - 24, 'ការផលិតរថយន្ត (៤ ភារកិច្ច)', { size: 12.5, color: C.mute }),
    line(cx + 85, ys[3] - 19, ex.x, ex.y, { stroke: G.orange, sw: 1.4, dash: '5 4' }),
    line(cx + 85, ys[3] + 19, ex.x, ex.y + ex.h, { stroke: G.orange, sw: 1.4, dash: '5 4' }),
    rect(ex.x, ex.y, ex.w, ex.h, { fill: '#fffbf5', stroke: G.orange, sw: 1.8, rx: 12, dash: '7 4' }),
    t(ex.x + ex.w / 2, ex.y + 28, 'ពង្រីក «ដាក់កង់»', { size: 15, weight: 700, color: G.orange }),
    f.body,
    t(ex.x + ex.w / 2, ex.y + ex.h + 24, 'ជំហានតូចៗនៅក្នុងភារកិច្ចមួយ', { size: 12.5, color: C.mute }),
  ]);
}

function robotIcon(x, y) {
  return [
    rect(x - 12, y - 12, 24, 20, { fill: C.cyanL, stroke: C.cyan, sw: 1.8, rx: 4 }),
    circle(x - 5, y - 3, 2.6, C.cyan, 'none', 0),
    circle(x + 5, y - 3, 2.6, C.cyan, 'none', 0),
    line(x, y - 12, x, y - 19, { stroke: C.cyan, sw: 1.8 }),
    circle(x, y - 21, 2.4, G.red, 'none', 0),
    rect(x - 9, y + 9, 18, 9, { fill: C.cyan, stroke: 'none', rx: 2 }),
  ];
}

function robotRoute() {
  const h = 470;
  const wall = { stroke: C.line, sw: 4 };
  const fx = 570;
  return svg(W, h, [
    head(W, 'ការសម្រេចចិត្ត៖ ផ្លូវណាទៅផ្ទះបាយ?', ''),
    // floor plan
    rect(30, 80, 340, 330, { fill: '#fafaf9', stroke: C.line, sw: 4 }),
    line(200, 80, 200, 150, wall), line(200, 190, 200, 320, wall), line(200, 370, 200, 410, wall),
    line(200, 250, 310, 250, wall), line(350, 250, 370, 250, wall),
    path('M200,150 A40,40 0 0 1 240,190', { stroke: G.brown, sw: 1.6, dash: '3 3' }),
    line(200, 150, 240, 150, { stroke: G.brown, sw: 3 }),
    t(222, 144, 'ទ្វារ', { size: 11.5, weight: 700, color: G.brown }),
    t(115, 104, 'បន្ទប់ទទួលភ្ញៀវ', { size: 13, weight: 700 }),
    t(285, 104, 'ផ្ទះបាយ', { size: 13, weight: 700 }),
    t(285, 398, 'ផ្លូវដើរ', { size: 12, color: C.mute }),
    robotIcon(110, 306),
    // shortcut
    path('M110,286 L110,170 L278,170', { stroke: G.green, sw: 2.6, dash: '7 5' }),
    arr(268, 170, 280, 170, G.green, { sw: 2.6 }),
    t(96, 232, '៣ ជំហាន', { size: 12, weight: 700, color: G.green, anchor: 'end' }),
    t(155, 162, '៥ ជំហាន', { size: 12, weight: 700, color: G.green }),
    // detour
    path('M124,318 L124,350 L330,350 L330,206 L290,184', { stroke: G.orange, sw: 2.6, dash: '3 4' }),
    arr(296, 187, 288, 183, G.orange, { sw: 2.6 }),
    t(230, 342, '១០ ជំហាន', { size: 12, weight: 700, color: G.orange }),
    t(338, 318, '៨', { size: 12, weight: 700, color: G.orange, anchor: 'start' }),
    t(338, 246, '១២', { size: 12, weight: 700, color: G.orange, anchor: 'start' }),
    circle(290, 176, 9, G.goldL, G.gold, 2),
    // flowchart
    fcTerm(fx, 96, 140, 38, 'ចាប់ផ្ដើម'),
    arr(fx, 116, fx, 142, C.mute, { sw: 2 }),
    fcDec(fx, 182, 176, 76, 'ទ្វារបើកទេ?'),
    elbow([[fx - 88, 182], [478, 182], [478, 266]], G.green),
    elbow([[fx + 88, 182], [664, 182], [664, 266]], G.orange),
    t(fx - 108, 174, 'បាទ', { size: 12.5, weight: 700, color: G.green }),
    t(fx + 108, 174, 'ទេ', { size: 12.5, weight: 700, color: G.orange }),
    fcProc(478, 292, 146, 50, ['ផ្លូវកាត់', '៣ + ៥ ជំហាន'], P.green),
    fcProc(664, 292, 146, 50, ['ផ្លូវវាង', '១០ + ៨ + ១២ ជំហាន'], P.orange),
    elbow([[478, 317], [478, 360], [fx - 72, 360], [fx - 72, 374]], C.mute),
    elbow([[664, 317], [664, 360], [fx + 72, 360], [fx + 72, 374]], C.mute),
    fcTerm(fx, 394, 170, 40, 'ដល់ផ្ទះបាយ', P.gold),
    note(W, h - 16, 'ផ្លូវទាំងពីរនាំទៅកន្លែងតែមួយ — ប្រអប់ពេជ្រជ្រើសផ្លូវតាមស្ថានភាពទ្វារ'),
  ]);
}

function ticketMachineFlowchart() {
  const h = 520;
  const cx = 300;
  return svg(W, h, [
    head(W, 'រង្វិលជុំ៖ ម៉ាស៊ីនលក់សំបុត្រភាពយន្ត 18+', ''),
    fcTerm(cx, 86, 140, 36, 'ចាប់ផ្ដើម'),
    arr(cx, 104, cx, 132, C.mute, { sw: 2 }),
    fcProc(cx, 154, 190, 40, '១ រង់ចាំអតិថិជន'),
    arr(cx, 174, cx, 200, C.mute, { sw: 2 }),
    fcIO(cx, 222, 170, 40, '២ សួរអាយុ'),
    arr(cx, 242, cx, 266, C.mute, { sw: 2 }),
    fcDec(cx, 306, 186, 78, '៣ អាយុ ≥ 18?'),
    arr(cx, 345, cx, 372, G.green, { sw: 2 }),
    t(cx + 20, 362, 'បាទ', { size: 12.5, weight: 700, color: G.green, anchor: 'start' }),
    fcProc(cx, 394, 190, 40, '៤ យកប្រាក់', P.green),
    arr(cx, 414, cx, 440, C.mute, { sw: 2 }),
    fcProc(cx, 462, 190, 40, '៥ ចេញសំបុត្រ', P.green),
    // yes loop (left)
    elbow([[cx - 95, 462], [110, 462], [110, 154], [cx - 97, 154]], C.violet, { sw: 2.2 }),
    t(98, 310, 'រង្វិលជុំ', { size: 13, weight: 700, color: C.violet, anchor: 'end' }),
    t(98, 328, '(loop)', { size: 12, color: C.violet, anchor: 'end' }),
    // no branch (right)
    arr(cx + 93, 306, 488, 306, G.red, { sw: 2 }),
    t(cx + 116, 298, 'ទេ', { size: 12.5, weight: 700, color: G.red }),
    fcProc(590, 306, 200, 50, ['បង្ហាញ', '«សូមអភ័យទោស»'], P.red),
    elbow([[590, 281], [590, 154], [cx + 97, 154]], C.violet, { sw: 2.2 }),
    t(600, 214, 'ត្រឡប់ទៅរង់ចាំ', { size: 12, color: C.violet, anchor: 'start' }),
    t(cx, 500, 'ម៉ាស៊ីនមិនបញ្ចប់ទេ — វាត្រឡប់ទៅជំហាន ១ ដើម្បីបម្រើអតិថិជនបន្ទាប់', { size: 12.5, color: C.mute, italic: true }),
  ]);
}

export const FIGS3 = {
  'dev-team-roles': devTeamRoles,
  'assembly-line': assemblyLine,
  'flowchart-symbols': flowchartSymbols,
  'car-flowchart': carFlowchart,
  'robot-route': robotRoute,
  'ticket-machine-flowchart': ticketMachineFlowchart,
};
