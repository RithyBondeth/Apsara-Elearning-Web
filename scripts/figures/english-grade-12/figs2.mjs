// Chapters 4–6: Health Hazards · Natural Disasters · Journey to the Moon.
import {
  W, P, C, G, H, svg, t, rect, line, path, circle, arr, carr, head, note, box, pill, panels, hub,
  vflow, eventLine, callout, stick, tickMark, mapView, mapFrame, countries, ALL, geoLine, geoLabel,
  iconWave, ringCycle,
} from './lib.mjs';

// ---------------------------------------------------------------- Chapter 4

function breastfeedingBenefits() {
  const h = 450;
  return svg(W, h, [
    head(W, 'Why breast milk is best for the first 6 months'),
    hub(380, 210, 70, ['Breast milk', 'first 6 months'], [
      { x: 30, y: 84, w: 230, h: 64, lines: ['food and water', 'everything a baby needs'], pal: P.blue },
      { x: 500, y: 84, w: 230, h: 64, lines: ['protects from disease', 'the first milk is special'], pal: P.green },
      { x: 30, y: 272, w: 230, h: 64, lines: ['always clean', 'and the right temperature'], pal: P.teal },
      { x: 500, y: 272, w: 230, h: 64, lines: ['free', 'saves the family money'], pal: P.gold },
    ], { pal: P.pink }),
    rect(130, 370, 500, 52, { fill: G.redL, stroke: G.red, sw: 1.6, rx: 10 }),
    t(380, 394, 'Dirty water  →  diarrhoea  →  danger for babies', { size: 15, weight: 700, color: G.red }),
    t(380, 412, 'Bottles and water must be boiled if a baby cannot breastfeed.', { size: 12, color: C.ink }),
  ]);
}

function smokingHarm() {
  const h = 480;
  const bx = 230;
  return svg(W, h, [
    head(W, 'How smoking harms the body'),
    // body outline
    circle(bx, 110, 32, '#fff7ed', C.mute, 1.8),
    path(`M${bx - 20},145 Q${bx - 70},150 ${bx - 74},210 L${bx - 70},330 L${bx - 48},330 L${bx - 44},220 L${bx - 40},440 L${bx - 8},440 L${bx},300 L${bx + 8},440 L${bx + 40},440 L${bx + 44},220 L${bx + 48},330 L${bx + 70},330 L${bx + 74},210 Q${bx + 70},150 ${bx + 20},145 Z`, { fill: '#fff7ed', stroke: C.mute, sw: 1.8 }),
    // organs
    circle(bx, 100, 15, '#fbcfe8', G.pink, 1.2),
    path(`M${bx - 36},195 q-6,40 6,62 q18,6 22,-14 l0,-50 q-12,-8 -28,2 Z`, { fill: '#9ca3af', stroke: C.line, sw: 1.2 }),
    path(`M${bx + 36},195 q6,40 -6,62 q-18,6 -22,-14 l0,-50 q12,-8 28,2 Z`, { fill: '#9ca3af', stroke: C.line, sw: 1.2 }),
    path(`M${bx + 2},232 q10,-14 20,0 q4,14 -20,30 q-24,-16 -20,-30 q10,-14 20,0 Z`, { fill: G.red, stroke: '#991b1b', sw: 1 }),
    line(bx, 140, bx, 186, { stroke: G.red, sw: 3 }),
    // labels
    callout(bx + 10, 100, 330, 86, ['brain', 'stroke'], { pal: P.pink }),
    callout(bx + 4, 150, 330, 146, ['mouth & throat', 'cancer'], { pal: P.orange }),
    callout(bx - 30, 220, 150, 250, ['lungs', 'lung cancer,', 'coughing'], { pal: P.slate, side: 'left', w: 110 }),
    callout(bx + 14, 240, 330, 226, ['heart', 'heart attack'], { pal: P.red }),
    callout(bx + 40, 300, 330, 300, ['blood vessels', 'narrow and blocked'], { pal: P.violet }),
    // contents box
    box(480, 80, 250, 120, ['A cigarette contains:', 'nicotine — addictive', 'tar — sticks in the lungs', 'carbon monoxide — poison gas'], { pal: P.slate, size: 13, headSize: 14 }),
    box(480, 330, 250, 80, ['Second-hand smoke', 'hurts family members too —', 'especially children'], { pal: P.red, size: 13, headSize: 14, headColor: G.red }),
  ]);
}

function thirdConditional() {
  const h = 380;
  return svg(W, h, [
    head(W, 'Third conditional: imagining a different past'),
    box(30, 160, 150, 60, ['PAST', 'cannot change'], { pal: P.slate, size: 12.5, headSize: 15 }),
    // real path
    pill(470, 86, 'what really happened', P.red, { solid: true }),
    ...hflowAt(210, 110, [['He smoked.'], ['He had a', 'heart attack.'], ['He died at 50.']], P.red, false),
    // unreal path
    pill(470, 244, 'imagined (unreal)', P.green, { solid: true }),
    ...hflowAt(210, 268, [["If he hadn't", 'smoked,'], ["he wouldn't have", 'had a heart attack.'], ['He would have', 'lived longer.']], P.green, true),
    arr(182, 180, 206, 140, C.mute, { sw: 2 }),
    arr(182, 200, 206, 296, C.mute, { sw: 2, dash: '5 4' }),
    t(380, 364, 'If + had + V3, … would have + V3', { size: 15, weight: 700, color: C.violet }),
  ]);
}
function hflowAt(x, y, items, pal, dashed) {
  const bw = 150, gap = 30, bh = 60;
  return items.flatMap((ls, i) => {
    const bx = x + i * (bw + gap);
    return [
      box(bx, y, bw, bh, ls, { pal, size: 13, bold: false, dash: dashed ? '6 4' : undefined }),
      i < items.length - 1 ? arr(bx + bw + 3, y + bh / 2, bx + bw + gap - 3, y + bh / 2, pal[0], { sw: 2, dash: dashed ? '5 4' : undefined }) : '',
    ];
  });
}

function malariaPrevention() {
  const h = 500;
  const steps = [
    ['still, dirty water'],
    ['mosquitoes breed'],
    ['a mosquito bites', 'a sick person'],
    ['it bites a', 'healthy person'],
    ['malaria spreads'],
  ];
  const { P: pts, arrows } = ringCycle(250, 270, 160, 150, steps.length, { hw: 78, hh: 26, color: G.red });
  return svg(W, h, [
    head(W, 'How malaria spreads — and where to break the cycle'),
    arrows,
    pts.map(([x, y], i) => box(x - 76, y - 26, 152, 52, steps[i], { pal: P.red, size: 13, bold: false })),
    t(250, 276, 'malaria cycle', { size: 15, weight: 700, color: G.red }),
    ...[
      ['empty standing water,', 'keep the area clean'],
      ['sleep under a treated', 'mosquito net'],
      ['go to the health centre', 'quickly if you have a fever'],
    ].flatMap((ls, i) => {
      const y = 120 + i * 120;
      return [box(505, y, 230, 64, ls, { pal: P.green, size: 13, bold: false }), tickMark(488, y + 32, 7, G.green)];
    }),
    t(620, 104, 'BREAK THE CYCLE', { size: 14, weight: 700, color: G.green }),
    note(W, h - 14, 'Malaria is spread by mosquitoes — not from person to person directly.'),
  ]);
}

// ---------------------------------------------------------------- Chapter 5

function disasterRegularIrregular() {
  const p = panels(W, 80, [
    { head: 'REGULAR', sub: 'ទៀងទាត់ — we know when they come', pal: P.blue, mark: 'dot', items: ['seasonal river floods', ['people can plan ahead:', 'canals, irrigation, stilt houses'], ['plant after the flood —', 'the water brings rich soil']] },
    { head: 'IRREGULAR', sub: 'មិនទៀង — sudden and powerful', pal: P.red, mark: 'dot', items: ['cyclones, earthquakes, flash floods', ['hard to control:', 'warning systems, shelters'], ['emergency aid —', 'food, water, medicine']] },
  ], { rowH: 46, size: 14 });
  return svg(W, 80 + p.h + 30, [
    head(W, 'Regular and irregular natural disasters'),
    p.body,
    iconWave(320, 100, 30, C.blue, 2.4),
    iconWave(320, 108, 30, C.blue, 2.4),
    path('M690,92 l-10,16 h9 l-7,16 l16,-20 h-9 l8,-12 Z', { fill: G.gold, stroke: G.gold, sw: 1 }),
  ]);
}

function deforestationFloodChain() {
  const h = 520;
  const v = mapView({ lon: [79, 94], lat: [20, 31.5], x: 20, y: 70, w: 330 });
  const ganges = [[79.9, 30.9], [80.5, 29.2], [81.5, 27.2], [83, 25.6], [85.2, 25.6], [87.2, 25.2], [88.2, 24.5], [89.4, 23.8], [90.2, 23.2], [90.6, 22.5]];
  const brahma = [[93.8, 27.4], [92, 26.4], [90.5, 26.1], [89.8, 25.2], [89.7, 24.2], [90.2, 23.3]];
  const kosi = [[86.9, 27.9], [87, 26.8], [87.2, 25.4]];
  const gandak = [[84, 28.4], [84.4, 26.8], [85.2, 25.7]];
  return svg(W, h, [
    head(W, 'From forests in Nepal to floods in Bangladesh'),
    mapFrame(v, [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['NPL'], { fill: G.greenL, stroke: G.green, sw: 1.4 }),
      countries(v, ['BGD'], { fill: C.blueL, stroke: C.blue, sw: 1.4 }),
      geoLine(v, ganges, { stroke: '#3b82f6', sw: 2.4 }),
      geoLine(v, brahma, { stroke: '#3b82f6', sw: 2 }),
      geoLine(v, kosi, { stroke: '#3b82f6', sw: 1.6 }),
      geoLine(v, gandak, { stroke: '#3b82f6', sw: 1.6 }),
      geoLabel(v, 84.2, 28.9, 'NEPAL', { size: 13, weight: 700, color: G.green }),
      geoLabel(v, 82, 23.4, 'INDIA', { size: 14, color: C.mute }),
      geoLabel(v, 90.3, 24.6, 'BANGLADESH', { size: 12, weight: 700, color: C.blue }),
      geoLabel(v, 88.6, 21, 'Bay of Bengal', { size: 12, italic: true, color: C.blue }),
      geoLabel(v, 82.2, 26.2, 'Ganges', { size: 12, italic: true, color: '#1d4ed8' }),
      geoLabel(v, 86, 30.4, 'Himalaya', { size: 12, italic: true, color: C.mute }),
    ]),
    note(185, 70 + v.h + 22, 'simplified map', { size: 11.5 }),
    vflow(400, 76, 330, [
      { lines: ['1  Trees are cut down in Nepal.'], pal: P.green },
      { lines: ['2  No roots hold the soil on the hills.'], pal: P.brown },
      { lines: ['3  Rain washes the topsoil into rivers.'], pal: P.orange },
      { lines: ['4  River beds fill with mud;', 'the water rises faster.'], pal: P.slate, h: 60 },
      { lines: ['5  Worse floods in Bangladesh.'], pal: P.blue },
    ], { h: 50, gap: 30, size: 14, anchor: 'start' }).body,
    note(W, h - 14, 'What happens upstream affects people far downstream.'),
  ]);
}

function modalPassive() {
  const h = 340;
  const parts = [['The forests', P.slate, 'subject'], ['must', P.violet, 'modal'], ['be', P.orange, 'be'], ['protected.', P.green, 'past participle']];
  let x = 90;
  const widths = [170, 100, 70, 170];
  return svg(W, h, [
    head(W, 'Modal passive', 'modal + be + V3'),
    box(60, 76, 640, 44, 'Subject  +  must / should / can / will  +  be  +  past participle (V3)', { pal: P.violet, size: 15 }),
    ...parts.flatMap(([s, pal, lab], i) => {
      const bx = x;
      x += widths[i] + 14;
      return [box(bx, 150, widths[i], 54, s, { pal, size: 17 }), t(bx + widths[i] / 2, 224, lab, { size: 12.5, color: pal[0] })];
    }),
    t(380, 272, 'Active:  People must protect the forests.', { size: 14.5 }),
    arr(380, 280, 380, 300, C.mute, { sw: 2 }),
    t(380, 322, 'Passive:  The forests must be protected (by people).', { size: 14.5, weight: 700, color: G.green }),
  ]);
}

function cooperationWeb() {
  const h = 440;
  return svg(W, h, [
    head(W, 'A shared river needs cooperation'),
    hub(380, 230, 74, ['A shared', 'river'], [
      { x: 30, y: 80, w: 250, h: 70, lines: ['upstream country', 'protect forests, share water data'], pal: P.green },
      { x: 480, y: 80, w: 250, h: 70, lines: ['downstream country', 'flood warnings, safe houses'], pal: P.blue },
      { x: 30, y: 320, w: 250, h: 80, lines: ['richer countries &', 'international organisations', 'aid, training, technology'], pal: P.orange },
      { x: 480, y: 320, w: 250, h: 70, lines: ['local people', 'education, new jobs'], pal: P.violet },
    ], { pal: P.cyan }),
    carr(160, 156, 380, 120, 600, 156, C.mute, { sw: 1.6, dash: '4 4', both: true }),
    carr(160, 316, 380, 360, 600, 316, C.mute, { sw: 1.6, dash: '4 4', both: true }),
    note(W, h - 12, 'Everyone depends on everyone else.'),
  ]);
}

// ---------------------------------------------------------------- Chapter 6

function earthMoonSystem() {
  const h = 400;
  const ex = 360, ey = 220;
  const rays = Array.from({ length: 7 }, (_, i) => line(60, 120 + i * 30, 120, 120 + i * 30, { stroke: G.gold, sw: 2, dash: '6 5' }));
  return svg(W, h, [
    head(W, 'The Earth and the Moon', 'not to scale · មិនតាមមាត្រដ្ឋាន'),
    circle(10, 220, 60, G.goldL, G.gold, 2),
    t(14, 300, 'Sun', { size: 13, weight: 700, color: G.gold, anchor: 'start' }),
    rays,
    path(`M${ex - 170},${ey} a170,120 0 1,0 340,0 a170,120 0 1,0 -340,0`, { stroke: C.mute, sw: 1.4, dash: '6 5' }),
    circle(ex, ey, 48, '#93c5fd', C.blue, 2),
    path(`M${ex - 26},${ey - 26} q16,-10 26,4 q-2,18 -16,22 q-4,16 6,26 q-22,-2 -24,-24 Z`, { fill: G.green, stroke: 'none' }),
    path(`M${ex + 10},${ey + 4} q18,-8 26,8 q-4,20 -18,24 q-12,-12 -8,-32 Z`, { fill: G.green, stroke: 'none' }),
    t(ex, ey + 72, 'Earth', { size: 14, weight: 700, color: C.blue }),
    circle(ex + 170, ey, 13, '#d1d5db', C.mute, 1.6),
    t(ex + 170, ey + 32, 'Moon', { size: 13, weight: 700 }),
    arr(ex + 50, ey - 4, ex + 155, ey - 4, C.ink, { sw: 1.4, both: true }),
    t(ex + 102, ey - 12, '≈ 384,000 km', { size: 12.5, weight: 700 }),
    carr(ex + 150, ey - 100, ex + 200, ey - 70, ex + 176, ey - 26, C.violet, { sw: 2 }),
    box(560, 80, 180, 92, ['Moon facts', 'orbit: 27.3 days', 'size: about ¼ of Earth', 'no air, no water'], { pal: P.violet, size: 12.5, headSize: 14 }),
    box(560, 290, 180, 80, ['It turns once in', 'the same 27.3 days →', 'we always see one side'], { pal: P.slate, size: 12.5, bold: false }),
  ]);
}

function spaceRaceTimeline() {
  const h = 400;
  const ev = eventLine(W, 210, 1955, 1971, [
    { at: 1957.75, label: ['4 Oct 1957', 'Sputnik 1 — first', 'satellite (USSR)'], color: G.red, above: true },
    { at: 1958.08, label: ['Jan 1958', 'Explorer 1 (USA)'], color: C.blue, above: false },
    { at: 1959.7, label: ['Sep 1959', 'Luna 2 hits the Moon'], color: G.red, above: true, len: 92 },
    { at: 1959.8, label: ['Oct 1959', 'Luna 3 photographs', 'the far side'], color: G.red, above: false, len: 84 },
    { at: 1961.3, label: ['Apr 1961', 'Yuri Gagarin — first', 'person in space'], color: G.red, above: true },
    { at: 1969.55, label: ['20 Jul 1969', 'Apollo 11: Armstrong', '& Aldrin walk on the Moon'], color: C.blue, above: true, anchor: 'end', dx: 30 },
  ], { ticks: [1955, 1957, 1959, 1961, 1963, 1965, 1967, 1969, 1971], len: 46, x0: 50, x1: 700 });
  return svg(W, h, [
    head(W, 'The space race, 1957–1969'),
    ev.body,
    rect(60, 360, 14, 14, { fill: G.red, stroke: 'none', rx: 3 }), t(82, 372, 'USSR', { size: 13, anchor: 'start' }),
    rect(140, 360, 14, 14, { fill: C.blue, stroke: 'none', rx: 3 }), t(162, 372, 'USA', { size: 13, anchor: 'start' }),
    t(700, 372, 'Earlier: 1609 — Galileo studies the Moon with a telescope.', { size: 12.5, anchor: 'end', color: C.mute, italic: true }),
  ]);
}

function purposeClauses() {
  const h = 380;
  return svg(W, h, [
    head(W, 'Saying why: to / in order to / so as to / so that'),
    pill(190, 84, 'same subject', P.blue, { solid: true }),
    box(30, 104, 210, 56, ['Astronauts wear', 'special suits'], { pal: P.slate, size: 14, bold: false }),
    box(270, 104, 190, 56, ['to / in order to /', 'so as to'], { pal: P.blue, size: 14 }),
    box(490, 104, 240, 56, ['protect themselves.'], { pal: P.slate, size: 14, bold: false }),
    arr(242, 132, 266, 132, C.mute), arr(462, 132, 486, 132, C.mute),
    pill(190, 206, 'new subject', P.orange, { solid: true }),
    box(30, 226, 210, 56, ['Russia sent', 'satellites'], { pal: P.slate, size: 14, bold: false }),
    box(270, 226, 190, 56, ['so that'], { pal: P.orange, size: 15 }),
    box(490, 226, 240, 56, ['scientists could', 'study the Moon.'], { pal: P.slate, size: 14, bold: false }),
    arr(242, 254, 266, 254, C.mute), arr(462, 254, 486, 254, C.mute),
    rect(110, 306, 540, 50, { fill: G.redL, stroke: G.red, sw: 1.2, rx: 8 }),
    t(380, 327, 'Negative:  in order not to / so as not to + V', { size: 14, weight: 700, color: G.red }),
    t(380, 346, '(not: "to not")  — They trained hard so as not to make mistakes.', { size: 12.5 }),
  ]);
}

function earthFromMoon() {
  const h = 420;
  const stars = [[60, 80], [120, 150], [200, 60], [300, 120], [640, 70], [700, 160], [560, 200], [80, 230], [690, 260], [420, 60], [250, 200]];
  return svg(W, h, [
    rect(0, 0, W, h, { fill: '#0b1020', stroke: 'none' }),
    stars.map(([x, y]) => circle(x, y, 1.6, '#ffffff', 'none', 0)),
    t(W / 2, 34, 'The Earth seen from the Moon', { size: 19, weight: 700, color: '#ffffff' }),
    circle(470, 150, 78, '#2563eb', '#93c5fd', 2),
    path('M430,100 q30,-8 40,16 q-6,26 -30,30 q-18,18 -6,40 q-30,-10 -26,-44 Z', { fill: '#16a34a', stroke: 'none' }),
    path('M500,150 q24,-10 34,10 q-4,30 -24,36 q-16,-14 -10,-46 Z', { fill: '#16a34a', stroke: 'none' }),
    path('M410,130 q40,-14 80,-4 M440,190 q40,8 80,-8 M450,90 q30,-6 50,4', { stroke: '#ffffff', sw: 5, opacity: 0.8 }),
    path(`M0,330 Q190,290 380,312 T${W},300 L${W},${h} L0,${h} Z`, { fill: '#9ca3af', stroke: 'none' }),
    circle(300, 362, 22, '#6b7280', 'none', 0), circle(540, 372, 16, '#6b7280', 'none', 0), circle(660, 345, 10, '#6b7280', 'none', 0),
    stick(130, 262, 0.9, '#ffffff', { fill: '#e5e7eb' }),
    line(160, 250, 160, 318, { stroke: '#e5e7eb', sw: 2 }),
    rect(160, 250, 34, 22, { fill: '#f8fafc', stroke: 'none' }),
    t(470, 258, 'about 4 times bigger than the Moon looks from Earth', { size: 12.5, color: '#e2e8f0' }),
    t(W / 2, 404, 'No borders can be seen — one world, one people.', { size: 15, weight: 700, color: '#111827' }),
  ]);
}

export const FIGS2 = {
  'breastfeeding-benefits': breastfeedingBenefits,
  'smoking-harm': smokingHarm,
  'third-conditional': thirdConditional,
  'malaria-prevention': malariaPrevention,
  'disaster-regular-irregular': disasterRegularIrregular,
  'deforestation-flood-chain': deforestationFloodChain,
  'modal-passive': modalPassive,
  'cooperation-web': cooperationWeb,
  'earth-moon-system': earthMoonSystem,
  'space-race-timeline': spaceRaceTimeline,
  'purpose-clauses': purposeClauses,
  'earth-from-moon': earthFromMoon,
};
