// Chapters 11–14: Living Abroad · Cambodian History · Living in London · Human Rights.
import {
  W, P, C, G, H, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, pill, panels,
  hub, hflow, tline, span, scale, eventLine, paper, stepNum, stick, tickMark, crossMark,
  iconMountain, mapView, mapFrame, countries, ALL, geoLine, geoLabel, city, hbars,
} from './lib.mjs';

// ---------------------------------------------------------------- Chapter 11

const NZ_NORTH = [[172.7, -34.4], [174.3, -35.6], [175.5, -36.8], [176.2, -37.6], [178.3, -37.7], [177.9, -39.2], [176.9, -39.6], [176.2, -40.8], [175.2, -41.6], [174.6, -41.3], [174.9, -39.9], [173.8, -39.2], [174.6, -38.2], [174.5, -36.9], [173.2, -35.4]];
const NZ_SOUTH = [[172.7, -40.5], [174.3, -41.0], [174.2, -41.8], [173.3, -42.9], [172.7, -43.8], [171.2, -44.4], [170.6, -45.9], [169.3, -46.6], [166.8, -46.2], [166.5, -45.3], [168.3, -44.0], [170.5, -43.0], [171.6, -41.8]];

function cambodiaNewZealandMap() {
  const v = mapView({ lon: [92, 182], lat: [-48, 22], x: 20, y: 64, w: 720 });
  const h = 64 + v.h + 40;
  const route = [[104.92, 11.56], [100.52, 13.75], [108, 2], [124, -6], [146, -14], [162, -28], [174.78, -41.29]];
  return svg(W, h, [
    head(W, 'From Cambodia to New Zealand'),
    mapFrame(v, [
      countries(v, ALL, { fill: H.land }),
      geoLine(v, NZ_NORTH, { close: true, fill: G.greenL, stroke: G.green, sw: 1.4 }),
      geoLine(v, NZ_SOUTH, { close: true, fill: G.greenL, stroke: G.green, sw: 1.4 }),
      countries(v, ['KHM'], { fill: G.red, stroke: '#991b1b', sw: 1 }),
      geoLine(v, [[92, 0], [182, 0]], { stroke: C.mute, sw: 1.2, dash: '6 5' }),
      geoLabel(v, 96, 1.2, 'Equator', { size: 12, italic: true, color: C.mute, anchor: 'start' }),
      geoLine(v, route, { stroke: C.violet, sw: 2.4, dash: '7 5' }),
      city(v, 104.92, 11.56, 'Phnom Penh', { capital: true, dx: 8, dy: 14, weight: 700 }),
      city(v, 100.52, 13.75, 'Bangkok', { dx: -8, dy: -6, anchor: 'end' }),
      city(v, 174.78, -41.29, 'Wellington', { capital: true, dx: -10, dy: 4, anchor: 'end', weight: 700 }),
      geoLabel(v, 107, 16.6, 'CAMBODIA', { size: 13, weight: 700, color: G.red }),
      geoLabel(v, 134, -25, 'AUSTRALIA', { size: 16, weight: 700, color: C.mute }),
      geoLabel(v, 114, -1, 'INDONESIA', { size: 12.5, color: C.mute }),
      geoLabel(v, 175.5, -33.2, 'NEW ZEALAND', { size: 13, weight: 700, color: G.green }),
      geoLabel(v, 160, -12, 'Pacific Ocean', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 100, -30, 'Indian Ocean', { size: 13, italic: true, color: C.blue }),
    ]),
    note(W, h - 14, 'Simplified map. Neary flew from Bangkok to New Zealand — about 9,500 km.'),
  ]);
}

function hemisphereSeasons() {
  const h = 430;
  const cx = 170, cy = 230, r = 130;
  return svg(W, h, [
    head(W, 'Seasons in the north and the south'),
    circle(cx, cy, r, '#dbeafe', C.blue, 2),
    path(`M${cx - r},${cy} A${r},${r} 0 0,1 ${cx + r},${cy} Z`, { fill: '#e0f2fe', stroke: 'none' }),
    line(cx - r - 10, cy, cx + r + 10, cy, { stroke: G.red, sw: 2, dash: '7 5' }),
    t(cx + r + 14, cy + 4, 'Equator', { size: 12.5, color: G.red, anchor: 'start' }),
    t(cx, cy - 70, 'NORTHERN hemisphere', { size: 13, weight: 700, color: C.blue }),
    t(cx, cy - 48, 'Cambodia · Japan · Europe', { size: 12.5 }),
    t(cx, cy + 52, 'SOUTHERN hemisphere', { size: 13, weight: 700, color: G.green }),
    t(cx, cy + 74, 'Australia · New Zealand', { size: 12.5 }),
    rect(380, 84, 350, 110, { fill: '#ffffff', stroke: C.line, sw: 1.4, rx: 10 }),
    t(555, 110, 'December – February', { size: 15, weight: 700 }),
    t(555, 140, 'north: winter (cool)', { size: 14, color: C.blue }),
    t(555, 166, 'New Zealand: SUMMER', { size: 14, weight: 700, color: G.orange }),
    rect(380, 210, 350, 110, { fill: '#ffffff', stroke: C.line, sw: 1.4, rx: 10 }),
    t(555, 236, 'June – August', { size: 15, weight: 700 }),
    t(555, 266, 'north: summer', { size: 14, color: G.orange }),
    t(555, 292, 'New Zealand: WINTER', { size: 14, weight: 700, color: C.blue }),
    box(380, 340, 350, 60, ['Cambodia is tropical:', 'hot all year — a rainy season and a dry season'], { pal: P.gold, size: 12.5, headSize: 14 }),
  ]);
}

function informalVsFormalLetter() {
  const h = 470;
  const sheet = (x, title, pal, lines) => [
    paper(x, 76, 320, 360),
    rect(x, 76, 320, 36, { fill: pal[0], stroke: 'none', rx: 4 }),
    t(x + 160, 100, title, { size: 16, weight: 700, color: '#ffffff' }),
    lines.map(([s, sub], i) => [
      t(x + 18, 140 + i * 50, s, { size: 13.5, anchor: 'start', weight: 700, color: pal[0] }),
      t(x + 18, 158 + i * 50, sub, { size: 12.5, anchor: 'start', italic: true }),
    ]),
  ];
  return svg(W, h, [
    head(W, 'Informal and formal letters'),
    sheet(30, 'INFORMAL — to family/friends', P.orange, [
      ['greeting', 'Dear Malis, / Hi Malis,'],
      ['content', 'personal news, feelings'],
      ['short forms', "I'm · isn't · we've"],
      ['tone', 'friendly — exclamations!'],
      ['ending', 'Write soon! · All my love,'],
      ['name', 'first name only — Neary'],
    ]),
    sheet(410, 'FORMAL — to officials', P.blue, [
      ['addresses + date', 'top of the letter'],
      ['greeting', 'Dear Minister, / Dear Sir or Madam,'],
      ['full forms', 'I am · I would like to'],
      ['tone', 'polite, clear purpose'],
      ['ending', 'Yours sincerely / faithfully,'],
      ['name', 'signature + full name, title'],
    ]),
    ...[0, 1, 2, 3, 4, 5].map((i) => arr(356, 150 + i * 50, 404, 150 + i * 50, C.mute, { sw: 1.6, both: true })),
  ]);
}

// ---------------------------------------------------------------- Chapter 12

function historyEvidenceSources() {
  const h = 460;
  return svg(W, h, [
    head(W, 'How do we know about the past?'),
    hub(380, 230, 66, ['HISTORY', 'ប្រវត្តិសាស្ត្រ'], [
      { x: 30, y: 76, w: 240, h: 64, lines: ['stone inscriptions', 'Sanskrit & old Khmer'], pal: P.slate },
      { x: 490, y: 76, w: 240, h: 64, lines: ['Chinese records', 'reports about Funan'], pal: P.red },
      { x: 30, y: 300, w: 240, h: 64, lines: ['archaeology', 'digging: pottery, tools, canals'], pal: P.brown },
      { x: 490, y: 300, w: 240, h: 64, lines: ['temples & art', 'carvings show daily life'], pal: P.gold },
    ], { inward: true, pal: P.violet }),
    rect(190, 392, 380, 50, { fill: '#f1f5f9', stroke: C.mute, sw: 1.4, rx: 10, dash: '6 4' }),
    t(380, 414, 'legend — e.g. Kaundinya and Soma', { size: 13.5, weight: 700, color: C.mute }),
    t(380, 432, 'a story, not proof', { size: 12.5, color: C.mute }),
  ]);
}

function forSinceHistory() {
  const h = 290;
  const tl = tline(60, 700, 170, { now: 0.95, leftLabel: '', rightLabel: '' });
  const X = tl.X;
  return svg(W, h, [
    head(W, 'for = length of time · since = starting point'),
    tl.body,
    span(X(0.02), X(0.95), 160, 'for about 2,000 years  (= length)', { color: C.blue, off: 30 }),
    circle(X(0.08), 170, 8, G.red, G.red, 1),
    arr(X(0.08) + 12, 170, X(0.95) - 6, 170, G.red, { sw: 2.6 }),
    t(X(0.08) - 10, 202, 'the time of Funan (1st century AD)', { size: 13.5, weight: 700, color: G.red, anchor: 'start' }),
    t(X(0.62), 226, 'since the time of Funan  (= starting point)', { size: 13.5, color: G.red }),
    t(380, 262, 'Farmers have grown rice here for about 2,000 years — since the time of Funan.', { size: 13.5, weight: 700 }),
  ]);
}

function angkorTimeline() {
  const h = 420;
  const ev = eventLine(W, 230, 0, 1600, [
    { at: 802, label: ['802', 'Jayavarman II', 'god-king, Phnom Kulen'], color: G.gold, above: true, len: 58 },
    { at: 889, label: ['c. 889', 'Yasovarman I founds', 'Yasodharapura (Angkor)'], color: G.brown, above: false, len: 46 },
    { at: 1130, label: ['early 12th c.', 'Suryavarman II', 'builds Angkor Wat'], color: G.orange, above: true, len: 104 },
    { at: 1177, label: ['1177', 'Cham attack'], color: G.red, above: false, len: 108, anchor: 'start', dx: -18 },
    { at: 1181, label: ['1181', 'Jayavarman VII:', 'Angkor Thom & Bayon'], color: C.violet, above: true, len: 46, anchor: 'start', dx: -4 },
    { at: 1431, label: ['15th c.', 'capital moves', 'south'], color: G.slate, above: false, len: 46 },
  ], {
    bands: [
      { from: 50, to: 550, fill: G.tealL, label: 'Funan (1st–6th c.)', color: G.teal, labelDy: -18, h: 9 },
      { from: 550, to: 790, fill: C.cyanL, label: 'Chenla', color: C.cyan, labelDy: -18, h: 9 },
      { from: 802, to: 1431, fill: G.goldL, h: 13 },
    ],
    ticks: [0, 200, 400, 600, 800, 1000, 1200, 1400, 1600],
    tickFmt: (v) => (v ? `${v}` : 'AD'),
  });
  return svg(W, h, [
    head(W, 'The Angkor period in Cambodian history'),
    ev.body,
    rect(240, 380, 280, 26, { fill: G.goldL, stroke: G.gold, sw: 1.2, rx: 6 }),
    t(380, 398, 'Angkor period: 802 – 15th century', { size: 13.5, weight: 700, color: G.brown }),
  ]);
}

function angkorWaterSystem() {
  const h = 440;
  return svg(W, h, [
    head(W, 'Water was the base of Angkor’s power'),
    iconMountain(80, 120, 2.2, '#a8a29e'),
    t(80, 150, 'Phnom Kulen', { size: 13, weight: 700 }),
    path('M110,112 C170,100 190,150 250,130', { stroke: '#3b82f6', sw: 3 }),
    t(185, 98, 'river', { size: 12, italic: true, color: C.blue }),
    rect(260, 96, 170, 64, { fill: '#bfdbfe', stroke: C.blue, sw: 2, rx: 4 }),
    t(345, 124, 'BARAY', { size: 15, weight: 700, color: C.blue }),
    t(345, 144, 'huge reservoir', { size: 12 }),
    ...[0, 1, 2].map((i) => line(430, 112 + i * 18, 480, 112 + i * 18, { stroke: '#3b82f6', sw: 2.4 })),
    t(455, 96, 'canals', { size: 12, italic: true, color: C.blue }),
    ...[0, 1, 2, 3].flatMap((i) => [rect(484 + i * 62, 96, 56, 64, { fill: G.greenL, stroke: G.green, sw: 1.4, rx: 2 }), ...[0, 1, 2].map((k) => line(492 + i * 62 + k * 16, 108, 492 + i * 62 + k * 16, 150, { stroke: G.green, sw: 1.4, dash: '3 4' }))]),
    t(608, 180, 'rice fields — two harvests a year', { size: 12.5, color: G.green }),
    hflow(40, 218, 680, 56, [
      { lines: ['more rice'], pal: P.green },
      { lines: ['more people'], pal: P.blue },
      { lines: ['stronger army,', 'more workers'], pal: P.orange },
      { lines: ['bigger temples'], pal: P.gold },
    ], { size: 14 }),
    rect(110, 310, 540, 96, { fill: G.redL, stroke: G.red, sw: 1.8, rx: 12 }),
    t(380, 338, 'Later …', { size: 14, weight: 700, color: G.red }),
    t(380, 364, 'canals silted up and broke  →  less rice  →  a weaker state', { size: 14.5 }),
    t(380, 390, '+ wars with neighbours (e.g. the Cham attack of 1177)', { size: 13, color: C.mute }),
  ]);
}

function heritageDosDonts() {
  const p = panels(W, 80, [
    { head: 'DO ✓', sub: 'គួរធ្វើ', pal: P.green, mark: 'tick', items: ['stay on the paths', 'report looting to the police', 'visit the National Museum', 'learn the history of each temple', 'keep temples clean'] },
    { head: "DON'T ✗", sub: 'មិនគួរធ្វើ', pal: P.red, mark: 'cross', items: ['touch or climb on carvings', 'buy "antique" statues', 'take stones home', 'write on walls', 'leave rubbish'] },
  ], { rowH: 38, size: 14.5 });
  return svg(W, 80 + p.h + 30, [head(W, 'Protecting our heritage'), p.body]);
}

function activePassiveHeritage() {
  const h = 380;
  const row = (y, parts) => {
    let x = 70;
    return parts.flatMap(([s, lab, pal, w]) => {
      const bx = x;
      x += w + 16;
      return [box(bx, y, w, 54, s, { pal, size: 17 }), t(bx + w / 2, y + 74, lab, { size: 12.5, color: pal[0] })];
    });
  };
  return svg(W, h, [
    head(W, 'From active to passive'),
    pill(110, 84, 'ACTIVE', P.slate, { solid: true }),
    ...row(104, [['Looters', 'subject', P.slate, 170], ['stole', 'verb', P.orange, 150], ['the statue.', 'object', P.blue, 250]]),
    carr(510, 176, 400, 214, 170, 236, C.blue, { sw: 2.4 }),
    pill(110, 230, 'PASSIVE', P.green, { solid: true }),
    ...row(250, [['The statue', 'new subject', P.blue, 220], ['was stolen', 'be + V3', P.green, 190], ['(by looters).', 'by + doer (optional)', P.slate, 170]]),
    note(W, h - 12, 'Use the passive when the doer is unknown or not important.', { italic: false, color: C.ink, size: 13.5 }),
  ]);
}

// ---------------------------------------------------------------- Chapter 13

function usedToThreeForms() {
  const h = 420;
  const rows = [
    ['used to + V', 'a past habit — not now', 'I used to ride a motorbike in Phnom Penh.', P.orange],
    ['be used to + V-ing / noun', 'it is normal for me now', 'I am used to the rain.', P.blue],
    ['get used to + V-ing / noun', 'becoming normal — a process', 'I am getting used to queuing.', P.green],
  ];
  return svg(W, h, [
    head(W, 'used to · be used to · get used to'),
    ...rows.flatMap(([form, mean, ex, pal], i) => {
      const y = 72 + i * 112;
      return [
        rect(30, y, 700, 96, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 12 }),
        t(52, y + 34, form, { size: 18, weight: 700, color: pal[0], anchor: 'start' }),
        t(52, y + 60, mean, { size: 13.5, anchor: 'start' }),
        t(52, y + 82, ex, { size: 13.5, anchor: 'start', italic: true }),
        icon(i, 640, y + 48, pal[0]),
      ];
    }),
  ]);
  function icon(i, x, y, color) {
    if (i === 0) return [circle(x - 26, y + 14, 12, 'none', color, 3), circle(x + 26, y + 14, 12, 'none', color, 3), path(`M${x - 26},${y + 14} L${x - 6},${y - 10} L${x + 16},${y - 10} L${x + 26},${y + 14} M${x - 6},${y - 10} L${x - 12},${y - 22}`, { stroke: color, sw: 3 }), crossMark(x + 40, y - 26, 7, G.red)];
    if (i === 1) return [path(`M${x - 34},${y} A34,30 0 0,1 ${x + 34},${y} Z`, { fill: color, stroke: color, sw: 2 }), line(x, y, x, y + 28, { stroke: color, sw: 3 }), path(`M${x},${y + 28} q0,8 -8,6`, { stroke: color, sw: 3 }), ...[-20, 0, 20].map((d) => line(x + d - 10, y - 46, x + d - 14, y - 36, { stroke: C.blue, sw: 2 }))];
    return [path(`M${x - 40},${y + 26} h20 v-18 h20 v-18 h20 v-18 h20`, { stroke: color, sw: 3 }), arr(x - 34, y + 16, x + 30, y - 30, color, { sw: 2 })];
  }
}

function londonLandmarks() {
  const h = 470;
  const river = 'M20,380 C120,370 200,400 260,370 C320,340 330,290 360,270 C420,232 500,250 560,262 C620,274 660,300 740,300';
  const lm = (x, y, name, pal, o = {}) => [circle(x, y, 7, pal[0], '#ffffff', 2), t(x + (o.dx ?? 0), y + (o.dy ?? -14), name, { size: 13, weight: 700, color: pal[0], anchor: o.anchor ?? 'middle' })];
  const tube = (x, y) => [circle(x, y, 9, '#ffffff', '#dc2626', 3.4), rect(x - 13, y - 3, 26, 6, { fill: '#1d4ed8', stroke: 'none' })];
  return svg(W, h, [
    head(W, 'Central London (sketch map)', 'not to scale'),
    rect(20, 70, 720, 360, { fill: '#f5f5f0', stroke: C.mute, sw: 1, rx: 6 }),
    path(river, { stroke: '#93c5fd', sw: 22 }),
    path(river, { stroke: '#60a5fa', sw: 2 }),
    t(150, 404, 'River Thames', { size: 13, italic: true, color: C.blue }),
    rect(130, 170, 110, 70, { fill: G.greenL, stroke: 'none', rx: 20 }),
    t(185, 230, 'parks', { size: 11, italic: true, color: G.green }),
    lm(185, 200, 'Buckingham Palace', P.violet),
    lm(270, 318, 'Houses of Parliament & Big Ben', P.gold, { dx: -12, dy: -10, anchor: 'end' }),
    lm(372, 318, 'London Eye', P.pink, { dx: 12, dy: 24, anchor: 'start' }),
    lm(390, 130, 'British Museum', P.red),
    lm(520, 214, "St Paul's Cathedral", P.slate),
    lm(650, 250, 'Tower of London', P.brown),
    line(668, 268, 668, 318, { stroke: C.ink, sw: 4 }),
    t(676, 340, 'Tower Bridge', { size: 13, weight: 700, anchor: 'start' }),
    tube(300, 262), tube(430, 170), tube(590, 300), tube(80, 250),
    rect(560, 384, 170, 34, { fill: '#ffffff', stroke: C.mute, sw: 1, rx: 6 }),
    tube(582, 401),
    t(602, 406, '= Underground station', { size: 12, anchor: 'start' }),
    note(W, h - 14, 'Positions are approximate.'),
  ]);
}

function londonVsPhnomPenh() {
  const h = 440;
  const lon = C.blue, pp = G.red;
  const block = (y, title, rows, max, unit) => [
    t(40, y, title, { size: 15, weight: 700, anchor: 'start' }),
    hbars({ x: 30, y: y + 14, w: 720, rows, max, labelW: 140, rowH: 32, barH: 22, unit, size: 13 }),
  ];
  return svg(W, h, [
    head(W, 'London and Phnom Penh compared', 'approximate figures'),
    block(86, 'Population', [{ label: 'London', value: 9, color: lon, text: '≈ 9 million' }, { label: 'Phnom Penh', value: 2.3, color: pp, text: '≈ 2.3 million' }], 10, ''),
    block(194, 'Average temperature', [{ label: 'London', value: 12, color: lon, text: '≈ 12 °C' }, { label: 'Phnom Penh', value: 28, color: pp, text: '≈ 28 °C' }], 30, ''),
    block(302, 'Length of the river', [{ label: 'Thames', value: 346, color: lon, text: '≈ 346 km' }, { label: 'Mekong', value: 4900, color: pp, text: '≈ 4,900 km' }], 5200, ''),
    note(W, h - 12, 'London is bigger, colder and older; the Mekong is about 14 times longer than the Thames.'),
  ]);
}

// ---------------------------------------------------------------- Chapter 14

function udhrRightsGroups() {
  const h = 440;
  return svg(W, h, [
    head(W, 'Rights in the Universal Declaration'),
    hub(380, 240, 78, ['UDHR', '10 Dec 1948', '30 articles'], [
      { x: 30, y: 80, w: 250, h: 84, lines: ['CIVIL', 'life · no slavery', 'no torture · fair trial'], pal: P.blue },
      { x: 480, y: 80, w: 250, h: 84, lines: ['POLITICAL', 'vote · free expression', 'peaceful meetings'], pal: P.violet },
      { x: 30, y: 320, w: 250, h: 84, lines: ['ECONOMIC', 'work · fair pay', 'rest and holidays'], pal: P.orange },
      { x: 480, y: 320, w: 250, h: 84, lines: ['SOCIAL & CULTURAL', 'education · health care', 'take part in culture'], pal: P.green },
    ], { pal: P.cyan }),
  ]);
}

function obligationModals() {
  const h = 300;
  const sign = (x, y, kind) => {
    if (kind === 0) return [circle(x, y, 16, G.greenL, G.green, 3), tickMark(x, y, 7, G.green)];
    if (kind === 1) return [circle(x, y, 16, C.blueL, C.blue, 3), arr(x - 8, y, x + 9, y, C.blue, { sw: 3 })];
    if (kind === 2) return [circle(x, y, 16, G.orangeL, G.orange, 3), t(x, y + 6, '!', { size: 18, weight: 700, color: G.orange })];
    return [circle(x, y, 16, '#ffffff', G.red, 4), line(x - 11, y + 11, x + 11, y - 11, { stroke: G.red, sw: 4 })];
  };
  const steps = [
    { head: "don't have to", sub: 'not necessary', ex: ["You don't have to", 'agree with me.'], pal: P.green },
    { head: 'be allowed to', sub: 'permitted', ex: ['Everyone is allowed', 'to join a meeting.'], pal: P.blue },
    { head: 'have to / must', sub: 'necessary', ex: ['Children have to', 'go to school.'], pal: P.orange },
    { head: "mustn't", sub: 'forbidden', ex: ["You mustn't", 'discriminate.'], pal: P.red },
  ];
  return svg(W, h, [
    head(W, 'From "not necessary" to "forbidden"'),
    scale(W, 118, steps, { leftLabel: 'free choice', rightLabel: 'forbidden', h: 66 }),
    ...steps.map((_, i) => sign(20 + i * ((W - 40 - 30) / 4 + 10) + (W - 70) / 8, 96, i)),
  ]);
}

function crcFourPrinciples() {
  const h = 480;
  const pillars = [
    ['non-', 'discrimination', P.blue],
    ['best interests', 'of the child', P.orange],
    ['life, survival', '& development', P.green],
    ["respect for the", "child's views", P.violet],
  ];
  return svg(W, h, [
    head(W, 'Convention on the Rights of the Child'),
    poly([[380, 64], [70, 170], [690, 170]], { fill: G.goldL, stroke: G.gold, sw: 2.4 }),
    t(380, 132, 'CRC — 20 November 1989', { size: 16, weight: 700, color: G.brown }),
    t(380, 154, 'Cambodia ratified it in 1992', { size: 12.5 }),
    ...pillars.flatMap(([a, b, pal], i) => {
      const x = 100 + i * 148;
      return [
        rect(x, 180, 120, 200, { fill: pal[1], stroke: pal[0], sw: 2, rx: 4 }),
        stepNum(x + 60, 214, i + 1, pal, 14),
        t(x + 60, 262, a, { size: 13.5, weight: 700, color: pal[0] }),
        t(x + 60, 282, b, { size: 13.5, weight: 700, color: pal[0] }),
        stick(x + 60, 312, 0.8, pal[0]),
      ];
    }),
    rect(70, 388, 620, 46, { fill: G.slateL, stroke: G.slate, sw: 2, rx: 4 }),
    t(380, 417, 'FOUNDATION: every person under 18 is a child', { size: 15, weight: 700 }),
    note(W, h - 16, '20 November is World Children’s Day.'),
  ]);
}

export const FIGS4 = {
  'cambodia-new-zealand-map': cambodiaNewZealandMap,
  'hemisphere-seasons': hemisphereSeasons,
  'informal-vs-formal-letter': informalVsFormalLetter,
  'history-evidence-sources': historyEvidenceSources,
  'for-since-history': forSinceHistory,
  'angkor-timeline': angkorTimeline,
  'angkor-water-system': angkorWaterSystem,
  'heritage-dos-donts': heritageDosDonts,
  'active-passive-heritage': activePassiveHeritage,
  'used-to-three-forms': usedToThreeForms,
  'london-landmarks': londonLandmarks,
  'london-vs-phnom-penh': londonVsPhnomPenh,
  'udhr-rights-groups': udhrRightsGroups,
  'obligation-modals': obligationModals,
  'crc-four-principles': crcFourPrinciples,
};
