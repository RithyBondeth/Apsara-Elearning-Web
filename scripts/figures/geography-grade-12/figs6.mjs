// Chapter 6 (United States of America) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, circle, label, geoLine, mapFrame, countryD, title, arr, carr, hbars,
  keyCentered, pie, card, pyramid, usView, usBase, ucity, USC, ST_LAWRENCE, MISSISSIPPI, LAKES, iconPlane,
  iconAnchor, num, ringCycle, valueKey,
} from './lib.mjs';

const W = 760;

/** US map with a USA clip path for zone polygons. */
function usMap(id, o = {}) {
  const v = usView(W, { x: 0, y: o.y ?? 44 });
  const H2 = Math.round(v.y + v.h) + (o.below ?? 10);
  const clip = `<clipPath id="${id}c"><path d="${countryD(v, 'USA')}"/></clipPath>`;
  const d = (pts) => pts.map(([lo, la], i) => { const [x, y] = v.p(lo, la); return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; }).join('') + 'Z';
  const zone = (pts, fill, extra = '') => `<path d="${d(pts)}" fill="${fill}" stroke="none" clip-path="url(#${id}c)"${extra}/>`;
  const meridian = (lon, txt) => {
    const [x1, y1] = v.p(lon, 49.5);
    const [x2, y2] = v.p(lon, 25.5);
    return [line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), { stroke: '#7c2d12', sw: 2, dash: '7 5' }), label(x1 + 6, y1 + 4, txt, { size: 12.5, weight: 700, anchor: 'start', color: '#7c2d12' })];
  };
  return { v, H2, clip, zone, meridian };
}

// ---------------------------------------------------------------------------
// 6.1 States, R&D, institutions

function statesAdmission() {
  const S = {
    AK: [0, 0, 1959], ME: [11, 0, 1820],
    WI: [6, 1, 1848], VT: [10, 1, 1791], NH: [11, 1, 1788],
    WA: [1, 2, 1889], ID: [2, 2, 1890], MT: [3, 2, 1889], ND: [4, 2, 1889], MN: [5, 2, 1858], IL: [6, 2, 1818], MI: [7, 2, 1837], NY: [9, 2, 1788], MA: [10, 2, 1788],
    OR: [1, 3, 1859], NV: [2, 3, 1864], WY: [3, 3, 1890], SD: [4, 3, 1889], IA: [5, 3, 1846], IN: [6, 3, 1816], OH: [7, 3, 1803], PA: [8, 3, 1787], NJ: [9, 3, 1787], CT: [10, 3, 1788], RI: [11, 3, 1790],
    CA: [1, 4, 1850], UT: [2, 4, 1896], CO: [3, 4, 1876], NE: [4, 4, 1867], MO: [5, 4, 1821], KY: [6, 4, 1792], WV: [7, 4, 1863], VA: [8, 4, 1788], MD: [9, 4, 1788], DE: [10, 4, 1787],
    AZ: [2, 5, 1912], NM: [3, 5, 1912], KS: [4, 5, 1861], AR: [5, 5, 1836], TN: [6, 5, 1796], NC: [7, 5, 1789], SC: [8, 5, 1788],
    OK: [4, 6, 1907], LA: [5, 6, 1812], MS: [6, 6, 1817], AL: [7, 6, 1819], GA: [8, 6, 1788],
    HI: [0, 7, 1959], TX: [4, 7, 1845], FL: [9, 7, 1845],
  };
  const ORIG = new Set(['DE', 'PA', 'NJ', 'GA', 'CT', 'MA', 'MD', 'SC', 'NH', 'VA', 'NY', 'NC', 'RI']);
  const era = (k, y) => (ORIG.has(k) ? ['#7f1d1d', '#ffffff'] : y <= 1850 ? ['#f97316', '#ffffff'] : y <= 1900 ? ['#fde68a', C.ink] : ['#60a5fa', '#ffffff']);
  const cw = 56;
  const ch = 50;
  const x0 = 26;
  const y0 = 60;
  const out = [title(W, 'រដ្ឋទាំង 50 និងឆ្នាំចូលសហព័ន្ធ (ផែនទីក្រឡា)')];
  Object.entries(S).forEach(([k, [c, r, y]]) => {
    const [f, tc] = era(k, y);
    const x = x0 + c * (cw + 3);
    const yy = y0 + r * (ch + 4);
    out.push(rect(x, yy, cw, ch, { fill: f, stroke: '#ffffff', sw: 1.5, rx: 6 }), t(x + cw / 2, yy + 22, k, { size: 14, weight: 700, color: tc }), t(x + cw / 2, yy + 40, String(y), { size: 12, color: tc }));
  });
  const ly = y0 + 8 * (ch + 4) + 20;
  out.push(keyCentered(W, ly, [{ name: '13 រដ្ឋដើម (1787–1790)', color: '#7f1d1d' }, { name: '1791–1850', color: '#f97316' }, { name: '1851–1900', color: '#fde68a' }, { name: '1901–1959', color: '#60a5fa' }]));
  out.push(t(W / 2, ly + 26, 'ប្រអប់នីមួយៗ = រដ្ឋមួយ (អក្សរកាត់អង់គ្លេស) តម្រៀបប្រហាក់ប្រហែលតាមទីតាំងពិត · អាឡាស្កា (AK) និងហាវ៉ៃ (HI) ចូលចុងក្រោយ 1959', { size: 11.5, color: C.mute }));
  return svg(W, ly + 44, out);
}

function rdSpending() {
  const data = [['សហរដ្ឋអាមេរិក', 362.7, 2.6], ['អាស៊ី (សរុប)', 334.4, 1.9], ['សហភាពអឺរ៉ុប', 274.2, 1.7], ['ជប៉ុន', 142.9, 3.3], ['ចិន', 100, 1.4], ['អាល្លឺម៉ង់', 70.5, 2.5], ['កូរ៉េខាងត្បូង', 35.8, 3.0], ['ឥណ្ឌា', 20.6, 0.7]];
  const out = [title(W, 'ចំណាយលើការស្រាវជ្រាវ និងអភិវឌ្ឍ (R&D) ឆ្នាំ 2007')];
  out.push(t(320, 72, 'ទឹកប្រាក់ (ពាន់លានដុល្លារ)', { size: 13.5, weight: 700 }), t(640, 72, '% នៃ GDP', { size: 13.5, weight: 700 }));
  const rowH = 38;
  data.forEach(([n, bn, pct], i) => {
    const y = 88 + i * rowH;
    const bold = i === 0;
    out.push(t(140, y + 17, n, { size: 13.5, anchor: 'end', weight: bold ? 700 : 400 }));
    out.push(rect(150, y, (bn / 400) * 330, 24, { fill: bold ? G.red : '#94a3b8', stroke: 'none', rx: 3 }), t(156 + (bn / 400) * 330, y + 17, String(bn), { size: 12.5, anchor: 'start', weight: 700 }));
    const pc = pct >= 3 ? C.violet : '#c4b5fd';
    out.push(rect(560, y, (pct / 4) * 150, 24, { fill: pc, stroke: 'none', rx: 3 }), t(566 + (pct / 4) * 150, y + 17, `${pct}%`, { size: 12.5, anchor: 'start', weight: 700 }));
  });
  out.push(line(545, 80, 545, 88 + data.length * rowH, { stroke: G.grid, sw: 1.5 }));
  out.push(t(W / 2, 88 + data.length * rowH + 30, 'អាមេរិកចំណាយច្រើនជាងគេជាទឹកប្រាក់ ប៉ុន្តែជប៉ុន និងកូរ៉េចំណាយជាភាគរយ GDP ខ្ពស់ជាង', { size: 13, color: C.mute }));
  return svg(W, 88 + data.length * rowH + 50, out);
}

function separationPowers() {
  const out = [title(W, 'អំណាចទាំងបីនៃសហរដ្ឋអាមេរិក (ត្រួតពិនិត្យ និងថ្លឹងថ្លែងគ្នា)')];
  out.push(card(250, 60, 260, 120, 'នីតិបញ្ញត្តិ — សភា', ['ព្រឹទ្ធសភា (100 នាក់ · 2 នាក់/រដ្ឋ)', 'សភាតំណាងរាស្ត្រ (435 នាក់)', 'បង្កើតច្បាប់ អនុម័តថវិកា'], { headFill: '#dbeafe', headColor: '#1e40af', stroke: C.blue, bodySize: 13, lh: 24 }));
  out.push(card(20, 290, 250, 110, 'នីតិប្រតិបត្តិ', ['ប្រធានាធិបតី (អាណត្តិ 4 ឆ្នាំ)', 'អនុវត្តច្បាប់ · មេបញ្ជាការកងទ័ព'], { headFill: '#fee2e2', headColor: '#991b1b', stroke: G.red, bodySize: 13, lh: 24 }));
  out.push(card(490, 290, 250, 110, 'តុលាការ', ['តុលាការកំពូល (ចៅក្រម 9 រូប)', 'បកស្រាយរដ្ឋធម្មនុញ្ញ'], { headFill: '#dcfce7', headColor: '#166534', stroke: G.green, bodySize: 13, lh: 24 }));
  out.push(circle(380, 300, 56, '#fef3c7', C.amber, 2), tl(380, 296, ['រដ្ឋធម្មនុញ្ញ', '1787'], { size: 13.5, weight: 700, lh: 20 }));
  // checks
  out.push(arr(150, 286, 262, 184, G.red, { sw: 2 }), t(120, 230, 'បដិសេធច្បាប់ (veto)', { size: 12.5, color: '#991b1b', weight: 700 }));
  out.push(arr(300, 184, 200, 286, C.blue, { sw: 2 }), t(300, 250, 'អនុម័តថវិកា · ចោទប្រកាន់', { size: 12.5, color: '#1e40af', weight: 700, anchor: 'start' }));
  out.push(arr(620, 286, 500, 184, G.green, { sw: 2 }), t(640, 230, 'លុបច្បាប់ផ្ទុយរដ្ឋធម្មនុញ្ញ', { size: 12.5, color: '#166534', weight: 700 }));
  out.push(arr(274, 372, 486, 372, C.mute, { sw: 2 }), t(380, 392, 'តែងតាំងចៅក្រម (ព្រឹទ្ធសភាអនុម័ត)', { size: 12.5, color: C.mute, weight: 700 }));
  out.push(t(W / 2, 430, 'គ្មានអំណាចណាមួយអាចប្រើអំណាចផ្ដាច់មុខបានទេ', { size: 13.5, color: C.ink }));
  return svg(W, 450, out);
}

// ---------------------------------------------------------------------------
// 6.2 Land, climate, transport

function reliefProfile() {
  const { v, H2: mapH, clip, zone } = usMap('rf', { below: 0 });
  const Z = [
    [[[-126, 50], [-120, 50], [-119.5, 42], [-117, 35], [-116, 32], [-126, 32]], '#a16207', 'ជួរភ្នំឆ្នេរប៉ាស៊ីហ្វិក'],
    [[[-120, 50], [-115, 50], [-111.5, 42], [-109, 37], [-106, 32], [-116, 32], [-117, 35], [-119.5, 42]], '#e7c08a', 'ខ្ពង់រាប និងអាងរាក់'],
    [[[-115, 50], [-110, 50], [-105, 44], [-104.5, 38], [-105.5, 33], [-106, 32], [-109, 37], [-111.5, 42]], '#78350f', 'ភ្នំថ្ម (Rocky)'],
    [[[-110, 50], [-98, 50], [-98, 26], [-104, 29], [-105.5, 33], [-104.5, 38], [-105, 44]], '#fde68a', 'ទំនាបធំ (Great Plains)'],
    [[[-98, 50], [-80, 50], [-80, 42], [-85, 37], [-88, 34], [-91, 31], [-98, 31]], '#bbf7d0', 'ទំនាបកណ្ដាល'],
    [[[-85.5, 33.5], [-81, 37], [-77.5, 40.5], [-74, 43], [-70.5, 46], [-68, 47.5], [-71.5, 47.5], [-75.5, 44], [-79.5, 40.5], [-83.5, 37], [-87.5, 34]], '#a8a29e', 'ភ្នំអាប៉ាឡាស'],
    [[[-98, 31], [-91, 31], [-88, 34], [-85.5, 33.5], [-81, 37], [-77, 39], [-74, 40.5], [-70, 42], [-66, 38], [-79, 24], [-98, 24]], '#e0e7ff', 'វាលទំនាបឆ្នេរ'],
  ];
  const profY = mapH + 30;
  const pH = 150;
  const X = (lo) => v.p(lo, 38)[0];
  const elev = [[-124.5, 0], [-123.5, 800], [-122.5, 200], [-121, 60], [-119.5, 3200], [-118.5, 1400], [-116, 2000], [-114, 1500], [-112, 2600], [-110, 1800], [-107.5, 2600], [-106, 4300], [-104.8, 1800], [-100, 900], [-97, 400], [-90.2, 120], [-86, 250], [-82, 900], [-80.5, 1500], [-79, 800], [-77.5, 150], [-76, 0]];
  const PY = (m) => profY + pH - (m / 4500) * pH;
  const prof = `M${X(-124.5).toFixed(1)},${(profY + pH).toFixed(1)} ` + elev.map(([lo, m]) => `L${X(lo).toFixed(1)},${PY(m).toFixed(1)}`).join(' ') + ` L${X(-76).toFixed(1)},${(profY + pH).toFixed(1)} Z`;
  const H2 = profY + pH + 70;
  const [a1x, a1y] = v.p(-124.5, 38);
  const [a2x] = v.p(-76, 38);
  return svg(W, H2, [
    title(W, 'រូបរាងដីសហរដ្ឋអាមេរិក (ផែនទី និងកាត់ទទឹងតាមរយៈទទឹង 38°)'),
    mapFrame(v, [
      usBase(v, { rivers: false, labels: false }),
      clip,
      Z.map(([pts, f]) => zone(pts, f)),
      LAKES.map((r) => geoLine(v, r, { close: true, fill: H.sea, stroke: H.seaLine, sw: 0.8 })),
      geoLine(v, MISSISSIPPI, { stroke: '#1d4ed8', sw: 2.2 }),
      line(a1x.toFixed(1), a1y.toFixed(1), a2x.toFixed(1), a1y.toFixed(1), { stroke: C.ink, sw: 1.5, dash: '5 4' }),
      label(a1x + 4, a1y - 8, 'A', { size: 13, weight: 700, anchor: 'start' }), label(a2x + 8, a1y - 6, 'B', { size: 13, weight: 700, anchor: 'start' }),
    ], { id: 'rfm' }),
    rect(0, profY - 6, W, pH + 50, { fill: '#f8fafc', stroke: 'none' }),
    [0, 2000, 4000].map((m) => [line(10, PY(m), W - 10, PY(m), { stroke: G.grid, sw: 1 }), t(W - 10, PY(m) - 4, `${num(m)} m`, { size: 10.5, anchor: 'end', color: C.mute })]),
    path(prof, { fill: '#d6bc8a', stroke: '#78350f', sw: 1.5 }),
    t(X(-124.5), profY + pH + 18, 'A', { size: 13, weight: 700 }), t(X(-76), profY + pH + 18, 'B', { size: 13, weight: 700 }),
    t(X(-121.5), PY(3200) - 12, 'ភ្នំឆ្នេរ', { size: 11.5 }), t(X(-114.5), PY(2600) - 18, 'ខ្ពង់រាប', { size: 11.5 }), t(X(-106), PY(4300) - 8, 'ភ្នំថ្ម > 4 000 m', { size: 11.5, weight: 700 }),
    t(X(-100), PY(900) - 10, 'ទំនាបធំ', { size: 11.5 }), t(X(-90.2), PY(120) - 14, 'មីស៊ីស៊ីពី', { size: 11.5, color: '#1d4ed8', weight: 700 }), t(X(-81), PY(1500) - 10, 'អាប៉ាឡាស < 2 000 m', { size: 11.5 }),
    legendRow(Z.map(([, f, n]) => [f, n]), H2 - 18),
  ]);
}

/** Two-row compact swatch legend across the full width. */
function legendRow(rows, y) {
  const perRow = Math.ceil(rows.length / 2);
  const colW = (W - 20) / perRow;
  return rows.map(([f, n], i) => {
    const r = Math.floor(i / perRow);
    const c = i % perRow;
    const x = 14 + c * colW;
    const yy = y - (1 - r) * 20;
    return [rect(x, yy - 11, 14, 14, { fill: f, stroke: C.mute, sw: 0.6, rx: 2 }), t(x + 20, yy, n, { size: 11.5, anchor: 'start' })];
  });
}

function climateZones() {
  const { v, H2, clip, zone, meridian } = usMap('cz', { below: 56 });
  const Z = [
    [[[-126, 50], [-120.5, 50], [-121, 42], [-124.5, 41]], '#86efac', 'មហាសមុទ្រ (ឆ្នេរពាយ័ព្យ)'],
    [[[-124.5, 41], [-121, 42], [-118, 36], [-116.5, 32], [-126, 32]], '#fdba74', 'មេឌីទែរ៉ាណេ (កាលីហ្វ័រនី)'],
    [[[-120.5, 50], [-100, 50], [-100, 26], [-116.5, 32], [-118, 36], [-121, 42]], '#f5deb3', 'ភ្នំ និងស្ងួត (ខាងលិច 100°)'],
    [[[-100, 50], [-66, 50], [-66, 40], [-76, 38.5], [-90, 37], [-100, 37]], '#bfdbfe', 'កណ្ដាលទ្វីប (រដូវរងាត្រជាក់)'],
    [[[-100, 37], [-90, 37], [-76, 38.5], [-74, 36], [-80, 25], [-100, 25]], '#99f6e4', 'សើមខាងត្បូង (ក្ដៅ សើម)'],
  ];
  const [lx, ly] = v.p(-66.5, 46);
  const [hx, hy] = v.p(-80, 26.5);
  const [gx, gy] = v.p(-91, 27.5);
  const hurricane = (x, y) => [circle(x, y, 9, 'none', '#be185d', 2.2), path(`M${x - 9},${y} Q${x - 9},${y - 15} ${x + 4},${y - 13}`, { stroke: '#be185d', sw: 2.2, fill: 'none' }), path(`M${x + 9},${y} Q${x + 9},${y + 15} ${x - 4},${y + 13}`, { stroke: '#be185d', sw: 2.2, fill: 'none' })];
  return svg(W, H2, [
    title(W, 'តំបន់អាកាសធាតុសហរដ្ឋអាមេរិក'),
    mapFrame(v, [
      usBase(v, { rivers: false }),
      clip,
      Z.map(([pts, f]) => zone(pts, f)),
      LAKES.map((r) => geoLine(v, r, { close: true, fill: H.sea, stroke: H.seaLine, sw: 0.8 })),
      meridian(-100, '100° ខាងលិច'),
      arr(lx + 12, ly - 44, lx - 6, ly + 14, '#1d4ed8', { sw: 3 }), label(lx - 2, ly - 50, 'ចរន្តត្រជាក់ឡាប្រាដរ', { size: 11.5, anchor: 'end', color: '#1d4ed8', weight: 700 }),
      hurricane(hx + 30, hy + 14), hurricane(gx, gy + 10),
      label(hx + 44, hy + 38, 'ព្យុះហឺរីខេន', { size: 11.5, color: '#be185d', weight: 700, anchor: 'start' }),
    ], { id: 'czm' }),
    legendRow(Z.map(([, f, n]) => [f, n]), H2 - 14),
  ]);
}

function transportNetwork() {
  const { v, H2 } = usMap('tn', { below: 46 });
  const rails = [
    [USC.ny, USC.cle, USC.chi, [-96, 41.25], USC.den, [-112, 41.2], [-120, 39.5], USC.sf],
    [USC.chi, USC.min, [-100.8, 46.8], [-111, 45.7], [-117.4, 47.7], USC.sea],
    [USC.no, USC.hou, [-98.5, 29.4], [-106.5, 31.8], USC.phx, USC.la],
    [USC.chi, [-94.6, 39.1], [-101.8, 35.2], [-106.6, 35.1], [-112, 35.2], USC.la],
    [USC.ny, USC.phi, USC.was, [-79, 35.8], USC.atl, USC.no],
  ].map((r) => r.map(([lo, la]) => [lo, la]));
  const hubs = ['atl', 'chi', 'la', 'dal', 'den', 'ny'];
  const ports = ['ny', 'no', 'hou', 'la', 'sea'];
  return svg(W, H2, [
    title(W, 'បណ្ដាញដឹកជញ្ជូនសហរដ្ឋអាមេរិក'),
    mapFrame(v, [
      usBase(v),
      geoLine(v, ST_LAWRENCE, { stroke: '#2563eb', sw: 4 }),
      geoLine(v, MISSISSIPPI, { stroke: '#2563eb', sw: 4 }),
      rails.map((r) => [geoLine(v, r, { stroke: '#1f2937', sw: 3.2 }), geoLine(v, r, { stroke: '#ffffff', sw: 1.4, dash: '6 6' })]),
      ['sf', 'sea', 'min', 'stl', 'phx', 'was', 'bos', 'det', 'mia'].map((k) => ucity(v, k, { size: 11 })),
      hubs.map((k) => { const [x, y] = v.p(USC[k][0], USC[k][1]); return [iconPlane(x, y - 14, 0.85, '#7c3aed'), label(x + (k === 'la' ? -10 : 10), y + 14, USC[k][2], { size: 12, weight: 700, anchor: k === 'la' ? 'end' : 'start' })]; }),
      ports.map((k) => { const [x, y] = v.p(USC[k][0], USC[k][1]); return iconAnchor(x + (k === 'ny' ? 24 : k === 'sea' ? -14 : 0), y + 18, 1, C.blue); }),
      (() => { const [x, y] = v.p(-91.5, 33); return label(x, y, 'មីស៊ីស៊ីពី', { size: 11.5, color: '#1d4ed8', weight: 700, anchor: 'end' }); })(),
      (() => { const [x, y] = v.p(-71, 47.5); return label(x, y, 'សាំងឡូរ៉ង់', { size: 11.5, color: '#1d4ed8', weight: 700 }); })(),
    ], { id: 'tnm' }),
    line(20, H2 - 22, 56, H2 - 22, { stroke: '#1f2937', sw: 3.2 }), line(20, H2 - 22, 56, H2 - 22, { stroke: '#ffffff', sw: 1.4, dash: '6 6' }), t(62, H2 - 18, 'ផ្លូវដែកឆ្លងទ្វីប', { size: 12.5, anchor: 'start' }),
    line(200, H2 - 22, 236, H2 - 22, { stroke: '#2563eb', sw: 4 }), t(242, H2 - 18, 'ផ្លូវទឹកសំខាន់', { size: 12.5, anchor: 'start' }),
    iconPlane(380, H2 - 22, 0.85, '#7c3aed'), t(394, H2 - 18, 'អាកាសយានដ្ឋានធំ', { size: 12.5, anchor: 'start' }),
    iconAnchor(550, H2 - 24, 1, C.blue), t(564, H2 - 18, 'កំពង់ផែធំ', { size: 12.5, anchor: 'start' }),
  ]);
}

function transportShares() {
  const freight = [['ផ្លូវដែក', 37.3, '#334155'], ['ផ្លូវថ្នល់', 25.3, G.red], ['បំពង់', 21.2, G.orange], ['ផ្លូវទឹក', 15.8, C.blue], ['ផ្លូវអាកាស', 0.4, C.violet]];
  const pax = [['រថយន្ត', 81.0, G.red], ['យន្តហោះ', 17.2, C.violet], ['រថយន្តក្រុង', 1.2, G.orange], ['ផ្លូវដែក', 0.6, '#334155']];
  const rows = (d) => d.map(([label, value, color]) => ({ label, value, color, text: `${value}%`, bold: label === 'ផ្លូវដែក' }));
  return svg(W, 330, [
    title(W, 'ចំណែកមធ្យោបាយដឹកជញ្ជូនក្នុងសហរដ្ឋអាមេរិក (%)'),
    t(190, 74, 'ទំនិញ', { size: 15, weight: 700 }),
    hbars({ x: 10, y: 92, w: 370, rows: rows(freight), max: 100, labelW: 90, rowH: 36, barH: 24, size: 13 }),
    t(570, 74, 'អ្នកដំណើរ', { size: 15, weight: 700 }),
    hbars({ x: 390, y: 92, w: 370, rows: rows(pax), max: 100, labelW: 100, rowH: 36, barH: 24, size: 13 }),
    line(380, 66, 380, 280, { stroke: G.grid, sw: 1.5 }),
    t(W / 2, 312, 'ផ្លូវដែកនាំមុខខាងទំនិញ (37.3%) ប៉ុន្តែមានតែ 0.6% ខាងអ្នកដំណើរ', { size: 13, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 6.3 Population

function ethnicGroups() {
  const rows = [[67.8, '#94a3b8', 'ស្បែកស (មិនគិតអេស្ប៉ាញ)'], [12.9, G.orange, 'អេស្ប៉ាញ (ឡាទីណូ)'], [12.7, '#78350f', 'ស្បែកខ្មៅ'], [3.8, G.red, 'អាស៊ី'], [2.8, G.teal, 'ផ្សេងទៀត (រួមទាំងជនជាតិដើម)']];
  return svg(W, 370, [
    title(W, 'សមាសភាពជនជាតិនៃសហរដ្ឋអាមេរិក (ជំរឿន 2000)'),
    pie(210, 210, 135, rows.map(([value, color]) => ({ value, color, label: '', text: value > 10 ? `${value}%` : '' })), { inner: 64, inside: true, insideMin: 0.1, size: 14 }),
    t(210, 206, '281 លាន', { size: 15, weight: 700 }), t(210, 226, 'នាក់', { size: 12.5, color: C.mute }),
    valueKey(400, 118, 335, rows, { step: 40 }),
    t(560, 330, 'ប្រជាជាតិអន្តោប្រវេសន៍ — «ឆ្នាំងរំលាយ» វប្បធម៌', { size: 13, color: C.mute }),
  ]);
}

function agePyramid1990() {
  const groups = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75–79', '80–84', '85+'];
  const male = [3.8, 3.7, 3.6, 3.8, 4.0, 4.4, 4.4, 3.9, 3.5, 2.7, 2.2, 2.0, 2.0, 1.8, 1.3, 0.9, 0.5, 0.3];
  const female = [3.6, 3.5, 3.4, 3.6, 3.9, 4.3, 4.4, 4.0, 3.6, 2.8, 2.3, 2.2, 2.2, 2.2, 1.8, 1.4, 1.0, 0.8];
  const P = pyramid({ x: 120, y: 80, w: 520, h: 340, groups, male, female, max: 5, ticks: [0, 1, 2, 3, 4, 5] });
  const yTop = 80 + 340 - 9 * P.rowH;
  const yBot = 80 + 340 - 5 * P.rowH;
  return svg(W, 486, [
    title(W, 'ពីរ៉ាមីតអាយុប្រជាជនអាមេរិក ឆ្នាំ 1990 (% នៃប្រជាជនសរុប)'),
    P.body,
    t(250, 70, 'ប្រុស', { size: 14, weight: 700, color: G.male }), t(510, 70, 'ស្រី', { size: 14, weight: 700, color: G.female }),
    rect(120, yTop, 520, yBot - yTop, { fill: 'none', stroke: C.amber, sw: 2.5, rx: 6, dash: '6 4' }),
    t(650, (yTop + yBot) / 2 - 6, 'ជំនាន់ Baby Boom', { size: 13, weight: 700, color: '#b45309', anchor: 'start' }),
    t(650, (yTop + yBot) / 2 + 14, '(កើត 1946–1964)', { size: 12, color: '#b45309', anchor: 'start' }),
    t(650, 400, 'បាតតូច៖', { size: 12.5, weight: 700, anchor: 'start' }), t(650, 418, 'កំណើតថយ', { size: 12.5, anchor: 'start' }),
    t(W / 2, 454, 'តួលេខប្រហាក់ប្រហែល ដើម្បីបង្ហាញទម្រង់ · ខុសពីពីរ៉ាមីតកម្ពុជាដែលបាតធំ', { size: 12, color: C.mute }),
  ]);
}

function densityCities() {
  const { v, H2, clip, zone, meridian } = usMap('dc', { below: 46 });
  const DENSE = '#f97316';
  const MED = '#fed7aa';
  const SPARSE = '#fef9c3';
  const big = ['ny', 'la', 'chi', 'hou', 'phi', 'phx', 'sd', 'dal', 'det'];
  const b1 = v.p(-71.06, 42.36);
  return svg(W, H2, [
    title(W, 'ដង់ស៊ីតេប្រជាជន និងទីក្រុងលើស 1 លាននាក់'),
    mapFrame(v, [
      usBase(v, { rivers: false, fill: SPARSE, labels: false }),
      clip,
      zone([[-100, 49], [-66, 49], [-66, 25], [-100, 26]], MED),
      zone([[-71, 43.5], [-69.5, 41.5], [-74, 39.5], [-77.5, 38.2], [-78, 39.7], [-75.5, 41], [-72.5, 42.6]], DENSE),
      zone([[-88.5, 43.5], [-87, 41.2], [-83, 41.2], [-80, 40.2], [-79.5, 41.2], [-82.5, 42.8], [-87.5, 43.8]], DENSE),
      zone([[-123, 38.5], [-121.6, 37.2], [-118.6, 34.6], [-116.8, 32.5], [-117.3, 32.5], [-119, 34], [-122.6, 37.4]], DENSE),
      zone([[-80.6, 27], [-80, 25.4], [-80.5, 25.3], [-81, 27]], DENSE),
      LAKES.map((r) => geoLine(v, r, { close: true, fill: H.sea, stroke: H.seaLine, sw: 0.8 })),
      meridian(-100, '100° ខាងលិច'),
      big.map((k) => ucity(v, k, { r: 5.5, dot: '#7f1d1d', size: 11.5, weight: 700, dx: ['la', 'sd', 'phi'].includes(k) ? -8 : 8, anchor: ['la', 'sd', 'phi'].includes(k) ? 'end' : 'start', dy: k === 'phi' ? 10 : 4 })),
      label(b1[0] + 10, b1[1] - 12, 'បូសវ៉ាស', { size: 12.5, weight: 700, color: '#9a3412', anchor: 'start' }),
      (() => { const [x, y] = v.p(-121, 35.6); return label(x + 34, y - 6, 'សានសាន', { size: 12.5, weight: 700, color: '#9a3412', anchor: 'start' }); })(),
      (() => { const [x, y] = v.p(-112, 43); return label(x, y, '< 15 នាក់/km²', { size: 12.5, color: '#92400e', weight: 700 }); })(),
    ], { id: 'dcm' }),
    rect(20, H2 - 30, 16, 14, { fill: DENSE, stroke: C.mute, sw: 0.6 }), t(42, H2 - 18, 'ក្រាស់ខ្លាំង (មេកាឡូប៉ូល)', { size: 12.5, anchor: 'start' }),
    rect(240, H2 - 30, 16, 14, { fill: MED, stroke: C.mute, sw: 0.6 }), t(262, H2 - 18, 'មធ្យម', { size: 12.5, anchor: 'start' }),
    rect(340, H2 - 30, 16, 14, { fill: SPARSE, stroke: C.mute, sw: 0.6 }), t(362, H2 - 18, 'រង្វើល', { size: 12.5, anchor: 'start' }),
    circle(470, H2 - 23, 5.5, '#7f1d1d', '#ffffff', 1.2), t(482, H2 - 18, 'ទីក្រុងលើស 1 លាននាក់', { size: 12.5, anchor: 'start' }),
  ]);
}

// ---------------------------------------------------------------------------
// 6.4 Energy and industry

function electricity() {
  const segs = [['កម្ដៅ (ធ្យូងថ្ម ឧស្ម័ន ប្រេង)', 70, '#57534e'], ['នុយក្លេអ៊ែរ', 20, '#a855f7'], ['វារី', 10, C.blue]];
  const x0 = 30;
  const w = 700;
  const out = [title(W, 'ប្រភពអគ្គិសនីសហរដ្ឋអាមេរិក (ដើមទសវត្ស 2000)')];
  // icons: chimney plant, cooling tower, dam
  const iy = 160;
  out.push(rect(170, iy - 40, 60, 50, { fill: '#a8a29e', stroke: '#57534e', sw: 1.5 }), rect(200, iy - 90, 14, 52, { fill: '#78716c', stroke: '#57534e', sw: 1.2 }), path(`M207,${iy - 92} Q197,${iy - 102} 212,${iy - 110}`, { stroke: '#9ca3af', sw: 6, fill: 'none' }));
  out.push(path(`M560,${iy + 10} Q570,${iy - 30} 560,${iy - 70} L610,${iy - 70} Q600,${iy - 30} 610,${iy + 10} Z`, { fill: '#e9d5ff', stroke: '#7e22ce', sw: 1.5 }), path(`M585,${iy - 74} Q575,${iy - 90} 590,${iy - 100}`, { stroke: '#d1d5db', sw: 6, fill: 'none' }));
  out.push(path(`M680,${iy + 10} L690,${iy - 50} L716,${iy - 50} L730,${iy + 10} Z`, { fill: '#9ca3af', stroke: '#4b5563', sw: 1.5 }), rect(650, iy - 30, 38, 40, { fill: '#93c5fd', stroke: 'none' }));
  // stacked bar
  let x = x0;
  const by = 190;
  segs.forEach(([n, v, c]) => {
    const sw = (v / 100) * w;
    out.push(rect(x, by, sw, 60, { fill: c, stroke: '#ffffff', sw: 2 }), t(x + sw / 2, by + 37, `≈ ${v}%`, { size: 17, weight: 700, color: '#ffffff' }), t(x + sw / 2, by + 86, n, { size: 13.5, weight: 700 }));
    x += sw;
  });
  out.push(path(`M${x0 + 0.7 * w},${by + 104} L${x0 + 0.7 * w},${by + 114} L${x0 + w},${by + 114} L${x0 + w},${by + 104}`, { stroke: C.violet, sw: 2, fill: 'none' }));
  out.push(t(x0 + 0.85 * w, by + 136, 'អគ្គិសនីបឋម ≈ 30%', { size: 13.5, weight: 700, color: '#5b21b6' }));
  out.push(path(`M${x0},${by + 104} L${x0},${by + 114} L${x0 + 0.7 * w},${by + 114} L${x0 + 0.7 * w},${by + 104}`, { stroke: '#57534e', sw: 2, fill: 'none' }));
  out.push(t(x0 + 0.35 * w, by + 136, 'រោងចក្រកម្ដៅ ≈ 70% (បញ្ចេញ CO₂ ច្រើន)', { size: 13.5, weight: 700, color: '#44403c' }));
  out.push(rect(30, 352, 700, 44, { fill: '#f0fdf4', stroke: G.green, sw: 1.4, rx: 10 }));
  out.push(t(W / 2, 380, 'ថាមពលថ្មី (ព្រះអាទិត្យ ខ្យល់ កម្ដៅក្នុងដី) នៅតិចតួចនៅពេលនោះ តែកំពុងកើនលឿន', { size: 13.5, color: '#166534', weight: 700 }));
  return svg(W, 412, out);
}

function industrialRegions() {
  const { v, H2, clip, zone } = usMap('ir', { below: 46 });
  const RUST = '#a8a29e';
  const SUN = '#fdba74';
  const PAC = '#fde047';
  const flow = (a, b, c) => { const [x1, y1] = v.p(...a); const [x2, y2] = v.p(...b); return carr(x1, y1, (x1 + x2) / 2, Math.min(y1, y2) - 30, x2, y2, c, { sw: 3.2 }); };
  return svg(W, H2, [
    title(W, 'តំបន់ឧស្សាហកម្មអាមេរិក៖ ពីខ្សែក្រវាត់ច្រែះ ទៅខ្សែក្រវាត់ព្រះអាទិត្យ'),
    mapFrame(v, [
      usBase(v, { rivers: false, labels: false }),
      clip,
      zone([[-93, 45.5], [-84, 46.5], [-76, 44.5], [-70, 44], [-69.5, 41.5], [-75, 38.6], [-80, 38.8], [-85, 38.2], [-91, 38.5], [-93.5, 41.5]], RUST),
      zone([[-118, 37], [-103, 37], [-94, 36.2], [-84, 35.8], [-77.5, 36.6], [-75.5, 35], [-80, 25], [-98, 25.5], [-110, 31], [-118, 32]], SUN),
      zone([[-125, 49], [-120.5, 49], [-120, 42], [-117, 34], [-116.5, 32.5], [-125, 32.5]], PAC),
      LAKES.map((r) => geoLine(v, r, { close: true, fill: H.sea, stroke: H.seaLine, sw: 0.8 })),
      flow([-82, 41.5], [-96, 31.5], '#b91c1c'),
      flow([-80, 40], [-84.4, 34.2], '#b91c1c'),
      flow([-88, 42.5], [-118, 35.5], '#b91c1c'),
      ['det', 'chi', 'pit', 'hou', 'dal', 'atl', 'sea', 'la'].map((k) => ucity(v, k, { size: 11.5, weight: 700, dx: k === 'la' ? -8 : 8, anchor: k === 'la' ? 'end' : 'start' })),
      (() => { const [x, y] = v.p(-122.0, 37.4); return [circle(x, y, 5, '#1d4ed8', '#ffffff', 1.2), label(x + 8, y + 4, 'ស៊ីលីខនវ៉ាលី', { size: 11.5, weight: 700, anchor: 'start', color: '#1d4ed8' })]; })(),
      (() => { const [x, y] = v.p(-80, 44.8); return label(x, y, 'ខ្សែក្រវាត់ច្រែះ (Rust Belt)', { size: 12.5, weight: 700, color: '#44403c' }); })(),
      (() => { const [x, y] = v.p(-100, 28.5); return label(x, y, 'ខ្សែក្រវាត់ព្រះអាទិត្យ (Sun Belt)', { size: 12.5, weight: 700, color: '#9a3412' }); })(),
    ], { id: 'irm' }),
    rect(20, H2 - 30, 16, 14, { fill: RUST, stroke: C.mute, sw: 0.6 }), t(42, H2 - 18, 'តំបន់ផលិតកម្មចាស់ (កំពុងថយ)', { size: 12.5, anchor: 'start' }),
    rect(270, H2 - 30, 16, 14, { fill: SUN, stroke: C.mute, sw: 0.6 }), t(292, H2 - 18, 'Sun Belt (កំពុងកើន)', { size: 12.5, anchor: 'start' }),
    rect(440, H2 - 30, 16, 14, { fill: PAC, stroke: C.mute, sw: 0.6 }), t(462, H2 - 18, 'ឆ្នេរប៉ាស៊ីហ្វិក', { size: 12.5, anchor: 'start' }),
    line(580, H2 - 23, 616, H2 - 23, { stroke: '#b91c1c', sw: 3.2 }), t(622, H2 - 18, 'ផ្លាស់ទីរោងចក្រ', { size: 12.5, anchor: 'start' }),
  ]);
}

function industryShares() {
  const TRAD = '#94a3b8';
  const KNOW = C.blue;
  const data = [['ដែកថែប', 9.4, TRAD], ['រថយន្ត', 19.6, TRAD], ['ចម្រាញ់ប្រេង', 20.3, TRAD], ['អាលុយមីញ៉ូម', 22, TRAD], ['វាយនភណ្ឌ', 25, TRAD, '≈ 25%'], ['អេឡិចត្រូនិក', 40, KNOW], ['អាកាសចរណ៍-អវកាស', 61, KNOW]];
  const rows = data.map(([label, value, color, text]) => ({ label, value, color, text: text ?? `${value}%`, bold: color === KNOW }));
  return svg(W, 400, [
    title(W, 'ចំណែករបស់អាមេរិកក្នុងផលិតកម្មពិភពលោក (ប្រហែល 2003)'),
    hbars({ x: 20, y: 66, w: 720, rows, max: 70, labelW: 160, rowH: 38, barH: 26, ticks: [0, 10, 20, 30, 40, 50, 60, 70], unit: '%', size: 13.5 }),
    keyCentered(W, 376, [{ name: 'ឧស្សាហកម្មប្រពៃណី', color: TRAD }, { name: 'ឧស្សាហកម្មចំណេះដឹង (បច្ចេកវិទ្យាខ្ពស់)', color: KNOW }]),
  ]);
}

// ---------------------------------------------------------------------------
// 6.5 Agriculture and trade

function farmCrisis() {
  const steps = [
    ['ទីផ្សារបរទេស', 'កាត់បន្ថយការទិញ'],
    ['ស្តុកកសិផល', 'កើនឡើង'],
    ['តម្លៃ', 'ធ្លាក់ចុះ'],
    ['កសិដ្ឋានគ្រួសារតូច', 'បោះបង់ដី បាត់បង់'],
    ['កសិដ្ឋានធំ', 'ទិញដីបន្ត ពង្រីក'],
  ];
  const cx = 380;
  const cy = 255;
  const hw = 100;
  const hh = 30;
  const { P, arrows } = ringCycle(cx, cy, 270, 160, steps.length, { hw, hh, color: G.red });
  return svg(W, 470, [
    title(W, 'វដ្តវិបត្តិកសិកម្មអាមេរិក និងអន្តរាគមន៍របស់រដ្ឋ'),
    arrows,
    rect(cx - 120, cy - 70, 240, 140, { fill: '#eff6ff', stroke: C.blue, sw: 2, rx: 14 }),
    t(cx, cy - 44, 'រដ្ឋាភិបាលសហព័ន្ធ', { size: 14.5, weight: 700, color: '#1e40af' }),
    tl(cx, cy - 18, ['ស្វែងរកទីផ្សារថ្មី', 'ជំនួយស្បៀង (ទិញស្តុក)', 'ឧបត្ថម្ភធននាំចេញ', 'ឥណទានដល់កសិករ'], { size: 12.5, lh: 21 }),
    steps.map(([a, b], i) => {
      const [x, y] = P[i];
      return [rect(x - hw, y - hh, hw * 2, hh * 2, { fill: '#fff7ed', stroke: G.orange, sw: 1.6, rx: 12 }), t(x, y - 4, a, { size: 14, weight: 700 }), t(x, y + 17, b, { size: 12.5 })];
    }),
  ]);
}

function tradePartners() {
  const S = [['កាណាដា', '#dc2626'], ['សហភាពអឺរ៉ុប', '#2563eb'], ['ម៉ិកស៊ិក', '#16a34a'], ['ជប៉ុន', '#f97316'], ['សិង្ហបុរី/តៃវ៉ាន់', '#a855f7'], ['ហុងកុង', '#0d9488'], ['ផ្សេងៗ', '#cbd5e1']];
  const exp = [23, 18, 14.5, 8.5, 7.5, 4, 24.5];
  const imp = [19, 18, 11, 12, 8, 9, 23];
  const parts = (vals) => vals.map((value, i) => ({ value, color: S[i][1], label: '', text: value >= 8 ? `${value}%` : '', textColor: i === 6 ? C.ink : '#ffffff' }));
  return svg(W, 420, [
    title(W, 'ដៃគូពាណិជ្ជកម្មអាមេរិក ឆ្នាំ 2000 (%)'),
    t(200, 76, 'នាំចេញ', { size: 16, weight: 700 }),
    pie(200, 220, 125, parts(exp), { inside: true, insideMin: 0.07, size: 13 }),
    t(560, 76, 'នាំចូល', { size: 16, weight: 700 }),
    pie(560, 220, 125, parts(imp), { inside: true, insideMin: 0.07, size: 13 }),
    S.map(([n, c], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 60 + col * 170;
      const y = 372 + row * 24;
      return [rect(x, y - 12, 14, 14, { fill: c, stroke: 'none', rx: 2 }), t(x + 20, y, n, { size: 12.5, anchor: 'start' })];
    }),
  ]);
}

export const FIGS6 = {
  'usa-states-admission': statesAdmission,
  'rd-spending-2007': rdSpending,
  'usa-separation-of-powers': separationPowers,
  'usa-relief-profile': reliefProfile,
  'usa-climate-zones': climateZones,
  'usa-transport-network': transportNetwork,
  'usa-transport-shares': transportShares,
  'usa-ethnic-groups': ethnicGroups,
  'usa-age-pyramid-1990': agePyramid1990,
  'usa-population-density-cities': densityCities,
  'usa-electricity-sources': electricity,
  'usa-industrial-regions': industrialRegions,
  'usa-industry-world-shares': industryShares,
  'usa-farm-crisis-cycle': farmCrisis,
  'usa-trade-partners': tradePartners,
};
