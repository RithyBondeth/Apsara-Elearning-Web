// Chapters 15–20: The Monarchy · Living in Cambodia · Education · Poverty · National Museum · AIDS Education.
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, pill, panels,
  pairs, hub, stepNum, stick, tickMark, crossMark, lineChart, ringCycle,
} from './lib.mjs';

// ---------------------------------------------------------------- Chapter 15

function constitutionalMonarchyStructure() {
  const h = 470;
  const cols = [
    ['LEGISLATIVE', 'National Assembly', '+ Senate', 'make laws', P.blue],
    ['EXECUTIVE', 'Royal Government:', 'Prime Minister & ministers', 'carry out laws', P.orange],
    ['JUDICIAL', 'the courts', '', 'judge cases', P.violet],
  ];
  return svg(W, h, [
    head(W, 'Cambodia: a constitutional monarchy'),
    rect(160, 66, 440, 74, { fill: G.goldL, stroke: G.gold, sw: 2.2, rx: 12 }),
    t(380, 94, 'THE KING', { size: 18, weight: 700, color: G.brown }),
    t(380, 116, 'Head of State · symbol of national unity', { size: 13 }),
    t(380, 133, 'reigns, but does not govern', { size: 12.5, italic: true, color: G.brown }),
    pill(680, 103, 'Constitution 1993', P.slate, { size: 12 }),
    ...cols.flatMap(([name, a, b, job, pal], i) => {
      const x = 40 + i * 236;
      return [
        line(x + 106, 140, x + 106, 176, { stroke: C.mute, sw: 1.6, dash: '5 4' }),
        rect(x, 180, 212, 150, { fill: pal[1], stroke: pal[0], sw: 2, rx: 10 }),
        t(x + 106, 210, name, { size: 15, weight: 700, color: pal[0] }),
        t(x + 106, 244, a, { size: 13.5 }),
        b ? t(x + 106, 264, b, { size: 13.5 }) : '',
        pill(x + 106, 304, job, pal, { solid: true, size: 12.5 }),
      ];
    }),
    rect(40, 392, 680, 50, { fill: G.greenL, stroke: G.green, sw: 2, rx: 10 }),
    t(380, 422, 'THE PEOPLE — vote in elections', { size: 15, weight: 700, color: G.green }),
    arr(146, 390, 146, 334, G.green, { sw: 2.6 }),
    t(156, 368, 'elect', { size: 12.5, color: G.green, anchor: 'start', italic: true }),
  ]);
}

function twoKingsTimeline() {
  const h = 440;
  const x0 = 50, x1 = 720, a = 1920, b = 2016;
  const X = (v) => x0 + ((v - a) / (b - a)) * (x1 - x0);
  const row = (y, color, fill, name, evs) => [
    t(x0, y - 44, name, { size: 15, weight: 700, color, anchor: 'start' }),
    line(x0, y, x1, y, { stroke: color, sw: 4 }),
    ...evs.flatMap(([yr, l1, l2, up, dx = 0]) => {
      const x = X(yr);
      const ly = up ? y - 18 : y + 26;
      return [
        circle(x, y, 6, fill, color, 2.4),
        t(x + dx, up && l2 ? ly - 15 : ly, l1, { size: 12.5, weight: 700, color }),
        l2 ? t(x + dx, up ? ly : ly + 15, l2, { size: 11.5 }) : '',
      ];
    }),
  ];
  const sharedYears = [1953, 1993, 2004];
  return svg(W, h, [
    head(W, 'Two kings of modern Cambodia'),
    ...sharedYears.map((yr) => line(X(yr), 96, X(yr), 360, { stroke: C.mute, sw: 1.3, dash: '4 4' })),
    ...row(170, G.gold, G.goldL, 'King Norodom Sihanouk (1922–2012)', [
      [1922, '1922', 'born', false],
      [1941, '1941', 'crowned', true],
      [1953, '1953', 'independence', false],
      [1955, '1955', 'abdicates', true, 14],
      [1993, '1993', 'king again', true],
      [2004, '2004', 'King-Father', false, 6],
      [2012, '2012', 'dies', true],
    ]),
    ...row(310, C.blue, C.blueL, 'King Norodom Sihamoni (born 1953)', [
      [1953, '1953', 'born 14 May', false],
      [1968, 'studies', 'in Prague', true],
      [1984, 'teaches dance', 'in France', true],
      [1993, '1993', 'ambassador to UNESCO', false, -20],
      [2004, '2004', 'crowned 29 Oct', true, 10],
    ]),
    ...[1920, 1940, 1960, 1980, 2000].map((yr) => t(X(yr), 392, String(yr), { size: 11.5, color: C.mute })),
    line(x0, 380, x1, 380, { stroke: C.line, sw: 1.2 }),
    note(W, h - 14, 'Dotted lines join the years that matter for both kings: 1953, 1993 and 2004.'),
  ]);
}

// ---------------------------------------------------------------- Chapter 16

function cityVsCountry() {
  const h = 470;
  const building = (x, y, w, hh, fill) => [rect(x, y - hh, w, hh, { fill, stroke: '#64748b', sw: 1 }), ...Array.from({ length: Math.floor(hh / 16) - 1 }, (_, i) => [rect(x + 5, y - hh + 8 + i * 16, 6, 7, { fill: '#e0f2fe', stroke: 'none' }), rect(x + w - 11, y - hh + 8 + i * 16, 6, 7, { fill: '#e0f2fe', stroke: 'none' })])];
  const palm = (x, y) => [line(x, y, x + 3, y - 46, { stroke: G.brown, sw: 3 }), circle(x + 3, y - 50, 12, G.green, 'none', 0), circle(x - 6, y - 44, 7, G.green, 'none', 0), circle(x + 12, y - 44, 7, G.green, 'none', 0)];
  const stilt = (x, y) => [poly([[x - 30, y - 34], [x, y - 54], [x + 30, y - 34]], { fill: G.brown, stroke: 'none' }), rect(x - 24, y - 34, 48, 20, { fill: '#d6b48a', stroke: G.brown, sw: 1 }), ...[-20, 0, 20].map((d) => line(x + d, y - 14, x + d, y, { stroke: G.brown, sw: 2 }))];
  const p = panels(W, 200, [
    { head: 'CITY', pal: P.blue, mark: 'plus', items: [] },
    { head: 'COUNTRYSIDE', pal: P.green, mark: 'plus', items: [] },
  ], { h: 250 });
  const list = (x, plus, minus) => [
    ...plus.map((s, i) => [t(x, 278 + i * 26, '+', { size: 18, weight: 700, color: G.green }), t(x + 16, 283 + i * 26, s, { size: 13.5, anchor: 'start' })]),
    ...minus.map((s, i) => [t(x, 278 + (plus.length + i) * 26 + 8, '−', { size: 18, weight: 700, color: G.red }), t(x + 16, 283 + (plus.length + i) * 26 + 8, s, { size: 13.5, anchor: 'start' })]),
  ];
  return svg(W, h, [
    head(W, 'City life and country life'),
    rect(20, 66, 340, 124, { fill: '#e2e8f0', stroke: 'none', rx: 10 }),
    building(40, 184, 44, 100, '#94a3b8'), building(92, 184, 36, 70, '#cbd5e1'), building(136, 184, 50, 112, '#64748b'), building(194, 184, 40, 84, '#94a3b8'), building(242, 184, 46, 64, '#cbd5e1'), building(296, 184, 44, 96, '#94a3b8'),
    rect(400, 66, 340, 124, { fill: '#ecfccb', stroke: 'none', rx: 10 }),
    ...[0, 1, 2, 3].map((i) => line(410, 160 + i * 8, 600, 160 + i * 8, { stroke: '#84cc16', sw: 1.4, dash: '3 5' })),
    palm(440, 150), palm(700, 150), palm(660, 156), stilt(560, 150),
    arr(560, 126, 210, 126, C.violet, { sw: 2.6, dash: '8 5' }),
    rect(330, 106, 100, 26, { fill: '#ffffff', stroke: C.violet, sw: 1.2, rx: 13 }),
    t(380, 124, 'migration', { size: 12.5, weight: 700, color: C.violet }),
    p.body,
    ...list(44, ['jobs', 'universities', 'hospitals'], ['traffic', 'pollution', 'high rent']),
    ...list(424, ['fresh air', 'cheap food', 'strong community'], ['fewer jobs', 'far from hospitals']),
  ]);
}

function khmerFestivalCalendar() {
  const h = 500;
  const cx = 250, cy = 280, R = 170, r = 96;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ang = (m) => -Math.PI / 2 + (m / 12) * Math.PI * 2;
  const pt = (m, rad) => [cx + rad * Math.cos(ang(m)), cy + rad * Math.sin(ang(m))];
  const sector = (m0, m1, fill) => {
    const [ax, ay] = pt(m0, R), [bx, by] = pt(m1, R), [cx2, cy2] = pt(m1, r), [dx, dy] = pt(m0, r);
    const large = m1 - m0 > 6 ? 1 : 0;
    return path(`M${ax},${ay} A${R},${R} 0 ${large},1 ${bx},${by} L${cx2},${cy2} A${r},${r} 0 ${large},0 ${dx},${dy} Z`, { fill, stroke: '#ffffff', sw: 2 });
  };
  const fests = [
    [3, 4, G.orange, 'Khmer New Year', 'April · 3 days: water, games, pagoda', 100],
    [4, 5, G.brown, 'Royal Ploughing Ceremony', 'May · start of the rice season', 168],
    [8.6, 9.6, C.violet, 'Pchum Ben', 'Sep/Oct · 15 days: food for ancestors', 236],
    [9.6, 10.6, C.blue, 'Water Festival', 'Oct/Nov · boat races, lit boats', 304],
  ];
  return svg(W, h, [
    head(W, 'The big Khmer festivals in one year'),
    ...months.map((_, i) => sector(i, i + 1, i % 2 ? '#f1f5f9' : '#e2e8f0')),
    ...fests.map(([m0, m1, c]) => sector(m0, m1, c)),
    ...months.map((mn, i) => { const [x, y] = pt(i + 0.5, (R + r) / 2); const on = fests.some(([m0, m1]) => i + 0.5 > m0 && i + 0.5 < m1); return t(x, y + 5, mn, { size: 13, weight: 700, color: on ? '#ffffff' : C.ink }); }),
    circle(cx, cy, r - 6, '#ffffff', C.line, 1.2),
    t(cx, cy - 4, 'lunar', { size: 14, weight: 700, color: C.mute }),
    t(cx, cy + 16, 'calendar', { size: 14, weight: 700, color: C.mute }),
    ...fests.flatMap(([, , c, name, sub, y]) => [
      rect(456, y - 6, 18, 18, { fill: c, stroke: 'none', rx: 4 }),
      t(484, y + 8, name, { size: 14.5, weight: 700, color: c, anchor: 'start' }),
      t(484, y + 28, sub, { size: 12.5, anchor: 'start' }),
    ]),
    rect(450, 372, 290, 60, { fill: G.goldL, stroke: G.gold, sw: 1.4, rx: 10 }),
    t(595, 396, 'Dates follow the lunar calendar,', { size: 12.5 }),
    t(595, 416, 'so they change each year.', { size: 12.5 }),
  ]);
}

function gerundInfinitiveStopRemember() {
  const h = 470;
  const card = (x, y, form, meaning, ex, pal) => [
    rect(x, y, 340, 150, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 12 }),
    t(x + 18, y + 30, form, { size: 18, weight: 700, color: pal[0], anchor: 'start' }),
    t(x + 18, y + 54, meaning, { size: 13, anchor: 'start' }),
    t(x + 18, y + 136, ex, { size: 13, anchor: 'start', italic: true }),
  ];
  const cig = (x, y) => [rect(x, y, 70, 10, { fill: '#ffffff', stroke: C.mute, sw: 1.2 }), rect(x + 54, y, 16, 10, { fill: G.orange, stroke: 'none' }), crossMark(x + 35, y + 5, 16, G.red)];
  const fruit = (x, y) => [rect(x, y, 60, 30, { fill: G.brown, stroke: 'none', rx: 3 }), circle(x + 14, y - 6, 8, G.orange, 'none', 0), circle(x + 32, y - 7, 8, G.green, 'none', 0), circle(x + 48, y - 6, 8, G.red, 'none', 0)];
  const tl = (x, y, dir, color) => [
    line(x, y, x + 300, y, { stroke: C.line, sw: 2 }),
    line(x + 150, y - 12, x + 150, y + 12, { stroke: G.red, sw: 2.4 }),
    t(x + 150, y - 16, 'now', { size: 11.5, color: G.red }),
    dir > 0 ? arr(x + 156, y, x + 290, y, color, { sw: 3 }) : arr(x + 144, y, x + 10, y, color, { sw: 3 }),
  ];
  return svg(W, h, [
    head(W, 'stop and remember: V-ing or to V?'),
    ...card(20, 66, 'stop + V-ing', 'the action ends', 'He stopped smoking. (= no more)', P.red),
    cig(40, 154),
    ...card(400, 66, 'stop + to V', 'stop in order to do something', 'We stopped to buy fruit.', P.green),
    fruit(420, 150), arr(500, 162, 560, 162, G.green, { sw: 2.4 }), t(608, 167, 'buy', { size: 13, weight: 700, color: G.green }),
    ...card(20, 270, 'remember + to V', 'a duty in the future', 'Remember to lock the door.', P.blue),
    ...tl(40, 360, 1, C.blue),
    ...card(400, 270, 'remember + V-ing', 'a memory of the past', 'I remember visiting Angkor.', P.violet),
    ...tl(420, 360, -1, C.violet),
  ]);
}

// ---------------------------------------------------------------- Chapter 17

function cambodiaSchoolSystem() {
  const h = 520;
  const steps = [
    ['Pre-school', 'ages 3–5', P.pink],
    ['Primary', 'Grades 1–6', P.green],
    ['Lower secondary', 'Grades 7–9', P.teal],
    ['Upper secondary', 'Grades 10–12', P.blue],
  ];
  const sw = 130;
  const sx = (i) => 20 + i * (sw + 8);
  const sy = (i) => 400 - i * 70;
  return svg(W, h, [
    head(W, 'The school system in Cambodia (6 + 3 + 3)'),
    ...steps.flatMap(([name, sub, pal], i) => [
      rect(sx(i), sy(i), sw, 460 - sy(i), { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 6 }),
      t(sx(i) + sw / 2, sy(i) + 26, name, { size: 14, weight: 700, color: pal[0] }),
      t(sx(i) + sw / 2, sy(i) + 46, sub, { size: 13 }),
    ]),
    pill(sx(2) + sw / 2, sy(2) - 16, '★ Grade 9 exam', P.gold, { solid: true, size: 12 }),
    pill(sx(3) + sw / 2, sy(3) - 18, '★ Grade 12 exam (Bac II)', P.red, { solid: true, size: 12 }),
    t(sx(3) + sw / 2, sy(3) - 42, 'grades A–E pass · F fail', { size: 12, color: G.red }),
    path(`M${sx(1) + 4},470 q0,12 12,12 L${sx(3) - 20},482 q12,0 12,-12`, { stroke: G.green, sw: 2 }),
    rect((sx(1) + sx(3) - 8) / 2 - 110, 488, 220, 26, { fill: '#ffffff', stroke: G.green, sw: 1.2, rx: 13 }),
    t((sx(1) + sx(3) - 8) / 2, 506, 'basic education: Grades 1–9', { size: 12.5, weight: 700, color: G.green }),
    box(600, 96, 140, 60, ['University', "bachelor's · 4 years"], { pal: P.violet, size: 12, headSize: 14 }),
    box(600, 172, 140, 60, ['Vocational /', 'technical training'], { pal: P.orange, size: 12, headSize: 13 }),
    arr(sx(3) + sw + 4, sy(3) + 10, 596, 132, C.violet, { sw: 2.2 }),
    arr(sx(3) + sw + 4, sy(3) + 24, 596, 204, G.orange, { sw: 2.2 }),
    t(670, 262, 'after Grade 12', { size: 12, italic: true, color: C.mute }),
  ]);
}

function firstConditionalUnless() {
  const h = 420;
  return svg(W, h, [
    head(W, 'if and unless'),
    rect(270, 70, 220, 54, { fill: '#ffffff', stroke: C.ink, sw: 2, rx: 27 }),
    t(380, 103, 'Do you study every day?', { size: 15, weight: 700 }),
    carr(320, 128, 220, 150, 190, 186, G.green, { sw: 2.6 }),
    carr(440, 128, 540, 150, 570, 186, G.red, { sw: 2.6 }),
    pill(240, 150, 'YES', P.green, { solid: true }),
    pill(520, 150, 'NO', P.red, { solid: true }),
    box(30, 192, 330, 70, ['If you study every day,', 'you will pass.'], { pal: P.green, size: 15, bold: false }),
    box(400, 192, 330, 90, ['Unless you study, you won’t pass.', '=', 'If you don’t study, you won’t pass.'], { pal: P.red, size: 14, bold: false }),
    rect(110, 316, 540, 74, { fill: G.goldL, stroke: G.gold, sw: 1.6, rx: 12 }),
    t(380, 344, 'unless = if … not', { size: 16, weight: 700, color: G.brown }),
    t(380, 370, 'Never use will after if or unless:  ✗ If you will study  →  ✓ If you study', { size: 13.5 }),
  ]);
}

function examRevisionWeek() {
  const h = 470;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const slots = ['Morning', 'Afternoon', 'Evening'];
  const S = { M: ['Maths', P.blue], K: ['Khmer', P.red], Ph: ['Physics', P.violet], Ch: ['Chemistry', P.green], H: ['History', P.gold], E: ['English', P.orange], R: ['rest / sport', P.slate], X: ['past papers', P.pink] };
  const grid = [
    ['school', 'school', 'school', 'school', 'school', 'M', 'R'],
    ['school', 'school', 'school', 'school', 'school', 'Ch', 'H'],
    ['M', 'K', 'Ph', 'E', 'R', 'K', 'X'],
  ];
  const x0 = 110, y0 = 96, cw = 88, ch = 52;
  return svg(W, h, [
    head(W, 'A revision week before the exam (example)'),
    ...days.map((d, i) => t(x0 + i * cw + cw / 2, y0 - 10, d, { size: 13.5, weight: 700 })),
    ...slots.flatMap((s, j) => [
      t(x0 - 10, y0 + j * (ch + 6) + ch / 2 + 5, s, { size: 13, weight: 700, anchor: 'end' }),
      ...grid[j].map((k, i) => {
        const x = x0 + i * cw + 3, y = y0 + j * (ch + 6);
        if (k === 'school') return [rect(x, y, cw - 6, ch, { fill: '#ffffff', stroke: C.line, sw: 1, rx: 6, dash: '4 3' }), t(x + (cw - 6) / 2, y + ch / 2 + 5, 'school', { size: 12, color: C.mute })];
        const [name, pal] = S[k];
        return [rect(x, y, cw - 6, ch, { fill: pal[1], stroke: pal[0], sw: 1.6, rx: 6 }), t(x + (cw - 6) / 2, y + ch / 2 + 5, name, { size: 12, weight: 700, color: pal[0] })];
      }),
    ]),
    t(380, 300, '5 tips', { size: 15, weight: 700 }),
    ...['make a plan', 'summarise each lesson', 'practise past papers', 'sleep 7–8 hours', 'ask your teachers'].flatMap((s, i) => {
      const x = 40 + i * 140;
      return [stepNum(x + 60, 336, i + 1, [P.blue, P.green, P.pink, P.violet, P.orange][i], 13), t(x + 60, 372, s, { size: 12.5 })];
    }),
    note(W, h - 30, 'Mix subjects, keep some time free for rest, and finish the week with a practice exam.'),
  ]);
}

// ---------------------------------------------------------------- Chapter 18

function povertyCycle() {
  const h = 480;
  const steps = [['low income'], ['poor food &', 'health care'], ['illness /', 'malnutrition'], ['children', 'leave school'], ['few skills'], ['low-paid work']];
  const { P: pts, arrows } = ringCycle(250, 270, 170, 160, steps.length, { hw: 70, hh: 26, color: G.red });
  return svg(W, h, [
    head(W, 'The poverty cycle — and how to break it'),
    arrows,
    pts.map(([x, y], i) => box(x - 68, y - 26, 136, 52, steps[i], { pal: P.red, size: 13, bold: false })),
    circle(250, 270, 50, G.redL, G.red, 1.6),
    t(250, 266, 'poverty', { size: 14, weight: 700, color: G.red }),
    t(250, 284, 'cycle', { size: 14, weight: 700, color: G.red }),
    pill(600, 90, 'BREAK THE CYCLE', P.green, { solid: true, size: 13 }),
    ...['education', 'health care', 'rural roads', 'jobs & training'].flatMap((s, i) => {
      const y = 126 + i * 76;
      return [box(520, y, 200, 54, s, { pal: P.green, size: 14, bold: false }), tickMark(504, y + 27, 7, G.green)];
    }),
  ]);
}

function waysOutOfPoverty() {
  const h = 480;
  const rungs = [
    ['clean water & health care', P.cyan],
    ['school & vocational skills', P.blue],
    ['irrigation & better farming', P.green],
    ['roads & markets', P.orange],
    ['fair loans & savings', P.gold],
  ];
  const icon = (i, x, y, c) => [
    [rect(x - 12, y - 6, 24, 16, { fill: 'none', stroke: c, sw: 2.4 }), line(x - 14, y - 12, x + 14, y - 12, { stroke: c, sw: 2.4 }), line(x, y - 12, x, y - 2, { stroke: c, sw: 2 })],
    [rect(x - 13, y - 9, 12, 18, { fill: 'none', stroke: c, sw: 2 }), rect(x + 1, y - 9, 12, 18, { fill: 'none', stroke: c, sw: 2 })],
    [path(`M${x},${y - 12} C${x + 10},${y} ${x + 8},${y + 10} ${x},${y + 10} C${x - 8},${y + 10} ${x - 10},${y} ${x},${y - 12} Z`, { fill: c, stroke: 'none' })],
    [path(`M${x - 6},${y + 12} L${x - 2},${y - 12} M${x + 6},${y + 12} L${x + 2},${y - 12}`, { stroke: c, sw: 2.4 }), line(x, y - 4, x, y + 2, { stroke: c, sw: 2 })],
    [circle(x, y, 11, 'none', c, 2.4), t(x, y + 5, '៛', { size: 13, weight: 700, color: c })],
  ][i];
  return svg(W, h, [
    head(W, 'A ladder out of poverty'),
    line(150, 440, 150, 80, { stroke: G.brown, sw: 6 }),
    line(310, 440, 310, 80, { stroke: G.brown, sw: 6 }),
    ...rungs.flatMap(([s, pal], i) => {
      const y = 396 - i * 66;
      return [
        line(150, y, 310, y, { stroke: G.brown, sw: 5 }),
        stepNum(230, y, i + 1, pal, 13),
        line(316, y, 356, y, { stroke: pal[0], sw: 1.4, dash: '4 3' }),
        rect(360, y - 24, 370, 48, { fill: pal[1], stroke: pal[0], sw: 1.6, rx: 10 }),
        icon(i, 390, y, pal[0]),
        t(416, y + 5, s, { size: 14.5, weight: 700, color: C.ink, anchor: 'start' }),
      ];
    }),
    rect(110, 444, 240, 30, { fill: G.redL, stroke: G.red, sw: 1.6, rx: 6 }),
    t(230, 465, 'POVERTY', { size: 14, weight: 700, color: G.red }),
    rect(110, 46, 240, 30, { fill: G.greenL, stroke: G.green, sw: 1.6, rx: 6 }),
    t(230, 67, 'A BETTER LIFE', { size: 14, weight: 700, color: G.green }),
    ...stick(70, 360, 1, C.ink),
    arr(70, 330, 70, 150, G.green, { sw: 2.4, dash: '6 5' }),
  ]);
}

function wishRealVsUnreal() {
  const rows = [
    ['My parents work in the city.', 'I wish my parents lived at home.'],
    ["I don't have a bicycle.", 'If only I had a bicycle!'],
    ['The school is far.', 'I wish the school were nearer.'],
  ];
  const pr = pairs(W, 72, rows, { leftHead: 'REALITY (now)', rightHead: 'WISH', lp: P.slate, rp: P.blue, rowH: 60, gap: 16, lw: 310, size: 14.5, arrowLabel: '' });
  return svg(W, pr.y + 70, [
    head(W, 'Reality and wishes: I wish + past'),
    pr.body,
    rect(140, pr.y + 8, 480, 40, { fill: G.goldL, stroke: G.gold, sw: 1.4, rx: 10 }),
    t(380, pr.y + 34, 'present reality  →  past tense after wish / if only', { size: 14, weight: 700, color: G.brown }),
  ]);
}

// ---------------------------------------------------------------- Chapter 19

function nationalMuseumPlan() {
  const h = 480;
  const gal = (x, y, w, hh, l1, l2, pal) => [rect(x, y, w, hh, { fill: pal[1], stroke: pal[0], sw: 1.8 }), t(x + w / 2, y + hh / 2 - 2, l1, { size: 13, weight: 700, color: pal[0] }), t(x + w / 2, y + hh / 2 + 16, l2, { size: 12 })];
  const pond = (x, y) => [rect(x - 22, y - 16, 44, 32, { fill: '#bfdbfe', stroke: C.blue, sw: 1.2, rx: 4 }), circle(x - 6, y - 2, 4, G.pink, 'none', 0), circle(x + 7, y + 4, 4, G.pink, 'none', 0)];
  return svg(W, h, [
    head(W, 'The National Museum — a simple plan', 'not to scale · gallery names are general'),
    rect(150, 86, 460, 320, { fill: '#fef3c7', stroke: G.brown, sw: 2.4 }),
    rect(250, 176, 260, 140, { fill: G.greenL, stroke: G.green, sw: 1.6 }),
    t(380, 196, 'courtyard', { size: 12.5, italic: true, color: G.green }),
    rect(355, 226, 50, 40, { fill: '#fde68a', stroke: G.brown, sw: 1.2 }),
    pond(295, 228), pond(465, 228), pond(295, 282), pond(465, 282),
    ...gal(150, 86, 460, 90, 'Angkor-period sculpture', 'sandstone gods and kings', P.orange),
    ...gal(150, 176, 100, 140, 'pre-Angkor', 'sculpture', P.teal),
    ...gal(510, 176, 100, 140, 'bronzes', '', P.slate),
    ...gal(150, 316, 160, 90, 'post-Angkor art', '& ceramics', P.violet),
    ...gal(450, 316, 160, 90, 'shop · toilets', '', P.slate),
    rect(310, 316, 140, 90, { fill: '#ffffff', stroke: G.brown, sw: 1.6 }),
    t(380, 356, 'ENTRANCE', { size: 14, weight: 700, color: G.red }),
    t(380, 376, 'hall · tickets', { size: 12 }),
    arr(380, 446, 380, 412, G.red, { sw: 3 }),
    t(380, 466, 'from the street', { size: 12.5, color: G.red }),
    t(685, 236, 'The Royal Palace', { size: 12.5, italic: true, color: C.mute }),
    t(685, 254, 'is next door.', { size: 12.5, italic: true, color: C.mute }),
  ]);
}

function indirectQuestions() {
  const rows = [
    ['Where is the Vishnu?', ['Could you tell me', 'where the Vishnu is?']],
    ['When does the museum close?', ['Do you know', 'when the museum closes?']],
    ['Is there an audio guide?', ['Could you tell me if (whether)', 'there is an audio guide?']],
  ];
  const pr = pairs(W, 72, rows, { leftHead: 'DIRECT', rightHead: 'INDIRECT (more polite)', lp: P.red, rp: P.green, rowH: 62, gap: 16, lw: 300, size: 14.5 });
  return svg(W, pr.y + 70, [
    head(W, 'From direct to indirect questions'),
    pr.body,
    rect(110, pr.y + 8, 540, 40, { fill: G.goldL, stroke: G.gold, sw: 1.4, rx: 10 }),
    t(380, pr.y + 34, 'word order: subject + verb — no do / does / did', { size: 14, weight: 700, color: G.brown }),
  ]);
}

function museumDirections() {
  const h = 490;
  return svg(W, h, [
    head(W, 'Giving directions in a museum'),
    rect(140, 70, 480, 340, { fill: '#fef3c7', stroke: G.brown, sw: 2.4 }),
    rect(140, 70, 480, 80, { fill: '#ffedd5', stroke: G.brown, sw: 1.4 }),
    t(300, 116, 'gallery', { size: 12.5, italic: true, color: G.brown }),
    rect(260, 160, 240, 150, { fill: G.greenL, stroke: G.green, sw: 1.4 }),
    t(330, 240, 'courtyard', { size: 14, italic: true, color: G.green }),
    rect(530, 160, 90, 150, { fill: '#f1f5f9', stroke: C.mute, sw: 1.2 }),
    t(575, 236, 'toilets', { size: 12.5, color: C.mute }),
    rect(320, 320, 120, 90, { fill: '#ffffff', stroke: G.brown, sw: 1.4 }),
    rect(340, 326, 80, 22, { fill: '#e0f2fe', stroke: C.blue, sw: 1.2, rx: 3 }),
    t(380, 342, 'tickets', { size: 12, weight: 700, color: C.blue }),
    t(380, 376, 'hall', { size: 12, color: C.mute }),
    arr(380, 452, 380, 414, G.red, { sw: 3 }),
    t(392, 438, 'ENTRANCE / EXIT', { size: 12, weight: 700, color: G.red, anchor: 'start' }),
    rect(200, 320, 110, 90, { fill: '#fce7f3', stroke: G.pink, sw: 1.4 }),
    t(255, 362, 'shop', { size: 13, weight: 700, color: G.pink }),
    t(255, 380, 'next to the exit', { size: 11.5 }),
    path('M380,316 L380,150 L556,150', { stroke: G.red, sw: 3.4, dash: '9 6' }),
    arr(548, 150, 578, 126, G.red, { sw: 3.4 }),
    t(598, 122, '★', { size: 26, color: G.gold }),
    t(606, 94, 'Reclining Vishnu', { size: 13, weight: 700, color: G.brown, anchor: 'end' }),
    stepNum(362, 278, 1, P.red, 12), t(346, 283, 'go through the courtyard', { size: 12.5, anchor: 'end', weight: 700 }),
    stepNum(398, 170, 2, P.red, 12), t(416, 175, 'turn right', { size: 12.5, anchor: 'start', weight: 700 }),
    stepNum(510, 128, 3, P.red, 12), t(494, 133, 'on your left', { size: 12.5, anchor: 'end', weight: 700 }),
    t(660, 232, 'The ticket office', { size: 12, anchor: 'start', color: C.blue }),
    t(660, 248, 'is opposite', { size: 12, anchor: 'start', color: C.blue }),
    t(660, 264, 'the entrance.', { size: 12, anchor: 'start', color: C.blue }),
    t(380, 472, 'Go through the courtyard, turn right, and it is at the end of the gallery, on your left.', { size: 13 }),
  ]);
}

// ---------------------------------------------------------------- Chapter 20

function hivTransmission() {
  const p = panels(W, 80, [
    { head: 'HIV CAN be passed on through', pal: P.red, mark: 'cross', items: [['unprotected sex'], ['sharing needles', 'or infected blood'], ['mother to baby', 'pregnancy, birth, breastfeeding']] },
    { head: 'HIV CANNOT be passed on through', pal: P.green, mark: 'tick', items: ['hugging', 'shaking hands', 'sharing food and cups', 'toilets', 'mosquito bites', 'swimming pools'] },
  ], { rowH: 42, size: 14.5 });
  return svg(W, 80 + p.h + 40, [
    head(W, 'How HIV is passed on — and how it is not'),
    p.body,
    note(W, 80 + p.h + 24, 'The red marks show the risks to avoid; everyday contact is safe.', { italic: false, color: C.ink, size: 13 }),
  ]);
}

function hivCambodiaTrend() {
  const h = 440;
  const pts = [[1995, 1.4], [1998, 1.8], [2000, 1.6], [2003, 1.2], [2006, 0.9], [2010, 0.7], [2014, 0.6], [2020, 0.5]];
  const lc = lineChart({ x: 90, y: 90, w: 610, h: 260, xr: [1995, 2020], yr: [0, 2], pts, color: G.red, xticks: [1995, 2000, 2005, 2010, 2015, 2020], yticks: [0, 0.5, 1, 1.5, 2], yfmt: (v) => `${v}%` });
  return svg(W, h, [
    head(W, 'Adult HIV rate in Cambodia (ages 15–49)', 'approximate values'),
    lc.body,
    ...pts.map(([a, b]) => circle(lc.X(a), lc.Y(b), 4, '#ffffff', G.red, 2)),
    t(lc.X(1998) + 10, lc.Y(1.8) - 10, 'peak ≈ 1.8% (late 1990s)', { size: 13, weight: 700, color: G.red, anchor: 'start' }),
    t(lc.X(2020) - 4, lc.Y(0.5) - 14, '≈ 0.5%', { size: 13, weight: 700, color: G.red, anchor: 'end' }),
    note(W, h - 20, 'Approximate values based on UNAIDS estimates. Prevention and treatment made the rate fall.'),
  ]);
}

function stigmaVsSupport() {
  const h = 470;
  const row = (y, pal, label, items, result) => [
    rect(20, y, 720, 150, { fill: pal[1], stroke: pal[0], sw: 2, rx: 14 }),
    pill(90, y + 24, label, pal, { solid: true, size: 13 }),
    ...items.map((s, i) => box(36 + i * 172, y + 48, 160, 50, s, { pal, size: 12.5, bold: false })),
    t(380, y + 126, result, { size: 14, weight: 700, color: pal[0] }),
  ];
  return svg(W, h, [
    head(W, 'Stigma or support?'),
    ...row(64, P.red, 'STIGMA', [['"Don’t sit', 'with him."'], ['"She can’t', 'work here."'], ['gossip'], ['fear']], '→ people hide and do not get tested'),
    rect(290, 222, 180, 28, { fill: '#ffffff', stroke: C.violet, sw: 1.6, rx: 14 }),
    t(380, 241, '↓ choose compassion ↓', { size: 13, weight: 700, color: C.violet }),
    ...row(256, P.green, 'SUPPORT', [['"You can sit', 'with us."'], ['equal jobs', 'and school'], ['private (confidential)', 'testing'], ['treatment']], '→ people get tested early and stay healthy'),
    ...[300, 340, 380, 420, 460].map((x, i) => stick(x, 420, 0.7, i === 2 ? G.red : G.green)),
    path('M290,416 Q380,392 470,416', { stroke: G.green, sw: 1.6, dash: '4 3' }),
  ]);
}

function prepositionGerund() {
  const h = 430;
  return svg(W, h, [
    head(W, 'After a preposition, use V-ing'),
    hub(380, 210, 74, ['PREPOSITION', '+ V-ing'], [
      { x: 30, y: 76, w: 200, h: 54, lines: ['by using condoms'], pal: P.blue },
      { x: 530, y: 76, w: 200, h: 54, lines: ['instead of worrying'], pal: P.violet },
      { x: 30, y: 184, w: 200, h: 54, lines: ['without knowing'], pal: P.teal },
      { x: 530, y: 184, w: 200, h: 54, lines: ['afraid of being tested'], pal: P.orange },
      { x: 280, y: 312, w: 200, h: 54, lines: ['after talking to a doctor'], pal: P.green, size: 12.5 },
    ], { pal: P.gold, centreSize: 15 }),
    rect(40, 300, 200, 70, { fill: G.redL, stroke: G.red, sw: 1.4, rx: 10 }),
    t(140, 326, 'common mistake', { size: 12.5, weight: 700, color: G.red }),
    t(140, 352, '✗ by use  →  ✓ by using', { size: 14, weight: 700 }),
  ]);
}

export const FIGS5 = {
  'constitutional-monarchy-structure': constitutionalMonarchyStructure,
  'two-kings-timeline': twoKingsTimeline,
  'city-vs-country': cityVsCountry,
  'khmer-festival-calendar': khmerFestivalCalendar,
  'gerund-infinitive-stop-remember': gerundInfinitiveStopRemember,
  'cambodia-school-system': cambodiaSchoolSystem,
  'first-conditional-unless': firstConditionalUnless,
  'exam-revision-week': examRevisionWeek,
  'poverty-cycle': povertyCycle,
  'ways-out-of-poverty': waysOutOfPoverty,
  'wish-real-vs-unreal': wishRealVsUnreal,
  'national-museum-plan': nationalMuseumPlan,
  'indirect-questions': indirectQuestions,
  'museum-directions': museumDirections,
  'hiv-transmission': hivTransmission,
  'hiv-cambodia-trend': hivCambodiaTrend,
  'stigma-vs-support': stigmaVsSupport,
  'preposition-gerund': prepositionGerund,
};
