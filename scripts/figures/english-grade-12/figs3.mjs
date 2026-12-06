// Chapters 7–10: Funerals · After the Nightmare · Fire · Writing Official Letters.
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, pill, hub, vflow,
  eventLine, paper, scribble, stepNum, stick, crossMark,
} from './lib.mjs';

// ---------------------------------------------------------------- Chapter 7

function khmerFuneralSteps() {
  const h = 470;
  const steps = [
    ['At home', 'the body is washed and placed in a coffin;', 'monks chant, relatives visit (several days)'],
    ['Procession', 'the coffin is carried to the pagoda'],
    ['Cremation', 'the body is burned at the crematorium'],
    ['The ashes', 'kept in a stupa (chedey) or at home'],
    ['Ceremonies', 'on the 7th and 100th day to make merit'],
  ];
  const pals = [P.slate, P.orange, P.red, P.gold, P.violet];
  return svg(W, h, [
    head(W, 'A Khmer funeral — the usual steps', 'ទម្រង់ទូទៅ — ទំនៀមខុសគ្នាតាមគ្រួសារ និងតំបន់'),
    ...steps.flatMap((s, i) => {
      const y = 80 + i * 72;
      return [
        stepNum(60, y + 28, i + 1, pals[i], 16),
        box(92, y, 608, 56, [s[0] + ' — ' + s[1], ...(s[2] ? [s[2]] : [])], { pal: pals[i], size: 13.5, bold: false, anchor: 'start', padX: 16 }),
        i < steps.length - 1 ? arr(60, y + 46, 60, y + 72 + 10, C.mute, { sw: 2 }) : '',
      ];
    }),
    note(W, h - 14, 'White is the colour of mourning in Cambodia.'),
  ]);
}

function fourElements() {
  const h = 430;
  return svg(W, h, [
    head(W, 'The four elements — an old idea about the body'),
    hub(380, 230, 62, [''], [
      { x: 270, y: 70, w: 220, h: 58, lines: ['earth · ដី', 'bones and flesh'], pal: P.brown },
      { x: 30, y: 200, w: 220, h: 58, lines: ['water · ទឹក', 'blood and other liquids'], pal: P.blue },
      { x: 510, y: 200, w: 220, h: 58, lines: ['fire · ភ្លើង', 'body heat'], pal: P.red },
      { x: 270, y: 330, w: 220, h: 58, lines: ['air · ខ្យល់', 'breath'], pal: P.teal },
    ], { pal: P.slate }),
    stick(380, 196, 0.9, C.ink),
    t(380, 282, 'the body', { size: 14, weight: 700 }),
    note(W, h - 12, 'After cremation, the body is believed to return to the four elements.'),
  ]);
}

function reportedSpeechBackshift() {
  const h = 440;
  const rows = [['present', 'past'], ['present perfect / past', 'past perfect'], ['will · can · may', 'would · could · might']];
  const words = [['now', 'then'], ['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['here', 'there'], ['this', 'that']];
  return svg(W, h, [
    head(W, 'Reported speech: one step back', 'tense ថយក្រោយមួយជំហាន'),
    ...rows.flatMap(([a, b], i) => {
      const y = 92 + i * 100;
      return [
        box(24, y, 170, 50, a, { pal: P.blue, size: 13.5 }),
        arr(200, y + 25, 232, y + 55, C.violet, { sw: 2.4 }),
        box(236, y + 32, 190, 50, b, { pal: P.violet, size: 13.5 }),
      ];
    }),
    t(110, 80, 'direct speech', { size: 12, color: C.blue }),
    t(330, 112, 'reported speech', { size: 12, color: C.violet }),
    rect(440, 80, 290, 330, { fill: '#ffffff', stroke: C.line, sw: 1.4, rx: 10 }),
    t(585, 106, 'Time and place words', { size: 15, weight: 700 }),
    ...words.flatMap(([a, b], i) => {
      const y = 146 + i * 42;
      return [t(520, y, a, { size: 14.5, anchor: 'end', color: C.blue }), arr(530, y - 5, 572, y - 5, C.mute, { sw: 1.8 }), t(582, y, b, { size: 14.5, anchor: 'start', weight: 700, color: C.violet })];
    }),
    t(220, 420, '"I am tired," she said. → She said (that) she was tired.', { size: 13, italic: true }),
  ]);
}

// ---------------------------------------------------------------- Chapter 8

function khmerRougeTimeline() {
  const h = 400;
  const ev = eventLine(W, 210, 1974, 2024, [
    { at: 1975.3, label: ['17 April 1975', 'Khmer Rouge take', 'Phnom Penh'], color: G.red, above: true, anchor: 'start', dx: -14 },
    { at: 1979.02, label: ['7 January 1979', 'the regime falls'], color: G.green, above: false, len: 50, anchor: 'end', dx: 4 },
    { at: 1980, label: ['1980', 'Tuol Sleng becomes', 'a genocide museum'], color: G.slate, above: false, len: 50, anchor: 'start', dx: -4 },
    { at: 1991.8, label: ['October 1991', 'Paris Peace', 'Agreements'], color: C.blue, above: true },
    { at: 1993.4, label: ['May 1993', 'UN-organised', 'elections'], color: C.blue, above: false },
    { at: 2014, label: ['2006–2022', 'Khmer Rouge Tribunal', '(ECCC) tries leaders'], color: C.violet, above: true },
  ], { bands: [{ from: 1975.3, to: 1979.02, fill: '#fecaca', label: '', h: 12 }, { from: 2006, to: 2022, fill: C.violetL, h: 8 }], ticks: [1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020], len: 50 });
  return svg(W, h, [
    head(W, 'From the Khmer Rouge years to peace'),
    ev.body,
    box(200, 320, 360, 54, ['1975–1979: cities emptied, schools and pagodas', 'closed; up to two million people died'], { pal: P.red, size: 13, bold: false }),
  ]);
}

function conditionalsCompare() {
  const h = 420;
  const rows = [
    ['FIRST', 'real future · អាចកើតមាន', 'If it rains, I will stay home.', 'If + present, will + V', P.green, 'future'],
    ['SECOND', 'unreal present/future · ស្រមៃ', 'If I were rich, I would build a school.', 'If + past, would + V', P.blue, 'now'],
    ['THIRD', 'unreal past · អតីតកាលស្រមៃ', 'If I had studied, I would have passed.', 'If + had V3, would have V3', P.violet, 'past'],
  ];
  return svg(W, h, [
    head(W, 'The three conditionals'),
    ...rows.flatMap(([name, kind, ex, form, pal, when], i) => {
      const y = 72 + i * 110;
      return [
        rect(30, y, 700, 96, { fill: pal[1], stroke: pal[0], sw: 1.6, rx: 12 }),
        t(52, y + 30, name, { size: 18, weight: 700, color: pal[0], anchor: 'start' }),
        t(52, y + 52, kind, { size: 12.5, anchor: 'start', color: C.mute }),
        t(260, y + 36, ex, { size: 15, weight: 700, anchor: 'start' }),
        t(260, y + 62, form, { size: 13.5, anchor: 'start', color: pal[0] }),
        pill(650, y + 76, when, pal, { solid: true, size: 12 }),
      ];
    }),
  ]);
}

function angerToPeace() {
  const h = 460;
  return svg(W, h, [
    head(W, 'Anger can lead to violence — or to peace'),
    box(290, 70, 180, 50, 'I feel angry.', { pal: P.orange, size: 16 }),
    arr(330, 124, 200, 160, G.red, { sw: 2.4 }),
    arr(430, 124, 560, 160, G.green, { sw: 2.4 }),
    vflow(90, 164, 250, [
      { lines: ['lose control'], pal: P.red },
      { lines: ['shout · hit'], pal: P.red },
      { lines: ['violence'], pal: P.red },
    ], { h: 46, gap: 26, size: 15 }).body,
    carr(90, 352, 40, 268, 90, 188, G.red, { sw: 2, dash: '5 4' }),
    t(14, 272, 'more', { size: 12, color: G.red, anchor: 'start' }),
    t(14, 288, 'anger', { size: 12, color: G.red, anchor: 'start' }),
    vflow(420, 164, 280, [
      { lines: ['stop and breathe'], pal: P.green },
      { lines: ['think'], pal: P.green },
      { lines: ['talk calmly or walk away'], pal: P.green },
      { lines: ['peace'], pal: P.teal },
    ], { h: 40, gap: 22, size: 15 }).body,
    rect(130, 402, 500, 40, { fill: C.violetL, stroke: C.violet, sw: 1.4, rx: 10 }),
    t(380, 428, 'Peace in society starts with peace in ourselves.', { size: 15, weight: 700, color: C.violet }),
  ]);
}

function theMoreTheMore() {
  const h = 380;
  const chart = (x, title, up, xl, yl, color) => {
    const y = 90, w = 280, hh = 190;
    return [
      line(x, y, x, y + hh, { stroke: C.line, sw: 1.6 }),
      line(x, y + hh, x + w, y + hh, { stroke: C.line, sw: 1.6 }),
      arr(x, y + hh, x, y - 8, C.line, { sw: 1.6 }),
      arr(x, y + hh, x + w + 8, y + hh, C.line, { sw: 1.6 }),
      path(up ? `M${x + 10},${y + hh - 14} Q${x + 140},${y + hh - 60} ${x + w - 14},${y + 16}` : `M${x + 10},${y + 16} Q${x + 140},${y + 60} ${x + w - 14},${y + hh - 14}`, { stroke: color, sw: 3.4 }),
      t(x + w / 2, y + hh + 24, xl, { size: 13 }),
      `<text x="${x - 14}" y="${y + hh / 2}" font-size="13" text-anchor="middle" fill="${C.ink}" transform="rotate(-90 ${x - 14} ${y + hh / 2})">${yl}</text>`,
      t(x + w / 2, y + hh + 52, title, { size: 14.5, weight: 700, color }),
    ];
  };
  return svg(W, h, [
    head(W, 'The more …, the more / the less …'),
    chart(60, 'The more you practise, the better you speak.', true, 'practice →', 'speaking skill →', G.green),
    chart(430, 'The more you smoke, the less healthy you are.', false, 'smoking →', 'health →', G.red),
    t(380, 364, 'The + comparative …, the + comparative …', { size: 15, weight: 700, color: C.violet }),
  ]);
}

// ---------------------------------------------------------------- Chapter 9

function fireTriangle() {
  const h = 480;
  const A = [380, 80], B = [190, 320], Cc = [570, 320];
  return svg(W, h, [
    head(W, 'The fire triangle'),
    poly([A, B, Cc], { fill: '#fff7ed', stroke: G.orange, sw: 3 }),
    path('M380,290 q-38,-40 -10,-86 q4,30 22,36 q-6,-34 18,-62 q4,46 26,66 q12,34 -18,46 Z', { fill: G.orange, stroke: G.red, sw: 2 }),
    path('M384,288 q-16,-20 -2,-42 q10,20 16,20 q8,10 -14,22 Z', { fill: '#fde047', stroke: 'none' }),
    box(70, 160, 200, 60, ['HEAT', 'sparks, matches, the sun'], { pal: P.red, size: 12.5, headSize: 16, headColor: G.red }),
    box(490, 160, 200, 60, ['OXYGEN', 'the air around us'], { pal: P.blue, size: 12.5, headSize: 16, headColor: C.blue }),
    box(280, 330, 200, 60, ['FUEL', 'wood, paper, gas, cloth'], { pal: P.brown, size: 12.5, headSize: 16, headColor: G.brown }),
    t(380, 418, 'Take away one side and the fire goes out:', { size: 14, weight: 700 }),
    t(130, 446, 'heat → cool with water', { size: 13, color: G.red }),
    t(380, 446, 'fuel → move things away', { size: 13, color: G.brown }),
    t(630, 446, 'oxygen → cover with a blanket or sand', { size: 13, color: C.blue }),
    t(380, 470, 'Never use water on burning oil or electrical fires.', { size: 12, italic: true, color: C.mute }),
  ]);
}

function newsInvertedPyramid() {
  const h = 420;
  return svg(W, h, [
    head(W, 'How a news report is organised', 'ព័ត៌មានសំខាន់ជាងគេនៅខាងលើ'),
    poly([[40, 80], [460, 80], [380, 190], [120, 190]], { fill: G.redL, stroke: G.red, sw: 2 }),
    t(250, 122, 'Headline + first sentence', { size: 15, weight: 700, color: G.red }),
    t(250, 146, 'WHO · WHAT · WHERE · WHEN', { size: 14 }),
    poly([[124, 198], [376, 198], [320, 290], [180, 290]], { fill: G.orangeL, stroke: G.orange, sw: 2 }),
    t(250, 236, 'Details', { size: 15, weight: 700, color: G.orange }),
    t(250, 258, 'HOW · WHY · quotes', { size: 13.5 }),
    poly([[184, 298], [316, 298], [250, 380]], { fill: G.goldL, stroke: G.gold, sw: 2 }),
    t(250, 330, 'Background', { size: 13, weight: 700, color: G.gold }),
    t(250, 348, '& advice', { size: 13 }),
    t(250, 404, 'most important at the top → least important at the bottom', { size: 12, color: C.mute }),
    paper(500, 80, 230, 300),
    t(615, 108, 'FIRE DESTROYS MARKET', { size: 14, weight: 700 }),
    t(512, 136, 'A fire destroyed thirty stalls at', { size: 11.5, anchor: 'start' }),
    t(512, 152, 'the central market in Kampong', { size: 11.5, anchor: 'start' }),
    t(512, 168, 'Cham early on Sunday morning.', { size: 11.5, anchor: 'start' }),
    t(512, 200, 'Firefighters say a gas stove', { size: 11.5, anchor: 'start', color: G.orange }),
    t(512, 216, 'may have caused it. "It spread', { size: 11.5, anchor: 'start', color: G.orange }),
    t(512, 232, 'in minutes," said one seller.', { size: 11.5, anchor: 'start', color: G.orange }),
    t(512, 264, 'It is the second market fire', { size: 11.5, anchor: 'start', color: G.gold }),
    t(512, 280, 'this year. Officials ask', { size: 11.5, anchor: 'start', color: G.gold }),
    t(512, 296, 'sellers to check gas stoves.', { size: 11.5, anchor: 'start', color: G.gold }),
    t(615, 360, '(example report)', { size: 11, italic: true, color: C.mute }),
  ]);
}

function burnFirstAid() {
  const h = 460;
  const steps = [
    ['COOL', 'hold the burn under cool running', 'water for 20 minutes', P.blue],
    ['REMOVE', 'take off rings, watches, tight clothes', '(not clothes stuck to the skin)', P.violet],
    ['COVER', 'cover loosely with a clean cloth', 'or plastic wrap', P.green],
    ['GET HELP', 'health centre for large or deep burns,', 'or burns on children', P.orange],
  ];
  return svg(W, h, [
    head(W, 'First aid for burns'),
    ...steps.flatMap(([hd, a, b, pal], i) => {
      const x = 30 + (i % 2) * 360;
      const y = 76 + Math.floor(i / 2) * 120;
      return [
        rect(x, y, 340, 100, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 12 }),
        stepNum(x + 30, y + 30, i + 1, pal, 16),
        t(x + 56, y + 36, hd, { size: 18, weight: 700, color: pal[0], anchor: 'start' }),
        t(x + 22, y + 66, a, { size: 13, anchor: 'start' }),
        t(x + 22, y + 86, b, { size: 13, anchor: 'start' }),
      ];
    }),
    rect(30, 330, 700, 100, { fill: G.redL, stroke: G.red, sw: 2, rx: 12 }),
    crossMark(66, 380, 14, G.red),
    t(100, 368, "DON'T put on:", { size: 17, weight: 700, color: G.red, anchor: 'start' }),
    t(100, 398, 'ice · toothpaste · oil · butter — and never break the blisters', { size: 14.5, anchor: 'start' }),
  ]);
}

// ---------------------------------------------------------------- Chapter 10

function asIfAsThough() {
  const h = 400;
  return svg(W, h, [
    head(W, 'as if / as though: real or unreal?'),
    rect(30, 70, 340, 250, { fill: '#ffffff', stroke: G.green, sw: 1.8, rx: 12 }),
    pill(200, 92, 'REAL / POSSIBLE', P.green, { solid: true }),
    '<g transform="translate(0,26)">',
    path('M140,160 q-30,0 -30,-24 q0,-26 30,-24 q10,-24 40,-20 q26,-16 50,4 q30,-4 34,24 q24,6 16,28 q-4,14 -24,12 Z', { fill: '#64748b', stroke: '#334155', sw: 1.4 }),
    ...[0, 1, 2, 3].map((i) => line(150 + i * 30, 172, 142 + i * 30, 192, { stroke: C.blue, sw: 2 })),
    '</g>',
    t(200, 246, 'It looks as if it is', { size: 15, weight: 700 }),
    t(200, 268, 'going to rain.', { size: 15, weight: 700 }),
    t(200, 298, '(probably true)', { size: 13, color: G.green }),
    rect(390, 70, 340, 250, { fill: '#ffffff', stroke: C.violet, sw: 1.8, rx: 12 }),
    pill(560, 92, 'UNREAL', P.violet, { solid: true }),
    stick(470, 150, 1.1, C.ink),
    circle(600, 150, 40, C.violetL, C.violet, 1.6),
    circle(548, 182, 6, C.violetL, C.violet, 1.2),
    circle(530, 194, 4, C.violetL, C.violet, 1.2),
    t(600, 146, 'a famous', { size: 12 }),
    t(600, 162, 'writer', { size: 12 }),
    t(560, 236, 'He talks as if he were', { size: 15, weight: 700 }),
    t(560, 258, 'a professional writer.', { size: 15, weight: 700 }),
    t(560, 290, '(but he is a student)', { size: 13, color: C.violet }),
    rect(150, 336, 460, 44, { fill: C.violetL, stroke: 'none', rx: 10 }),
    t(380, 364, 'unreal → step back:  is → were ·  has been → had been', { size: 14.5, weight: 700, color: C.violet }),
  ]);
}

function formalLetterLayout() {
  const h = 600;
  const x = 230, y = 66, w = 300, hh = 510;
  const L = (yy, n, s, side = 'right') =>
    side === 'right'
      ? [line(x + w + 4, yy, x + w + 26, yy, { stroke: C.violet, sw: 1.2, dash: '3 3' }), stepNum(x + w + 40, yy, n, P.violet, 11), t(x + w + 58, yy + 5, s, { size: 13, anchor: 'start' })]
      : [line(x - 4, yy, x - 26, yy, { stroke: C.violet, sw: 1.2, dash: '3 3' }), stepNum(x - 40, yy, n, P.violet, 11), t(x - 58, yy + 5, s, { size: 13, anchor: 'end' })];
  return svg(W, h, [
    head(W, 'Layout of a formal letter'),
    paper(x, y, w, hh),
    scribble(x + 170, y + 22, 110, 3),
    t(x + 170, y + 62, '3 March 2026', { size: 11, anchor: 'start', color: C.mute }),
    t(x + 16, y + 92, 'Ms K. Hardy', { size: 11.5, anchor: 'start' }),
    scribble(x + 16, y + 104, 120, 3),
    t(x + 16, y + 148, 'Dear Ms Hardy,', { size: 12.5, anchor: 'start', weight: 700 }),
    rect(x + 12, y + 160, w - 24, 52, { fill: C.blueL, stroke: 'none', rx: 4 }), scribble(x + 20, y + 174, w - 40, 3),
    rect(x + 12, y + 220, w - 24, 140, { fill: G.greenL, stroke: 'none', rx: 4 }), scribble(x + 20, y + 234, w - 40, 6), scribble(x + 20, y + 300, w - 40, 5),
    t(x + 16, y + 386, 'I look forward to hearing from you.', { size: 11.5, anchor: 'start', italic: true }),
    t(x + 16, y + 414, 'Yours sincerely,', { size: 12.5, anchor: 'start', weight: 700 }),
    path(`M${x + 20},${y + 444} q12,-14 22,0 t22,0 t22,-4`, { stroke: C.ink, sw: 1.6 }),
    t(x + 20, y + 470, 'Sopheap Chan', { size: 11.5, anchor: 'start' }),
    L(y + 30, 1, "sender's address", 'right'),
    L(y + 58, 2, 'date', 'right'),
    L(y + 104, 3, "receiver's name & address", 'left'),
    L(y + 144, 4, 'greeting', 'left'),
    L(y + 186, 5, 'why you are writing', 'right'),
    L(y + 290, 6, 'details, reasons', 'right'),
    L(y + 382, 7, 'final line', 'left'),
    L(y + 410, 8, 'closing', 'left'),
    L(y + 466, 9, 'signature + full name', 'right'),
    box(24, 200, 176, 100, ['Dear Ms Hardy →', 'Yours sincerely', '', 'Dear Sir or Madam →', 'Yours faithfully'], { pal: P.slate, size: 12, bold: false }),
  ]);
}

function timeConnectors() {
  const h = 470;
  const rows = [
    ['before', 'A happens first, then B', (x0, x1, y) => [bar(x0 + 20, x0 + 150, y, G.orange, 'A'), bar(x0 + 190, x1 - 10, y, C.blue, 'B')]],
    ['after', 'B comes after A', (x0, x1, y) => [bar(x0 + 20, x0 + 150, y, G.orange, 'A'), bar(x0 + 210, x1 - 10, y, C.blue, 'B')]],
    ['as soon as', 'B immediately after A', (x0, x1, y) => [bar(x0 + 20, x0 + 150, y, G.orange, 'A'), bar(x0 + 154, x1 - 60, y, C.blue, 'B')]],
    ['while', 'A and B at the same time', (x0, x1, y) => [bar(x0 + 40, x1 - 40, y - 7, G.orange, 'A'), bar(x0 + 70, x1 - 70, y + 9, C.blue, 'B')]],
    ['when', 'at that moment', (x0, x1, y) => [bar(x0 + 20, x1 - 20, y, G.orange, 'A'), line((x0 + x1) / 2, y - 18, (x0 + x1) / 2, y + 18, { stroke: C.blue, sw: 3 }), t((x0 + x1) / 2 + 8, y - 8, 'B', { size: 12, weight: 700, color: C.blue, anchor: 'start' })]],
    ['until', 'A continues up to B', (x0, x1, y) => [bar(x0 + 20, x0 + 230, y, G.orange, 'A'), line(x0 + 232, y - 16, x0 + 232, y + 16, { stroke: C.blue, sw: 3 }), t(x0 + 242, y + 5, 'B', { size: 12, weight: 700, color: C.blue, anchor: 'start' })]],
  ];
  const x0 = 330, x1 = 730;
  return svg(W, h, [
    head(W, 'Time connectors', 'A = write notes · B = write the letter'),
    ...rows.flatMap(([word, mean, draw], i) => {
      const y = 104 + i * 58;
      return [
        rect(30, y - 22, 700, 46, { fill: i % 2 ? '#ffffff' : '#f8fafc', stroke: G.grid, sw: 1, rx: 8 }),
        t(46, y + 5, word, { size: 16, weight: 700, color: C.violet, anchor: 'start' }),
        t(160, y + 5, mean, { size: 12.5, anchor: 'start', color: C.mute }),
        draw(x0, x1, y),
      ];
    }),
    t(380, 456, 'I wrote the notes before I wrote the letter. · I waited until she replied.', { size: 13, italic: true }),
  ]);
}
function bar(xa, xb, y, color, label) {
  return [rect(xa, y - 6, xb - xa, 12, { fill: color, stroke: 'none', rx: 6 }), t(xa + 8, y - 10, label, { size: 11.5, weight: 700, color, anchor: 'start' })];
}

function letterParagraphPlan() {
  const h = 480;
  const notesL = [
    ['advert — Phnom Penh Post,', 'this morning'],
    ['interested in people, culture;', 'some Bunong; 6 articles'],
    ['want to visit Mondulkiri;', 'like adventure, enjoy writing'],
    ['thanks; hope to hear'],
  ];
  const plan = [
    ['OPENING', 'why I am writing', P.blue],
    ['PARAGRAPH 2', 'about me', P.green],
    ['PARAGRAPH 3', 'what I would write · why choose me', P.orange],
    ['CLOSING', 'thank you · I look forward to … · Yours sincerely', P.violet],
  ];
  return svg(W, h, [
    head(W, 'From notes to a letter plan'),
    t(140, 78, 'my notes', { size: 14, weight: 700, color: C.mute }),
    t(520, 78, 'paragraph plan', { size: 14, weight: 700, color: C.mute }),
    ...notesL.flatMap((n, i) => {
      const y = 92 + i * 92;
      return [
        rect(30, y, 220, 70, { fill: '#fef9c3', stroke: G.gold, sw: 1.2, rx: 4 }),
        n.map((s, j) => t(42, y + 28 + j * 20, s, { size: 12.5, anchor: 'start', italic: true })),
        arr(254, y + 35, 296, y + 35, C.mute, { sw: 2 }),
        box(300, y, 430, 70, [plan[i][0], plan[i][1]], { pal: plan[i][2], size: 13, headSize: 15, headColor: plan[i][2][0] }),
      ];
    }),
    note(W, h - 14, 'One idea per paragraph; write full sentences from short notes.'),
  ]);
}

export const FIGS3 = {
  'khmer-funeral-steps': khmerFuneralSteps,
  'four-elements': fourElements,
  'reported-speech-backshift': reportedSpeechBackshift,
  'khmer-rouge-timeline': khmerRougeTimeline,
  'conditionals-compare': conditionalsCompare,
  'anger-to-peace': angerToPeace,
  'the-more-the-more': theMoreTheMore,
  'fire-triangle': fireTriangle,
  'news-inverted-pyramid': newsInvertedPyramid,
  'burn-first-aid': burnFirstAid,
  'as-if-as-though': asIfAsThough,
  'formal-letter-layout': formalLetterLayout,
  'time-connectors': timeConnectors,
  'letter-paragraph-plan': letterParagraphPlan,
};
