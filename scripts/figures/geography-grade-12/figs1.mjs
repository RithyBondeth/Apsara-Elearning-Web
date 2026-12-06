// Chapter 1 (Cambodian society: population, labour, migration) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, poly, circle, label, mapView, countries, mapFrame, geoLine, legend,
  title, ALL, arr, carr, block, hbars, vbars, keyCentered, pie, pyramid, card, khView, khBase, town, PROV, KH,
} from './lib.mjs';

const W = 760;

/** Clip-path from the traced Cambodia outline (so region fills stay inside the border). */
function khClip(v, id) {
  const d = KH.map(([lo, la], i) => {
    const [x, y] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join('') + 'Z';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>`;
}

function region(v, pts, fill, id) {
  const d = pts.map(([lo, la], i) => {
    const [x, y] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join('') + 'Z';
  return `<path d="${d}" fill="${fill}" stroke="none" clip-path="url(#${id})"/>`;
}

// Approximate region shapes (lon/lat), clipped to the outline.
const R_COAST = [[102.2, 12.35], [103.6, 12.05], [104.2, 11.35], [104.55, 10.95], [104.55, 10.2], [102.2, 10.2]];
const R_PLAIN = [[104.55, 10.2], [104.55, 10.95], [104.72, 11.2], [104.78, 11.75], [105.0, 12.08], [105.5, 12.25], [106.3, 12.0], [106.6, 11.7], [106.6, 10.2]];
const R_KSP = [[103.6, 12.05], [104.2, 11.35], [104.55, 10.95], [104.72, 11.2], [104.78, 11.75], [104.45, 11.95], [103.95, 12.12]];
const R_NE = [[104.15, 14.95], [107.9, 14.95], [107.9, 11.9], [106.3, 12.0], [105.5, 12.25], [105.62, 12.65], [105.9, 13.0], [105.5, 13.4], [104.9, 13.35], [104.15, 13.7]];

function cambodiaLocation() {
  const v = mapView({ lon: [92, 122], lat: [-1, 25], x: 0, y: 40, w: W });
  const H2 = Math.round(v.y + v.h) + 46;
  const grid = [];
  for (const la of [10, 15]) {
    const [x1, y1] = v.p(92, la);
    const [x2] = v.p(122, la);
    grid.push(line(x1, y1, x2, y1, { stroke: C.blue, sw: 0.8, dash: '4 4' }), label(x1 + 6, y1 - 4, `${la}°N`, { size: 11, anchor: 'start', color: C.blue }));
  }
  for (const lo of [102, 108]) {
    const [x1, y1] = v.p(lo, 25);
    const [, y2] = v.p(lo, -1);
    grid.push(line(x1, y1, x1, y2, { stroke: C.blue, sw: 0.8, dash: '4 4' }), label(x1, y2 - 8, `${lo}°E`, { size: 11, color: C.blue }));
  }
  const names = [
    [100.5, 15.6, 'ថៃ'], [102.6, 19.2, 'ឡាវ'], [106.3, 16.6, 'វៀតណាម'], [96.2, 21.5, 'មីយ៉ាន់ម៉ា'], [104, 23.4, 'ចិន'],
    [102.3, 4.3, 'ម៉ាឡេស៊ី'], [121, 15.5, 'ហ្វីលីពីន'], [114, 0.6, 'ឥណ្ឌូណេស៊ី'],
  ];
  return svg(W, H2, [
    title(W, 'ទីតាំងប្រទេសកម្ពុជាក្នុងអាស៊ីអាគ្នេយ៍'),
    mapFrame(v, [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['KHM'], { fill: '#fbbf24', stroke: C.amber, sw: 1.4 }),
      grid,
      names.map(([lo, la, s]) => { const [x, y] = v.p(lo, la); return label(x, y, s, { size: 13, color: C.mute }); }),
      (() => { const [x, y] = v.p(104.9, 12.6); return label(x, y + 4, 'កម្ពុជា', { size: 15, weight: 700 }); })(),
      (() => { const [x, y] = v.p(104.92, 11.56); return [`<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${C.ink}"/>`, label(x + 8, y + 14, 'ភ្នំពេញ', { size: 12, anchor: 'start' })]; })(),
      (() => { const [x, y] = v.p(110.5, 12); return label(x, y, 'សមុទ្រចិនខាងត្បូង', { size: 13, italic: true, color: C.blue }); })(),
      (() => { const [x, y] = v.p(101.6, 9.0); return label(x, y, 'ឈូងសមុទ្រថៃ', { size: 12, italic: true, color: C.blue }); })(),
      (() => { const [x, y] = v.p(95.5, 12.5); return label(x, y, 'សមុទ្រអង់ដាម៉ាន់', { size: 12, italic: true, color: C.blue }); })(),
    ], { id: 'loc' }),
    t(W / 2, H2 - 16, 'ផ្ទៃដី 181 035 km² · ព្រំដែនជាប់ ថៃ ឡាវ វៀតណាម · ឆ្នេរសមុទ្រប្រវែងប្រហែល 440 km', { size: 13, color: C.mute }),
  ]);
}

function fourRegions() {
  const v = khView(W, { x: 0, y: 40 });
  const COL = { plain: '#fde68a', ts: '#bbf7d0', coast: '#bae6fd', plateau: '#e9d5ff' };
  const H2 = Math.round(v.y + v.h) + 10;
  return svg(W, H2, [
    title(W, 'តំបន់ធំៗទាំង ៤ នៃប្រទេសកម្ពុជា'),
    mapFrame(v, [
      khBase(v, { fill: COL.ts, lake: false, rivers: false }),
      khClip(v, 'khc'),
      region(v, R_COAST, COL.coast, 'khc'),
      region(v, R_PLAIN, COL.plain, 'khc'),
      region(v, R_KSP, COL.plateau, 'khc'),
      region(v, R_NE, COL.plateau, 'khc'),
      geoLine(v, KH, { close: true, stroke: C.amber, sw: 1.8 }),
      geoLine(v, [[103.62, 13.13], [103.85, 13.2], [104.05, 13.08], [104.3, 12.85], [104.52, 12.55], [104.5, 12.42], [104.3, 12.52], [104.05, 12.75], [103.8, 12.92], [103.62, 13.0]], { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
      geoLine(v, [[105.9, 13.95], [105.95, 13.6], [105.97, 13.3], [106.0, 12.9], [106.02, 12.5], [105.92, 12.25], [105.72, 12.08], [105.46, 11.98], [105.25, 11.85], [105.05, 11.7], [104.93, 11.57], [105.08, 11.4], [105.25, 11.25], [105.18, 11.05], [105.12, 10.92]], { stroke: H.seaLine, sw: 2.6 }),
      town(v, 'pp', { square: true, size: 12 }),
      town(v, 'srp', { size: 11.5 }), town(v, 'btb', { size: 11.5, anchor: 'end', dx: -7 }), town(v, 'shv', { size: 11.5 }),
      town(v, 'kpt', { size: 11.5 }), town(v, 'rtk', { size: 11.5, anchor: 'end', dx: -7 }), town(v, 'kra', { size: 11.5 }), town(v, 'ksp', { size: 11.5, anchor: 'end', dx: -7 }),
      (() => { const [x, y] = v.p(105.6, 11.35); return label(x, y, 'វាលរាប', { size: 16, weight: 700, color: '#92400e' }); })(),
      (() => { const [x, y] = v.p(103.7, 12.6); return label(x, y, 'តំបន់ទន្លេសាប', { size: 16, weight: 700, color: '#166534' }); })(),
      (() => { const [x, y] = v.p(103.2, 11.15); return label(x, y, 'តំបន់ឆ្នេរសមុទ្រ', { size: 15, weight: 700, color: '#075985' }); })(),
      (() => { const [x, y] = v.p(106.7, 13.2); return label(x, y, 'ខ្ពង់រាប និងភ្នំ', { size: 16, weight: 700, color: '#6b21a8' }); })(),
    ], { id: 'map4' }),
    legend(W - 205, H2 - 102, [[COL.plain, 'វាលរាប (48.88%)'], [COL.ts, 'ទន្លេសាប (32.52%)'], [COL.coast, 'ឆ្នេរសមុទ្រ (7.17%)'], [COL.plateau, 'ខ្ពង់រាប-ភ្នំ (11.43%)']], { w: 190, size: 12.5 }),
  ]);
}

function popByRegionPie() {
  const COL = ['#f59e0b', '#22c55e', '#38bdf8', '#a855f7'];
  const names = ['វាលរាប', 'ទន្លេសាប', 'ឆ្នេរសមុទ្រ', 'ខ្ពង់រាប-ភ្នំ'];
  const y98 = [51.57, 30.65, 7.39, 10.39];
  const y08 = [48.88, 32.52, 7.17, 11.43];
  const mk = (vals) => vals.map((v, i) => ({ value: v, color: COL[i], text: `${v}%` }));
  return svg(W, 400, [
    title(W, 'ភាគរយប្រជាជនតាមតំបន់ ឆ្នាំ 1998 និង 2008'),
    pie(200, 205, 120, mk(y98), { inside: true, inner: 52, size: 13, center: ['1998', '11.4 លាន'] }),
    pie(560, 205, 120, mk(y08), { inside: true, inner: 52, size: 13, center: ['2008', '13.4 លាន'] }),
    keyCentered(W, 372, names.map((n, i) => ({ name: n, color: COL[i] }))),
  ]);
}

function densityProvinces() {
  const v = khView(W, { x: 0, y: 40 });
  // Census 2008 density (people / km²), from province population ÷ area.
  const D = { pp: 4516, kdl: 355, tak: 237, pvg: 194, kcm: 171, svr: 163, kpt: 120, shv: 255, kep: 106, ksp: 102, bmc: 101, pln: 88, btb: 88, srp: 87, kch: 86, kth: 46, pst: 31, omc: 30, kra: 29, rtk: 14, pvh: 12, kk: 11, stt: 10, mdk: 4 };
  const cls = (d) => (d >= 300 ? 0 : d >= 150 ? 1 : d >= 75 ? 2 : d >= 25 ? 3 : 4);
  const COL = ['#7f1d1d', '#dc2626', '#fb923c', '#fde68a', '#fefce8'];
  const names = ['≥ 300', '150–299', '75–149', '25–74', '< 25'];
  const H2 = Math.round(v.y + v.h) + 34;
  const marks = Object.entries(D).map(([k, d]) => {
    const [lo, la, nm] = PROV[k];
    const [x, y] = v.p(lo, la);
    const c = cls(d);
    const r = k === 'pp' ? 13 : 10.5;
    const left = ['btb', 'bmc', 'pln', 'kk', 'ksp', 'tak', 'rtk', 'mdk', 'pst', 'shv'].includes(k);
    const special = { pp: [0, -r - 6, 'middle'], kdl: [0, r + 15, 'middle'], kpt: [0, -r - 6, 'middle'] }[k];
    const [lx, ly, anc] = special ?? [left ? -r - 4 : r + 4, 4, left ? 'end' : 'start'];
    return [
      circle(x.toFixed(1), y.toFixed(1), r, COL[c], C.line, 1),
      label(x + lx, y + ly, `${nm} ${d}`, { size: 11, anchor: anc, weight: k === 'pp' ? 700 : 400 }),
    ];
  });
  return svg(W, H2, [
    title(W, 'ដង់ស៊ីតេប្រជាជនតាមខេត្ត ឆ្នាំ 2008 (នាក់/km²)'),
    mapFrame(v, [khBase(v, { neighbours: true }), marks], { id: 'dens' }),
    legend(18, H2 - 148, COL.map((c, i) => [c, names[i]]), { w: 120, size: 12.5 }),
    t(W / 2, H2 - 10, 'ចំណុច = ទីរួមខេត្ត · មធ្យមភាគជាតិ 75 នាក់/km²', { size: 12, color: C.mute }),
  ]);
}

function agePyramid() {
  const groups = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75+'];
  // Approximate shares of total population (%), census 1998 and 2008.
  const m98 = [6.6, 7.7, 7.1, 5.5, 3.4, 3.5, 2.9, 2.6, 2.1, 1.7, 1.4, 1.1, 0.9, 0.6, 0.4, 0.4];
  const f98 = [6.4, 7.4, 6.8, 5.4, 3.8, 3.9, 3.4, 3.1, 2.7, 2.1, 1.8, 1.4, 1.2, 0.8, 0.6, 0.6];
  const m08 = [5.2, 5.4, 6.4, 6.1, 5.1, 4.2, 2.6, 3.0, 2.6, 2.1, 1.5, 1.2, 0.9, 0.7, 0.5, 0.5];
  const f08 = [5.0, 5.2, 6.1, 6.0, 5.2, 4.4, 2.9, 3.3, 2.9, 2.6, 2.2, 1.7, 1.3, 0.9, 0.7, 0.8];
  const a = pyramid({ x: 20, y: 80, w: 345, h: 400, groups, male: m98, female: f98, max: 8, ticks: [0, 4, 8], title: 'ឆ្នាំ 1998' });
  const b = pyramid({ x: 395, y: 80, w: 345, h: 400, groups, male: m08, female: f08, max: 8, ticks: [0, 4, 8], title: 'ឆ្នាំ 2008' });
  const rowY = (i) => 80 + 400 - (i + 1) * a.rowH + a.rowH / 2;
  return svg(W, 560, [
    title(W, 'ពីរ៉ាមីតអាយុប្រជាជនកម្ពុជា (% នៃប្រជាជនសរុប)'),
    a.body, b.body,
    // KR gap: 20–24 in 1998 and 30–34 in 2008 (same cohort, born 1974–78).
    rect(20, rowY(4) - a.rowH / 2, 345, a.rowH, { stroke: G.red, sw: 1.8, dash: '5 3', rx: 3 }),
    rect(395, rowY(6) - b.rowH / 2, 345, b.rowH, { stroke: G.red, sw: 1.8, dash: '5 3', rx: 3 }),
    t(W / 2, 516, 'ប្រអប់ក្រហម = ជំនាន់កើត 1974–1978 (សម័យខ្មែរក្រហម) ដែល «ផតចូល» — ឆ្នាំ 1998 នៅអាយុ 20–24 ឆ្នាំ 2008 នៅអាយុ 30–34', { size: 12, color: G.red }),
    keyCentered(W, 544, [{ name: 'ប្រុស', color: G.male }, { name: 'ស្រី', color: G.female }]),
    t(W - 10, 62, 'តួលេខប្រហាក់ប្រហែល', { size: 11, anchor: 'end', color: C.mute }),
  ]);
}

function labourBySector() {
  const series = [{ name: '1998', color: '#94a3b8' }, { name: '2008', color: C.blue }];
  return svg(W, 400, [
    title(W, 'ភាគរយប្រជាជនមានការងារធ្វើតាមវិស័យ'),
    vbars({
      x: 90, y: 70, w: 620, h: 250, max: 80, ticks: [0, 20, 40, 60, 80], unit: '%', barW: 70, gap: 14,
      groups: [{ label: 'កសិកម្ម', values: [77.5, 72.3] }, { label: 'ឧស្សាហកម្ម', values: [4.2, 8.5] }, { label: 'សេវាកម្ម', values: [18.2, 19.2] }],
      series, valueFmt: (x) => `${x}%`, labelSize: 14,
    }),
    keyCentered(W, 384, series),
  ]);
}

function disabilityCauses() {
  return svg(W, 400, [
    title(W, 'ជនពិការនៅកម្ពុជា (ជំរឿន 2008)៖ 192 538 នាក់ (1.44%)'),
    t(190, 72, 'ពិការតាំងពីពេលណា?', { size: 15, weight: 700 }),
    pie(190, 205, 105, [
      { value: 31.76, color: '#a78bfa', text: '31.76%' },
      { value: 68.24, color: G.orange, text: '68.24%' },
    ], { inside: true, inner: 45 }),
    legend(70, 350, [['#a78bfa', 'ពីកំណើត (61 151 នាក់)'], [G.orange, 'ក្រោយកំណើត']], { size: 13 }),
    t(560, 72, 'ក្រោយកំណើត ដោយសារ…', { size: 15, weight: 700 }),
    ...[['សង្គ្រាម', G.red], ['គ្រាប់មីន និងគ្រាប់មិនទាន់ផ្ទុះ', G.red], ['គ្រោះថ្នាក់ចរាចរណ៍', G.orange], ['ជំងឺ (ឧ. ប៉ូលីយ៉ូ)', G.orange]].map(([s, c], i) => [
      rect(420, 92 + i * 40, 280, 30, { fill: '#fff7ed', stroke: c, sw: 1.3, rx: 6 }),
      t(560, 112 + i * 40, s, { size: 13.5 }),
    ]),
    t(560, 276, 'ប្រភេទពិការច្រើនជាងគេ', { size: 15, weight: 700 }),
    rect(420, 292, 280, 28, { fill: G.slateL, stroke: 'none', rx: 4 }),
    rect(420, 292, 280 * 0.4083, 28, { fill: G.orange, stroke: 'none', rx: 4 }),
    t(426, 311, 'ពិការអវយវៈ 40.83%', { size: 13, anchor: 'start', weight: 700, color: '#ffffff' }),
    t(690, 311, 'ផ្សេងៗ', { size: 12.5, anchor: 'end', color: C.mute }),
    t(560, 346, 'ផ្សេងៗ៖ ភ្នែក ត្រចៀក និយាយ ស្មារតី…', { size: 12.5, color: C.mute }),
    t(560, 376, 'ប្រុស 56.3% · ស្រី 43.7% · ជនបទ 85%', { size: 12.5, color: C.mute }),
  ]);
}

function migrationFlows() {
  const v = mapView({ lon: [100.3, 108.4], lat: [9.6, 15.6], x: 0, y: 40, w: W });
  const H2 = Math.round(v.y + v.h) + 10;
  const P = (lo, la) => v.p(lo, la);
  const flow = (from, to, color, w, ctrl) => {
    const [x1, y1] = P(...from);
    const [x2, y2] = P(...to);
    if (ctrl) {
      const [cx, cy] = P(...ctrl);
      return carr(x1, y1, cx, cy, x2, y2, color, { sw: w });
    }
    return arr(x1, y1, x2, y2, color, { sw: w });
  };
  const tag = (lo, la, lines_, color, anchor = 'middle') => {
    const [x, y] = P(lo, la);
    return lines_.map((s, i) => label(x, y + i * 15, s, { size: 12, color, anchor, weight: i === 0 ? 700 : 400 }));
  };
  return svg(W, H2, [
    title(W, 'លំហូរបម្លាស់លំនៅឆ្លងដែនសំខាន់ៗ 1970–1993'),
    mapFrame(v, [
      khBase(v, { neighbours: false }),
      (() => { const [x, y] = P(101.3, 14.9); return label(x, y, 'ថៃ', { size: 15, color: C.mute }); })(),
      (() => { const [x, y] = P(107.6, 10.6); return label(x, y, 'វៀតណាម', { size: 15, color: C.mute }); })(),
      town(v, 'pp', { square: true }),
      // 1970: Vietnamese residents expelled → Vietnam
      flow([105.2, 11.7], [106.9, 10.9], C.violet, 4, [106.3, 11.65]),
      tag(107.0, 11.85, ['1970', '≈ 200 000 នាក់', 'ជនជាតិវៀតណាម'], C.violet),
      // 1975–79 refugees → Thailand and Vietnam
      flow([103.6, 13.2], [102.05, 13.9], G.red, 3.2, [102.7, 13.9]),
      flow([105.4, 12.6], [108.05, 12.45], G.red, 2.4, [106.8, 12.95]),
      tag(101.25, 13.25, ['1975–1979', '35 000 → 500 000', 'ទៅថៃ'], G.red),
      tag(107.85, 13.25, ['1977–1979', 'ទៅវៀតណាម'], G.red),
      // 1979–90 border camps
      ...[[102.35, 13.75], [102.4, 14.1], [102.6, 14.3], [102.32, 13.45]].map(([lo, la]) => { const [x, y] = P(lo, la); return rect(x - 5, y - 5, 10, 10, { fill: '#fde68a', stroke: C.amber, sw: 1.2 }); }),
      tag(101.4, 14.55, ['1979–1990', 'ជំរំព្រំដែនថៃ'], C.amber),
      // 1992–93 repatriation
      flow([102.2, 13.25], [103.7, 12.15], G.green, 4.2, [102.6, 12.4]),
      flow([102.25, 13.95], [104.3, 13.95], G.green, 3.2, [103.3, 14.35]),
      tag(102.0, 12.0, ['1992–1993', 'មាតុភូមិនិវត្តន៍', '≈ 360 000 នាក់'], G.green, 'end'),
    ], { id: 'mig' }),
    legend(W - 222, H2 - 104, [['line', '1970 ជនជាតិវៀតណាមចេញ', C.violet], ['line', '1975–1979 ភៀសខ្លួន', G.red], ['#fde68a', 'ជំរំព្រំដែន 1979–1990', C.amber], ['line', '1992–1993 វិលត្រឡប់', G.green]], { w: 212, size: 12 }),
  ]);
}

function internalDisplacement() {
  const rows = [
    ['បន្ទាយមានជ័យ', 47], ['បាត់ដំបង', 32], ['កំពង់ស្ពឺ', 31], ['កំពង់ឆ្នាំង', 30], ['សៀមរាប', 27], ['កំពត', 25],
  ].map(([l, v], i) => ({ label: l, value: v, text: `${v} 000`, color: i < 2 ? G.red : G.orange }));
  return svg(W, 330, [
    title(W, 'ជនបម្លាស់ទីលំនៅក្នុងស្រុក តាមខេត្តកំណើត (1990–1992)'),
    hbars({ x: 30, y: 64, w: 700, rows, max: 50, labelW: 150, rowH: 36, barH: 24, ticks: [0, 10, 20, 30, 40, 50], unit: '' }),
    t(W / 2, 310, 'ពាក់កណ្ដាល 1990 ≈ 150 000 នាក់ → 1992 ≈ 200 000 នាក់ · ពណ៌ក្រហម = ខេត្តជិតសមរភូមិភាគពាយ័ព្យ', { size: 12.5, color: C.mute }),
    t(W - 30, 54, 'នាក់', { size: 11.5, anchor: 'end', color: C.mute }),
  ]);
}

function internalMigrationStreams() {
  const rural = [110, 120, 180, 220];
  const urban = [470, 120, 180, 220];
  const s = (p) => 4 + p * 0.5;
  return svg(W, 400, [
    title(W, 'រូបភាពបម្លាស់លំនៅក្នុងស្រុក (2008)'),
    rect(...rural, { fill: '#ecfccb', stroke: G.green, sw: 1.6, rx: 14 }),
    rect(...urban, { fill: '#e0f2fe', stroke: C.blue, sw: 1.6, rx: 14 }),
    t(200, 112, 'ជនបទ', { size: 18, weight: 700, color: '#166534' }),
    t(560, 112, 'ទីក្រុង', { size: 18, weight: 700, color: '#075985' }),
    // R→R loop (outside left)
    path('M112,175 C20,160 20,300 100,290', { stroke: '#65a30d', sw: s(50.88), fill: 'none' }),
    poly([[96, 268], [128, 292], [94, 312]], { fill: '#65a30d', stroke: 'none' }),
    t(200, 225, 'ជនបទ → ជនបទ', { size: 13.5, weight: 700 }),
    t(200, 250, '50.88%', { size: 20, weight: 700, color: '#3f6212' }),
    // U→U loop (outside right)
    path('M648,175 C730,165 730,290 664,290', { stroke: '#0284c7', sw: s(15.11), fill: 'none' }),
    poly([[668, 278], [648, 290], [668, 302]], { fill: '#0284c7', stroke: 'none' }),
    t(560, 225, 'ទីក្រុង → ទីក្រុង', { size: 13.5, weight: 700 }),
    t(560, 250, '15.11%', { size: 20, weight: 700, color: '#075985' }),
    // R→U and U→R
    block(292, 180, 468, 180, s(27.53), '#f59e0b'),
    t(380, 152, '27.53%', { size: 15, weight: 700, color: '#92400e' }),
    t(380, 134, 'ជនបទ → ទីក្រុង', { size: 13, color: '#92400e' }),
    block(468, 290, 292, 290, s(6.48), '#a78bfa'),
    t(380, 318, 'ទីក្រុង → ជនបទ 6.48%', { size: 13.5, weight: 700, color: '#6b21a8' }),
    t(W / 2, 372, 'កម្រាស់ព្រួញសមាមាត្រនឹងភាគរយ · បម្លាស់លំនៅសរុប 3 552 173 នាក់ (97.33% ក្នុងស្រុក)', { size: 12.5, color: C.mute }),
  ]);
}

function pushPull() {
  const push = ['ដីស្រែតិច ឬគ្មានដី', 'ភាពក្រីក្រ បំណុល', 'គ្រោះរាំងស្ងួត ទឹកជំនន់', 'ការងារតាមរដូវកាល', 'សេវាសុខាភិបាល អប់រំខ្វះ'];
  const pull = ['ការងាររោងចក្រ សំណង់', 'ប្រាក់ចំណូលទៀងទាត់', 'សាលារៀន សាកលវិទ្យាល័យ', 'មន្ទីរពេទ្យ អគ្គិសនី ទឹក', 'ជីវភាពទំនើប'];
  return svg(W, 430, [
    title(W, 'កត្តារុញ និងកត្តាទាញនៃបម្លាស់លំនៅ'),
    card(20, 60, 250, 280, 'កត្តារុញ (ជនបទ)', push, { headFill: '#fee2e2', headColor: '#991b1b', bodySize: 13.5, lh: 44 }),
    card(490, 60, 250, 280, 'កត្តាទាញ (ទីក្រុង)', pull, { headFill: '#dcfce7', headColor: '#166534', bodySize: 13.5, lh: 44 }),
    block(280, 150, 480, 150, 26, '#fca5a5'),
    t(380, 130, 'រុញចេញ', { size: 13.5, weight: 700, color: '#991b1b' }),
    block(280, 268, 480, 268, 26, '#86efac'),
    t(380, 306, 'ទាញចូល', { size: 13.5, weight: 700, color: '#166534' }),
    rect(300, 189, 160, 40, { fill: '#f1f5f9', stroke: C.mute, sw: 1.2, rx: 6, dash: '5 3' }),
    t(380, 214, 'ឧបសគ្គ', { size: 13.5, weight: 700, color: C.mute }),
    tl(380, 370, ['ឧបសគ្គ៖ ចម្ងាយ ថ្លៃធ្វើដំណើរ ការបែកគ្រួសារ ភាសា/ទម្លាប់ថ្មី', 'មនុស្សផ្លាស់ទី នៅពេលកត្តារុញ + កត្តាទាញ ខ្លាំងជាងឧបសគ្គ'], { size: 13, color: C.ink }),
  ]);
}

export const FIGS1 = {
  'cambodia-location': cambodiaLocation,
  'cambodia-four-regions': fourRegions,
  'population-by-region-pie': popByRegionPie,
  'population-density-provinces': densityProvinces,
  'cambodia-age-pyramid-1998-2008': agePyramid,
  'labour-by-sector-1998-2008': labourBySector,
  'disability-causes': disabilityCauses,
  'migration-flows-1970-1993': migrationFlows,
  'internal-displacement-1990': internalDisplacement,
  'internal-migration-streams': internalMigrationStreams,
  'push-pull-factors': pushPull,
};
