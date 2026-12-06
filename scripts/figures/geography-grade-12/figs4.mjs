// Chapter 4 (urbanisation and regional development in Cambodia) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, poly, circle, label, geoLine, mapFrame, mapView, legend, title, arr,
  block, hbars, khView, khBase, town, PROV, iconFactory, iconTemple, iconTree, iconHouse, iconStar, cross,
  tick,
} from './lib.mjs';
import { ROADS } from './figs3.mjs';

const W = 760;

// ---------------------------------------------------------------------------
// 4.1 Urban history

function chaktomukPattern() {
  const out = [title(W, 'លំនាំទីប្រជុំជនខ្មែរបុរាណ (កាត់ទទឹង)')];
  // ground profile: river – natural levee (high) – back fields (low) – higher forest land
  const ground = 'M0,300 L60,300 Q90,300 110,250 L150,232 L330,230 Q370,232 390,262 L600,266 Q640,262 660,240 L760,228 L760,400 L0,400 Z';
  out.push(path(ground, { fill: '#e7d3a8', stroke: '#92400e', sw: 1.5 }));
  out.push(path('M0,262 L104,262 L104,300 L60,300 Q30,300 0,300 Z', { fill: '#93c5fd', stroke: 'none' }));
  out.push(path('M0,262 L100,262', { stroke: H.seaLine, sw: 2 }));
  // boats on the river
  [[28, 256], [74, 254]].forEach(([x, y]) => out.push(path(`M${x - 16},${y} L${x + 16},${y} L${x + 10},${y + 7} L${x - 10},${y + 7} Z`, { fill: '#78350f', stroke: 'none' }), line(x, y, x, y - 18, { stroke: '#78350f', sw: 1.5 }), path(`M${x},${y - 18} L${x + 11},${y - 6} L${x},${y - 6} Z`, { fill: '#fef3c7', stroke: '#78350f', sw: 0.8 })));
  // port + market on the bank
  out.push(rect(116, 214, 30, 20, { fill: '#fca5a5', stroke: '#991b1b', sw: 1 }), path('M112,214 L131,200 L150,214 Z', { fill: '#991b1b', stroke: 'none' }));
  // houses and wat on the levee
  [170, 200, 230, 300, 320].forEach((x) => out.push(iconHouse(x, 220, 1.2)));
  out.push(iconTemple(265, 218, 1.6, '#b45309'));
  [[350, 226], [160, 228]].forEach(([x, y]) => out.push(iconTree(x, y - 6, 1.1, '#65a30d')));
  // rice fields (low) – small bunds
  for (let x = 405; x < 590; x += 30) out.push(rect(x, 252, 26, 12, { fill: '#86efac', stroke: '#15803d', sw: 1 }));
  // forest on higher ground
  for (let x = 640; x < 760; x += 22) out.push(iconTree(x, 224 - (x > 670 ? 10 : 0), 1.5, '#166534'));
  // labels
  const lab = (x, s1, s2, c) => [line(x, 300, x, 330, { stroke: C.mute, sw: 1, dash: '3 3' }), t(x, 352, s1, { size: 14, weight: 700, color: c }), t(x, 372, s2, { size: 12, color: C.mute })];
  out.push(lab(50, 'ទន្លេ', 'ផ្លូវដឹកជញ្ជូន ត្រី', '#1e40af'));
  out.push(lab(132, 'កំពង់ផែ ផ្សារ', 'ដោះដូរទំនិញ', '#991b1b'));
  out.push(lab(250, 'ភូមិ និងវត្ត', 'លើទួល (មិនលិចទឹក)', '#92400e'));
  out.push(lab(495, 'វាលស្រែ', 'ដីទាប ទទួលទឹកជំនន់', '#15803d'));
  out.push(lab(700, 'ព្រៃ', 'អុស ឈើ សត្វព្រៃ', '#166534'));
  out.push(t(W / 2, 90, 'ទីក្រុងកើតតាមមាត់ទន្លេ៖ ទឹក = ផ្លូវធ្វើដំណើរ ប្រភពស្បៀង និងជីជាតិដល់ស្រែ', { size: 14, color: C.ink }));
  out.push(arr(250, 120, 250, 190, C.mute, { sw: 1.4 }), t(250, 114, 'ដីទួលធម្មជាតិតាមមាត់ទន្លេ', { size: 12.5, color: C.mute }));
  return svg(W, 400, out);
}

function capitalsMap() {
  const v = khView(W, { x: 0, y: 44, lon: [102.2, 107.6], lat: [9.9, 14.6] });
  const H2 = Math.round(v.y + v.h) + 10;
  const MEKONG_VN = [[105.12, 10.92], [105.4, 10.6], [105.8, 10.3], [106.3, 10.05], [106.75, 9.8]];
  const site = (lo, la, name, era, color, o = {}) => {
    const [x, y] = v.p(lo, la);
    const { dx = 12, anchor = 'start', dy = 0 } = o;
    return [iconStar(x, y, 9, color), label(x + dx, y + dy - 2, name, { size: 13.5, weight: 700, anchor }), label(x + dx, y + dy + 15, era, { size: 11.5, anchor, color: C.mute })];
  };
  return svg(W, H2, [
    title(W, 'រាជធានីខ្មែរតាមសម័យ'),
    mapFrame(v, [
      khBase(v, { neighbours: false }),
      geoLine(v, MEKONG_VN, { stroke: H.seaLine, sw: 2.6 }),
      (() => { const [x, y] = v.p(106.9, 11.5); return label(x, y, 'វៀតណាម', { size: 15, color: C.mute }); })(),
      (() => { const [x, y] = v.p(106.0, 14.45); return label(x, y, 'ឡាវ', { size: 15, color: C.mute }); })(),
      (() => { const [x, y] = v.p(103.6, 10.1); return label(x, y, 'ឈូងសមុទ្រថៃ', { size: 13, italic: true, color: C.blue }); })(),
      site(105.15, 10.25, 'អូរកែវ', 'កំពង់ផែហ្វូណន', '#7c3aed'),
      site(105.4, 11.25, 'វ្យាធបុរៈ', 'ហ្វូណន', '#7c3aed'),
      site(105.04, 12.87, 'ឦសានបុរៈ', 'ចេនឡា (សំបូរព្រៃគុក)', '#0d9488'),
      site(103.86, 13.43, 'អង្គរ', 'សម័យអង្គរ', '#dc2626', { dy: -8 }),
      site(104.77, 12.0, 'លង្វែក', 'កំពែងឫស្សី', '#ea580c', { dx: -12, anchor: 'end' }),
      site(104.75, 11.78, 'ឧដុង្គ', 'ក្រោយលង្វែក', '#ea580c', { dx: -12, anchor: 'end', dy: 8 }),
      site(104.92, 11.56, 'ចតុមុខ (ភ្នំពេញ)', 'ទន្លេបួនមុខ', '#1d4ed8', { dy: 10 }),
    ], { id: 'cap' }),
    legend(16, H2 - 96, [['#7c3aed', 'ហ្វូណន'], ['#0d9488', 'ចេនឡា'], ['#dc2626', 'អង្គរ'], ['#ea580c', 'ក្រោយអង្គរ']], { w: 130, size: 12.5, gap: 20 }),
  ]);
}

function pp1908() {
  const out = [title(W, 'ផែនការភ្នំពេញឆ្នាំ 1908 (គំនូសសាមញ្ញ)')];
  // river (east side)
  out.push(path('M560,50 L640,50 L640,470 L560,470 Q540,300 560,50 Z', { fill: '#93c5fd', stroke: 'none' }));
  out.push(path('M640,280 L760,300 L760,360 L640,330 Z', { fill: '#93c5fd', stroke: 'none' }));
  out.push(t(600, 120, 'ទន្លេសាប', { size: 13, weight: 700, color: '#1e3a8a' }), t(700, 286, 'មេគង្គ', { size: 13, weight: 700, color: '#1e3a8a' }), t(600, 440, 'បាសាក់', { size: 13, weight: 700, color: '#1e3a8a' }));
  out.push(t(690, 395, 'ចតុមុខ', { size: 13, weight: 700, color: '#1e40af' }), t(690, 413, '(ប្រសព្វទន្លេបួន)', { size: 11.5, color: '#1e40af' }));
  const zone = (y, h, fill, stroke, head, lines_, icon) => [
    rect(120, y, 430, h, { fill, stroke, sw: 1.8, rx: 6 }),
    t(150, y + 30, head, { size: 16, weight: 700, anchor: 'start' }),
    tl(150, y + 56, lines_, { size: 13, anchor: 'start', lh: 22 }),
    icon,
  ];
  out.push(zone(60, 130, '#dbeafe', C.blue, 'តំបន់បារាំង (ខាងជើង)', ['រដ្ឋបាល ធនាគារ ប្រៃសណីយ៍', 'វត្តភ្នំ · ផ្លូវធំៗ និងសួនច្បារ'], [circle(470, 125, 28, '#bbf7d0', G.green, 1.5), iconTemple(470, 124, 1.2, '#b45309'), t(470, 170, 'វត្តភ្នំ', { size: 12 })]));
  out.push(path('M120,196 L550,196', { stroke: '#2563eb', sw: 4 }), t(110, 200, 'ប្រឡាយ', { size: 11.5, anchor: 'end', color: '#1e40af' }));
  out.push(zone(202, 120, '#fef3c7', C.amber, 'តំបន់ចិន (កណ្ដាល)', ['ពាណិជ្ជកម្ម ហាងលក់ដូរ', 'ផ្សារ និងឃ្លាំងទំនិញ'], [rect(440, 236, 70, 50, { fill: '#fde68a', stroke: '#b45309', sw: 1.2 }), t(475, 266, 'ផ្សារ', { size: 13, weight: 700 })]));
  out.push(zone(328, 140, '#fee2e2', G.red, 'តំបន់ខ្មែរ (ខាងត្បូង)', ['ព្រះបរមរាជវាំង', 'វត្តឧណ្ណាលោម · ផ្ទះប្រជាជន'], [iconTemple(470, 392, 2, '#b45309'), t(470, 432, 'ព្រះបរមរាជវាំង', { size: 12 })]));
  // north arrow
  out.push(arr(60, 120, 60, 70, C.ink, { sw: 2 }), t(60, 140, 'ជើង', { size: 13, weight: 700 }));
  out.push(t(W / 2, 494, 'ទីក្រុងបែងចែកតាមជាតិសាសន៍ — ផែនការបារាំងឆ្នាំ 1908', { size: 13, color: C.mute }));
  return svg(W, 510, out);
}

function ppPopulation() {
  const data = [
    ['1962', 0.4, 'ប្រហែល', '#94a3b8'],
    ['1975', 2.0, 'ជនភៀសសង្គ្រាម', '#f97316'],
    ['1976–79', 0.02, 'ជម្លៀសចេញ', '#dc2626'],
    ['1998', 0.999, 'ជំរឿន', C.blue],
    ['2008', 1.33, 'ជំរឿន', C.blue],
    ['2019', 2.28, 'ជំរឿន', C.blue],
  ];
  const base = 330;
  const Y = (v) => base - (v / 2.5) * 250;
  const X0 = 90;
  const out = [title(W, 'ប្រជាជនភ្នំពេញតាមសម័យ (លាននាក់)')];
  [0, 0.5, 1, 1.5, 2, 2.5].forEach((v) => out.push(line(X0 - 10, Y(v), 740, Y(v), { stroke: G.grid, sw: 1 }), t(X0 - 18, Y(v) + 4, String(v), { size: 11, anchor: 'end', color: C.mute })));
  out.push(line(X0 - 10, base, 740, base, { stroke: C.line }));
  data.forEach(([yr, v, note, c], i) => {
    const x = 110 + i * 105;
    out.push(rect(x, Y(v), 70, Math.max(2, base - Y(v)), { fill: c, stroke: 'none', rx: 3 }));
    out.push(t(x + 35, Y(v) - 10, i === 2 ? '≈ 0' : `${i < 2 ? '≈ ' : ''}${v}`, { size: 14, weight: 700 }));
    out.push(t(x + 35, base + 22, yr, { size: 14 }), t(x + 35, base + 42, note, { size: 11.5, color: C.mute }));
  });
  out.push(t(W / 2, 406, '1962 និង 1975 ជាតួលេខប៉ាន់ស្មាន · 1998, 2008, 2019 ជាតួលេខជំរឿន', { size: 12.5, color: C.mute }));
  return svg(W, 424, out);
}

function landPillars() {
  const out = [title(W, 'គោលនយោបាយដីធ្លី៖ សសរស្ដម្ភ 3')];
  out.push(poly([[60, 130], [380, 56], [700, 130]], { fill: '#fde68a', stroke: '#b45309', sw: 2 }));
  out.push(t(380, 116, 'គោលនយោបាយដីធ្លី', { size: 18, weight: 700, color: '#78350f' }));
  out.push(rect(70, 130, 620, 14, { fill: '#fcd34d', stroke: '#b45309', sw: 1.5 }));
  const P = [
    ['រដ្ឋបាលដីធ្លី', ['ចុះបញ្ជីដីធ្លី', 'ចេញប្លង់រឹង', 'ដោះស្រាយវិវាទ'], '#dbeafe', C.blue],
    ['ការរៀបចំដែនដី', ['ប្លង់ប្រើប្រាស់ដី', 'កំណត់តំបន់ទីក្រុង', 'កសិកម្ម ព្រៃឈើ'], '#dcfce7', G.green],
    ['ការបែងចែកដីធ្លី', ['ដីសម្បទានសង្គមកិច្ច', 'ផ្ដល់ដីដល់អ្នកគ្មានដី', 'កាត់បន្ថយភាពក្រីក្រ'], '#fce7f3', G.pink],
  ];
  P.forEach(([h, lines_, f, s], i) => {
    const x = 100 + i * 200;
    out.push(rect(x, 150, 160, 220, { fill: f, stroke: s, sw: 1.8 }));
    [x + 30, x + 80, x + 130].forEach((lx) => out.push(line(lx, 196, lx, 360, { stroke: s, sw: 0.8, dash: '2 6' })));
    out.push(rect(x - 6, 150, 172, 40, { fill: s, stroke: 'none', rx: 4 }), t(x + 80, 176, h, { size: 15, weight: 700, color: '#ffffff' }));
    lines_.forEach((l, k) => out.push(rect(x + 10, 214 + k * 48, 140, 34, { fill: '#ffffff', stroke: s, sw: 1, rx: 6 }), t(x + 80, 236 + k * 48, l, { size: 12.5 })));
  });
  out.push(rect(70, 372, 620, 16, { fill: '#d6d3d1', stroke: '#78716c', sw: 1.5 }), rect(50, 388, 660, 40, { fill: '#a8a29e', stroke: '#78716c', sw: 1.5 }));
  out.push(t(380, 414, 'គោលដៅ៖ សន្តិសុខកម្មសិទ្ធិដីធ្លី និងការប្រើប្រាស់ដីប្រកបដោយចីរភាព', { size: 14, weight: 700, color: '#ffffff' }));
  return svg(W, 446, out);
}

// ---------------------------------------------------------------------------
// 4.2 Regional economy

function cityCountry() {
  const out = [title(W, 'ទំនាក់ទំនងទីក្រុង ⇄ ជនបទ')];
  out.push(rect(20, 70, 200, 290, { fill: '#e0e7ff', stroke: C.blue, sw: 2, rx: 16 }));
  out.push(t(120, 104, 'ទីក្រុង', { size: 20, weight: 700, color: '#1e3a8a' }));
  [[60, 170, 26, 70], [95, 140, 30, 100], [135, 160, 28, 80], [170, 185, 26, 55]].forEach(([x, y, w, h]) => out.push(rect(x, y, w, h, { fill: '#94a3b8', stroke: '#475569', sw: 1 })));
  out.push(iconFactory(120, 290, 1.6, '#475569'), t(120, 336, 'រោងចក្រ សេវា', { size: 13 }));
  out.push(rect(540, 70, 200, 290, { fill: '#dcfce7', stroke: G.green, sw: 2, rx: 16 }));
  out.push(t(640, 104, 'ជនបទ', { size: 20, weight: 700, color: '#14532d' }));
  for (let x = 565; x < 720; x += 32) out.push(rect(x, 230, 28, 14, { fill: '#86efac', stroke: '#15803d', sw: 1 }));
  out.push(iconHouse(600, 170, 2), iconTree(670, 172, 2), iconTree(700, 178, 1.5), t(640, 300, 'ស្រែចម្ការ ភូមិ', { size: 13 }));
  // flows
  out.push(block(226, 150, 534, 150, 46, '#93c5fd'));
  out.push(t(370, 146, 'ទំនិញឧស្សាហកម្ម (ជី ម៉ាស៊ីន សម្លៀកបំពាក់)', { size: 12.5, weight: 700, color: '#1e3a8a' }));
  out.push(t(370, 164, 'សេវា៖ សុខាភិបាល អប់រំ ធនាគារ ព័ត៌មាន', { size: 12, color: '#1e3a8a' }));
  out.push(block(534, 280, 226, 280, 46, '#86efac'));
  out.push(t(390, 276, 'កសិផល (ស្រូវ បន្លែ ត្រី សាច់)', { size: 12.5, weight: 700, color: '#14532d' }));
  out.push(t(390, 294, 'កម្លាំងពលកម្ម (ចំណាកស្រុក)', { size: 12, color: '#14532d' }));
  out.push(t(380, 400, '«ដើមនៅស្រែ ផ្លែនៅក្រុង» — ទីក្រុង និងជនបទត្រូវការគ្នាទៅវិញទៅមក', { size: 14, weight: 700 }));
  return svg(W, 420, out);
}

function provinceTypes() {
  const v = khView(W, { x: 0, y: 44 });
  const H2 = Math.round(v.y + v.h) + 10;
  const TYPES = [
    ['ប្រភេទទី១', '#7c3aed'], ['ខេត្តរឹងមាំ', '#16a34a'], ['ទេសចរណ៍', '#dc2626'], ['កំពង់ផែ', '#2563eb'],
    ['ព្រំដែន', '#ea580c'], ['សេដ្ឋកិច្ចខ្សោយ', '#a8a29e'], ['ដាច់ស្រយាល', '#78350f'],
  ];
  const M = { pp: [0, 2, 3], kcm: [0, 1, 3], kdl: [1, 2], btb: [1], srp: [2], shv: [2, 3], kk: [3, 4], bmc: [4], svr: [4], tak: [5], pvg: [5], kpt: [5], kch: [5], kth: [5], pvh: [6], stt: [6], rtk: [6], mdk: [6], kra: [6] };
  const nameSide = { pp: [-10, 'end'], kdl: [-10, 'end', 16], tak: [-10, 'end'], kpt: [0, 'middle', 16], kch: [-10, 'end'], kk: [10, 'start', 18] };
  return svg(W, H2, [
    title(W, 'ប្រភេទខេត្តក្រុងតាមកម្លាំងសេដ្ឋកិច្ច (2008)'),
    mapFrame(v, [
      khBase(v),
      Object.entries(M).map(([k, types]) => {
        const [lo, la, name] = PROV[k];
        const [x, y] = v.p(lo, la);
        const [ndx, anc, ndy] = nameSide[k] ?? [10, 'start'];
        const chips = types.map((ti, j) => circle((x + (j - (types.length - 1) / 2) * 13).toFixed(1), (y - 12).toFixed(1), 6, TYPES[ti][1], '#ffffff', 1.2));
        return [circle(x.toFixed(1), y.toFixed(1), 3, C.ink, '#ffffff', 1), chips, label(x + ndx, y + 5 + (ndy ?? 0), name, { size: 12, anchor: anc })];
      }),
    ], { id: 'ptm' }),
    rect(W - 190, H2 - 182, 180, 170, { fill: H.paper, stroke: C.mute, sw: 0.8, rx: 6 }),
    TYPES.map(([n, c], i) => [circle(W - 172, H2 - 160 + i * 22, 6, c, '#ffffff', 1), t(W - 158, H2 - 156 + i * 22, n, { size: 12.5, anchor: 'start' })]),
  ]);
}

// ---------------------------------------------------------------------------
// 4.3 Growth poles and borders

function borderCrossings() {
  const v = mapView({ lon: [100.0, 107.9], lat: [9.9, 15.0], x: 0, y: 44, w: W });
  const H2 = Math.round(v.y + v.h) + 10;
  const MAJOR = [[102.91, 11.45, 'ចាំយាម'], [102.55, 12.75, 'ផ្សារព្រំ'], [102.56, 13.66, 'ប៉ោយប៉ែត'], [103.6, 14.42, 'អូរស្មាច់'], [106.13, 11.07, 'បាវិត'], [104.98, 10.42, 'ភ្នំដិន']];
  const MINOR = [[102.4, 13.0, 'សំពៅលូន'], [107.33, 12.42, 'ដាក់ដាំ'], [107.45, 13.75, 'អូរយ៉ាដាវ'], [105.98, 11.66, 'ត្រពាំងផ្លុង']];
  const route = [[100.52, 13.75], [101.5, 13.75], [102.56, 13.66], ...ROADS[5].slice().reverse().slice(1), ...ROADS[1].slice(1), [106.4, 10.95], [106.66, 10.78]];
  const side = { 'អូរយ៉ាដាវ': ['end', -10], 'ដាក់ដាំ': ['end', -10], 'ផ្សារព្រំ': ['end', -10], 'ចាំយាម': ['end', -10], 'សំពៅលូន': ['end', -10], 'ប៉ោយប៉ែត': ['end', -10] };
  const mark = ([lo, la, n], c, r) => {
    const [x, y] = v.p(lo, la);
    const [anc, dx] = side[n] ?? ['start', 10];
    return [circle(x.toFixed(1), y.toFixed(1), r, c, '#ffffff', 1.5), label(x + dx, y + 4, n, { size: 12.5, weight: 700, anchor: anc, color: c === G.red ? '#991b1b' : '#9a3412' })];
  };
  return svg(W, H2, [
    title(W, 'ច្រកព្រំដែនសំខាន់ៗរបស់កម្ពុជា'),
    mapFrame(v, [
      khBase(v, { neighbours: false }),
      geoLine(v, route, { stroke: '#7c3aed', sw: 4, dash: '10 5' }),
      (() => { const [x, y] = v.p(100.52, 13.75); return [circle(x, y, 6, '#7c3aed', '#ffffff', 1.5), label(x + 10, y - 10, 'បាងកក', { size: 13.5, weight: 700, anchor: 'start' })]; })(),
      (() => { const [x, y] = v.p(106.66, 10.78); return [circle(x, y, 6, '#7c3aed', '#ffffff', 1.5), label(x + 2, y + 22, 'ហូជីមិញ', { size: 13.5, weight: 700 })]; })(),
      town(v, 'pp', { square: true, weight: 700, dx: 9, dy: -6 }),
      MAJOR.map((m) => mark(m, G.red, 7)),
      MINOR.map((m) => mark(m, G.orange, 5)),
      (() => { const [x, y] = v.p(101.0, 14.6); return label(x, y, 'ថៃ', { size: 15, color: C.mute }); })(),
      (() => { const [x, y] = v.p(106.2, 14.7); return label(x, y, 'ឡាវ', { size: 15, color: C.mute }); })(),
      (() => { const [x, y] = v.p(107.3, 11.6); return label(x, y, 'វៀតណាម', { size: 15, color: C.mute }); })(),
    ], { id: 'bcm' }),
    legend(16, H2 - 84, [[G.red, 'ច្រកអន្តរជាតិ'], [G.orange, 'ច្រកតូចៗ'], ['line', 'ផ្លូវបាងកក–ភ្នំពេញ–ហូជីមិញ', '#7c3aed']], { w: 230, size: 12.5 }),
  ]);
}

function growthPoles() {
  const v = khView(W, { x: 0, y: 44 });
  const H2 = Math.round(v.y + v.h) + 10;
  const P = { pp: [104.92, 11.56], shv: [103.52, 10.63], srp: [103.86, 13.36] };
  const pole = (k, n, name, roles, o) => {
    const [x, y] = v.p(...P[k]);
    return [
      circle(x.toFixed(1), y.toFixed(1), 22, o.fill, o.stroke, 2.5),
      t(x, y + 6, n, { size: 16, weight: 700, color: o.stroke }),
      label(x + o.dx, y + o.dy, name, { size: 14.5, weight: 700, anchor: o.anchor }),
      label(x + o.dx, y + o.dy + 18, roles, { size: 12, anchor: o.anchor, color: C.ink }),
    ];
  };
  return svg(W, H2, [
    title(W, 'ត្រីកោណប៉ូលកំណើនកម្ពុជា'),
    mapFrame(v, [
      khBase(v),
      poly([v.p(...P.pp), v.p(...P.shv), v.p(...P.srp)].map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]), { fill: 'rgba(250,204,21,0.25)', stroke: 'none' }),
      geoLine(v, ROADS[4], { stroke: G.red, sw: 4 }),
      geoLine(v, ROADS[6].slice(0, 6), { stroke: G.red, sw: 4 }),
      geoLine(v, [P.shv, P.srp], { stroke: '#a16207', sw: 1.5, dash: '6 5' }),
      (() => { const [x, y] = v.p(104.15, 11.2); return [rect(x - 11, y - 11, 22, 22, { fill: '#ffffff', stroke: G.red, sw: 1.6, rx: 4 }), t(x, y + 5, '4', { size: 13, weight: 700, color: '#991b1b' })]; })(),
      (() => { const [x, y] = v.p(104.6, 12.98); return [rect(x - 11, y - 11, 22, 22, { fill: '#ffffff', stroke: G.red, sw: 1.6, rx: 4 }), t(x, y + 5, '6', { size: 13, weight: 700, color: '#991b1b' })]; })(),
      pole('pp', '1', 'ភ្នំពេញ', 'រដ្ឋបាល ឧស្សាហកម្ម សេវាកម្ម', { fill: '#ede9fe', stroke: '#6d28d9', dx: 30, dy: 0, anchor: 'start' }),
      pole('shv', '2', 'ព្រះសីហនុ', 'កំពង់ផែ SEZ ឆ្នេរ', { fill: '#dbeafe', stroke: '#1d4ed8', dx: 30, dy: 2, anchor: 'start' }),
      pole('srp', '3', 'សៀមរាប', 'ទេសចរណ៍អង្គរ', { fill: '#fee2e2', stroke: '#b91c1c', dx: 0, dy: -40, anchor: 'middle' }),
    ], { id: 'gpm' }),
    legend(W - 220, H2 - 62, [['line', 'ផ្លូវជាតិលេខ 4 និង 6', G.red], ['rgba(250,204,21,0.5)', 'តំបន់ត្រីកោណអភិវឌ្ឍន៍']], { w: 210, size: 12.5 }),
  ]);
}

// ---------------------------------------------------------------------------
// 4.4 Urban environment

function urbanProblems() {
  const probs = [
    ['កង្វក់អាកាស', 'ផ្សែងយានយន្ត ធូលី', '#94a3b8'],
    ['សំឡេងរំខាន', 'ចរាចរណ៍ ម៉ាស៊ីន ឧបករណ៍បំពងសំឡេង', '#a855f7'],
    ['ទឹកស្អុយ', 'លូ មិនមានប្រព្រឹត្តកម្ម', '#0ea5e9'],
    ['សំរាម', 'កាកសំណល់រឹងកើនលឿន', '#a16207'],
    ['ទឹកជំនន់', 'លូតូច បឹងត្រូវលុប', '#2563eb'],
  ];
  const out = [title(W, 'បញ្ហាបរិស្ថាននៃកំណើនទីក្រុង')];
  out.push(rect(170, 62, 420, 70, { fill: '#7f1d1d', stroke: 'none', rx: 14 }));
  out.push(t(380, 92, 'ប្រជាជនកើនលឿន', { size: 17, weight: 700, color: '#ffffff' }), t(380, 116, 'ជាងហេដ្ឋារចនាសម្ព័ន្ធ (លូ ផ្លូវ ការប្រមូលសំរាម)', { size: 13, color: '#fecaca' }));
  probs.forEach(([h, d, c], i) => {
    const x = 20 + i * 146;
    out.push(arr(380, 136, x + 66, 196, C.mute, { sw: 1.5 }));
    out.push(rect(x, 200, 134, 150, { fill: '#ffffff', stroke: c, sw: 2, rx: 12 }));
    out.push(rect(x, 200, 134, 40, { fill: c, stroke: 'none', rx: 12 }), rect(x, 226, 134, 14, { fill: c, stroke: 'none' }));
    out.push(t(x + 67, 226, h, { size: 15, weight: 700, color: '#ffffff' }));
    const words = d.split(' ');
    const lines_ = words.length > 2 ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')] : [d];
    out.push(tl(x + 67, 276, lines_, { size: 12.5, lh: 22 }));
  });
  out.push(t(W / 2, 384, 'ផលវិបាក៖ ជំងឺផ្លូវដង្ហើម និងពោះវៀន ស្ត្រេស ចរាចរណ៍កកស្ទះ ខូចខាតទ្រព្យសម្បត្តិ', { size: 13, color: '#991b1b', weight: 700 }));
  return svg(W, 404, out);
}

function noiseSources() {
  const data = [['ការនិយាយធម្មតា', 60], ['ចរាចរណ៍មមាញឹក', 80], ['ម៉ាស៊ីនភ្លើង', 90], ['ឧបករណ៍បំពងសំឡេងខ្លាំង', 100], ['យន្តហោះហោះហើរជិត', 120]];
  const rows = data.map(([label, value]) => ({ label, value, text: `~${value} dB`, color: value > 85 ? G.red : value >= 80 ? G.orange : G.green }));
  const x0 = 20 + 190;
  const bw = 720 - 190 - 70;
  const X85 = x0 + (85 / 130) * bw;
  return svg(W, 330, [
    title(W, 'ប្រភពសំឡេងរំខាននៅទីក្រុង (ដេស៊ីបែល dB)'),
    line(X85, 56, X85, 266, { stroke: '#991b1b', sw: 2, dash: '6 4' }),
    hbars({ x: 20, y: 66, w: 720, rows, max: 130, labelW: 190, rowH: 40, barH: 26, ticks: [0, 20, 40, 60, 80, 100, 120], size: 13.5 }),
    t(X85 + 6, 56, '85 dB', { size: 12.5, weight: 700, anchor: 'start', color: '#991b1b' }),
    t(W / 2, 300, 'ស្ដាប់សំឡេងលើស 85 dB យូរៗ អាចធ្វើឱ្យខូចការស្ដាប់ — រំខានដំណេក និងការសិក្សា', { size: 13, color: '#991b1b' }),
  ]);
}

function drainage() {
  const out = [title(W, 'ប្រព័ន្ធលូ និងបង្ហូរទឹកភ្នំពេញ (កាត់ទទឹង)')];
  // rain
  out.push(path('M60,90 Q60,70 85,70 Q95,52 120,60 Q145,52 150,74 Q170,76 168,92 Z', { fill: '#cbd5e1', stroke: '#64748b', sw: 1 }));
  [70, 95, 120, 145].forEach((x) => out.push(line(x, 100, x - 6, 118, { stroke: C.blue, sw: 1.6 })));
  // ground & city
  out.push(rect(0, 200, 470, 140, { fill: '#e7d3a8', stroke: 'none' }), line(0, 200, 470, 200, { stroke: '#92400e', sw: 2 }));
  out.push(iconHouse(60, 182, 2.2), iconHouse(130, 186, 1.8), rect(170, 196, 120, 4, { fill: '#475569', stroke: 'none' }), t(230, 190, 'ផ្លូវ', { size: 12 }));
  // sewer pipe
  out.push(path('M60,206 L60,250 L320,262', { stroke: '#64748b', sw: 10, fill: 'none' }), path('M230,200 L230,252', { stroke: '#64748b', sw: 8, fill: 'none' }));
  out.push(arr(110, 252, 200, 256, '#ffffff', { sw: 2 }));
  out.push(t(160, 290, 'លូ / ប្រឡាយ', { size: 13.5, weight: 700 }));
  // retention lake
  out.push(path('M320,200 Q330,280 400,282 Q460,280 470,200 Z', { fill: '#60a5fa', stroke: '#1e40af', sw: 1.2 }));
  out.push(t(395, 232, 'បឹងស្ដុកទឹក', { size: 13.5, weight: 700, color: '#ffffff' }));
  out.push(t(395, 318, 'បឹងត្របែក បឹងសាឡាង', { size: 12, color: '#1e3a8a' }), t(395, 334, 'បឹងទំពុន…', { size: 12, color: '#1e3a8a' }));
  // dike + pump
  out.push(path('M470,200 L520,130 L560,130 L610,240 L610,340 L470,340 Z', { fill: '#a8a29e', stroke: '#57534e', sw: 1.5 }));
  out.push(t(540, 160, 'ទំនប់', { size: 13, weight: 700 }));
  out.push(rect(480, 96, 70, 40, { fill: '#fef3c7', stroke: C.amber, sw: 1.5, rx: 4 }), t(515, 121, 'ស្ថានីយបូម', { size: 11.5, weight: 700 }));
  out.push(path('M455,250 L470,250 L500,136', { stroke: '#1d4ed8', sw: 6, fill: 'none' }), path('M550,110 L640,110 L660,240', { stroke: '#1d4ed8', sw: 6, fill: 'none' }));
  out.push(arr(600, 104, 640, 104, '#1d4ed8', { sw: 2 }));
  // river
  out.push(path('M610,240 L760,240 L760,340 L610,340 Z', { fill: '#93c5fd', stroke: 'none' }), t(690, 280, 'ទន្លេ', { size: 15, weight: 700, color: '#1e3a8a' }));
  // steps
  const steps = ['ទឹកភ្លៀង + ទឹកស្អុយ', 'លូ / ប្រឡាយ', 'បឹងស្ដុក', 'ស្ថានីយបូម (9)', 'ទន្លេ'];
  steps.forEach((s, i) => {
    const x = 20 + i * 148;
    out.push(rect(x, 360, 128, 34, { fill: '#eff6ff', stroke: C.blue, sw: 1.2, rx: 8 }), t(x + 64, 382, s, { size: 12.5 }));
    if (i < 4) out.push(arr(x + 130, 377, x + 146, 377, C.blue, { sw: 1.8 }));
  });
  out.push(rect(20, 408, 720, 40, { fill: '#fef2f2', stroke: G.red, sw: 1.4, rx: 10, dash: '6 4' }));
  out.push(cross(44, 428, 7), t(60, 433, 'ចំណុចខ្សោយ៖ គ្មានរោងចក្រប្រព្រឹត្តកម្មទឹកកខ្វក់ មុនបង្ហូរចូលទន្លេ', { size: 13.5, anchor: 'start', weight: 700, color: '#991b1b' }));
  return svg(W, 464, out);
}

function landfill() {
  const out = [title(W, 'ទីលានចាក់សំរាមកណ្ដាលវាល ទល់នឹង ទីលានកប់សំរាមអនាម័យ')];
  const panel = (x0, head, color) => [rect(x0, 56, 360, 380, { fill: '#ffffff', stroke: color, sw: 1.8, rx: 12 }), t(x0 + 180, 84, head, { size: 15, weight: 700, color })];
  // left: open dump
  out.push(panel(10, 'ទីលានចាក់កណ្ដាលវាល', '#991b1b'));
  out.push(rect(12, 220, 356, 60, { fill: '#e7d3a8', stroke: 'none' }), rect(12, 280, 356, 30, { fill: '#93c5fd', stroke: 'none' }), t(190, 300, 'ទឹកក្រោមដី', { size: 12, color: '#1e3a8a' }));
  out.push(path('M60,220 Q110,120 190,130 Q270,120 320,220 Z', { fill: '#78716c', stroke: '#44403c', sw: 1.5 }));
  [[120, 180], [170, 160], [230, 170], [270, 195], [150, 205]].forEach(([x, y], i) => out.push(rect(x, y, 16, 10, { fill: ['#f87171', '#facc15', '#60a5fa', '#a3e635', '#f472b6'][i], stroke: 'none', rx: 2 })));
  out.push(path('M170,128 Q160,116 172,108 Q184,100 178,94', { stroke: '#9ca3af', sw: 5, fill: 'none' }), t(220, 116, 'ផ្សែង ក្លិន', { size: 12, anchor: 'start', color: C.mute }));
  [[90, 150], [290, 160], [250, 128]].forEach(([x, y]) => out.push(circle(x, y, 3, C.ink, 'none', 0), path(`M${x - 6},${y - 4} L${x},${y} L${x - 6},${y + 1}`, { stroke: C.ink, sw: 1 })));
  [130, 190, 250].forEach((x) => out.push(arr(x, 228, x, 296, '#7c2d12', { sw: 2.4, dash: '4 3' })));
  out.push(t(310, 262, 'ទឹកស្អុយជ្រាប', { size: 11.5, color: '#7c2d12', weight: 700 }));
  [['ក្លិន ផ្សែង សត្វល្អិត', 340], ['ទឹកក្រោមដីកខ្វក់', 368], ['ជំងឺដល់អ្នករស់នៅជិត', 396]].forEach(([s, y]) => out.push(cross(40, y - 4, 6), t(56, y, s, { size: 13, anchor: 'start' })));
  // right: sanitary landfill
  out.push(panel(390, 'ទីលានកប់សំរាមអនាម័យ', '#166534'));
  out.push(rect(392, 290, 356, 20, { fill: '#93c5fd', stroke: 'none' }), t(570, 305, 'ទឹកក្រោមដីស្អាត', { size: 11.5, color: '#1e3a8a' }));
  out.push(path('M410,130 L440,260 L700,260 L730,130', { fill: '#e7d3a8', stroke: 'none' }));
  out.push(path('M410,130 L440,260 L700,260 L730,130', { stroke: '#111827', sw: 5, fill: 'none' }));
  [[150, '#78716c'], [172, '#d6bc8a'], [190, '#78716c'], [212, '#d6bc8a'], [230, '#78716c']].forEach(([y, c]) => {
    const inset = ((y - 130) / 130) * 30;
    out.push(rect(414 + inset, y, 312 - inset * 2, y === 230 ? 26 : 18, { fill: c, stroke: 'none' }));
  });
  out.push(rect(414, 120, 312, 14, { fill: '#86efac', stroke: '#15803d', sw: 1 }));
  out.push(line(450, 252, 690, 252, { stroke: '#2563eb', sw: 4, dash: '8 3' }), arr(700, 252, 736, 268, '#2563eb', { sw: 2 }), rect(712, 270, 32, 18, { fill: '#bfdbfe', stroke: '#2563eb', sw: 1 }));
  out.push(line(600, 100, 600, 236, { stroke: '#475569', sw: 4 }), path('M592,100 L608,100', { stroke: '#475569', sw: 4 }), t(612, 100, 'បំពង់ឧស្ម័នមេតាន', { size: 11.5, anchor: 'start', color: '#475569' }));
  out.push(t(470, 116, 'គ្របដី + ស្មៅ', { size: 11.5, color: '#15803d' }));
  out.push(t(420, 278, 'ស្រទាប់ការពារបាត', { size: 11.5, anchor: 'start', weight: 700 }), t(706, 300, 'ប្រព្រឹត្តកម្ម', { size: 10.5, anchor: 'middle', color: '#1e40af' }));
  [['ស្រទាប់ការពារបាត', 340], ['បំពង់ប្រមូលទឹកស្អុយ', 368], ['គ្របដីប្រចាំថ្ងៃ ប្រមូលឧស្ម័ន', 396]].forEach(([s, y]) => out.push(tick(420, y - 4, 6), t(436, y, s, { size: 13, anchor: 'start' })));
  return svg(W, 452, out);
}

export const FIGS4 = {
  'chaktomuk-urban-pattern': chaktomukPattern,
  'khmer-capitals-map': capitalsMap,
  'phnom-penh-1908-zones': pp1908,
  'phnom-penh-population-timeline': ppPopulation,
  'land-policy-pillars': landPillars,
  'city-countryside-exchange': cityCountry,
  'province-types-map': provinceTypes,
  'border-crossings-map': borderCrossings,
  'cambodia-growth-poles': growthPoles,
  'urban-environment-problems': urbanProblems,
  'urban-noise-sources': noiseSources,
  'phnom-penh-drainage-system': drainage,
  'open-dump-vs-sanitary-landfill': landfill,
};
