// Chapter 2 (unequal human development: health, education, water, energy) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, poly, circle, label, mapView, countries, mapFrame, geoLine, legend,
  title, ALL, arr, hbars, vbars, keyCentered, pie, card, stackH, ringCycle, valueKey, khView, khBase, town, KH,
  landExtras, iconHouse, cross, tick,
} from './lib.mjs';

const W = 760;

function poly2d(v, pts) {
  return pts.map(([lo, la], i) => {
    const [x, y] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join('') + 'Z';
}

function hdiThree() {
  const box = (x, head, lines_, fill, stroke) => card(x, 210, 220, 110, head, lines_, { headFill: fill, stroke, bodySize: 13.5, lh: 24 });
  return svg(W, 380, [
    title(W, 'សន្ទស្សន៍អភិវឌ្ឍន៍មនុស្ស (HDI)'),
    circle(380, 112, 52, '#ede9fe', C.violet, 2),
    t(380, 108, 'HDI', { size: 24, weight: 700, color: C.violet }),
    t(380, 130, '0 → 1', { size: 13, color: C.mute }),
    arr(345, 150, 150, 206, C.violet),
    arr(380, 165, 380, 206, C.violet),
    arr(415, 150, 610, 206, C.violet),
    box(30, 'សុខភាព', ['សង្ឃឹមរស់ពីកំណើត', '(អាយុកាលមធ្យម)'], '#dcfce7', G.green),
    box(270, 'ការអប់រំ', ['អក្ខរភាពមនុស្សពេញវ័យ', 'អត្រាចូលរៀន'], '#dbeafe', C.blue),
    box(510, 'កម្រិតជីវភាព', ['ផ.ក.ស ក្នុងមនុស្សម្នាក់', '(PPP ដុល្លារ)'], '#fef3c7', C.amber),
    t(W / 2, 360, 'HDI ខិតជិត 1 = អភិវឌ្ឍខ្ពស់ · ខិតជិត 0 = អភិវឌ្ឍទាប', { size: 13, color: C.mute }),
  ]);
}

function malariaRisk() {
  const v = khView(W, { x: 0, y: 40 });
  const H2 = Math.round(v.y + v.h) + 10;
  const clip = `<clipPath id="kc2"><path d="${poly2d(v, KH)}"/></clipPath>`;
  const zone = (pts, fill) => `<path d="${poly2d(v, pts)}" fill="${fill}" stroke="none" clip-path="url(#kc2)"/>`;
  const HIGH = '#ef4444';
  const MID = '#fdba74';
  return svg(W, H2, [
    title(W, 'កម្រិតឆ្លងជំងឺគ្រុនចាញ់នៅកម្ពុជា (គំនូសសង្ខេប)'),
    mapFrame(v, [
      khBase(v, { fill: '#f0fdf4', lake: false, rivers: false }),
      clip,
      // moderate belt first, then high-risk forest/border zones on top
      zone([[102.2, 14.9], [107.9, 14.9], [107.9, 11.6], [106.4, 11.7], [105.7, 12.4], [104.3, 13.6], [103.2, 13.8], [102.2, 13.7]], MID),
      zone([[102.2, 13.2], [103.2, 12.6], [103.9, 11.7], [104.1, 11.0], [103.5, 10.2], [102.2, 10.2]], MID),
      zone([[105.3, 14.9], [107.9, 14.9], [107.9, 11.8], [106.8, 11.9], [106.3, 12.6], [105.9, 13.4], [105.3, 13.9]], HIGH),
      zone([[102.2, 14.9], [104.4, 14.9], [104.4, 14.0], [103.0, 13.9], [102.6, 13.2], [102.2, 12.4]], HIGH),
      zone([[102.2, 12.4], [103.1, 12.5], [103.5, 11.6], [103.2, 10.9], [102.2, 10.9]], HIGH),
      zone([[105.9, 12.2], [106.5, 12.1], [106.6, 11.6], [106.0, 11.6]], HIGH),
      geoLine(v, KH, { close: true, stroke: C.amber, sw: 1.8 }),
      geoLine(v, [[103.62, 13.13], [103.85, 13.2], [104.05, 13.08], [104.3, 12.85], [104.52, 12.55], [104.5, 12.42], [104.3, 12.52], [104.05, 12.75], [103.8, 12.92], [103.62, 13.0]], { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
      geoLine(v, [[105.9, 13.95], [105.97, 13.3], [106.02, 12.5], [105.72, 12.08], [105.25, 11.85], [104.93, 11.57], [105.25, 11.25], [105.12, 10.92]], { stroke: H.seaLine, sw: 2.4 }),
      town(v, 'pp', { square: true }),
      ...[['rtk', 'ព្រៃភ្នំឦសាន'], ['pln', 'ព្រំដែនពាយ័ព្យ'], ['kk', 'ជួរភ្នំក្រវាញ']].map(([k, n]) => town(v, k, { name: n, size: 12, weight: 700, color: '#991b1b', anchor: k === 'rtk' ? 'end' : 'start', dx: k === 'rtk' ? -8 : 8 })),
      (() => { const [x, y] = v.p(106.2, 11.55); return label(x, y + 20, 'ចម្ការកៅស៊ូ', { size: 11.5, color: '#991b1b' }); })(),
      (() => { const [x, y] = v.p(104.4, 12.1); return label(x, y, 'វាលរាប៖ ស្ទើរគ្មាន', { size: 12.5, color: '#166534', weight: 700 }); })(),
    ], { id: 'mal' }),
    legend(W - 200, H2 - 80, [[HIGH, 'ឆ្លងខ្លាំង (ព្រៃ ព្រំដែន)'], [MID, 'ឆ្លងមធ្យម'], ['#f0fdf4', 'ស្ទើរគ្មានការឆ្លង']], { w: 190, size: 12.5 }),
  ]);
}

function malariaCycle() {
  const cx = 380;
  const cy = 240;
  const steps = [
    ['មូសដែកគោលញី', 'បឺតឈាមអ្នកជំងឺ'],
    ['មេរោគលូតលាស់', 'ក្នុងមូស 10–14 ថ្ងៃ'],
    ['មូសខាំ', 'មនុស្សមានសុខភាពល្អ'],
    ['មេរោគចូលឈាម', 'និងថ្លើម'],
    ['ឈឺក្នុង 1–3 សប្ដាហ៍', 'គ្រុន ញាក់ ញើស'],
  ];
  const n = steps.length;
  const hw = 92;
  const hh = 28;
  const { P, arrows } = ringCycle(cx, cy, 250, 150, n, { hw, hh, color: G.red });
  return svg(W, 470, [
    title(W, 'វដ្ដចម្លងជំងឺគ្រុនចាញ់'),
    arrows,
    circle(cx, cy, 58, '#fef2f2', G.red, 1.5),
    t(cx, cy - 4, 'មេរោគ', { size: 15, weight: 700, color: '#991b1b' }),
    t(cx, cy + 16, 'Plasmodium', { size: 13, italic: true, color: '#991b1b' }),
    steps.map(([a, b], i) => {
      const [x, y] = P[i];
      return [rect(x - hw, y - hh, hw * 2, hh * 2, { fill: i % 2 ? '#fff7ed' : '#fef2f2', stroke: i % 2 ? G.orange : G.red, sw: 1.5, rx: 12 }), t(x, y - 4, a, { size: 13.5, weight: 700 }), t(x, y + 16, b, { size: 12.5 })];
    }),
    t(cx, 450, 'ការពារ៖ គេងក្នុងមុងជ្រលក់ថ្នាំ · ពាក់អាវដៃវែង · សម្អាតកន្លែងទឹកដក់ · ព្យាបាលឱ្យទាន់ពេល', { size: 13, color: '#166534' }),
  ]);
}

function hivWorld() {
  const v = mapView({ lon: [-170, 180], lat: [-50, 75], x: 0, y: 40, w: W });
  const H2 = Math.round(v.y + v.h) + 30;
  const R = [
    [20, -8, 22.5, 'អាហ្វ្រិកខាងត្បូងសាហារ៉ា', '22.5 លាន'],
    [92, 15, 4.0, 'អាស៊ីខាងត្បូង-អាគ្នេយ៍', '4.0 លាន'],
    [55, 52, 1.6, 'អឺរ៉ុបខាងកើត-អាស៊ីកណ្ដាល', '1.6 លាន'],
    [-62, -12, 1.6, 'អាមេរិកឡាទីន', '1.6 លាន'],
    [-100, 42, 1.3, 'អាមេរិកខាងជើង', '1.3 លាន'],
    [118, 35, 0.8, 'អាស៊ីខាងកើត', '800 000'],
    [3, 49, 0.76, 'អឺរ៉ុបខាងលិច', '760 000'],
    [25, 27, 0.38, 'អាហ្វ្រិកខាងជើង-មជ្ឈិមបូព៌ា', '380 000'],
    [-74, 19, 0.23, 'ការ៉ាអ៊ីប', '230 000'],
    [138, -26, 0.075, 'អូស្ត្រាលី-នូវែលហ្សេឡង់', '75 000'],
  ];
  const rad = (m) => 6 + Math.sqrt(m) * 13;
  const pos = { 0: [0, 0, 'middle'], 1: [0, 0, 'middle'], 2: [0, -22, 'middle'], 3: [0, 0, 'middle'], 4: [0, -24, 'middle'], 5: [18, 4, 'start'], 6: [-16, -14, 'end'], 7: [0, 26, 'middle'], 8: [-14, 4, 'end'], 9: [0, 24, 'middle'] };
  return svg(W, H2, [
    title(W, 'មនុស្សផ្ទុកមេរោគអេដស៍តាមតំបន់ ចុងឆ្នាំ 2007'),
    mapFrame(v, [
      landExtras(v),
      countries(v, ALL, { fill: H.land }),
      R.map(([lo, la, m]) => {
        const [x, y] = v.p(lo, la);
        return circle(x.toFixed(1), y.toFixed(1), rad(m).toFixed(1), 'rgba(220,38,38,0.55)', '#991b1b', 1.2);
      }),
      R.map(([lo, la, , name, val], i) => {
        const [x, y] = v.p(lo, la);
        const [dx, dy, anc] = pos[i];
        const big = i < 2;
        return [label(x + dx, y + dy - (big ? 6 : 0), val, { size: big ? 14 : 11.5, weight: 700, anchor: anc, color: big ? '#ffffff' : '#7f1d1d', halo: big ? 'rgba(0,0,0,0)' : H.paper }), big ? label(x + dx, y + dy + 12, name, { size: 11, anchor: anc, color: '#ffffff', halo: 'rgba(0,0,0,0)' }) : ''];
      }),
    ], { id: 'hiv' }),
    t(W / 2, H2 - 10, 'ផ្ទៃរង្វង់សមាមាត្រនឹងចំនួន · សរុបពិភពលោក 33.2 លាននាក់ (UNAIDS 2007)', { size: 12.5, color: C.mute }),
  ]);
}

function hivRoutes() {
  const yes = [
    ['ការរួមភេទ', ['ផ្លូវឆ្លងច្រើនជាងគេ (> 70%)', 'ការពារ៖ ស្រោមអនាម័យ ស្មោះត្រង់']],
    ['ការប៉ះពាល់ឈាម', ['បញ្ចូលឈាមមិនបានពិនិត្យ', 'ម្ជុល កាំបិតកោរសក់ប្រើរួមគ្នា']],
    ['ពីម្ដាយទៅកូន', ['ពេលពពោះ ពេលសម្រាល', 'ពេលបំបៅដោះ — ថ្នាំ ARV ការពារ']],
  ];
  const no = ['ចាប់ដៃ ឱប', 'ញ៉ាំអាហាររួម ប្រើចាន', 'មូសខាំ', 'ប្រើបង្គន់ អាងហែលទឹករួម', 'ក្អក កណ្ដាស់'];
  return svg(W, 470, [
    title(W, 'មេរោគអេដស៍ (HIV)៖ ឆ្លង និងមិនឆ្លង'),
    t(250, 70, 'ឆ្លងតាមផ្លូវ 3 ប៉ុណ្ណោះ', { size: 16, weight: 700, color: '#991b1b' }),
    yes.map(([h, b], i) => card(20, 86 + i * 120, 460, 108, `${i + 1}. ${h}`, b, { headFill: '#fee2e2', headColor: '#991b1b', stroke: G.red, bodySize: 13.5, lh: 24 })),
    t(620, 70, 'មិនឆ្លងតាម…', { size: 16, weight: 700, color: '#166534' }),
    rect(505, 86, 235, 348, { fill: '#f0fdf4', stroke: G.green, sw: 1.5, rx: 12 }),
    no.map((s, i) => [tick(530, 124 + i * 64, 8), t(548, 129 + i * 64, s, { size: 13.5, anchor: 'start' })]),
    t(W / 2, 458, 'មនុស្សផ្ទុក HIV អាចមើលទៅមានសុខភាពល្អ — មានតែការធ្វើតេស្តឈាមប៉ុណ្ណោះ ទើបដឹងប្រាកដ', { size: 12.5, color: C.mute }),
  ]);
}

function malnutrition() {
  const rows = [
    { label: 'កម្ពុជា', value: 49, text: '≈ 50%', color: G.red, bold: true },
    { label: 'ឡាវ', value: 42, text: '42%', color: G.orange },
    { label: 'វៀតណាម', value: 30, text: '30%', color: '#f59e0b' },
    { label: 'ថៃ', value: 12, text: '12%', color: G.green },
  ];
  return svg(W, 292, [
    title(W, 'កុមារក្រោម 5 ឆ្នាំមានកង្វះអាហារូបត្ថម្ភ (%)'),
    hbars({ x: 30, y: 64, w: 700, rows, max: 60, labelW: 110, rowH: 42, barH: 28, ticks: [0, 10, 20, 30, 40, 50, 60], unit: '%', size: 14, valueSize: 14 }),
    t(W / 2, 278, 'កុមារកម្ពុជាប្រហែលពាក់កណ្ដាលមានកង្វះអាហារូបត្ថម្ភ (ទិន្នន័យក្នុងសៀវភៅ)', { size: 12.5, color: C.mute }),
  ]);
}

function literacyBars() {
  const series = [{ name: 'ប្រុស', color: G.male }, { name: 'ស្រី', color: G.female }];
  const X0 = 130;
  const Y = (v) => 330 - (v / 10) * 240;
  const bar = (x, a, b, tot, yr) => [
    rect(x, Y(a), 110, 330 - Y(a), { fill: G.male, stroke: '#ffffff', sw: 1 }),
    rect(x, Y(a + b), 110, Y(a) - Y(a + b), { fill: G.female, stroke: '#ffffff', sw: 1 }),
    t(x + 55, Y(a) + (330 - Y(a)) / 2 + 5, `≈ ${a}`, { size: 13, weight: 700, color: '#ffffff' }),
    t(x + 55, Y(a + b) + (Y(a) - Y(a + b)) / 2 + 5, `≈ ${b}`, { size: 13, weight: 700, color: '#ffffff' }),
    t(x + 55, Y(a + b) - 10, `${tot} លាន`, { size: 15, weight: 700 }),
    t(x + 55, 352, yr, { size: 14 }),
  ];
  return svg(W, 420, [
    title(W, 'ចំនួនប្រជាជនចេះអក្សរ (អាយុ 7 ឆ្នាំឡើង លាននាក់)'),
    [0, 2, 4, 6, 8, 10].map((v) => [line(X0 - 20, Y(v), 470, Y(v), { stroke: G.grid, sw: 1 }), t(X0 - 28, Y(v) + 4, String(v), { size: 11, anchor: 'end', color: C.mute })]),
    line(X0 - 20, 330, 470, 330, { stroke: C.line }),
    bar(150, 3.13, 2.65, '5.78', '1998'),
    bar(320, 4.66, 4.3, '8.96', '2008'),
    card(500, 80, 240, 230, 'អត្រាអក្ខរកម្ម', ['ប្រុស 71.03% → 83.99%', 'ស្រី 55.05% → 73.10%', '', 'ស្រី៖ +18 ពិន្ទុ', 'ប្រុស៖ +13 ពិន្ទុ', 'គម្លាតភេទកំពុងរួមតូច'], { headFill: '#ede9fe', bodySize: 13.5, lh: 26 }),
    keyCentered(320, 396, series),
    t(W - 20, 396, '≈ ប្រុស/ស្រី គណនាពីអត្រា', { size: 11, anchor: 'end', color: C.mute }),
  ]);
}

function languagesPie() {
  const rows = [
    [92, C.blue, 'ចេះតែភាសាខ្មែរ'],
    [5, G.orange, 'ខ្មែរ + អង់គ្លេស'],
    [2, G.green, 'ខ្មែរ + ភាសាផ្សេង'],
    [1, '#a855f7', 'មិនចេះភាសាខ្មែរ'],
  ];
  const parts = rows.map(([value, color], i) => ({ value, color, text: i ? '' : '92%', label: '' }));
  return svg(W, 380, [
    title(W, 'ភាសាដែលអ្នកចេះអក្សរអាចអាន និងសរសេរ (2008)'),
    pie(250, 215, 135, parts, { inside: true, insideMin: 0.5, size: 18, start: -Math.PI / 2 - 0.55 }),
    valueKey(450, 107, 285, rows),
    line(450, 250, 735, 250, { stroke: G.grid, sw: 1 }),
    t(500, 300, '8%', { size: 34, weight: 700, color: G.orange }),
    tl(545, 288, ['ប៉ុណ្ណោះ ចេះភាសាច្រើនជាងមួយ', '(ខ្មែរ + ភាសាផ្សេង)'], { size: 13.5, anchor: 'start' }),
  ]);
}

function adultLiteracyAsia() {
  const data = [
    ['សាធារណរដ្ឋកូរ៉េ', 99.0], ['ថៃ', 92.6], ['សិង្ហបុរី', 92.5], ['ឥណ្ឌូណេស៊ី', 90.4], ['វៀតណាម', 90.3], ['ម៉ាឡេស៊ី', 88.7],
    ['កម្ពុជា', 77.59], ['ឡាវ', 68.7], ['ឥណ្ឌា', 61.1], ['ប៉ាគីស្ថាន', 49.9], ['នេប៉ាល់', 48.6], ['ប៊ូតង់', 47.5], ['បង់ក្លាដែស', 47.5],
  ];
  const rows = data.map(([l, v]) => ({ label: l, value: v, text: `${v}%`, color: l === 'កម្ពុជា' ? G.red : '#94a3b8', bold: l === 'កម្ពុជា' }));
  return svg(W, 560, [
    title(W, 'អក្ខរភាពមនុស្សពេញវ័យ (15 ឆ្នាំឡើង) ឆ្នាំ 2008'),
    hbars({ x: 30, y: 62, w: 700, rows, max: 100, labelW: 140, rowH: 34, barH: 22, ticks: [0, 25, 50, 75, 100], unit: '%' }),
  ]);
}

function educationSystem() {
  const steps = [
    ['មត្តេយ្យសិក្សា', 'អាយុ 3–5 ឆ្នាំ', '#fef3c7', C.amber],
    ['បឋមសិក្សា', 'ថ្នាក់ទី 1–6 (6 ឆ្នាំ)', '#dcfce7', G.green],
    ['មធ្យមសិក្សាបឋមភូមិ', 'ថ្នាក់ទី 7–9 (3 ឆ្នាំ)', '#dbeafe', C.blue],
    ['មធ្យមសិក្សាទុតិយភូមិ', 'ថ្នាក់ទី 10–12 (3 ឆ្នាំ)', '#ede9fe', C.violet],
  ];
  const X = 70;
  const BW = 250;
  const BH = 56;
  const Y = (i) => 380 - i * 90;
  const out = [title(W, 'ប្រព័ន្ធអប់រំកម្ពុជា')];
  steps.forEach(([a, b, f, s], i) => {
    const y = Y(i);
    out.push(rect(X, y, BW, BH, { fill: f, stroke: s, sw: 1.6, rx: 10 }), t(X + BW / 2, y + 24, a, { size: 14, weight: 700 }), t(X + BW / 2, y + 44, b, { size: 12.5 }));
    if (i < 3) out.push(arr(X + BW / 2, y - 3, X + BW / 2, Y(i + 1) + BH + 3, s, { sw: 2.2 }));
  });
  // compulsory basic education bracket (grades 1-9)
  out.push(path(`M${X - 12},${Y(1) + BH} L${X - 22},${Y(1) + BH} L${X - 22},${Y(2)} L${X - 12},${Y(2)}`, { stroke: C.rose, sw: 2, fill: 'none' }));
  out.push(`<text x="${X - 30}" y="${(Y(1) + BH + Y(2)) / 2}" transform="rotate(-90 ${X - 30} ${(Y(1) + BH + Y(2)) / 2})" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.rose}">កាតព្វកិច្ច 9 ឆ្នាំ</text>`);
  out.push(t(X + BW / 2 + 12, Y(2) - 13, 'ប្រឡងសញ្ញាបត្របឋមភូមិ', { size: 11.5, anchor: 'start', color: C.mute }));
  // branches after upper secondary / lower secondary
  out.push(
    rect(480, Y(3) - 2, 250, 60, { fill: '#fce7f3', stroke: G.pink, sw: 1.6, rx: 10 }), t(605, Y(3) + 22, 'ឧត្តមសិក្សា', { size: 14, weight: 700 }), t(605, Y(3) + 44, 'បរិញ្ញាបត្ររង បរិញ្ញាបត្រ អនុបណ្ឌិត…', { size: 12 }),
    arr(X + BW + 4, Y(3) + BH / 2, 476, Y(3) + BH / 2, C.violet, { sw: 2.2 }),
    t(398, Y(3) + 8, 'ប្រឡងសញ្ញាបត្រ', { size: 11.5, color: C.mute }),
    t(398, Y(3) + 22, 'ទុតិយភូមិ (ថ្នាក់ទី 12)', { size: 11.5, color: C.mute }),
    rect(480, 255, 250, 60, { fill: '#ccfbf1', stroke: G.teal, sw: 1.6, rx: 10 }), t(605, 279, 'បណ្ដុះបណ្ដាលបច្ចេកទេស', { size: 14, weight: 700 }), t(605, 301, 'និងវិជ្ជាជីវៈ', { size: 12 }),
    arr(X + BW + 4, Y(3) + BH - 6, 476, 266, G.teal, { sw: 1.8 }),
    arr(X + BW + 4, Y(2) + BH / 2, 476, 296, G.teal, { sw: 1.8 }),
    t(605, 340, 'អាចចូលបានក្រោយថ្នាក់ទី 9 ឬថ្នាក់ទី 12', { size: 12, color: C.mute }),
    t(W / 2, 462, 'កាតព្វកិច្ចអប់រំមូលដ្ឋាន 9 ឆ្នាំ (ថ្នាក់ទី 1–9) · សរុប 12 ឆ្នាំមុនឧត្តមសិក្សា', { size: 13, color: C.ink }),
  );
  return svg(W, 480, out);
}

function attainment() {
  const rows = [
    ['ឧត្តមសិក្សា', 1.47, '#a855f7'],
    ['ទុតិយភូមិ / បច្ចេកទេស', 1.62, C.violet],
    ['បឋមភូមិ', 17, C.blue],
    ['បឋមសិក្សា', 29, G.teal],
    ['មិនបានបញ្ចប់បឋមសិក្សា', 49, '#94a3b8'],
  ];
  const cx = 470;
  const k = 5.2;
  return svg(W, 380, [
    title(W, 'កម្រិតសិក្សាដែលអ្នកចេះអក្សរបានបញ្ចប់ (2008)'),
    rows.map(([l, v, c], i) => {
      const y = 70 + i * 54;
      const w = Math.max(6, v * k);
      return [rect(cx - w / 2, y, w, 40, { fill: c, stroke: 'none', rx: 3 }), t(cx - Math.max(w / 2, 30) - 12, y + 26, l, { size: 13.5, anchor: 'end' }), t(cx + Math.max(w / 2, 3) + 10, y + 26, `${v}%`, { size: 14, anchor: 'start', weight: 700 })];
    }),
    t(W / 2, 360, 'កំពូលស្រួចខ្លាំង៖ អ្នកមានសញ្ញាបត្រទុតិយភូមិ ឬឧត្តមសិក្សា តិចជាង 4%', { size: 13, color: G.red }),
  ]);
}

function enrolmentGap() {
  const series = [{ name: 'ប្រុស', color: G.male }, { name: 'ស្រី', color: G.female }];
  return svg(W, 420, [
    title(W, 'អត្រាចូលរៀនតាមភេទ និងទីតាំង (2008)'),
    vbars({
      x: 70, y: 70, w: 670, h: 250, max: 80, ticks: [0, 20, 40, 60, 80], unit: '%', barW: 34, gap: 6,
      groups: [
        { label: ['15–19', 'ទីប្រជុំជន'], values: [67.41, 42.95] },
        { label: ['15–19', 'ជនបទ'], values: [53.86, 45.09] },
        { label: ['20–24', 'ទីប្រជុំជន'], values: [33.81, 20.21] },
        { label: ['20–24', 'ជនបទ'], values: [13.15, 6.57] },
        { label: ['25+', 'ទីប្រជុំជន'], values: [3.77, 1.87] },
        { label: ['25+', 'ជនបទ'], values: [0.95, 0.65] },
      ],
      series, valueFmt: (v) => `${v}`, valueSize: 11, labelSize: 12.5,
    }),
    keyCentered(W, 404, series),
  ]);
}

function healthPyramid() {
  const tiers = [
    ['មន្ទីរពេទ្យថ្នាក់ជាតិ', 'ភ្នំពេញ — ឯកទេស', '#fecaca'],
    ['មន្ទីរពេទ្យបង្អែករាជធានី-ខេត្ត', '', '#fed7aa'],
    ['មន្ទីរពេទ្យបង្អែកស្រុកប្រតិបត្តិ', '', '#fef08a'],
    ['មណ្ឌលសុខភាព', 'ឃុំ — ថែទាំបឋម', '#bbf7d0'],
    ['ប៉ុស្តិ៍សុខភាព', 'ភូមិដាច់ស្រយាល', '#bfdbfe'],
  ];
  const cx = 330;
  const top = 60;
  const h = 64;
  const out = [title(W, 'ប្រព័ន្ធសុខាភិបាលសាធារណៈកម្ពុជា')];
  tiers.forEach(([a, b, f], i) => {
    const y = top + i * h;
    const w1 = 110 + i * 92;
    const w2 = 110 + (i + 1) * 92;
    out.push(poly([[cx - w1 / 2, y], [cx + w1 / 2, y], [cx + w2 / 2, y + h - 4], [cx - w2 / 2, y + h - 4]], { fill: f, stroke: C.line, sw: 1.2 }));
    out.push(t(cx, y + (b ? 28 : 36), a, { size: 13.5, weight: 700 }));
    if (b) out.push(t(cx, y + 47, b, { size: 12 }));
  });
  out.push(
    arr(690, 80, 690, 370, C.mute, { sw: 2, both: true }),
    t(680, 76, 'ឯកទេសខ្ពស់', { size: 12.5, anchor: 'end', color: C.mute }),
    t(680, 388, 'ជិតប្រជាជនបំផុត', { size: 12.5, anchor: 'end', color: C.mute }),
    t(W / 2, 414, 'អ្នកជំងឺត្រូវបញ្ជូនបន្តពីកម្រិតក្រោមទៅកម្រិតលើ នៅពេលជំងឺធ្ងន់', { size: 13, color: C.ink }),
  );
  return svg(W, 432, out);
}

function waterSources() {
  const safe = ['ទឹកម៉ាស៊ីន (ទឹកបំពង់)', 'អណ្ដូងស្នប់', 'អណ្ដូងមានគម្រប ការពារ', 'ទឹកភ្លៀង (ពាងមានគម្រប)'];
  const unsafe = ['អណ្ដូងគ្មានគម្រប', 'ទឹកទន្លេ ស្ទឹង', 'ទឹកបឹង ត្រពាំង', 'ទឹកទិញពីរទេះ (មិនដឹងប្រភព)'];
  return svg(W, 400, [
    title(W, 'ប្រភពទឹកស្អាត និងមិនស្អាត'),
    rect(20, 60, 350, 280, { fill: '#eff6ff', stroke: C.blue, sw: 1.6, rx: 14 }),
    t(195, 92, 'ប្រភពទឹកស្អាត', { size: 17, weight: 700, color: '#1e40af' }),
    safe.map((s, i) => [tick(55, 136 + i * 52, 9), t(78, 141 + i * 52, s, { size: 14, anchor: 'start' })]),
    rect(390, 60, 350, 280, { fill: '#fef2f2', stroke: G.red, sw: 1.6, rx: 14 }),
    t(565, 92, 'ប្រភពទឹកមិនស្អាត', { size: 17, weight: 700, color: '#991b1b' }),
    unsafe.map((s, i) => [cross(425, 136 + i * 52, 7), t(448, 141 + i * 52, s, { size: 14, anchor: 'start' })]),
    t(W / 2, 372, 'ភាពខុសគ្នា៖ ទឹកត្រូវបានការពារពីលាមក ដី និងសំរាមហូរចូល ឬអត់ — ទោះស្អាតក៏គួរដាំពុះមុនផឹក', { size: 13, color: C.ink }),
  ]);
}

function waterLocation() {
  const series = [{ name: 'ក្នុងបរិវេណផ្ទះ', color: C.blue }, { name: 'ជិតផ្ទះ', color: '#60a5fa' }, { name: 'ឆ្ងាយពីផ្ទះ', color: G.orange }];
  return svg(W, 280, [
    title(W, 'ទីតាំងប្រភពទឹកដែលគ្រួសារប្រើ (2008)'),
    stackH({ x: 30, y: 66, w: 700, labelW: 120, rowH: 52, barH: 34, series, rows: [{ label: 'សរុប', parts: [36.2, 31.5, 32.3] }, { label: 'ទីប្រជុំជន', parts: [67.44, 18.2, 14.36] }, { label: 'ជនបទ', parts: [29.35, 34.42, 36.23] }] }),
    keyCentered(W, 250, series),
  ]);
}

function fecalOral() {
  const F = [['ទឹក', 'ទឹកផឹកកខ្វក់'], ['ដៃ', 'មិនលាងដៃ'], ['រុយ', 'ទុំលើលាមក រួចលើអាហារ'], ['ដី', 'ដើរជើងទទេ ក្មេងលេងដី'], ['អាហារ', 'លាងបន្លែនឹងទឹកកខ្វក់']];
  const out = [title(W, 'ផ្លូវចម្លងមេរោគ «លាមក → មាត់» និងរបាំងការពារ')];
  out.push(rect(20, 180, 110, 70, { fill: '#fde68a', stroke: C.amber, sw: 1.6, rx: 12 }), t(75, 211, 'លាមក', { size: 16, weight: 700 }), t(75, 232, 'មានមេរោគ', { size: 12 }));
  out.push(rect(630, 180, 110, 70, { fill: '#fecaca', stroke: G.red, sw: 1.6, rx: 12 }), t(685, 211, 'មាត់', { size: 16, weight: 700 }), t(685, 232, 'រាគ ជំងឺពោះវៀន', { size: 11.5 }));
  F.forEach(([a, b], i) => {
    const y = 72 + i * 72;
    out.push(rect(290, y, 180, 54, { fill: '#ffffff', stroke: C.line, sw: 1.3, rx: 10 }), t(380, y + 23, a, { size: 15, weight: 700 }), t(380, y + 43, b, { size: 11.5 }));
    out.push(arr(132, 215, 286, y + 27, C.mute, { sw: 1.4 }), arr(474, y + 27, 626, 215, C.mute, { sw: 1.4 }));
  });
  // barriers
  out.push(rect(200, 66, 12, 360, { fill: G.green, stroke: 'none', rx: 3 }), t(206, 446, 'បង្គន់អនាម័យ', { size: 12.5, weight: 700, color: '#166534' }));
  out.push(rect(540, 66, 12, 360, { fill: C.blue, stroke: 'none', rx: 3 }), t(546, 446, 'ទឹកស្អាត លាងដៃនឹងសាប៊ូ គ្របអាហារ', { size: 12.5, weight: 700, color: '#1e40af' }));
  out.push(t(W / 2, 470, 'របាំងទី១ (បិទពីដើម) មានប្រសិទ្ធភាពខ្លាំងជាងគេ ព្រោះកាត់ផ្លូវទាំង 5 ក្នុងពេលតែមួយ', { size: 12.5, color: C.mute }));
  return svg(W, 486, out);
}

function toiletAccess() {
  const series = [{ name: '1998', color: '#94a3b8' }, { name: '2008', color: G.orange }];
  return svg(W, 380, [
    title(W, 'គ្រួសារដែលគ្មានបង្គន់អនាម័យ (%)'),
    vbars({ x: 110, y: 70, w: 560, h: 230, max: 100, ticks: [0, 25, 50, 75, 100], unit: '%', barW: 80, gap: 14, groups: [{ label: 'ទីប្រជុំជន', values: [43.87, 18.54] }, { label: 'ជនបទ', values: [93.97, 76.76] }], series, valueFmt: (v) => `${v}%`, labelSize: 15 }),
    keyCentered(W, 364, series),
  ]);
}

function lighting() {
  const parts = [
    { value: 38.61, color: G.orange, label: 'ប្រេងកាត' },
    { value: 34.06, color: '#a855f7', label: 'អាគុយ' },
    { value: 22.47, color: '#facc15', label: 'អគ្គិសនី', textColor: C.ink },
    { value: 4.86, color: '#94a3b8', label: 'ផ្សេងៗ' },
  ];
  return svg(W, 380, [
    title(W, 'ប្រភពភ្លើងបំភ្លឺគេហដ្ឋាន (2008)'),
    pie(210, 210, 120, parts, { inside: true, insideMin: 0.1, labelR: 140 }),
    t(580, 80, 'គ្រួសារមានអគ្គិសនីបណ្ដាញ', { size: 15, weight: 700 }),
    vbars({ x: 460, y: 110, w: 250, h: 200, max: 100, ticks: [0, 50, 100], unit: '%', barW: 70, gap: 0, groups: [{ label: 'ទីប្រជុំជន', values: [82.53] }, { label: 'ជនបទ', values: [9.31] }], series: [{ name: '', color: '#facc15' }], valueFmt: (v) => `${v}%`, valueSize: 14, labelSize: 14 }),
  ]);
}

function hydropower() {
  const out = [title(W, 'របៀបដំណើរការវារីអគ្គិសនី')];
  // terrain + reservoir
  out.push(path('M0,130 L120,120 L250,140 L300,150 L300,380 L0,380 Z', { fill: '#d6d3d1', stroke: 'none' }));
  out.push(path('M30,160 L290,160 L290,370 L60,370 Q30,280 30,160 Z', { fill: '#93c5fd', stroke: 'none' }));
  out.push(t(150, 220, 'អាងស្តុកទឹក', { size: 15, weight: 700, color: '#1e3a8a' }));
  // dam wall
  out.push(poly([[290, 140], [330, 140], [400, 380], [290, 380]], { fill: '#9ca3af', stroke: '#4b5563', sw: 1.5 }));
  out.push(t(330, 132, 'ទំនប់', { size: 14, weight: 700 }));
  // penstock
  out.push(path('M292,300 L360,340 L470,340', { stroke: '#1d4ed8', sw: 12, fill: 'none' }));
  out.push(arr(300, 286, 360, 322, '#ffffff', { sw: 2 }));
  out.push(t(395, 318, 'បំពង់ទឹក', { size: 12.5 }));
  // power house
  out.push(rect(460, 300, 120, 80, { fill: '#fef3c7', stroke: C.amber, sw: 1.6, rx: 4 }));
  out.push(circle(495, 345, 20, '#ffffff', C.line, 1.5), t(495, 350, 'ទួរប៊ីន', { size: 10.5 }));
  out.push(rect(525, 325, 46, 40, { fill: '#fde68a', stroke: C.amber, sw: 1.2, rx: 4 }), t(548, 342, 'ម៉ាស៊ីន', { size: 10.5 }), t(548, 357, 'ភ្លើង', { size: 10.5 }));
  out.push(line(495, 345, 525, 345, { stroke: C.line, sw: 3 }));
  // outflow river
  out.push(path('M580,372 L760,372 L760,390 L580,390 Z', { fill: '#93c5fd', stroke: 'none' }), t(680, 410, 'ទឹកហូរចេញទៅទន្លេ', { size: 12.5, color: '#1e40af' }));
  // lines
  out.push(line(560, 300, 600, 160, { stroke: C.line, sw: 2 }), line(600, 160, 700, 160, { stroke: C.line, sw: 1.2 }), line(600, 150, 600, 175, { stroke: C.line, sw: 2 }), line(700, 150, 700, 175, { stroke: C.line, sw: 2 }));
  out.push(path('M600,160 Q650,180 700,160', { stroke: C.line, sw: 1.2 }), t(650, 140, 'ខ្សែបញ្ជូន', { size: 13 }));
  out.push(iconHouse(725, 205, 1.3), t(725, 240, 'ផ្ទះ', { size: 12.5 }));
  // energy chain
  const chain = ['ថាមពលប៉ូតង់ស្យែល (ទឹកនៅកម្ពស់)', 'ថាមពលស៊ីនេទិច (ទឹកហូរ បង្វិលទួរប៊ីន)', 'ថាមពលអគ្គិសនី'];
  chain.forEach((s, i) => out.push(rect(20 + i * 250, 430, 220, 40, { fill: ['#dbeafe', '#ede9fe', '#fef9c3'][i], stroke: C.mute, sw: 1, rx: 8 }), t(130 + i * 250, 455, s, { size: 12 })));
  out.push(arr(242, 450, 268, 450, C.ink), arr(492, 450, 518, 450, C.ink));
  return svg(W, 490, out);
}

function cookingFuel() {
  const series = [{ name: 'ទីប្រជុំជន', color: C.blue }, { name: 'ជនបទ', color: G.green }];
  return svg(W, 380, [
    title(W, 'ឥន្ធនៈចម្អិនអាហាររបស់គ្រួសារ (2008, %)'),
    vbars({ x: 90, y: 70, w: 620, h: 230, max: 100, ticks: [0, 25, 50, 75, 100], unit: '%', barW: 70, gap: 12, groups: [{ label: 'អុស', values: [34.74, 94.32] }, { label: 'ធ្យូង', values: [25.56, 3.51] }, { label: 'ហ្គាស', values: [37.28, 1.46] }], series, valueFmt: (v) => `${v}%`, labelSize: 15 }),
    keyCentered(W, 364, series),
  ]);
}

export const FIGS2 = {
  'hdi-three-dimensions': hdiThree,
  'malaria-risk-map': malariaRisk,
  'malaria-transmission-cycle': malariaCycle,
  'hiv-world-regions-2007': hivWorld,
  'hiv-transmission-routes': hivRoutes,
  'child-malnutrition-comparison': malnutrition,
  'literacy-1998-2008-bars': literacyBars,
  'literacy-languages-pie': languagesPie,
  'adult-literacy-asia-2008': adultLiteracyAsia,
  'cambodia-education-system': educationSystem,
  'education-attainment-2008': attainment,
  'enrolment-gender-gap': enrolmentGap,
  'health-system-pyramid': healthPyramid,
  'water-sources-safe-unsafe': waterSources,
  'water-location-2008': waterLocation,
  'fecal-oral-route': fecalOral,
  'toilet-access-1998-2008': toiletAccess,
  'lighting-sources-2008': lighting,
  'hydropower-scheme': hydropower,
  'cooking-fuel-2008': cookingFuel,
};
