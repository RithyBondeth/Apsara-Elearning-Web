// Chapter 8 (European Union) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, poly, circle, label, geoLine, mapView, mapFrame, countries, countryD,
  landExtras, ALL, title, arr, block, card, hbars, hatch, dots, iconPerson, iconStar, cross, EU27, EUC, ecity,
} from './lib.mjs';

const W = 760;
const EURO = ['AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'NLD', 'PRT', 'SVK', 'SVN', 'ESP'];
const NON_EURO = ['CZE', 'DNK', 'HUN', 'POL', 'ROU', 'SWE'];
const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;

/** Europe map 600 px wide with a key column on the right. */
function euMap(id, o = {}) {
  const v = mapView({ lon: [-11, 34], lat: [34.5, 64], x: 0, y: o.y ?? 44, w: 600 });
  const H2 = Math.round(v.y + v.h) + (o.below ?? 30);
  const d = (pts) => pts.map(([lo, la], i) => { const [x, y] = v.p(lo, la); return `${i ? 'L' : 'M'}${P(x, y)}`; }).join('') + 'Z';
  const landClip = (codes) => `<clipPath id="${id}l">${codes.map((c) => `<path d="${countryD(v, c)}"/>`).join('')}</clipPath>`;
  const zone = (pts, fill, extra = '') => `<path d="${d(pts)}" fill="${fill}" stroke="none" clip-path="url(#${id}l)"${extra}/>`;
  const at = (lo, la) => v.p(lo, la);
  return { v, H2, landClip, zone, at, d };
}

/** Key column: rows [[fill, lines[], stroke?]] at x 614. */
function sideKey(y, rows, o = {}) {
  const { x = 614, step = 46, size = 12 } = o;
  let yy = y;
  return rows.map(([fill, lines, stroke]) => {
    const out = [
      fill === 'dot' ? circle(x + 8, yy - 4, 5, C.ink, '#ffffff', 1.2)
        : fill === 'ring' ? circle(x + 8, yy - 4, 6.5, 'none', G.red, 2)
          : rect(x, yy - 13, 18, 16, { fill, stroke: stroke ?? C.mute, sw: stroke ? 1.6 : 0.8, rx: 2 }),
      tl(x + 26, yy, lines, { size, anchor: 'start', lh: size * 1.35 }),
    ];
    yy += Math.max(step, lines.length * size * 1.35 + 14);
    return out;
  });
}

const SCOTLAND = [[-6.2, 58.6], [-3, 58.7], [-1.8, 57.6], [-2.6, 56.2], [-2.1, 55.8], [-3.1, 55.0], [-5.0, 54.8], [-5.6, 55.4], [-6.3, 56.6]];
const W_FRANCE = [[-4.8, 48.4], [-1.6, 48.7], [-0.5, 48.0], [0.0, 46.5], [-0.5, 44.0], [-1.5, 43.4], [-1.25, 44.6], [-1.2, 46.2], [-2.2, 47.1], [-4.4, 47.8]];
const S_ITALY = [[14.5, 41.2], [16.0, 41.5], [18.6, 40.2], [17.0, 38.9], [16.0, 37.9], [15.6, 38.3], [15.8, 39.5], [14.8, 40.3]];
const SICILY = [[12.3, 38.2], [15.7, 38.3], [15.1, 36.6], [12.3, 37.5]];
const S_SPAIN = [[-7.5, 37.2], [-6.0, 36.0], [-5.3, 36.0], [-2.0, 36.6], [-0.6, 37.6], [0.0, 38.8], [-1.5, 38.9], [-3.5, 38.5], [-5.5, 38.4], [-7.4, 38.3]];
const C_SPAIN = [[-6.5, 42.0], [-2.0, 42.3], [-1.0, 41.0], [-1.5, 39.1], [-5.5, 38.7], [-7.0, 39.5]];
const C_FRANCE = [[0.5, 47.5], [3.5, 47.5], [4.5, 45.8], [3.5, 44.2], [1.0, 44.3], [0.2, 45.8]];
const E_GERMANY = [[10.8, 54.2], [14.4, 54.0], [15.0, 51.0], [12.2, 50.3], [10.5, 51.0]];

// ---------------------------------------------------------------------------
// 8.1 Regions

function regionsMap() {
  const m = euMap('rg');
  const { v, at } = m;
  const hz = hatch('rgh', '#7f1d1d', { gap: 6, sw: 1.6, angle: 0, bg: '#fecaca' });
  const hd = hatch('rgd', '#475569', { gap: 7, sw: 1.4, angle: 45, bg: '#f1f5f9' });
  const dt = dots('rgn', '#0369a1', { gap: 7, r: 1.6, bg: '#e0f2fe' });
  const poly5 = ['lon', 'ams', 'rur', 'mil', 'par'].map((k) => EUC[k]);
  const caps = ['bru', 'ber', 'cph', 'par', 'mad', 'rom', 'lis', 'dub', 'sto', 'hel', 'war', 'vie', 'pra', 'bud', 'ath', 'lon'];
  return svg(W, m.H2, [
    hz.def, hd.def, dt.def,
    title(W, 'តំបន់នានានៃសហភាពអឺរ៉ុប៖ មជ្ឈមណ្ឌល និងបរិមណ្ឌល'),
    mapFrame(v, [
      m.landClip(['ESP', 'FRA', 'DEU', 'ITA', 'GBR']),
      landExtras(v),
      countries(v, ALL, { fill: H.land, sw: 0.6, fills: {
        ...Object.fromEntries(EU27.map((c) => [c, '#fdf6e3'])),
        ...Object.fromEntries(['SWE', 'FIN', 'DNK', 'EST', 'LVA', 'LTU'].map((c) => [c, dt.fill])),
        IRL: '#374151', PRT: '#374151', GRC: '#9ca3af', GBR: '#fdf6e3',
      } }),
      m.zone(SCOTLAND, '#374151'), m.zone(W_FRANCE, '#374151'),
      m.zone(S_ITALY, '#9ca3af'), m.zone(SICILY, '#9ca3af'), m.zone(S_SPAIN, '#9ca3af'),
      m.zone(C_SPAIN, hd.fill), m.zone(C_FRANCE, hd.fill), m.zone(E_GERMANY, hd.fill),
      geoLine(v, poly5.map(([lo, la]) => [lo, la]), { close: true, fill: hz.fill, stroke: '#7f1d1d', sw: 2.2 }),
      caps.map((k) => ecity(v, k, { name: '', r: 3.6 })),
      ecity(v, 'lon', { name: 'ឡុងដ៍', dx: -7, dy: -6, anchor: 'end', weight: 700, size: 12 }),
      ecity(v, 'ams', { name: 'រ៉ង់ស្តាត', dx: 4, dy: -8, anchor: 'start', weight: 700, size: 12 }),
      ecity(v, 'rur', { name: 'រួរ', dx: 8, dy: 4, weight: 700, size: 12 }),
      ecity(v, 'mil', { name: 'មីឡង់', dx: 8, dy: 10, weight: 700, size: 12 }),
      ecity(v, 'par', { name: 'ប៉ារីស', dx: -8, dy: 12, anchor: 'end', weight: 700, size: 12 }),
      ecity(v, 'bru', { name: 'ប្រ៊ុចសែល', dx: -6, dy: 20, anchor: 'end', size: 11 }),
      ecity(v, 'ber', { name: 'ប៊ែកឡាំង', dx: 6, dy: -6, size: 11 }),
      ecity(v, 'cph', { name: 'កូប៉ិនហាក', dx: 6, dy: -6, size: 11 }),
      ecity(v, 'mad', { name: 'ម៉ាឌ្រីដ', dx: 6, dy: -6, size: 11 }),
      ecity(v, 'rom', { name: 'រ៉ូម', dx: -6, dy: 12, anchor: 'end', size: 11 }),
      ecity(v, 'war', { name: 'វ៉ារស្សូវី', dx: 6, dy: 4, size: 11 }),
      (() => { const [x, y] = at(-8.5, 47.5); return label(x, y, 'អាត្លង់ទិក', { size: 12.5, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      (() => { const [x, y] = at(5, 56.5); return label(x, y, 'សមុទ្រខាងជើង', { size: 12, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      (() => { const [x, y] = at(19.5, 57.5); return label(x, y, 'បាល់ទិក', { size: 12, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      (() => { const [x, y] = at(5.5, 38.5); return label(x, y, 'មេឌីទែរ៉ាណេ', { size: 12.5, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
    ], { id: 'rgm' }),
    t(614, 70, 'តំបន់', { size: 14, weight: 700, anchor: 'start' }),
    sideKey(100, [
      [hz.fill, ['មជ្ឈមណ្ឌល៖', 'ពហុកោណអឺរ៉ុប'], '#7f1d1d'],
      [dt.fill, ['បរិមណ្ឌលសមុទ្រ', 'ខាងជើង–បាល់ទិក']],
      ['#374151', ['បរិមណ្ឌល', 'អាត្លង់ទិក']],
      ['#9ca3af', ['បរិមណ្ឌល', 'មេឌីទែរ៉ាណេ']],
      [hd.fill, ['តំបន់ចន្លោះ', 'ខាងក្នុង']],
      ['dot', ['រាជធានី']],
    ]),
    tl(614, 420, ['ពហុកោណអឺរ៉ុប៖', 'ឡុងដ៍ · រ៉ង់ស្តាត', 'រួរ · មីឡង់ · ប៉ារីស'], { size: 11.5, anchor: 'start', color: C.mute, lh: 17 }),
    t(300, m.H2 - 10, 'ផែនទីគំនូសប្រហាក់ប្រហែល តាមគំរូក្នុងមេរៀន', { size: 11.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 8.2 Construction and institutions

function iconContainer(x, y, s = 1) {
  return [
    rect(x - 24 * s, y - 13 * s, 48 * s, 26 * s, { fill: '#ea580c', stroke: '#9a3412', sw: 1.2, rx: 2 }),
    [-14, -6, 2, 10, 18].map((dx) => line(x + (dx - 2) * s, y - 10 * s, x + (dx - 2) * s, y + 10 * s, { stroke: '#9a3412', sw: 1.2 })),
  ];
}
function iconBank(x, y, s = 1, c = '#1d4ed8') {
  return [
    poly([[x - 22 * s, y - 8 * s], [x, y - 20 * s], [x + 22 * s, y - 8 * s]], { fill: c, stroke: 'none' }),
    [-15, -5, 5, 15].map((dx) => rect(x + (dx - 2.5) * s, y - 6 * s, 5 * s, 18 * s, { fill: c, stroke: 'none' })),
    rect(x - 22 * s, y + 12 * s, 44 * s, 4 * s, { fill: c, stroke: 'none' }),
  ];
}
function iconEuro(x, y, r = 18) {
  return [circle(x, y, r, '#facc15', '#a16207', 2), t(x, y + r * 0.42, '€', { size: r * 1.2, weight: 700, color: '#854d0e' })];
}

function fourFreedoms() {
  const v = mapView({ lon: [-11, 34], lat: [34.5, 64], x: 236, y: 104, w: 288 });
  const cards = [
    [12, 64, 'ទំនិញ', ['គ្មានពន្ធគយ', 'រវាងប្រទេសសមាជិក'], '#ffedd5', (x, y) => iconContainer(x, y, 1)],
    [548, 64, 'សេវាកម្ម', ['ធនាគារ ធានារ៉ាប់រង…', 'ផ្ដល់សេវាគ្រប់ប្រទេស'], '#dbeafe', (x, y) => iconBank(x, y, 1)],
    [12, 316, 'មនុស្ស', ['រស់នៅ សិក្សា ធ្វើការ', 'នៅប្រទេសណាក៏បាន'], '#dcfce7', (x, y) => [iconPerson(x - 12, y + 6, 1.2, '#15803d'), iconPerson(x + 12, y + 6, 1.2, '#15803d')]],
    [548, 316, 'មូលធន', ['វិនិយោគ និងផ្ទេរប្រាក់', 'ដោយសេរី'], '#fef9c3', (x, y) => iconEuro(x, y, 18)],
  ];
  const cw = 200;
  const ch = 150;
  const mx = 380;
  return svg(W, 500, [
    title(W, 'សេរីភាពទាំងបួននៃទីផ្សាររួមអឺរ៉ុប'),
    mapFrame(v, [landExtras(v), countries(v, ALL, { fill: H.land, sw: 0.4, fills: Object.fromEntries(EU27.map((c) => [c, '#3b82f6'])) })], { id: 'ffm' }),
    rect(v.x, v.y, v.w, +v.h.toFixed(1), { fill: 'none', stroke: '#1d4ed8', sw: 2, rx: 2 }),
    label(mx, v.y + v.h + 22, 'ទីផ្សាររួម EU-27', { size: 14, weight: 700, color: '#1d4ed8' }),
    cards.map(([x, y, h, b, f, ic]) => [
      card(x, y, cw, ch, h, [], { headFill: f, size: 16 }),
      ic(x + cw / 2, y + 66),
      tl(x + cw / 2, y + 112, b, { size: 12.5, lh: 18 }),
    ]),
    arr(12 + cw + 4, 64 + ch / 2, v.x - 6, v.y + 60, C.mute, { sw: 2.4, both: true }),
    arr(548 - 4, 64 + ch / 2, v.x + v.w + 6, v.y + 60, C.mute, { sw: 2.4, both: true }),
    arr(12 + cw + 4, 316 + ch / 2, v.x - 6, v.y + v.h - 60, C.mute, { sw: 2.4, both: true }),
    arr(548 - 4, 316 + ch / 2, v.x + v.w + 6, v.y + v.h - 60, C.mute, { sw: 2.4, both: true }),
    t(W / 2, 488, 'ចលនាសេរីឆ្លងព្រំដែនប្រទេសសមាជិក ដូចជានៅក្នុងប្រទេសតែមួយ', { size: 12.5, color: C.mute }),
  ]);
}

function institutions() {
  const v = mapView({ lon: [0.5, 11.5], lat: [47.0, 53.4], x: 12, y: 54, w: 380 });
  const at = (lo, la) => v.p(lo, la);
  const seats = [
    ['bru', 'ប្រ៊ុចសែល (បែលហ្ស៊ិក)', 'អំណាចនីតិប្រតិបត្តិ', ['គណៈកម្មាការអឺរ៉ុប', 'ក្រុមប្រឹក្សារដ្ឋមន្ត្រី', 'មន្ត្រីជាង 14 000 នាក់'], '#1d4ed8', '#dbeafe'],
    ['str', 'ស្ត្រាសបួ (បារាំង)', 'អំណាចនីតិបញ្ញត្តិ', ['សភាអឺរ៉ុប', 'បោះឆ្នោតសកល ចាប់ពី 1979', '720 សមាជិក (2024)'], '#7c3aed', '#ede9fe'],
    ['lux', 'លុចសំបួ', 'អំណាចតុលាការ', ['តុលាការយុត្តិធម៌', 'ចៅក្រម 27 រូប', '(មួយរូបក្នុងមួយរដ្ឋ)'], '#15803d', '#dcfce7'],
  ];
  const cy = [54, 164, 274];
  const cx = 430;
  const cw = 318;
  return svg(W, 500, [
    title(W, 'ស្ថាប័នទាំងបីនៃ EU និងទីស្នាក់ការ'),
    mapFrame(v, [
      countries(v, ALL, { fill: H.land, sw: 0.8, fills: { BEL: '#dbeafe', LUX: '#dcfce7', FRA: '#fdf6e3', DEU: '#fdf6e3', NLD: '#fdf6e3' } }),
      (() => { const [x, y] = at(5.4, 52.4); return label(x, y, 'ហូឡង់', { size: 12, color: C.mute }); })(),
      (() => { const [x, y] = at(9.6, 51.4); return label(x, y, 'អាល្លឺម៉ង់', { size: 13, color: C.mute }); })(),
      (() => { const [x, y] = at(3.2, 48.2); return label(x, y, 'បារាំង', { size: 13, color: C.mute }); })(),
      (() => { const [x, y] = at(3.8, 51.25); return label(x, y, 'បែលហ្ស៊ិក', { size: 11.5, color: C.mute }); })(),
      (() => { const [x, y] = at(2.0, 52.4); return label(x, y, 'សមុទ្រខាងជើង', { size: 11.5, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      seats.map(([k, , , , c]) => { const [x, y] = at(EUC[k][0], EUC[k][1]); return [circle(x.toFixed(1), y.toFixed(1), 9, c, '#ffffff', 2), iconStar(x, y, 5, '#facc15')]; }),
    ], { id: 'inm' }),
    seats.map(([k, place, power, body, c, f], i) => {
      const [x, y] = at(EUC[k][0], EUC[k][1]);
      return [
        line(x + 10, y, cx - 4, cy[i] + 50, { stroke: c, sw: 1.6, dash: '5 4' }),
        rect(cx, cy[i], cw, 100, { fill: '#ffffff', stroke: c, sw: 1.8, rx: 10 }),
        rect(cx, cy[i], 10, 100, { fill: c, stroke: 'none', rx: 3 }),
        t(cx + 22, cy[i] + 24, place, { size: 14.5, weight: 700, anchor: 'start', color: c }),
        t(cx + cw - 12, cy[i] + 24, power, { size: 12.5, weight: 700, anchor: 'end', color: C.ink }),
        line(cx + 20, cy[i] + 34, cx + cw - 12, cy[i] + 34, { stroke: f, sw: 2 }),
        tl(cx + 22, cy[i] + 54, body, { size: 12.5, anchor: 'start', lh: 18 }),
      ];
    }),
    // decision flow
    [
      [20, 'គណៈកម្មាការ', 'ស្នើច្បាប់', '#1d4ed8', '#dbeafe'],
      [268, 'ក្រុមប្រឹក្សា + សភា', 'ពិភាក្សា និងសម្រេច', '#7c3aed', '#ede9fe'],
      [516, 'តុលាការ', 'ត្រួតពិនិត្យការអនុវត្ត', '#15803d', '#dcfce7'],
    ].map(([x, h, b, c, f], i) => [
      rect(x, 404, 224, 58, { fill: f, stroke: c, sw: 1.6, rx: 29 }),
      t(x + 112, 427, h, { size: 14, weight: 700, color: c }),
      t(x + 112, 448, b, { size: 12.5 }),
      i < 2 ? arr(x + 228, 433, x + 244, 433, C.ink, { sw: 2.4 }) : '',
    ]),
    t(W / 2, 488, 'EU គ្មានរាជធានីតែមួយ — អំណាចចែកជា 3 ទីក្រុង', { size: 12.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 8.3 Economic power

function robot(x, y, s = 1) {
  return [
    rect(x - 9 * s, y - 6 * s, 18 * s, 18 * s, { fill: '#94a3b8', stroke: '#475569', sw: 1, rx: 2 }),
    rect(x - 6 * s, y - 16 * s, 12 * s, 9 * s, { fill: '#cbd5e1', stroke: '#475569', sw: 1, rx: 2 }),
    circle(x - 2.5 * s, y - 11.5 * s, 1.4 * s, '#0ea5e9', 'none', 0), circle(x + 2.5 * s, y - 11.5 * s, 1.4 * s, '#0ea5e9', 'none', 0),
    line(x + 9 * s, y, x + 18 * s, y - 8 * s, { stroke: '#475569', sw: 2.4 }),
    line(x + 18 * s, y - 8 * s, x + 24 * s, y - 2 * s, { stroke: '#475569', sw: 2.4 }),
    rect(x - 8 * s, y + 12 * s, 16 * s, 3 * s, { fill: '#475569', stroke: 'none' }),
  ];
}

function factoryShell(x, y, w, h) {
  const teeth = [];
  const n = 4;
  const tw = w / n;
  for (let i = 0; i < n; i++) teeth.push(`L${P(x + i * tw, y - 18)} L${P(x + (i + 1) * tw, y)}`);
  return path(`M${P(x, y + h)} L${P(x, y)} ${teeth.join(' ')} L${P(x + w, y + h)} Z`, { fill: '#f8fafc', stroke: '#475569', sw: 1.6 });
}

function industryJobsShift() {
  const roles = [['#2563eb', 'កម្មករផលិតកម្ម'], ['#16a34a', 'អ្នកសម្អាត'], ['#ea580c', 'អ្នកដឹកជញ្ជូន'], ['#7c3aed', 'គណនេយ្យករ']];
  const belt = (x1, x2, y) => [rect(x1, y, x2 - x1, 8, { fill: '#64748b', stroke: 'none', rx: 4 }), ...Array.from({ length: Math.floor((x2 - x1) / 24) }, (_, i) => circle(x1 + 8 + i * 24, y + 4, 2.4, '#e2e8f0', 'none', 0))];
  return svg(W, 500, [
    title(W, 'ហេតុអ្វីការងារឧស្សាហកម្មថយ តែឧស្សាហកម្មនៅតែខ្លាំង'),
    t(186, 66, 'មុន', { size: 16, weight: 700, color: '#9a3412' }),
    t(560, 66, 'ក្រោយ', { size: 16, weight: 700, color: '#166534' }),
    line(372, 56, 372, 420, { stroke: C.line, sw: 1, dash: '4 4' }),
    // before
    factoryShell(26, 112, 320, 230),
    t(186, 360, 'បុគ្គលិកទាំងអស់ ជារបស់រោងចក្រ (ឧស្សាហកម្ម)', { size: 11.5, color: C.mute }),
    belt(46, 326, 190),
    Array.from({ length: 8 }, (_, i) => iconPerson(60 + i * 36, 180, 1.1, roles[0][0])),
    iconPerson(70, 290, 1.15, roles[1][0]), iconPerson(96, 290, 1.15, roles[1][0]),
    iconPerson(160, 290, 1.15, roles[2][0]), iconPerson(186, 290, 1.15, roles[2][0]),
    iconPerson(252, 290, 1.15, roles[3][0]), iconPerson(278, 290, 1.15, roles[3][0]),
    t(83, 320, 'សម្អាត', { size: 11 }), t(173, 320, 'ដឹកជញ្ជូន', { size: 11 }), t(265, 320, 'គណនេយ្យ', { size: 11 }),
    t(186, 238, 'ខ្សែផលិតកម្ម៖ កម្មករច្រើន', { size: 12, weight: 700, color: '#1d4ed8' }),
    // after
    factoryShell(390, 112, 210, 230),
    belt(404, 586, 190),
    [420, 470, 520].map((x) => robot(x, 172, 1.15)),
    iconPerson(566, 180, 1.1, roles[0][0]),
    t(495, 238, 'រ៉ូបូត · ស្វ័យប្រវត្តិកម្ម', { size: 12, weight: 700, color: '#475569' }),
    t(495, 258, 'ផលិតភាពកើន', { size: 12, weight: 700, color: '#15803d' }),
    t(495, 290, 'កម្មករតិច', { size: 12, color: C.mute }),
    [
      [124, 'ក្រុមហ៊ុនសម្អាត', roles[1][0]],
      [204, 'ក្រុមហ៊ុនដឹកជញ្ជូន', roles[2][0]],
      [284, 'ការិយាល័យគណនេយ្យ', roles[3][0]],
    ].map(([y, nm, c]) => [
      rect(616, y, 134, 62, { fill: '#ffffff', stroke: c, sw: 1.6, rx: 8 }),
      t(683, y + 20, nm, { size: 11.5, weight: 700, color: c }),
      iconPerson(670, y + 50, 0.9, c), iconPerson(696, y + 50, 0.9, c),
      arr(601, y + 31, 614, y + 31, c, { sw: 2.2 }),
    ]),
    t(683, 112, 'ម៉ៅការបន្ត →', { size: 12, weight: 700, color: C.ink }),
    t(683, 364, 'រាប់ជា «វិស័យទីបី»', { size: 12, weight: 700, color: '#7c3aed' }),
    // key
    roles.map(([c, nm], i) => [rect(70 + i * 160, 380, 14, 14, { fill: c, stroke: 'none', rx: 2 }), t(90 + i * 160, 392, nm, { size: 12, anchor: 'start' })]),
    rect(40, 418, 680, 56, { fill: '#f5f3ff', stroke: '#a78bfa', sw: 1.4, rx: 10 }),
    t(380, 442, 'ការងារម៉ៅការបន្តទាំងនេះ ត្រូវរាប់ក្នុងវិស័យសេវាកម្ម', { size: 13, weight: 700, color: '#5b21b6' }),
    t(380, 463, '⇒ ប្រមាណ 1/3 នៃការងារវិស័យទីបី ពិតជាជាប់ទាក់ទងនឹងឧស្សាហកម្ម', { size: 13, color: '#5b21b6' }),
  ]);
}

function agricultureMap() {
  const m = euMap('ag');
  const { v, at } = m;
  const CER = '#facc15';
  const INT = '#15803d';
  const EXT = '#bbf7d0';
  const MED = '#fdba74';
  const EAST = '#fecdd3';
  const PARIS = [[0.5, 49.8], [3.5, 49.9], [4.5, 48.8], [3.5, 47.8], [1.2, 47.8], [0.2, 48.7]];
  const E_ENG = [[-0.5, 53.3], [0.3, 53.4], [1.7, 52.7], [1.5, 51.9], [0.2, 51.9], [-0.6, 52.6]];
  const N_GER = [[8.5, 53.6], [11.0, 54.0], [12.5, 54.3], [14.2, 53.6], [13.8, 52.3], [11.0, 52.0], [8.6, 52.4]];
  const BRITTANY = [[-4.8, 48.6], [-1.4, 48.7], [-1.2, 47.7], [-2.5, 47.3], [-4.4, 47.8]];
  const C_FR = [[1.0, 46.3], [4.0, 46.3], [4.3, 44.6], [2.4, 44.0], [1.2, 45.0]];
  const C_IB = [[-6.8, 41.5], [-2.6, 41.8], [-2.3, 39.8], [-4.8, 38.8], [-7.0, 39.3]];
  const ALPS = [[6.0, 46.6], [10.5, 47.3], [13.5, 47.5], [13.6, 46.4], [10.5, 46.0], [7.0, 45.3]];
  const spec = [[-0.58, 44.84], [4.8, 45.2], [4.85, 44.1], [7.7, 49.9], [3.3, 43.3], [4.0, 49.1], [4.6, 52.2], [-0.4, 39.4], [11.2, 43.5], [-8.6, 41.2]];
  const cluster = (lo, la) => { const [x, y] = at(lo, la); return [[0, -4], [-4, 3], [4, 3]].map(([dx, dy]) => circle((x + dx).toFixed(1), (y + dy).toFixed(1), 2.6, '#7c3aed', '#ffffff', 0.8)); };
  return svg(W, m.H2, [
    title(W, 'ប្រព័ន្ធផលិតកម្មកសិកម្មនៃ EU'),
    mapFrame(v, [
      m.landClip(['ESP', 'FRA', 'DEU', 'ITA', 'GBR', 'AUT', 'CHE', 'PRT']),
      landExtras(v),
      countries(v, ALL, { fill: H.land, sw: 0.6, fills: {
        ...Object.fromEntries(EU27.map((c) => [c, '#fdf6e3'])), GBR: '#fdf6e3',
        IRL: INT, NLD: INT, DNK: INT, GRC: MED, POL: EAST, ROU: EAST,
      } }),
      m.zone(PARIS, CER), m.zone(E_ENG, CER), m.zone(N_GER, CER),
      m.zone(BRITTANY, INT),
      m.zone(C_FR, EXT), m.zone(C_IB, EXT), m.zone(ALPS, EXT),
      m.zone(S_ITALY, MED), m.zone(SICILY, MED), m.zone(S_SPAIN, MED),
      spec.map(([lo, la]) => cluster(lo, la)),
      (() => { const [x, y] = at(2.4, 49.0); return label(x, y + 4, 'អាងប៉ារីស', { size: 11, weight: 700 }); })(),
      (() => { const [x, y] = at(-0.58, 44.84); return label(x - 8, y + 4, 'បរដូ', { size: 11, anchor: 'end' }); })(),
      (() => { const [x, y] = at(4.85, 44.6); return label(x + 8, y + 4, 'រ៉ូន', { size: 11, anchor: 'start' }); })(),
      (() => { const [x, y] = at(7.7, 49.9); return label(x + 8, y + 4, 'រីន', { size: 11, anchor: 'start' }); })(),
      (() => { const [x, y] = at(19.5, 52.0); return label(x, y, 'ប៉ូឡូញ', { size: 11.5, weight: 700, color: '#9f1239' }); })(),
      (() => { const [x, y] = at(25.0, 45.8); return label(x, y, 'រូម៉ានី', { size: 11.5, weight: 700, color: '#9f1239' }); })(),
    ], { id: 'agm' }),
    t(614, 70, 'ប្រព័ន្ធកសិកម្ម', { size: 14, weight: 700, anchor: 'start' }),
    sideKey(100, [
      [CER, ['ធញ្ញជាតិ', 'មេកានិចខ្ពស់']],
      [INT, ['ចិញ្ចឹមសត្វ', 'បែបពឹងផ្អែក (ទឹកដោះ', 'ជ្រូក មាន់)']],
      [EXT, ['ចិញ្ចឹមសត្វ', 'បែបទូលាយ (ភ្នំ', 'តំបន់ខាងក្នុង)']],
      [MED, ['ពហុវប្បកម្ម', 'មេឌីទែរ៉ាណេ']],
      [EAST, ['កសិដ្ឋានតូចៗ', 'អឺរ៉ុបខាងកើត']],
    ]),
    circle(622, 434, 2.6, '#7c3aed', '#ffffff', 0.8), circle(618, 441, 2.6, '#7c3aed', '#ffffff', 0.8), circle(626, 441, 2.6, '#7c3aed', '#ffffff', 0.8),
    tl(640, 440, ['ដំណាំពិសេស', '(ទំពាំងបាយជូ ផ្កា', 'ឈើហូបផ្លែ)'], { size: 12, anchor: 'start', lh: 16 }),
    t(300, m.H2 - 10, 'ស្នូលកសិ-ឧស្សាហកម្ម៖ វាលទំនាបអឺរ៉ុបខាងជើង · ផែនទីប្រហាក់ប្រហែល', { size: 11.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 8.4 Finance, trade, new spaces

function tradeBalance() {
  const EXP = '#2563eb';
  const IMP = '#dc2626';
  const bub = (x, y, r, fill, stroke, lines, size = 14) => [circle(x, y, r, fill, stroke, 2), tl(x, y - ((lines.length - 1) * size * 1.4) / 2 + size * 0.36, lines, { size, weight: 700, lh: size * 1.4 })];
  return svg(W, 480, [
    title(W, 'លំហូរពាណិជ្ជកម្ម EU'),
    bub(380, 220, 104, '#dbeafe', '#1d4ed8', ['ពាណិជ្ជកម្ម', 'ក្នុង EU', '(ចំណែកធំជាងគេ)'], 15),
    bub(100, 220, 64, '#f1f5f9', '#475569', ['សហរដ្ឋ', 'អាមេរិក'], 14),
    bub(662, 220, 72, '#fef3c7', '#b45309', ['អាស៊ី', 'ជប៉ុន ចិន NPI'], 13.5),
    bub(380, 412, 40, '#ecfccb', '#4d7c0f', ['ACP'], 14),
    // USA: balanced
    block(274, 194, 168, 194, 16, EXP), block(168, 246, 274, 246, 16, IMP),
    t(221, 178, 'នាំចេញ', { size: 12, color: EXP, weight: 700 }), t(221, 274, 'នាំចូល', { size: 12, color: IMP, weight: 700 }),
    label(221, 226, 'តុល្យភាព', { size: 13, weight: 700 }),
    // Asia: deficit
    block(486, 252, 588, 252, 7, EXP), block(588, 192, 486, 192, 30, IMP),
    t(537, 166, 'នាំចូលច្រើន', { size: 12, color: IMP, weight: 700 }), t(537, 278, 'នាំចេញតិច', { size: 12, color: EXP, weight: 700 }),
    label(537, 226, 'ឱនភាព', { size: 13, weight: 700, color: IMP }),
    // ACP: small and shrinking
    block(362, 326, 362, 370, 5, EXP), block(398, 370, 398, 326, 5, IMP),
    t(430, 352, 'តូច និងកំពុងថយ', { size: 12, anchor: 'start', color: '#4d7c0f', weight: 700 }),
    t(500, 426, 'ACP = អាហ្វ្រិក ការ៉ាអ៊ីប ប៉ាស៊ីហ្វិក', { size: 11.5, anchor: 'start', color: C.mute }),
    rect(40, 440, 26, 10, { fill: EXP, stroke: 'none' }), t(74, 450, 'នាំចេញរបស់ EU', { size: 12.5, anchor: 'start' }),
    rect(40, 460, 26, 10, { fill: IMP, stroke: 'none' }), t(74, 470, 'នាំចូលរបស់ EU', { size: 12.5, anchor: 'start' }),
    t(200, 450, '', { size: 1 }),
    t(560, 462, 'ទំហំព្រួញ ≈ ទំហំលំហូរ (គំនូសគំរូ)', { size: 11.5, color: C.mute }),
  ]);
}

function eurozoneMap() {
  const m = euMap('ez');
  const { v, at } = m;
  const BLUE = '#3b82f6';
  const GRAY = '#d1d5db';
  const euro = [[2.5, 46.6], [10.3, 51.0], [-3.7, 40.0], [13.8, 42.4], [25.8, 62.6], [14.6, 47.6], [-8.0, 39.6], [22.5, 39.4], [-8.0, 53.2], [25.3, 42.8]];
  const [fx, fy] = at(8.68, 50.11);
  const [mx, my] = at(14.4, 35.9);
  return svg(W, m.H2, [
    title(W, 'តំបន់អឺរ៉ូ (2026)'),
    mapFrame(v, [
      landExtras(v),
      countries(v, ALL, { fill: H.land, sw: 0.6, fills: { ...Object.fromEntries(EURO.map((c) => [c, BLUE])), ...Object.fromEntries(NON_EURO.map((c) => [c, GRAY])) } }),
      `<path d="${countryD(v, 'GBR')}" fill="#f8fafc" stroke="#7f1d1d" stroke-width="1.8" stroke-dasharray="5 3"/>`,
      circle(mx.toFixed(1), my.toFixed(1), 3, BLUE, '#ffffff', 1),
      euro.map(([lo, la]) => { const [x, y] = at(lo, la); return t(x, y + 6, '€', { size: 17, weight: 700, color: '#ffffff' }); }),
      rect(fx - 4, fy - 4, 8, 8, { fill: '#facc15', stroke: C.ink, sw: 1.2 }),
      label(fx + 8, fy - 6, 'ហ្វ្រង់ហ្វើត · BCE', { size: 12, weight: 700, anchor: 'start' }),
      (() => { const [x, y] = at(-2.0, 54.6); return label(x, y - 14, 'ចក្រភពអង់គ្លេស', { size: 11.5, weight: 700, color: '#7f1d1d' }); })(),
      (() => { const [x, y] = at(-2.0, 54.6); return label(x, y + 2, 'ចាកចេញ 2020', { size: 11.5, color: '#7f1d1d' }); })(),
      (() => { const [x, y] = at(16.3, 62.5); return label(x, y, 'ស៊ុយអែត', { size: 11 }); })(),
      (() => { const [x, y] = at(19.3, 52.2); return label(x, y, 'ប៉ូឡូញ', { size: 11 }); })(),
      (() => { const [x, y] = at(24.8, 46.0); return label(x, y, 'រូម៉ានី', { size: 11 }); })(),
      (() => { const [x, y] = at(15.3, 49.8); return label(x, y, 'ឆែក', { size: 10.5 }); })(),
      (() => { const [x, y] = at(19.4, 47.2); return label(x, y, 'ហុងគ្រី', { size: 10.5 }); })(),
      (() => { const [x, y] = at(9.4, 56.1); return label(x, y, 'ដាណឺម៉ាក', { size: 10.5 }); })(),
      (() => { const [x, y] = at(25.3, 42.8); return label(x, y + 18, 'ប៊ុលហ្គារី (2026)', { size: 10.5, weight: 700, color: '#1d4ed8' }); })(),
      (() => { const [x, y] = at(16.0, 45.2); return label(x - 4, y + 24, 'ក្រូអាស៊ី (2023)', { size: 10.5, weight: 700, color: '#1d4ed8', anchor: 'end' }); })(),
      label(mx + 6, my + 4, 'ម៉ាល់តា', { size: 10, anchor: 'start' }),
    ], { id: 'ezm' }),
    t(614, 70, 'រូបិយវត្ថុ', { size: 14, weight: 700, anchor: 'start' }),
    sideKey(100, [
      [BLUE, ['ប្រើអឺរ៉ូ', '21 ប្រទេស (2026)']],
      [GRAY, ['សមាជិក EU', 'មិនប្រើអឺរ៉ូ (6)']],
      ['#f8fafc', ['ចាកចេញពី EU', '(Brexit 2020)'], '#7f1d1d'],
      ['#facc15', ['ធនាគារកណ្ដាល', 'អឺរ៉ុប (BCE)'], C.ink],
    ], { step: 52 }),
    tl(614, 330, ['ចំនួនប្រទេសប្រើអឺរ៉ូ៖', '1999 → 11', '2007 → 13', '2023 → 20', '2026 → 21'], { size: 12, anchor: 'start', lh: 19 }),
    t(300, m.H2 - 10, 'ផែនទីប្រហាក់ប្រហែល', { size: 11.5, color: C.mute }),
  ]);
}

function borderTypes() {
  const wallX = 570;
  return svg(W, 420, [
    title(W, 'ព្រំដែនពីរប្រភេទក្នុងអឺរ៉ុប'),
    // integration border
    rect(12, 50, 360, 300, { fill: '#ffffff', stroke: '#15803d', sw: 1.6, rx: 12 }),
    t(192, 76, 'ព្រំដែនសមាហរណកម្ម', { size: 16, weight: 700, color: '#15803d' }),
    rect(28, 92, 164, 200, { fill: '#dbeafe', stroke: 'none' }),
    rect(192, 92, 164, 200, { fill: '#dcfce7', stroke: 'none' }),
    line(192, 92, 192, 292, { stroke: '#64748b', sw: 1.6, dash: '6 6' }),
    t(110, 112, 'ប្រទេស A', { size: 12, color: C.mute }), t(274, 112, 'ប្រទេស B', { size: 12, color: C.mute }),
    [[150, 'កម្មករឆ្លងដែន'], [205, 'ទំនិញ'], [260, 'វិនិយោគ · គម្រោងរួម']].map(([y, s]) => [
      arr(70, y, 314, y, '#15803d', { sw: 2.6, both: true }),
      label(192, y - 9, s, { size: 12, weight: 700, color: '#166534', halo: '#ffffff' }),
    ]),
    t(192, 318, 'បើកចំហ · សហប្រតិបត្តិការ', { size: 13, weight: 700 }),
    t(192, 338, 'ឧ. SarLorLux (សារ–ឡរ៉ែន–លុចសំបួ)', { size: 12, color: C.mute }),
    // barrier border
    rect(388, 50, 360, 300, { fill: '#ffffff', stroke: G.red, sw: 1.6, rx: 12 }),
    t(568, 76, 'ព្រំដែនរបាំង', { size: 16, weight: 700, color: G.red }),
    rect(404, 92, 166, 200, { fill: '#fee2e2', stroke: 'none' }),
    rect(570, 92, 162, 200, { fill: '#fef3c7', stroke: 'none' }),
    rect(wallX - 8, 92, 16, 200, { fill: '#b91c1c', stroke: '#7f1d1d', sw: 1 }),
    [112, 140, 168, 196, 224, 252, 280].map((y) => line(wallX - 8, y, wallX + 8, y, { stroke: '#7f1d1d', sw: 1 })),
    [[150, 'ឆ្លងកាត់ពិបាក'], [230, 'ភាពតានតឹង']].map(([y, s]) => [
      arr(430, y, wallX - 14, y, '#475569', { sw: 2.6 }),
      arr(710, y + 22, wallX + 14, y + 22, '#475569', { sw: 2.6 }),
      cross(wallX, y + 11, 9, '#111827', 3),
      label(486, y - 10, s, { size: 12, weight: 700, color: '#991b1b', halo: '#fee2e2' }),
    ]),
    t(568, 318, 'បិទ · ភាពតានតឹងភូមិសាស្ត្រនយោបាយ', { size: 13, weight: 700 }),
    t(568, 338, 'ឧ. ស៊ីប (ខ្សែបៃតង) · អៀរឡង់ខាងជើង (មុន 1998)', { size: 11.5, color: C.mute }),
    t(W / 2, 384, 'EU ព្យាយាមប្ដូរព្រំដែនរបាំង ឱ្យទៅជាព្រំដែនសមាហរណកម្ម', { size: 13, color: C.ink }),
    t(W / 2, 406, 'ឧ. មូលនិធិ Interreg សម្រាប់តំបន់ឆ្លងដែន', { size: 12, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 8.5 Centre, peripheries, the East

function corePeriphery() {
  const cx = 238;
  const cy = 280;
  const r1 = 64;
  const r2 = 142;
  const r3 = 214;
  const hp = hatch('cpg', '#475569', { gap: 7, sw: 1.6, angle: 45, bg: '#e5e7eb' });
  const a1 = -38 * (Math.PI / 180);
  const a2 = 38 * (Math.PI / 180);
  const pt = (r, a) => `${P(cx + r * Math.cos(a), cy + r * Math.sin(a))}`;
  const wedge = `M${pt(r1 + 8, a1)} L${pt(r3 + 14, a1)} A${r3 + 14},${r3 + 14} 0 0 1 ${pt(r3 + 14, a2)} L${pt(r1 + 8, a2)} A${r1 + 8},${r1 + 8} 0 0 0 ${pt(r1 + 8, a1)} Z`;
  const cards = [
    ['បេះដូង', ['ត្រីកោណ ឡុងដ៍–ប៉ារីស–ហ្វ្រង់ហ្វើត', 'បេណឺលុច · អ័ក្សរីន'], '#991b1b', '#ffffff'],
    ['បរិមណ្ឌលកំពុងសមាហរណកម្ម', ['កាតាឡូញ · ម៉ាឌ្រីដ · អៀរឡង់', 'អ៊ីតាលីខាងជើង-កណ្ដាល', 'ស្កង់ឌីណាវីខាងត្បូង'], '#fdba74', C.ink],
    ['បរិមណ្ឌលដាច់ស្រយាល', ['Mezzogiorno · អេស្ប៉ាញខាងក្នុង', 'ឡាប៉ូនី · អាល្លឺម៉ង់ខាងកើត'], '#fef3c7', C.ink],
    ['ការដ្ឋានខាងកើត (PECO)', ['សមាជិកថ្មី 2004 និង 2007', 'កំពុងតាមទាន់ · ថ្លៃពលកម្មទាប'], '#d1d5db', C.ink],
  ];
  let y = 64;
  return svg(W, 530, [
    hp.def,
    title(W, 'គំរូមជ្ឈមណ្ឌល–បរិមណ្ឌលនៃលំហសេដ្ឋកិច្ច EU'),
    circle(cx, cy, r3, '#fef3c7', '#d97706', 1.4),
    circle(cx, cy, r2, '#fdba74', '#c2410c', 1.4),
    circle(cx, cy, r1, '#991b1b', '#7f1d1d', 1.4),
    path(wedge, { fill: hp.fill, stroke: '#475569', sw: 1.6 }),
    tl(cx, cy - 12, ['បេះដូង', 'L–P–F'], { size: 14, weight: 700, color: '#ffffff', lh: 20 }),
    t(cx, cy + 30, 'បេណឺលុច · រីន', { size: 11, color: '#fecaca' }),
    label(cx - 20, cy - r1 - 34, 'កំពុងសមាហរណកម្ម', { size: 13, weight: 700, color: '#7c2d12', halo: '#fdba74' }),
    label(cx - 20, cy - r2 - 30, 'ដាច់ស្រយាល', { size: 13, weight: 700, color: '#92400e', halo: '#fef3c7' }),
    label(cx + 172, cy + 5, 'PECO', { size: 16, weight: 700, color: '#1f2937', halo: '#e5e7eb' }),
    cards.map(([h, b, f, hc]) => {
      const hh = 36 + b.length * 19 + 10;
      const out = card(470, y, 280, hh, h, b, { headFill: f, headColor: hc, size: 13.5, bodySize: 12, lh: 19 });
      y += hh + 12;
      return out;
    }),
    t(W / 2, 520, 'គំរូសាមញ្ញ៖ ស្ទង់ថាតំបន់នៅជិតបេះដូងប៉ុណ្ណា ខាងសេដ្ឋកិច្ច', { size: 11.5, color: C.mute }),
  ]);
}

function economicGroupings() {
  const m = euMap('eg');
  const { v, at } = m;
  const NORTH = '#bae6fd';
  const CENTRAL = '#bbf7d0';
  const IBERIA = '#fed7aa';
  const POL_COAST = [[14.2, 53.95], [16.5, 54.6], [18.6, 54.85], [19.7, 54.45], [19.5, 53.9], [16.5, 53.9], [14.4, 53.5]];
  const tri = ['lon', 'par', 'fra'].map((k) => [EUC[k][0], EUC[k][1]]);
  const active = ['bcn', 'mad', 'mil', 'mun', 'ham', 'sto', 'war', 'pra', 'vie', 'bud', 'lis', 'cph', 'hel'];
  const route = (pts) => pts.map(([lo, la]) => at(lo, la));
  const flowP = (pts, color, dash) => {
    const id = color.slice(1).toLowerCase();
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${P(x, y)}`).join(' ');
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ax-${id})"/>`;
  };
  const toRus = route([[8.68, 50.11], [13.4, 52.52], [21.0, 52.23], [27.5, 53.9], [33.5, 55.2]]);
  const toTur = route([[8.68, 50.11], [11.58, 48.14], [16.37, 48.21], [19.04, 47.5], [20.46, 44.8], [23.32, 42.7], [28.0, 41.2], [33.0, 40.0]]);
  return svg(W, m.H2, [
    title(W, 'ក្រុមតំបន់សេដ្ឋកិច្ចថ្មី និងអ័ក្សអភិវឌ្ឍពីរ'),
    mapFrame(v, [
      landExtras(v),
      countries(v, ALL, { fill: H.land, sw: 0.6, fills: {
        ...Object.fromEntries(EU27.map((c) => [c, '#fdf6e3'])), GBR: '#fdf6e3',
        ...Object.fromEntries(['FIN', 'SWE', 'DNK', 'EST', 'LVA', 'LTU'].map((c) => [c, NORTH])),
        ...Object.fromEntries(['DEU', 'AUT', 'POL', 'CZE', 'SVK', 'HUN', 'SVN'].map((c) => [c, CENTRAL])),
        ESP: IBERIA, PRT: IBERIA,
      } }),
      m.landClip(['POL']), m.zone(POL_COAST, NORTH),
      geoLine(v, tri, { close: true, fill: '#6b7280', stroke: '#374151', sw: 1.6, opacity: 0.75 }),
      active.map((k) => { const [x, y] = at(EUC[k][0], EUC[k][1]); return circle(x.toFixed(1), y.toFixed(1), 6.5, 'none', G.red, 2); }),
      flowP(toRus, '#7c2d12', '10 6'),
      flowP(toTur, '#7c2d12'),
      ['lon', 'par', 'fra'].map((k) => ecity(v, k, { name: '', r: 3.2 })),
      ecity(v, 'fra', { name: 'ហ្វ្រង់ហ្វើត', dx: 6, dy: -8, size: 11, weight: 700 }),
      (() => { const [x, y] = at(-0.13, 51.5); return label(x - 6, y - 6, 'ឡុងដ៍', { size: 11, anchor: 'end', weight: 700 }); })(),
      (() => { const [x, y] = at(2.35, 48.86); return label(x - 6, y + 12, 'ប៉ារីស', { size: 11, anchor: 'end', weight: 700 }); })(),
      (() => { const [x, y] = at(30.5, 55.6); return label(x, y - 10, 'ទៅរុស្ស៊ី', { size: 11.5, weight: 700, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(30.5, 40.6); return label(x, y + 18, 'ទៅតួកគី', { size: 11.5, weight: 700, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(21.5, 46.0); return label(x, y, 'បាល់កង់', { size: 10.5, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(16.5, 61.5); return label(x, y, 'ក្រុមខាងជើង', { size: 12, weight: 700, color: '#0369a1' }); })(),
      (() => { const [x, y] = at(18.0, 49.6); return label(x, y, 'ក្រុមអឺរ៉ុបកណ្ដាល', { size: 12, weight: 700, color: '#166534' }); })(),
      (() => { const [x, y] = at(-4.5, 40.0); return label(x, y + 18, 'ក្រុមអ៊ីបេរី', { size: 12, weight: 700, color: '#9a3412' }); })(),
    ], { id: 'egm' }),
    t(614, 70, 'ក្រុមតំបន់', { size: 14, weight: 700, anchor: 'start' }),
    sideKey(100, [
      ['#6b7280', ['ត្រីកោណ ឡុងដ៍–', 'ប៉ារីស–ហ្វ្រង់ហ្វើត']],
      [NORTH, ['ក្រុមខាងជើង', '(បាល់ទិក)']],
      [CENTRAL, ['ក្រុមអឺរ៉ុប', 'កណ្ដាល']],
      [IBERIA, ['ក្រុមអ៊ីបេរី']],
      ['ring', ['ទីក្រុងសកម្ម']],
    ]),
    `<line x1="614" y1="370" x2="648" y2="370" stroke="#7c2d12" stroke-width="5" marker-end="url(#ax-7c2d12)"/>`,
    tl(656, 375, ['អ័ក្សអភិវឌ្ឍ'], { size: 12, anchor: 'start' }),
    tl(614, 404, ['បន្ទាត់ចុច៖ អ័ក្សទៅរុស្ស៊ី', 'កាត់ផ្ដាច់តាំងពី 2022', '(ទណ្ឌកម្ម)'], { size: 11.5, anchor: 'start', color: C.mute, lh: 16 }),
    t(300, m.H2 - 10, 'ផែនទីប្រហាក់ប្រហែល', { size: 11.5, color: C.mute }),
  ]);
}

function pecoShares() {
  const cols = ['#16a34a', '#ea580c', '#2563eb'];
  const names = ['វិស័យទីមួយ (កសិកម្ម)', 'វិស័យទីពីរ (ឧស្សាហកម្ម)', 'វិស័យទីបី (សេវាកម្ម)'];
  const block2 = (y, vals, head, sub) => [
    t(40, y - 18, head, { size: 15, weight: 700, anchor: 'start' }),
    t(W - 30, y - 18, sub, { size: 12, anchor: 'end', color: C.mute }),
    hbars({ x: 20, y, w: 720, rows: vals.map((v, i) => ({ label: names[i], value: v, color: cols[i], bold: i === 0 })), max: 70, labelW: 200, rowH: 36, barH: 24, ticks: [0, 20, 40, 60], unit: '%', size: 13, valueSize: 13.5 }),
  ];
  return svg(W, 430, [
    title(W, 'រចនាសម្ព័ន្ធការងារ៖ PECO ទល់នឹង EU-15 (% នៃសកម្មជន)'),
    block2(92, [22, 33, 47], 'PECO (2004)', 'តាមសៀវភៅ'),
    block2(262, [4, 28, 68], 'EU-15', 'ប្រហាក់ប្រហែល'),
    t(W / 2, 400, 'វិស័យទីមួយនៅ PECO ធំជាង EU-15 ប្រហែល 5.5 ដង (22 ÷ 4)', { size: 13, weight: 700 }),
    t(W / 2, 420, '22 + 33 + 47 = 102% ក្នុងសៀវភៅ (ដោយសារបង្គត់លេខ)', { size: 11.5, color: C.mute }),
  ]);
}

export const FIGS8 = {
  'eu-regions-map': regionsMap,
  'eu-four-freedoms': fourFreedoms,
  'eu-institutions': institutions,
  'eu-industry-jobs-shift': industryJobsShift,
  'eu-agriculture-map': agricultureMap,
  'eu-trade-balance': tradeBalance,
  'eurozone-map': eurozoneMap,
  'eu-border-types': borderTypes,
  'eu-core-periphery-model': corePeriphery,
  'eu-economic-groupings-map': economicGroupings,
  'peco-sector-shares': pecoShares,
};
