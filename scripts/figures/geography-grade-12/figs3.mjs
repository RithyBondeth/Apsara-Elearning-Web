// Chapter 3 (Cambodia's economy: agriculture, industry, transport, trade, tourism, landmines) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, circle, label, geoLine, mapFrame, legend, title, arr, carr, block,
  hbars, vbars, keyCentered, pie, card, khView, khBase, town, KH, TONLE_SAP, iconFactory, iconPlane,
  iconAnchor, iconTemple, iconTree, iconWave, iconStar, iconSkull, iconHouse, iconPerson, cross, tick, num,
  ringCycle, valueKey,
} from './lib.mjs';

const W = 760;

const poly2d = (v, pts) =>
  pts.map(([lo, la], i) => {
    const [x, y] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join('') + 'Z';

/** Cambodia base map with a clip path so zones stay inside the border. */
function khMap(id, o = {}) {
  const v = khView(W, { x: 0, y: o.y ?? 44 });
  const H2 = Math.round(v.y + v.h) + (o.below ?? 10);
  const clip = `<clipPath id="${id}c"><path d="${poly2d(v, KH)}"/></clipPath>`;
  const zone = (pts, fill, extra = '') => `<path d="${poly2d(v, pts)}" fill="${fill}" stroke="none" clip-path="url(#${id}c)"${extra}/>`;
  const at = (lo, la) => v.p(lo, la);
  return { v, H2, clip, zone, at };
}

// ---------------------------------------------------------------------------
// 3.1 Agriculture

function agriGdp() {
  const rows = [
    [52.7, G.green, 'ដំណាំ (ស្រូវ និងដំណាំរួមផ្សំ)'],
    [25.0, C.blue, 'នេសាទ'],
    [15.5, G.orange, 'ចិញ្ចឹមសត្វ'],
    [6.8, G.brown, 'ព្រៃឈើ និងអាជីវកម្ម'],
  ];
  return svg(W, 380, [
    title(W, 'សមាសភាព GDP នៃវិស័យកសិកម្ម ឆ្នាំ 2008'),
    pie(220, 215, 140, rows.map(([value, color]) => ({ value, color, label: '', text: value >= 10 ? `${value}%` : '' })), { inside: true, insideMin: 0.1, size: 16 }),
    valueKey(420, 128, 315, rows),
    line(420, 280, 735, 280, { stroke: G.grid, sw: 1 }),
    tl(420, 310, ['កសិកម្មទាំងមូល = 34.4% នៃ GDP កម្ពុជា', 'ពលករ 72.3% ធ្វើការក្នុងវិស័យនេះ'], { size: 13.5, anchor: 'start', lh: 24 }),
  ]);
}

function riceZones() {
  const { v, H2, clip, zone, at } = khMap('rz');
  const RICE = '#86efac';
  const SEC = '#fde68a';
  return svg(W, H2, [
    title(W, 'តំបន់ដំណាំស្រូវ និងដំណាំសំខាន់ៗ'),
    mapFrame(v, [
      khBase(v, { fill: '#fdf6e3', lake: false }),
      clip,
      // rice ring around the Tonle Sap
      zone([[102.55, 13.95], [103.6, 13.85], [104.45, 13.35], [105.1, 12.75], [105.0, 12.05], [104.45, 12.0], [103.85, 12.3], [103.2, 12.55], [102.7, 12.95], [102.45, 13.5]], RICE),
      // Mekong–Bassac lowlands
      zone([[104.2, 11.95], [105.25, 12.15], [105.85, 11.9], [106.25, 11.4], [106.1, 10.85], [105.1, 10.8], [104.45, 10.7], [104.15, 11.05], [104.25, 11.5]], RICE),
      // secondary crops along the Mekong north of Kampong Cham
      zone([[105.3, 12.2], [105.75, 12.15], [106.25, 12.6], [106.25, 13.2], [105.85, 13.25], [105.7, 12.6]], SEC),
      geoLine(v, KH, { close: true, stroke: C.amber, sw: 1.8 }),
      geoLine(v, TONLE_SAP, { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
      ...['pp', 'btb', 'srp', 'kcm', 'tak', 'pvg', 'pst', 'kpt', 'kra'].map((k) => town(v, k, { square: k === 'pp', size: 12 })),
      (() => { const [x, y] = at(104.1, 10.75); return [iconStar(x, y, 7, '#7c2d12'), label(x + 12, y + 20, 'ម្រេចកំពត-កែប', { size: 12, weight: 700, color: '#7c2d12' })]; })(),
      (() => { const [x, y] = at(103.85, 12.85); return [iconWave(x - 12, y, 24, '#1e40af'), label(x, y - 10, 'ត្រីទន្លេសាប', { size: 12, weight: 700, color: '#1e40af' })]; })(),
      (() => { const [x, y] = at(102.75, 10.95); return [iconWave(x - 12, y, 24, '#1e40af'), label(x, y + 18, 'នេសាទសមុទ្រ', { size: 12, weight: 700, color: '#1e40af' })]; })(),
      (() => { const [x, y] = at(105.95, 12.85); return label(x + 40, y, 'ដំណាំរួមផ្សំ', { size: 12, weight: 700, color: '#92400e' }); })(),
    ], { id: 'rzm' }),
    legend(W - 230, H2 - 110, [[RICE, 'ស្រូវ (ជុំវិញបឹង និងវាលទំនាប)'], [SEC, 'ដំណាំរួមផ្សំតាមដងមេគង្គ'], [H.sea, 'បឹង និងទន្លេ']], { w: 220, size: 12.5 }),
  ]);
}

function rubberTapping() {
  const out = [title(W, 'ការប្រមូលជ័រកៅស៊ូ')];
  // trunk
  out.push(rect(110, 60, 90, 360, { fill: '#a16207', stroke: '#713f12', sw: 1.5, rx: 6 }));
  out.push(path('M110,70 Q80,40 60,60 M200,70 Q240,30 270,55', { stroke: '#166534', sw: 6, fill: 'none' }));
  // diagonal tapping cuts
  [150, 190, 230].forEach((y, i) => out.push(line(112, y, 198, y + 40, { stroke: i === 2 ? '#fefce8' : '#d6d3d1', sw: i === 2 ? 4 : 2 })));
  // latex flow and spout + cup
  out.push(path('M198,270 L198,300', { stroke: '#ffffff', sw: 4, fill: 'none' }));
  out.push(line(196, 300, 222, 306, { stroke: '#57534e', sw: 3 }));
  out.push(path('M214,318 L250,318 L246,350 L218,350 Z', { fill: '#f5f5f4', stroke: '#57534e', sw: 1.5 }));
  out.push(rect(219, 326, 26, 22, { fill: '#ffffff', stroke: 'none' }));
  out.push(t(232, 372, 'ពែង', { size: 12 }));
  out.push(t(155, 444, 'ដើមកៅស៊ូ (ក្រោយដាំ 6–7 ឆ្នាំ)', { size: 13, weight: 700 }));
  out.push(arr(270, 250, 214, 262, C.mute, { sw: 1.5 }), t(276, 246, 'ស្នាមចៀរទ្រេត', { size: 12.5, anchor: 'start' }));
  out.push(arr(270, 296, 226, 300, C.mute, { sw: 1.5 }), t(276, 292, 'ជ័រស (ឡាតិច) ហូរចុះ', { size: 12.5, anchor: 'start' }));
  // processing steps
  const steps = [
    ['1. ចៀរសំបកដើម', 'ព្រឹកព្រលឹម ជ័រហូរច្រើន'],
    ['2. ប្រមូលជ័រពីពែង', 'ជ័រស ដូចទឹកដោះគោ'],
    ['3. កកជ័រដោយអាស៊ីត', 'ក្នុងថាស ឬធុង'],
    ['4. សង្កត់ និងសម្ងួត', 'ជាសន្លឹក ឬជាដុំ'],
    ['5. នាំចេញ / លក់រោងចក្រ', 'ផលិតកង់ ស្បែកជើង…'],
  ];
  steps.forEach(([a, b], i) => {
    const y = 62 + i * 78;
    out.push(rect(470, y, 270, 58, { fill: i === 4 ? '#dcfce7' : '#ffffff', stroke: i === 4 ? G.green : C.line, sw: 1.4, rx: 10 }));
    out.push(t(605, y + 24, a, { size: 14, weight: 700 }), t(605, y + 45, b, { size: 12.5, color: C.mute }));
    if (i < 4) out.push(arr(605, y + 60, 605, y + 76, C.ink, { sw: 1.8 }));
  });
  return svg(W, 460, out);
}

function cropBars() {
  const FOOD = G.green;
  const IND = G.orange;
  const data = [
    ['ដំឡូងឈើ', 179.9, FOOD], ['ពោត', 163.1, FOOD], ['សណ្ដែកសៀង', 74.4, IND], ['បន្លែ', 47.8, FOOD], ['សណ្ដែកបាយ', 45.6, FOOD],
    ['ល្ង', 35.9, IND], ['សណ្ដែកដី', 18.2, IND], ['អំពៅ', 13.3, IND], ['ថ្នាំជក់', 9.4, IND], ['ដំឡូងជ្វា', 8.2, FOOD],
  ];
  const rows = data.map(([label, value, color]) => ({ label, value, color, text: num(value * 1000) }));
  return svg(W, 480, [
    title(W, 'ផ្ទៃដីដំណាំក្រៅពីស្រូវ ឆ្នាំ 2008 (ហិកតា)'),
    hbars({ x: 20, y: 62, w: 720, rows, max: 200, labelW: 120, rowH: 34, barH: 22, ticks: [0, 50, 100, 150, 200], size: 13.5 }),
    t(W / 2, 436, 'មាត្រដ្ឋាន៖ ពាន់ហិកតា', { size: 11.5, color: C.mute }),
    keyCentered(W, 462, [{ name: 'ដំណាំរួមផ្សំ (ចំណីអាហារ)', color: FOOD }, { name: 'ដំណាំឧស្សាហកម្ម', color: IND }]),
  ]);
}

function livestock() {
  const bars = [['គោ', 3.46, '#a16207'], ['ជ្រូក', 2.22, G.pink], ['ក្របី', 0.75, '#475569']];
  const X0 = 110;
  const base = 330;
  const Y = (v) => base - (v / 4) * 250;
  const out = [title(W, 'ចំនួនសត្វចិញ្ចឹមសំខាន់ៗ ឆ្នាំ 2008 (លានក្បាល)')];
  [0, 1, 2, 3, 4].forEach((v) => out.push(line(X0 - 10, Y(v), 500, Y(v), { stroke: G.grid, sw: 1 }), t(X0 - 18, Y(v) + 4, String(v), { size: 11, anchor: 'end', color: C.mute })));
  out.push(line(X0 - 10, base, 500, base, { stroke: C.line }));
  bars.forEach(([l, v, c], i) => {
    const x = 140 + i * 125;
    out.push(rect(x, Y(v), 80, base - Y(v), { fill: c, stroke: 'none', rx: 3 }), t(x + 40, Y(v) - 10, `${v} លាន`, { size: 15, weight: 700 }), t(x + 40, base + 24, l, { size: 15 }));
  });
  out.push(card(530, 80, 210, 250, 'ព័ត៌មានបន្ថែម', ['គោ៖ កើន 13% ធៀប 2004', 'ក្របី៖ ថយចុះ', 'ជ្រូក៖ ថយ 7.84% ធៀប 2007', '', 'សត្វស្លាប 16.9 លាន', '(ធំពេក មិនដាក់ក្នុង', 'មាត្រដ្ឋាននេះ)'], { headFill: '#fef3c7', bodySize: 13, lh: 26 }));
  out.push(t(W / 2, 400, 'គោ និងក្របីជាកម្លាំងអូសទាញ ជ្រូក និងសត្វស្លាបជាប្រភពប្រូតេអ៊ីន និងចំណូលគ្រួសារ', { size: 12.5, color: C.mute }));
  return svg(W, 420, out);
}

function floodPulse() {
  const panel = (x0, wet) => {
    const out = [];
    const cx = x0 + 160;
    out.push(rect(x0, 60, 350, 330, { fill: wet ? '#eff6ff' : '#fffbeb', stroke: wet ? C.blue : C.amber, sw: 1.6, rx: 14 }));
    out.push(t(cx + 15, 90, wet ? 'រដូវវស្សា (មិថុនា – តុលា)' : 'រដូវប្រាំង (វិច្ឆិកា – ឧសភា)', { size: 15, weight: 700, color: wet ? '#1e40af' : '#92400e' }));
    // flooded forest ring
    if (wet) for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      out.push(iconTree(cx + Math.cos(a) * 112, 190 + Math.sin(a) * 66, 0.8));
    }
    out.push(`<ellipse cx="${cx}" cy="190" rx="${wet ? 120 : 52}" ry="${wet ? 72 : 30}" fill="${wet ? 'rgba(96,165,250,0.75)' : '#93c5fd'}" stroke="${H.seaLine}" stroke-width="1.5"/>`);
    out.push(t(cx, 194, 'បឹងទន្លេសាប', { size: 13, weight: 700, color: '#1e3a8a' }));
    // Tonle Sap river down to the Mekong at Phnom Penh
    out.push(path(`M${cx + 40},${wet ? 250 : 215} Q${cx + 70},290 ${cx + 110},320`, { stroke: H.seaLine, sw: 5, fill: 'none' }));
    out.push(line(x0 + 310, 110, x0 + 310, 380, { stroke: H.seaLine, sw: 9 }));
    out.push(t(x0 + 296, 128, 'មេគង្គ', { size: 12.5, anchor: 'end', color: '#1e40af' }));
    out.push(circle(cx + 112, 322, 5, C.ink, '#ffffff', 1.2), t(cx + 104, 346, 'ភ្នំពេញ', { size: 12, anchor: 'end' }));
    if (wet) out.push(carr(cx + 140, 312, cx + 80, 300, cx + 46, 262, '#1d4ed8', { sw: 3 }));
    else out.push(carr(cx + 30, 228, cx + 66, 292, cx + 120, 318, '#b45309', { sw: 3 }));
    out.push(t(cx + 15, 372, wet ? 'ទឹកមេគង្គហូរបញ្ច្រាសចូលបឹង' : 'ទឹកហូរចេញពីបឹងទៅមេគង្គ', { size: 13, weight: 700 }));
    return out;
  };
  return svg(W, 480, [
    title(W, 'ចង្វាក់ទឹកជំនន់ទន្លេសាប'),
    panel(20, true),
    panel(390, false),
    t(195, 420, 'ផ្ទៃទឹកពង្រីក 4–5 ដង លិចព្រៃ', { size: 13, color: '#1e40af' }),
    t(195, 440, 'ត្រីចូលពងកូន និងស៊ីចំណីក្នុងព្រៃលិចទឹក', { size: 13, color: '#1e40af' }),
    t(565, 420, 'ផ្ទៃទឹកតូចវិញ ត្រីធំៗចេញពីបឹង', { size: 13, color: '#92400e' }),
    t(565, 440, '→ រដូវនេសាទដ៏សំខាន់', { size: 13, color: '#92400e' }),
  ]);
}

function deforestation() {
  const causes = ['កំណើនប្រជាជន', 'ប្រើអុស និងធ្យូង', 'ពង្រីកដីកសិកម្ម', 'កាប់ឈើខុសច្បាប់'];
  const effects = ['សំណឹកដី', 'ល្បាប់ចូលទន្លេ បឹងរាក់', 'ទឹកជំនន់ និងរាំងស្ងួត', 'បាត់ជម្រកសត្វព្រៃ', 'កម្ដៅកើនឡើង'];
  const out = [title(W, 'មូលហេតុ និងផលវិបាកនៃការបាត់បង់ព្រៃឈើ')];
  out.push(t(110, 70, 'មូលហេតុ', { size: 15, weight: 700, color: '#92400e' }), t(640, 70, 'ផលវិបាក', { size: 15, weight: 700, color: '#991b1b' }));
  causes.forEach((s, i) => {
    const y = 86 + i * 66;
    out.push(rect(20, y, 180, 48, { fill: '#fef3c7', stroke: C.amber, sw: 1.4, rx: 10 }), t(110, y + 29, s, { size: 13.5 }));
    out.push(arr(204, y + 24, 286, 214, C.amber, { sw: 1.6 }));
  });
  out.push(rect(290, 170, 180, 90, { fill: '#e7e5e4', stroke: '#57534e', sw: 2, rx: 14 }));
  out.push(iconTree(330, 214, 1.2, '#a8a29e'), t(395, 212, 'បាត់បង់', { size: 16, weight: 700 }), t(395, 236, 'ព្រៃឈើ', { size: 16, weight: 700 }));
  effects.forEach((s, i) => {
    const y = 80 + i * 56;
    out.push(rect(560, y, 180, 42, { fill: '#fee2e2', stroke: G.red, sw: 1.4, rx: 10 }), t(650, y + 26, s, { size: 13 }));
    out.push(arr(474, 214, 556, y + 21, G.red, { sw: 1.6 }));
  });
  out.push(arr(650, 362, 650, 384, C.ink, { sw: 2 }));
  out.push(rect(170, 388, 580, 48, { fill: '#7f1d1d', stroke: 'none', rx: 10 }), t(460, 418, 'ផលស្រូវ ផលត្រីថយ → ជីវភាពប្រជាជនជនបទកាន់តែលំបាក', { size: 14, weight: 700, color: '#ffffff' }));
  return svg(W, 456, out);
}

function cropsForestFish() {
  const N = { forest: [380, 110], crops: [170, 360], fish: [590, 360] };
  const node = ([x, y], name, fill, stroke, icon) => [circle(x, y, 58, fill, stroke, 2), icon, t(x, y + 32, name, { size: 15, weight: 700 })];
  const out = [title(W, 'ទំនាក់ទំនងរវាង ព្រៃឈើ ដំណាំ និងនេសាទ')];
  // positive (green) – outer arrows; negative (red) – inner arrows
  out.push(arr(330, 150, 210, 304, G.green, { sw: 2.4 }), arr(430, 150, 550, 304, G.green, { sw: 2.4 }));
  out.push(arr(232, 312, 340, 168, G.red, { sw: 2, dash: '6 4' }), arr(232, 352, 528, 352, G.red, { sw: 2, dash: '6 4' }));
  out.push(node(N.forest, 'ព្រៃឈើ', '#dcfce7', G.green, iconTree(380, 98, 1.3)));
  out.push(node(N.crops, 'ដំណាំ', '#fef9c3', C.amber, iconHouse(170, 348, 1.1, '#a16207')));
  out.push(node(N.fish, 'នេសាទ', '#dbeafe', C.blue, iconWave(578, 346, 24, C.blue)));
  out.push(tl(200, 200, ['ការពារប្រភពទឹក', 'ទប់សំណឹកដី'], { size: 13, anchor: 'end', color: '#166534', lh: 18 }));
  out.push(tl(560, 200, ['ព្រៃលិចទឹក', '= ជម្រកពងកូនត្រី'], { size: 13, anchor: 'start', color: '#166534', lh: 18 }));
  out.push(tl(330, 262, ['កាប់ព្រៃ', 'ពង្រីកដីដំណាំ'], { size: 13, anchor: 'start', color: '#991b1b', lh: 18 }));
  out.push(t(380, 342, 'ជី និងថ្នាំគីមីហូរចូលទឹក', { size: 13, color: '#991b1b' }));
  out.push(line(150, 448, 180, 448, { stroke: G.green, sw: 2.4 }), t(186, 452, 'ផលល្អ', { size: 12.5, anchor: 'start' }));
  out.push(line(260, 448, 290, 448, { stroke: G.red, sw: 2, dash: '6 4' }), t(296, 452, 'ផលអាក្រក់', { size: 12.5, anchor: 'start' }));
  out.push(t(560, 452, 'ការពារមួយ = ការពារទាំងបី', { size: 13, weight: 700 }));
  return svg(W, 470, out);
}

// ---------------------------------------------------------------------------
// 3.2 Industry

function gdpBySector() {
  const rows = [[41.8, C.blue, 'សេវាកម្ម'], [34.4, G.green, 'កសិកម្ម'], [23.8, G.orange, 'ឧស្សាហកម្ម']];
  return svg(W, 360, [
    title(W, 'GDP កម្ពុជាតាមវិស័យ ឆ្នាំ 2008'),
    pie(220, 205, 130, rows.map(([value, color]) => ({ value, color, label: '', text: `${value}%` })), { inner: 62, inside: true, insideMin: 0.05, size: 15 }),
    t(220, 202, 'GDP', { size: 16, weight: 700 }),
    t(220, 222, '2008', { size: 13, color: C.mute }),
    valueKey(430, 140, 300, rows),
    line(430, 245, 730, 245, { stroke: G.grid, sw: 1 }),
    tl(430, 275, ['ឧស្សាហកម្មភាគច្រើនជាកាត់ដេរ', 'សម្លៀកបំពាក់ (≈ 84% នៃតម្លៃ)'], { size: 13.5, anchor: 'start', lh: 24 }),
  ]);
}

function industryMap() {
  const { v, H2, at } = khMap('im', { below: 10 });
  const pin = (lo, la, name, lines_, o = {}) => {
    const [x, y] = at(lo, la);
    const { dx = 12, dy = 0, anchor = 'start', icon = iconFactory } = o;
    return [icon(x, y, 1, o.color ?? G.orange), label(x + dx, y + dy - 4, name, { size: 13, weight: 700, anchor }), lines_ ? label(x + dx, y + dy + 13, lines_, { size: 11.5, anchor, color: C.mute }) : ''];
  };
  const [px, py] = at(104.92, 11.56);
  return svg(W, H2, [
    title(W, 'ផែនទីឧស្សាហកម្មកម្ពុជា'),
    mapFrame(v, [
      khBase(v),
      circle(px.toFixed(1), py.toFixed(1), 30, 'rgba(234,88,12,0.25)', G.orange, 1.5),
      pin(104.92, 11.56, 'ភ្នំពេញ-កណ្ដាល', 'ប៉ូលឧស្សាហកម្មធំជាងគេ', { dx: -34, dy: 4, anchor: 'end' }),
      pin(104.18, 10.61, 'កំពត', 'ស៊ីម៉ងត៍ អំបិល ជីផូស្វាត', { dx: 12, dy: 6 }),
      pin(104.67, 12.25, 'កំពង់ឆ្នាំង', 'សិប្បកម្មឆ្នាំងដី', { dx: -12, anchor: 'end', color: G.brown }),
      pin(105.46, 11.99, 'កំពង់ចាម', 'រោងចក្រកៅស៊ូ', { dx: 12, dy: -10, color: G.green }),
      pin(103.52, 10.63, 'ព្រះសីហនុ', 'កំពង់ផែ អាហារកំប៉ុង', { dx: -12, dy: -14, anchor: 'end', icon: iconAnchor, color: C.blue }),
      (() => { const [x, y] = at(106.6, 13.55); return [rect(x - 9, y - 8, 18, 16, { fill: '#60a5fa', stroke: '#1e40af', sw: 1.2, rx: 2 }), line(x - 9, y, x + 9, y, { stroke: '#1e40af', sw: 1 }), label(x, y + 26, 'វារីអគ្គិសនី', { size: 12, weight: 700, color: '#1e40af' })]; })(),
    ], { id: 'imm' }),
    card(546, H2 - 152, 206, 142, 'ភ្នំពេញ-កណ្ដាល ផលិត៖', ['កាត់ដេរសម្លៀកបំពាក់', 'បារី ស្រាបៀរ ចំណីសត្វ', 'សំបកកង់ ក្ដារបន្ទះ', 'ម៉ាស៊ីនកិនស្រូវ ឱសថ'], { headFill: '#ffedd5', bodySize: 12.5, lh: 24, size: 13.5 }),
  ]);
}

function employmentSex() {
  const series = [
    { name: 'ប្រុស 1998', color: '#93c5fd' }, { name: 'ប្រុស 2008', color: G.male },
    { name: 'ស្រី 1998', color: '#f9a8d4' }, { name: 'ស្រី 2008', color: G.female },
  ];
  return svg(W, 440, [
    title(W, 'ភាគរយអ្នកធ្វើការតាមវិស័យ និងភេទ (1998 → 2008)'),
    vbars({
      x: 70, y: 66, w: 670, h: 260, max: 100, ticks: [0, 25, 50, 75, 100], unit: '%', barW: 34, gap: 5,
      groups: [
        { label: 'កសិកម្ម', values: [71.65, 69.37, 83.12, 75.11] },
        { label: 'ឧស្សាហកម្ម', values: [5.03, 8.06, 3.48, 9.0] },
        { label: 'សេវាកម្ម', values: [23.32, 22.57, 13.4, 15.89] },
      ],
      series, valueFmt: (v) => `${v}`, valueSize: 11, labelSize: 14,
    }),
    rect(318, 150, 200, 66, { fill: '#fdf2f8', stroke: G.female, sw: 1.4, rx: 8 }),
    tl(418, 174, ['ស្ត្រីក្នុងឧស្សាហកម្ម', '3.48% → 9.00% (លើសបុរស)'], { size: 12.5, lh: 20, weight: 700, color: '#9d174d' }),
    keyCentered(W, 410, series),
  ]);
}

function wastewater() {
  const steps = [
    ['រោងចក្រ', 'ទឹកកខ្វក់', '#e7e5e4', '#57534e'],
    ['អាងចម្រោះ', 'យកកាកធំចេញ', '#fde68a', C.amber],
    ['អាងតាំងកករ', 'ភក់លិចបាត', '#fed7aa', G.orange],
    ['អាងជីវសាស្ត្រ', 'បាក់តេរីបំបែក', '#bbf7d0', G.green],
    ['សម្លាប់មេរោគ', 'ក្លរ ឬ UV', '#bfdbfe', C.blue],
  ];
  const out = [title(W, 'ប្រព័ន្ធសម្អាតទឹកកខ្វក់រោងចក្រ')];
  steps.forEach(([a, b, f, s], i) => {
    const x = 20 + i * 148;
    if (i === 0) {
      out.push(iconFactory(x + 60, 112, 2.2, '#57534e'));
    } else {
      // tank with water level
      out.push(path(`M${x},90 L${x},170 L${x + 120},170 L${x + 120},90`, { stroke: s, sw: 2.5, fill: 'none' }));
      out.push(rect(x + 2, 110, 116, 58, { fill: f, stroke: 'none' }));
      if (i === 2) out.push(rect(x + 2, 150, 116, 18, { fill: '#b08455', stroke: 'none' }));
      if (i === 3) [20, 45, 70, 95].forEach((dx) => out.push(circle(x + dx, 132, 4, '#ffffff', G.green, 1.2)));
    }
    out.push(t(x + 60, 198, a, { size: 14, weight: 700 }), t(x + 60, 218, b, { size: 12, color: C.mute }));
    if (i < 4) out.push(block(x + 124, 130, x + 146, 130, 16, '#94a3b8'));
  });
  out.push(path('M660,244 Q705,254 756,244 L756,266 Q705,276 660,266 Z', { fill: '#60a5fa', stroke: 'none' }), t(710, 284, 'ទន្លេ', { size: 13, weight: 700, color: '#1e40af' }));
  out.push(path('M732,160 L746,160 L746,226', { stroke: '#64748b', sw: 5, fill: 'none' }), arr(746, 222, 746, 240, C.blue, { sw: 2 }));
  // what happens without treatment
  out.push(rect(20, 302, 720, 110, { fill: '#fef2f2', stroke: G.red, sw: 1.4, rx: 12, dash: '6 4' }));
  out.push(t(380, 330, 'បើគ្មានប្រព័ន្ធនេះ — ទឹកពុលហូរចូលទន្លេផ្ទាល់', { size: 15, weight: 700, color: '#991b1b' }));
  [['ត្រីងាប់', 150], ['ទឹកផឹក និងងូតមិនស្អាត', 380], ['ជំងឺស្បែក និងពោះវៀន', 610]].forEach(([s, x]) => out.push(cross(x - 70, 372, 7), t(x - 54, 377, s, { size: 13.5, anchor: 'start' })));
  return svg(W, 430, out);
}

// ---------------------------------------------------------------------------
// 3.3 Transport

export const ROADS = {
  1: [[104.92, 11.56], [105.15, 11.5], [105.32, 11.47], [105.6, 11.2], [105.8, 11.09], [106.12, 11.07]],
  2: [[104.92, 11.56], [104.85, 11.25], [104.78, 10.99], [104.9, 10.65], [104.97, 10.43]],
  3: [[104.92, 11.56], [104.68, 11.3], [104.5, 11.05], [104.3, 10.8], [104.18, 10.61]],
  4: [[104.92, 11.56], [104.52, 11.45], [104.1, 11.15], [103.8, 10.85], [103.52, 10.63]],
  5: [[104.92, 11.56], [104.8, 11.95], [104.67, 12.25], [104.2, 12.42], [103.92, 12.54], [103.2, 13.1], [102.97, 13.59], [102.56, 13.66]],
  6: [[104.92, 11.56], [105.07, 12.0], [104.89, 12.71], [104.3, 13.2], [103.86, 13.36], [103.3, 13.5], [102.97, 13.59]],
  7: [[105.07, 12.0], [105.46, 11.99], [105.9, 12.1], [106.02, 12.49], [106.0, 13.0], [105.97, 13.52], [105.9, 13.95]],
};
const RAIL_N = [[104.92, 11.6], [104.75, 11.98], [104.6, 12.3], [104.2, 12.47], [103.92, 12.6], [103.2, 13.15], [102.97, 13.64], [102.56, 13.7]];
const RAIL_S = [[104.9, 11.52], [104.7, 11.15], [104.72, 10.98], [104.4, 10.75], [104.18, 10.66], [103.85, 10.75], [103.52, 10.68]];

function shield(x, y, n) {
  return [rect(x - 10, y - 10, 20, 20, { fill: '#ffffff', stroke: G.red, sw: 1.6, rx: 4 }), t(x, y + 5, String(n), { size: 12.5, weight: 700, color: '#991b1b' })];
}

function transportMap() {
  const { v, H2, at } = khMap('tm', { below: 46 });
  const sh = { 1: [105.6, 11.2], 2: [104.85, 10.75], 3: [104.4, 10.95], 4: [103.95, 11.0], 5: [103.55, 12.83], 6: [104.6, 12.98], 7: [106.02, 13.15] };
  return svg(W, H2, [
    title(W, 'បណ្ដាញគមនាគមន៍កម្ពុជា'),
    mapFrame(v, [
      khBase(v),
      Object.values(ROADS).map((r) => geoLine(v, r, { stroke: G.red, sw: 3.2 })),
      [RAIL_N, RAIL_S].map((r) => [geoLine(v, r, { stroke: '#1f2937', sw: 3.5 }), geoLine(v, r, { stroke: '#ffffff', sw: 1.6, dash: '6 6' })]),
      Object.entries(sh).map(([n, [lo, la]]) => { const [x, y] = at(lo, la); return shield(x, y, n); }),
      ...['btb', 'srp', 'kcm', 'kra', 'stt', 'tak', 'kpt', 'svr', 'kth', 'pst', 'bmc'].map((k) => town(v, k, { size: 11.5, dy: k === 'bmc' ? -8 : 4 })),
      town(v, 'pp', { square: true, weight: 700, dx: 9 }),
      (() => { const [x, y] = at(102.56, 13.68); return label(x + 4, y - 12, 'ប៉ោយប៉ែត', { size: 11.5 }); })(),
      (() => { const [x, y] = at(104.92, 11.56); return iconPlane(x + 14, y + 16, 0.9); })(),
      (() => { const [x, y] = at(103.86, 13.36); return iconPlane(x + 4, y - 18, 0.9); })(),
      (() => { const [x, y] = at(103.52, 10.63); return [iconPlane(x + 18, y - 14, 0.9), iconAnchor(x - 14, y + 8, 1), label(x + 2, y + 30, 'ព្រះសីហនុ', { size: 12, anchor: 'start', weight: 700 })]; })(),
    ], { id: 'tmm' }),
    line(60, H2 - 22, 96, H2 - 22, { stroke: G.red, sw: 3.2 }), t(104, H2 - 18, 'ផ្លូវជាតិលេខមួយខ្ទង់', { size: 12.5, anchor: 'start' }),
    line(270, H2 - 22, 306, H2 - 22, { stroke: '#1f2937', sw: 3.5 }), line(270, H2 - 22, 306, H2 - 22, { stroke: '#ffffff', sw: 1.6, dash: '6 6' }), t(314, H2 - 18, 'ផ្លូវដែក', { size: 12.5, anchor: 'start' }),
    iconPlane(410, H2 - 22, 0.9), t(426, H2 - 18, 'អាកាសយានដ្ឋានអន្តរជាតិ', { size: 12.5, anchor: 'start' }),
    iconAnchor(600, H2 - 22, 1), t(616, H2 - 18, 'កំពង់ផែសមុទ្រ', { size: 12.5, anchor: 'start' }),
  ]);
}

function railVsRoad() {
  const rows = [
    ['បរិមាណដឹកក្នុងមួយដង', 'ច្រើន (ស្មើឡានរាប់សិបគ្រឿង)', true, 'តិច', false],
    ['ប្រេងក្នុងមួយតោន-km', 'តិច', true, 'ច្រើន', false],
    ['ការខូចខាតផ្លូវ', 'តិច', true, 'ខូចលឿន (ឡានធ្ងន់)', false],
    ['សុវត្ថិភាព', 'ខ្ពស់', true, 'គ្រោះថ្នាក់ច្រើន', false],
    ['វិនិយោគដំបូង', 'ធំណាស់', false, 'តិចជាង', true],
    ['ពីទ្វារដល់ទ្វារ', 'មិនបាន (ត្រូវផ្ទេរ)', false, 'បាន', true],
  ];
  const out = [title(W, 'ផ្លូវដែក ទល់នឹង ផ្លូវថ្នល់ (ដឹកទំនិញធ្ងន់ ចម្ងាយឆ្ងាយ)')];
  out.push(rect(240, 58, 250, 40, { fill: '#e2e8f0', stroke: 'none', rx: 8 }), t(365, 84, 'ផ្លូវដែក', { size: 15, weight: 700 }));
  out.push(rect(500, 58, 240, 40, { fill: '#fee2e2', stroke: 'none', rx: 8 }), t(620, 84, 'ផ្លូវថ្នល់', { size: 15, weight: 700 }));
  rows.forEach(([k, a, aok, b, bok], i) => {
    const y = 106 + i * 50;
    if (i % 2 === 0) out.push(rect(20, y, 720, 46, { fill: '#f8fafc', stroke: 'none' }));
    out.push(t(30, y + 28, k, { size: 13.5, anchor: 'start', weight: 700 }));
    out.push((aok ? tick : cross)(258, y + 23, 7), t(274, y + 28, a, { size: 13, anchor: 'start' }));
    out.push((bok ? tick : cross)(518, y + 23, 7), t(534, y + 28, b, { size: 13, anchor: 'start' }));
  });
  out.push(t(W / 2, 430, 'សេចក្ដីសន្និដ្ឋាន៖ ផ្លូវដែក + ផ្លូវថ្នល់ បំពេញគ្នា — រថភ្លើងដឹកឆ្ងាយ ឡានដឹកបន្តដល់ទ្វារ', { size: 13.5, color: '#166534', weight: 700 }));
  return svg(W, 450, out);
}

function portsCompare() {
  const v = khView(440, { x: 10, y: 50, lon: [102.3, 107.0], lat: [9.4, 12.6] });
  const H2 = Math.max(Math.round(v.y + v.h) + 40, 440);
  const MEKONG_VN = [[104.93, 11.57], [105.08, 11.4], [105.25, 11.25], [105.15, 10.95], [105.4, 10.65], [105.8, 10.35], [106.3, 10.05], [106.75, 9.8]];
  const p = (lo, la) => v.p(lo, la);
  const [ppx, ppy] = p(104.92, 11.56);
  const [shx, shy] = p(103.52, 10.63);
  const [sx2, sy2] = p(103.0, 10.0);
  return svg(W, H2, [
    title(W, 'កំពង់ផែសំខាន់ពីររបស់កម្ពុជា'),
    mapFrame(v, [
      khBase(v, { neighbours: false }),
      geoLine(v, MEKONG_VN, { stroke: H.seaLine, sw: 3 }),
      geoLine(v, MEKONG_VN.slice(1), { stroke: C.violet, sw: 2.4, dash: '7 5' }),
      iconAnchor(ppx - 14, ppy - 4, 1, C.violet), label(ppx - 26, ppy - 2, 'ភ្នំពេញ', { size: 13, weight: 700, anchor: 'end' }),
      iconAnchor(shx + 10, shy - 8, 1.1, C.blue), label(shx + 24, shy - 4, 'ព្រះសីហនុ', { size: 13, weight: 700, anchor: 'start' }),
      arr(shx - 6, shy + 6, sx2, sy2, C.blue, { sw: 2.6 }),
      (() => { const [x, y] = p(106.2, 10.6); return label(x, y, 'វៀតណាម', { size: 13, color: C.mute }); })(),
      (() => { const [x, y] = p(106.5, 9.65); return label(x - 30, y, 'ចេញសមុទ្រ', { size: 11.5, color: C.violet }); })(),
      (() => { const [x, y] = p(102.8, 9.75); return label(x, y, 'ឈូងសមុទ្រថៃ', { size: 12, italic: true, color: C.blue }); })(),
    ], { id: 'pcm' }),
    card(470, 56, 280, 170, 'ភ្នំពេញ (កំពង់ផែទន្លេ)', ['នាវាតូច-មធ្យម', 'ចេញសមុទ្រតាមមេគង្គកាត់វៀតណាម', 'ពឹងលើកម្រិតទឹកទន្លេ', 'ជិតរោងចក្រ និងទីផ្សារ'], { headFill: '#ede9fe', headColor: '#5b21b6', stroke: C.violet, bodySize: 13, lh: 26, size: 14 }),
    card(470, 244, 280, 170, 'ព្រះសីហនុ (សមុទ្រជ្រៅ)', ['នាវាធំ ចេញចូលដោយផ្ទាល់', 'ពីឈូងសមុទ្រថៃ', 'ភ្ជាប់ផ្លូវជាតិលេខ 4', 'និងផ្លូវដែកខ្សែត្បូង'], { headFill: '#dbeafe', headColor: '#1e40af', stroke: C.blue, bodySize: 13, lh: 26, size: 14 }),
  ]);
}

function modesCompare() {
  const modes = [['ផ្លូវថ្នល់', '#dc2626'], ['ផ្លូវដែក', '#334155'], ['ផ្លូវទឹក', '#2563eb'], ['ផ្លូវអាកាស', '#7c3aed']];
  const rows = [
    ['ល្បឿន', [3, 2, 1, 4]],
    ['តម្លៃថោក', [2, 3, 4, 1]],
    ['បរិមាណដឹក', [2, 3, 4, 1]],
    ['ការបត់បែន', [4, 1, 1, 2]],
  ];
  const best = ['ចម្ងាយខ្លី-មធ្យម ពីទ្វារដល់ទ្វារ', 'ទំនិញធ្ងន់ ចម្ងាយឆ្ងាយ', 'ទំនិញធ្ងន់ច្រើន មិនប្រញាប់', 'អ្នកដំណើរ ទំនិញស្រាលតម្លៃខ្ពស់'];
  const X = (j) => 220 + j * 135;
  const out = [title(W, 'ប្រៀបធៀបមធ្យោបាយដឹកជញ្ជូនទាំងបួន')];
  modes.forEach(([m, c], j) => out.push(rect(X(j) - 62, 56, 124, 38, { fill: c, stroke: 'none', rx: 8 }), t(X(j), 81, m, { size: 14, weight: 700, color: '#ffffff' })));
  rows.forEach(([k, vals], i) => {
    const y = 104 + i * 52;
    if (i % 2 === 0) out.push(rect(20, y, 720, 48, { fill: '#f8fafc', stroke: 'none' }));
    out.push(t(30, y + 30, k, { size: 14, weight: 700, anchor: 'start' }));
    vals.forEach((n, j) => {
      for (let d = 0; d < 4; d++) out.push(circle(X(j) - 33 + d * 22, y + 24, 7.5, d < n ? modes[j][1] : '#e5e7eb', 'none', 0));
    });
  });
  out.push(t(30, 340, 'សមស្របនឹង', { size: 14, weight: 700, anchor: 'start' }));
  best.forEach((s, j) => {
    const words = s.split(' ');
    const half = Math.ceil(words.length / 2);
    out.push(tl(X(j), 330, [words.slice(0, half).join(' '), words.slice(half).join(' ')], { size: 12.5, lh: 20 }));
  });
  out.push(t(W / 2, 400, '● ច្រើន = ល្អជាងគេក្នុងលក្ខណៈនោះ (ប្រៀបធៀបប្រហាក់ប្រហែល)', { size: 12, color: C.mute }));
  return svg(W, 418, out);
}

// ---------------------------------------------------------------------------
// 3.4 Trade

function exportMarkets() {
  const data = [['សហរដ្ឋអាមេរិក', 1518.7, G.red], ['សហគមន៍អឺរ៉ុប', 655.5, C.blue], ['កាណាដា', 198.0, '#f97316'], ['អាស៊ី-អូសេអានី', 131.7, G.teal], ['អាមេរិកផ្សេងៗ', 34.6, '#94a3b8'], ['វៀតណាម', 23.0, '#94a3b8'], ['អាហ្វ្រិក', 4.1, '#94a3b8']];
  const rows = data.map(([label, value, color]) => ({ label, value, color, text: num(value, 1), bold: value > 1000 }));
  return svg(W, 372, [
    title(W, 'ការនាំចេញរបស់កម្ពុជាតាមទីផ្សារ ឆ្នាំ 2009 (លានដុល្លារ)'),
    hbars({ x: 20, y: 64, w: 720, rows, max: 1600, labelW: 140, rowH: 36, barH: 24, ticks: [0, 400, 800, 1200, 1600], size: 13.5 }),
    t(W / 2, 354, 'អាមេរិក ≈ 59% នៃការនាំចេញសរុប — ភាគច្រើនជាសម្លៀកបំពាក់', { size: 13, color: '#991b1b', weight: 700 }),
  ]);
}

function importExportFlow() {
  const out = [title(W, 'លំហូរពាណិជ្ជកម្មរបស់កម្ពុជា')];
  out.push(card(20, 70, 220, 260, 'នាំចូល', ['ក្រណាត់ អំបោះ', 'វត្ថុធាតុដើមកាត់ដេរ', 'ប្រេងឥន្ធនៈ', 'យានយន្ត ម៉ាស៊ីន', 'សម្ភារៈសំណង់', 'គ្រឿងឧបភោគ'], { headFill: '#fee2e2', headColor: '#991b1b', stroke: G.red, bodySize: 13.5, lh: 30 }));
  out.push(t(130, 356, 'ពី៖ ថៃ វៀតណាម ចិន', { size: 13, weight: 700 }), t(130, 376, 'សិង្ហបុរី ហុងកុង តៃវ៉ាន់…', { size: 13, weight: 700 }));
  out.push(block(246, 200, 296, 200, 34, '#fca5a5'));
  out.push(rect(300, 120, 160, 160, { fill: '#fef3c7', stroke: C.amber, sw: 2, rx: 80 }));
  out.push(t(380, 186, 'កម្ពុជា', { size: 18, weight: 700 }), t(380, 212, 'រោងចក្រកាត់ដេរ', { size: 12.5 }), t(380, 232, 'ផលិត កែច្នៃ', { size: 12.5 }));
  out.push(block(464, 200, 514, 200, 34, '#86efac'));
  out.push(card(520, 70, 220, 260, 'នាំចេញ', ['សម្លៀកបំពាក់ (ភាគច្រើន)', 'ស្បែកជើង', 'កៅស៊ូ', 'អង្ករ ដំឡូងមី', 'ត្រី ឈើកែច្នៃ'], { headFill: '#dcfce7', headColor: '#166534', stroke: G.green, bodySize: 13.5, lh: 30 }));
  out.push(t(630, 356, 'ទៅ៖ អាមេរិក អឺរ៉ុប', { size: 13, weight: 700 }), t(630, 376, 'កាណាដា ជប៉ុន…', { size: 13, weight: 700 }));
  out.push(t(W / 2, 420, 'កម្ពុជានាំចូលវត្ថុធាតុដើមពីអាស៊ី ដេរជាផលិតផលសម្រេច រួចនាំចេញទៅប្រទេសអភិវឌ្ឍន៍', { size: 13, color: C.mute }));
  return svg(W, 440, out);
}

function tradeBalance() {
  const base = 330;
  const Y = (v) => base - (v / 5000) * 260;
  const X0 = 100;
  const out = [title(W, 'ការនាំចេញ ការនាំចូល និងឱនភាពពាណិជ្ជកម្ម (លានដុល្លារ)')];
  [0, 1000, 2000, 3000, 4000, 5000].forEach((v) => out.push(line(X0 - 10, Y(v), 640, Y(v), { stroke: G.grid, sw: 1 }), t(X0 - 18, Y(v) + 4, num(v), { size: 11, anchor: 'end', color: C.mute })));
  out.push(line(X0 - 10, base, 640, base, { stroke: C.line }));
  [['2008', 3356, 4422, 1066], ['2009', 2791, 3740, 949]].forEach(([yr, ex, im, def], i) => {
    const x = 150 + i * 260;
    out.push(rect(x, Y(ex), 80, base - Y(ex), { fill: G.green, stroke: 'none', rx: 3 }), t(x + 40, Y(ex) - 8, num(ex), { size: 13, weight: 700 }));
    out.push(rect(x + 90, Y(im), 80, base - Y(im), { fill: G.red, stroke: 'none', rx: 3 }), t(x + 130, Y(im) - 8, num(im), { size: 13, weight: 700 }));
    out.push(line(x, Y(ex), x + 180, Y(ex), { stroke: C.ink, sw: 1, dash: '4 3' }));
    out.push(path(`M${x + 182},${Y(im)} L${x + 190},${Y(im)} L${x + 190},${Y(ex)} L${x + 182},${Y(ex)}`, { stroke: '#991b1b', sw: 2, fill: 'none' }));
    out.push(t(x + 196, (Y(im) + Y(ex)) / 2 - 4, 'ឱនភាព', { size: 12.5, anchor: 'start', color: '#991b1b', weight: 700 }), t(x + 196, (Y(im) + Y(ex)) / 2 + 14, `−${num(def)}`, { size: 13, anchor: 'start', color: '#991b1b', weight: 700 }));
    out.push(t(x + 85, base + 24, yr, { size: 15, weight: 700 }));
  });
  out.push(keyCentered(W, 392, [{ name: 'នាំចេញ', color: G.green }, { name: 'នាំចូល', color: G.red }]));
  return svg(W, 410, out);
}

// ---------------------------------------------------------------------------
// 3.5 Tourism

function arrivalsMode() {
  const rows = [[58.31, C.blue, 'ផ្លូវអាកាស'], [32.47, G.orange, 'ផ្លូវគោក'], [5.84, '#a855f7', 'ទេសចរវិលត្រឡប់ក្នុងថ្ងៃ'], [3.38, G.teal, 'ផ្លូវទឹក']];
  return svg(W, 370, [
    title(W, 'ទេសចរអន្តរជាតិ ឆ្នាំ 2008 តាមមធ្យោបាយធ្វើដំណើរ'),
    pie(220, 210, 135, rows.map(([value, color]) => ({ value, color, label: '', text: value > 10 ? `${value}%` : '' })), { inside: true, insideMin: 0.1, size: 15 }),
    valueKey(420, 130, 315, rows),
    line(420, 270, 735, 270, { stroke: G.grid, sw: 1 }),
    tl(420, 298, ['យន្តហោះចុះនៅភ្នំពេញ និងសៀមរាប', 'ផ្លូវគោកភាគច្រើនមកពីថៃ និងវៀតណាម'], { size: 13, anchor: 'start', lh: 24 }),
  ]);
}

function top10Markets() {
  const data = [['កូរ៉េខាងត្បូង', 266525, -19.2], ['វៀតណាម', 209516, 67], ['ជប៉ុន', 163806, 1.1], ['សហរដ្ឋអាមេរិក', 145079, 5.5], ['ចិន', 129626, 9.5], ['ថៃ', 109020, 7.3], ['ចក្រភពអង់គ្លេស', 98093, 8.8], ['បារាំង', 97517, 15.9], ['អូស្ត្រាលី', 84957, 18.6], ['តៃវ៉ាន់', 83000, -29.8]];
  const rows = data.map(([label, value, g]) => ({ label, value: value / 1000, color: g < 0 ? '#f87171' : '#4ade80', text: `${num(value)} (${g > 0 ? '+' : '−'}${Math.abs(g)}%)`, bold: Math.abs(g) > 50 }));
  return svg(W, 480, [
    title(W, 'ទីផ្សារទេសចរណ៍ 10 ធំ ឆ្នាំ 2008 (ចំនួនភ្ញៀវ និងកំណើនធៀប 2007)'),
    hbars({ x: 20, y: 62, w: 720, rows, max: 300, labelW: 140, rowH: 34, barH: 22, ticks: [0, 100, 200, 300], size: 13.5, valueSize: 12.5 }),
    t(W / 2, 436, 'មាត្រដ្ឋាន៖ ពាន់នាក់', { size: 11.5, color: C.mute }),
    keyCentered(W, 462, [{ name: 'កើនឡើង', color: '#4ade80' }, { name: 'ធ្លាក់ចុះ', color: '#f87171' }]),
  ]);
}

function valueChain() {
  const tier1 = ['សណ្ឋាគារ ផ្ទះសំណាក់', 'ភោជនីយដ្ឋាន', 'ភ្នាក់ងារទេសចរណ៍', 'មគ្គុទ្ទេសក៍', 'អ្នកបើកបរ ដឹកជញ្ជូន', 'សិប្បករ អ្នកលក់វត្ថុអនុស្សាវរីយ៍'];
  const tier2 = [['កសិករ', 'បន្លែ ផ្លែឈើ សាច់ ពង'], ['អ្នកនេសាទ', 'ត្រី បង្កង'], ['កម្មករ សំណង់', 'ការងារ ប្រាក់ខែ']];
  const out = [title(W, 'ខ្សែច្រវាក់តម្លៃទេសចរណ៍៖ ប្រាក់ហូរទៅណា?')];
  out.push(rect(20, 190, 130, 90, { fill: '#fef3c7', stroke: C.amber, sw: 2, rx: 14 }), iconPerson(85, 215, 1.1), t(85, 256, 'ទេសចរ', { size: 15, weight: 700 }), t(85, 274, 'ចំណាយប្រាក់', { size: 12 }));
  tier1.forEach((s, i) => {
    const y = 62 + i * 60;
    out.push(rect(250, y, 220, 44, { fill: '#dbeafe', stroke: C.blue, sw: 1.4, rx: 10 }), t(360, y + 27, s, { size: 13 }));
    out.push(arr(154, 235, 246, y + 22, C.amber, { sw: 1.5 }));
  });
  tier2.forEach(([a, b], i) => {
    const y = 110 + i * 100;
    out.push(rect(560, y, 180, 64, { fill: '#dcfce7', stroke: G.green, sw: 1.4, rx: 10 }), t(650, y + 27, a, { size: 14, weight: 700 }), t(650, y + 48, b, { size: 12 }));
  });
  out.push(arr(474, 84, 556, 136, G.green, { sw: 1.5 }), arr(474, 144, 556, 146, G.green, { sw: 1.5 }), arr(474, 144, 556, 236, G.green, { sw: 1.5 }), arr(474, 84, 556, 334, G.green, { sw: 1.5 }));
  out.push(t(360, 440, 'អាជីវកម្មផ្ទាល់', { size: 13, weight: 700, color: '#1e40af' }), t(650, 440, 'អ្នកផ្គត់ផ្គង់ (ប្រយោល)', { size: 13, weight: 700, color: '#166534' }));
  out.push(t(W / 2, 466, 'ទិញផលិតផលក្នុងស្រុក = ប្រាក់ទេសចរណ៍នៅក្នុងប្រទេសច្រើនជាង', { size: 12.5, color: C.mute }));
  return svg(W, 482, out);
}

function tourismMap() {
  const { v, H2, at } = khMap('tr', { below: 10 });
  const place = (lo, la, name, icon, o = {}) => {
    const [x, y] = at(lo, la);
    const { dx = 12, dy = 4, anchor = 'start' } = o;
    return [icon(x, y), label(x + dx, y + dy, name, { size: 12, anchor, weight: 700 })];
  };
  const temple = (x, y) => iconTemple(x, y, 0.9);
  const park = (x, y) => iconTree(x, y, 0.9);
  const beach = (x, y) => iconWave(x - 11, y, 22, C.blue);
  const eco = (x, y) => iconStar(x, y, 7, G.teal);
  return svg(W, H2, [
    title(W, 'ផែនទីទេសចរណ៍កម្ពុជា'),
    mapFrame(v, [
      khBase(v),
      place(103.86, 13.43, 'អង្គរ', temple, { dy: -4 }),
      place(104.68, 14.39, 'ព្រះវិហារ', temple),
      place(104.54, 13.78, 'កោះកេរ', temple),
      place(105.04, 12.87, 'សំបូរព្រៃគុក', temple),
      place(103.1, 14.07, 'បន្ទាយឆ្មារ', temple, { dx: -12, anchor: 'end' }),
      place(104.92, 11.56, 'ភ្នំពេញ (វាំង សារមន្ទីរ)', temple, { dy: 18 }),
      place(104.05, 10.68, 'បូកគោ', park, { dx: -12, anchor: 'end', dy: -6 }),
      place(104.07, 11.33, 'គិរីរម្យ', park, { dx: -12, anchor: 'end' }),
      place(103.2, 11.6, 'ជួរភ្នំក្រវាញ', park, { dx: -12, anchor: 'end' }),
      place(107.0, 14.2, 'វីរជ័យ', park, { dx: -12, anchor: 'end' }),
      place(103.5, 10.58, 'ព្រះសីហនុ', beach, { dx: -14, anchor: 'end', dy: 12 }),
      place(103.25, 10.75, 'កោះរ៉ុង', beach, { dx: -14, anchor: 'end' }),
      place(104.32, 10.48, 'កែប', beach, { dy: 14 }),
      place(106.02, 12.6, 'ផ្សោតក្រចេះ', eco),
      place(107.0, 13.72, 'បឹងយក្សឡោម', eco, { dy: 16 }),
      place(107.4, 12.4, 'ទឹកធ្លាក់ប៊ូស្រា', eco, { dx: -12, anchor: 'end', dy: 16 }),
      (() => { const [x, y] = at(104.0, 12.95); return label(x, y, 'ទន្លេសាប (ភូមិបណ្ដែតទឹក)', { size: 11, color: '#1e40af' }); })(),
    ], { id: 'trm' }),
    rect(W - 200, H2 - 136, 190, 124, { fill: '#ffffff', stroke: C.line, sw: 1, rx: 8 }),
    temple(W - 180, H2 - 108), t(W - 160, H2 - 104, 'ប្រាសាទ វប្បធម៌', { size: 12.5, anchor: 'start' }),
    park(W - 180, H2 - 80), t(W - 160, H2 - 76, 'ឧទ្យានជាតិ ព្រៃភ្នំ', { size: 12.5, anchor: 'start' }),
    beach(W - 180, H2 - 52), t(W - 160, H2 - 48, 'ឆ្នេរ កោះ', { size: 12.5, anchor: 'start' }),
    eco(W - 180, H2 - 26), t(W - 160, H2 - 22, 'អេកូទេសចរណ៍', { size: 12.5, anchor: 'start' }),
  ]);
}

function resourcesTree() {
  const branches = [
    ['ធម្មជាតិ', '#dcfce7', G.green, ['ឧទ្យានជាតិ ដែនជម្រក', 'ឆ្នេរ និងកោះ', 'ភ្នំ ទឹកធ្លាក់', 'ផ្សោតទឹកសាប', 'បឹងទន្លេសាប']],
    ['ប្រវត្តិសាស្ត្រ-វប្បធម៌', '#fee2e2', G.red, ['ប្រាសាទបុរាណ', 'សារមន្ទីរ វិមាន', 'វត្តអារាម', 'ពិធីបុណ្យប្រពៃណី', 'របាំ សិល្បៈ សិប្បកម្ម']],
    ['ផលិតផលថ្មី', '#e0e7ff', C.blue, ['ព្រឹត្តិការណ៍ សន្និសីទ', 'កីឡា (រត់ម៉ារ៉ាតុង…)', 'អេកូទេសចរណ៍សហគមន៍', 'ទេសចរណ៍កសិកម្ម']],
  ];
  const out = [title(W, 'ចំណាត់ថ្នាក់ភោគទ្រព្យទេសចរណ៍')];
  out.push(rect(260, 56, 240, 48, { fill: '#fef3c7', stroke: C.amber, sw: 2, rx: 12 }), t(380, 86, 'ភោគទ្រព្យទេសចរណ៍', { size: 16, weight: 700 }));
  out.push(line(380, 104, 380, 124, { stroke: C.line, sw: 1.6 }), line(130, 124, 630, 124, { stroke: C.line, sw: 1.6 }));
  branches.forEach(([h, f, s, items], i) => {
    const cx = 130 + i * 250;
    out.push(arr(cx, 124, cx, 142, C.line, { sw: 1.6 }));
    out.push(rect(cx - 112, 146, 224, 44, { fill: f, stroke: s, sw: 1.8, rx: 10 }), t(cx, 174, h, { size: 15, weight: 700 }));
    items.forEach((it, k) => {
      const y = 206 + k * 44;
      out.push(line(cx - 96, 190, cx - 96, y + 16, { stroke: s, sw: 1.2 }), line(cx - 96, y + 16, cx - 84, y + 16, { stroke: s, sw: 1.2 }));
      out.push(rect(cx - 84, y, 196, 32, { fill: '#ffffff', stroke: s, sw: 1, rx: 8 }), t(cx + 14, y + 21, it, { size: 12.5 }));
    });
  });
  return svg(W, 440, out);
}

// ---------------------------------------------------------------------------
// 3.6 Landmines

function mineMap() {
  const { v, H2, clip, zone } = khMap('lm');
  const HIGH = '#dc2626';
  const MID = '#fb923c';
  const LOW = '#fde68a';
  return svg(W, H2, [
    title(W, 'តំបន់មានមីន និងយុទ្ធភណ្ឌមិនទាន់ផ្ទុះ (គំនូសសង្ខេប)'),
    mapFrame(v, [
      khBase(v, { fill: '#fdf6e3', lake: false, rivers: false }),
      clip,
      zone([[102.2, 11.0], [103.3, 11.6], [103.6, 12.2], [103.4, 12.7], [103.6, 13.3], [103.9, 13.5], [104.6, 13.4], [105.3, 13.6], [105.6, 14.1], [105.6, 14.9], [102.2, 14.9]], MID),
      zone([[102.2, 12.0], [102.85, 12.05], [103.0, 12.6], [102.95, 13.4], [103.25, 13.9], [104.0, 13.95], [104.8, 14.05], [105.25, 14.1], [105.4, 14.9], [102.2, 14.9]], HIGH),
      zone([[105.75, 14.9], [107.9, 14.9], [107.9, 11.3], [106.3, 11.0], [105.9, 11.8], [106.3, 12.8], [105.9, 13.7]], LOW),
      geoLine(v, KH, { close: true, stroke: C.amber, sw: 1.8 }),
      geoLine(v, TONLE_SAP, { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
      ...['btb', 'pln', 'bmc', 'omc', 'pvh', 'srp', 'pst'].map((k) => town(v, k, { size: 12.5, weight: 700, color: ['btb', 'pln', 'bmc', 'omc', 'pvh'].includes(k) ? '#7f1d1d' : C.ink })),
      town(v, 'pp', { square: true }),
    ], { id: 'lmm' }),
    legend(W - 250, H2 - 110, [[HIGH, 'ក្រាស់ខ្លាំង (ព្រំដែនថៃ)'], [MID, 'មធ្យម (អតីតសមរភូមិ)'], [LOW, 'UXO ពាសពាស (ភាគខាងកើត)']], { w: 240, size: 12.5 }),
  ]);
}

function mineSafety() {
  const dont = [['កុំរើស កុំប៉ះ', 'វត្ថុចម្លែក'], ['កុំដុត', 'ឬដុតភ្លើងលើវា'], ['កុំកាត់ កុំវាយ', 'ឬលក់ជាអេតចាយ'], ['កុំដើរចូល', 'តំបន់មានសញ្ញា']];
  const doSteps = [['ឈប់ភ្លាម', 'កុំធ្វើចលនា'], ['ថយក្រោយតាម', 'ស្នាមជើងដើម'], ['សម្គាល់ទីតាំង', 'ដោយមិនប៉ះវា'], ['រាយការណ៍', 'មេភូមិ ប៉ូលិស CMAC']];
  const out = [title(W, 'ច្បាប់សុវត្ថិភាពមីន — ឃើញវត្ថុគួរឱ្យសង្ស័យ')];
  out.push(t(W / 2, 72, 'មិនត្រូវធ្វើ', { size: 16, weight: 700, color: '#991b1b' }));
  dont.forEach(([a, b], i) => {
    const x = 20 + i * 182;
    out.push(rect(x, 86, 170, 130, { fill: '#fef2f2', stroke: G.red, sw: 1.6, rx: 12 }));
    if (i === 3) out.push(iconSkull(x + 85, 124, 1.1));
    else out.push(circle(x + 85, 124, 22, '#ffffff', G.red, 3), line(x + 70, 109, x + 100, 139, { stroke: G.red, sw: 4 }));
    out.push(t(x + 85, 174, a, { size: 15, weight: 700 }), t(x + 85, 196, b, { size: 12.5 }));
  });
  out.push(t(W / 2, 252, 'ត្រូវធ្វើ', { size: 16, weight: 700, color: '#166534' }));
  doSteps.forEach(([a, b], i) => {
    const x = 20 + i * 182;
    out.push(rect(x, 266, 164, 86, { fill: '#f0fdf4', stroke: G.green, sw: 1.6, rx: 12 }));
    out.push(circle(x + 82, 286, 13, G.green, 'none', 0), t(x + 82, 291, String(i + 1), { size: 14, weight: 700, color: '#ffffff' }));
    out.push(t(x + 82, 320, a, { size: 13.5, weight: 700 }), t(x + 82, 341, b, { size: 12.5 }));
    if (i < 3) out.push(arr(x + 166, 309, x + 180, 309, G.green, { sw: 2 }));
  });
  out.push(rect(20, 372, 720, 46, { fill: '#7f1d1d', stroke: 'none', rx: 10 }), t(W / 2, 401, 'មីនជាច្រើនតូច ពណ៌ដូចដី ឬស្លឹកឈើ — ប្រុងប្រយ័ត្នជានិច្ចនៅតំបន់អតីតសមរភូមិ', { size: 13.5, weight: 700, color: '#ffffff' }));
  return svg(W, 436, out);
}

function minePoverty() {
  const steps = [
    ['ភាពក្រីក្រ', 'គ្មានដី គ្មានការងារ'],
    ['ចូលដីមានមីន', 'រកអុស ដាំដុះ រើសអេតចាយ'],
    ['ត្រូវមីន', 'គ្រោះថ្នាក់'],
    ['ពិការ', 'ចំណាយព្យាបាលច្រើន'],
    ['បាត់កម្លាំងពលកម្ម', 'ចំណូលគ្រួសារធ្លាក់'],
  ];
  const cx = 380;
  const cy = 245;
  const hw = 100;
  const hh = 30;
  const { P, arrows } = ringCycle(cx, cy, 250, 150, steps.length, { hw, hh, color: G.red });
  return svg(W, 480, [
    title(W, 'វដ្ដ «មីន – ភាពក្រីក្រ»'),
    arrows,
    circle(cx, cy, 70, '#f0fdf4', G.green, 2),
    t(cx, cy - 14, 'កាត់ផ្ដាច់វដ្ដ', { size: 14, weight: 700, color: '#166534' }),
    t(cx, cy + 8, 'ដោះមីន', { size: 13, color: '#166534' }),
    t(cx, cy + 28, 'អប់រំ ជួយជនរងគ្រោះ', { size: 12, color: '#166534' }),
    steps.map(([a, b], i) => {
      const [x, y] = P[i];
      return [rect(x - hw, y - hh, hw * 2, hh * 2, { fill: i === 0 ? '#fee2e2' : '#fff7ed', stroke: i === 0 ? G.red : G.orange, sw: 1.6, rx: 12 }), t(x, y - 4, a, { size: 14, weight: 700 }), t(x, y + 17, b, { size: 12 })];
    }),
    t(cx, 462, 'ភូមិ 46% (6 416 ក្នុង 13 908) រងផលប៉ះពាល់ពីមីន (ស្រាវជ្រាវ 2002)', { size: 12.5, color: C.mute }),
  ]);
}

function deminingResults() {
  const orgs = ['CMAC', 'RCAF', 'HALO Trust', 'MAG'];
  const area = [227.4, 170.6, 52.1, 26.4];
  const cols = [G.red, '#475569', G.orange, C.blue];
  const rows = orgs.map((o, i) => ({ label: o, value: area[i], color: cols[i], text: `${area[i]} km² (${Math.round((area[i] / 476.5) * 1000) / 10}%)`, bold: i === 0 }));
  const table = [
    ['', 'CMAC', 'RCAF', 'HALO Trust', 'MAG', 'សរុប'],
    ['មីនប្រឆាំងមនុស្ស', '404 523', '161 636', '200 634', '47 405', '814 198'],
    ['មីនប្រឆាំងរថក្រោះ', '7 657', '8 337', '2 530', '585', '19 109'],
    ['គ្រាប់មិនទាន់ផ្ទុះ', '1 370 028', '100 168', '130 318', '140 317', '1 740 831'],
  ];
  const cx = [20, 200, 310, 420, 530, 630];
  const cw = [180, 110, 110, 110, 100, 110];
  const out = [title(W, 'លទ្ធផលដោះមីន 1992–2008')];
  out.push(t(30, 70, 'ផ្ទៃដីបោសសម្អាត (សរុប 476.5 km²)', { size: 14, weight: 700, anchor: 'start' }));
  out.push(hbars({ x: 20, y: 84, w: 720, rows, max: 250, labelW: 110, rowH: 34, barH: 22, size: 13.5 }));
  out.push(t(30, 248, 'វត្ថុផ្ទុះដែលបានរកឃើញ និងបំផ្លាញ (គ្រាប់)', { size: 14, weight: 700, anchor: 'start' }));
  table.forEach((r, i) => {
    const y = 260 + i * 36;
    out.push(rect(20, y, 720, 34, { fill: i === 0 ? '#e2e8f0' : i % 2 ? '#ffffff' : '#f8fafc', stroke: G.grid, sw: 1 }));
    r.forEach((c, j) => out.push(t(j === 0 ? 30 : cx[j] + cw[j] / 2, y + 22, c, { size: 12.5, anchor: j === 0 ? 'start' : 'middle', weight: i === 0 || j === 5 ? 700 : 400 })));
  });
  out.push(t(W / 2, 422, 'ធៀបនឹងដីមានមីន 4 544 km² (2002) បោសសម្អាតបានតែ ≈ 10.5% — ការងារនៅបន្តច្រើនឆ្នាំទៀត', { size: 12.5, color: C.mute }));
  return svg(W, 440, out);
}

function mineTypes() {
  const out = [title(W, 'មីនប្រឆាំងមនុស្ស 4 បែប (គំនូសសាមញ្ញ)')];
  const ground = (x, y) => [rect(x, y, 170, 90, { fill: '#d6bc8a', stroke: 'none' }), line(x, y, x + 170, y, { stroke: '#78350f', sw: 2 })];
  const panel = (i, name, how, effect, draw) => {
    const x = 20 + i * 182;
    out.push(rect(x - 2, 56, 174, 380, { fill: '#ffffff', stroke: C.line, sw: 1.2, rx: 12 }));
    out.push(t(x + 85, 84, name, { size: 15, weight: 700, color: '#991b1b' }));
    out.push(draw(x));
    out.push(tl(x + 85, 356, [how, effect], { size: 12, lh: 20 }));
  };
  panel(0, 'មីនខ្យល់', 'កប់ក្នុងដី', 'ផ្ទុះពេលជាន់', (x) => [
    ground(x, 240),
    rect(x + 60, 244, 50, 22, { fill: '#4d7c0f', stroke: '#1a2e05', sw: 1.5, rx: 4 }),
    rect(x + 75, 238, 20, 8, { fill: '#365314', stroke: 'none', rx: 2 }),
    path(`M${x + 70},200 l20,0 l4,34 l-30,0 Z`, { fill: '#57534e', stroke: 'none' }),
    arr(x + 85, 170, x + 85, 196, C.ink, { sw: 2 }),
    t(x + 85, 160, 'ជាន់', { size: 12 }),
  ]);
  panel(1, 'មីនអំបែង', 'លើបង្គោល មានខ្សែ', 'អំបែងខ្ទាតជុំវិញ', (x) => [
    ground(x, 240),
    rect(x + 40, 170, 8, 72, { fill: '#a16207', stroke: 'none' }),
    rect(x + 32, 150, 24, 30, { fill: '#4d7c0f', stroke: '#1a2e05', sw: 1.5, rx: 3 }),
    line(x + 48, 200, x + 160, 236, { stroke: '#57534e', sw: 1.2, dash: '3 2' }),
    t(x + 120, 206, 'ខ្សែលួស', { size: 11.5, color: C.mute }),
    ...[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2; return line(x + 44 + Math.cos(a) * 18, 165 + Math.sin(a) * 18, x + 44 + Math.cos(a) * 34, 165 + Math.sin(a) * 34, { stroke: G.red, sw: 2 }); }),
  ]);
  panel(2, 'មីនលោត', 'កប់ក្នុងដី', 'លោតដល់ចង្កេះ រួចផ្ទុះ', (x) => [
    ground(x, 240),
    rect(x + 72, 246, 26, 34, { fill: '#4d7c0f', stroke: '#1a2e05', sw: 1.5, rx: 3 }),
    arr(x + 85, 240, x + 85, 150, G.red, { sw: 2.2, dash: '5 4' }),
    circle(x + 85, 138, 12, '#4d7c0f', '#1a2e05', 1.5),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = (k / 8) * Math.PI * 2; return line(x + 85 + Math.cos(a) * 16, 138 + Math.sin(a) * 16, x + 85 + Math.cos(a) * 30, 138 + Math.sin(a) * 30, { stroke: G.red, sw: 2 }); }),
    t(x + 130, 140, '≈ 1 m', { size: 12, color: C.mute }),
  ]);
  panel(3, 'មីនកំណត់ទិស', 'បែរមុខទៅផ្លូវ', 'អំបែងខ្ទាតទៅមុខ', (x) => [
    ground(x, 240),
    line(x + 30, 240, x + 38, 212, { stroke: '#57534e', sw: 2 }), line(x + 50, 240, x + 42, 212, { stroke: '#57534e', sw: 2 }),
    path(`M${x + 24},200 Q${x + 40},190 ${x + 56},200 L${x + 56},216 Q${x + 40},206 ${x + 24},216 Z`, { fill: '#4d7c0f', stroke: '#1a2e05', sw: 1.5 }),
    path(`M${x + 58},208 L${x + 165},150 L${x + 165},236 Z`, { fill: 'rgba(220,38,38,0.18)', stroke: G.red, sw: 1, dash: '4 3' }),
    t(x + 130, 200, 'ផ្លូវ', { size: 12, weight: 700 }),
  ]);
  out.push(t(W / 2, 458, 'មីនប្រឆាំងរថក្រោះ ធំជាង ផ្ទុះនៅពេលមានទម្ងន់ធ្ងន់ (យានយន្ត) សង្កត់ពីលើ', { size: 12.5, color: C.mute }));
  return svg(W, 474, out);
}

export const FIGS3 = {
  'agri-gdp-composition-2008': agriGdp,
  'rice-zones-map': riceZones,
  'rubber-tapping': rubberTapping,
  'crop-production-bars': cropBars,
  'livestock-2008': livestock,
  'tonle-sap-flood-pulse': floodPulse,
  'deforestation-effects': deforestation,
  'crops-forest-fish-cycle': cropsForestFish,
  'gdp-by-sector-2008': gdpBySector,
  'cambodia-industry-map': industryMap,
  'employment-sector-sex': employmentSex,
  'factory-wastewater-treatment': wastewater,
  'cambodia-transport-map': transportMap,
  'rail-vs-road': railVsRoad,
  'sihanoukville-vs-phnom-penh-port': portsCompare,
  'transport-modes-comparison': modesCompare,
  'export-markets-2009': exportMarkets,
  'import-export-flow': importExportFlow,
  'trade-balance-2008-2009': tradeBalance,
  'tourist-arrivals-mode-2008': arrivalsMode,
  'top10-tourist-markets-2008': top10Markets,
  'tourism-value-chain': valueChain,
  'cambodia-tourism-map': tourismMap,
  'tourism-resources-tree': resourcesTree,
  'landmine-contamination-map': mineMap,
  'mine-safety-rules': mineSafety,
  'mine-poverty-cycle': minePoverty,
  'demining-results-1992-2008': deminingResults,
  'mine-types-diagram': mineTypes,
};
