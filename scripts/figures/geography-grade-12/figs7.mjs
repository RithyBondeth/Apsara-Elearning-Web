// Chapter 7 (Japan) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, poly, circle, label, geoLine, mapView, mapFrame, countries,
  landExtras, ALL, title, arr, block, card, pyramid, hatch, iconFactory, iconHouse, iconStar, iconWave, cross,
} from './lib.mjs';

const W = 760;

// Hand-drawn outlines (the 1:110m set has only three coarse Japanese islands).
const HONSHU = [[141.0, 41.55], [141.45, 41.4], [141.45, 40.6], [142.0, 39.6], [141.9, 39.0], [141.5, 38.4], [141.0, 38.3], [141.0, 37.5], [140.9, 36.9], [140.6, 36.3], [140.85, 35.75], [140.4, 35.2], [139.95, 34.9], [139.8, 35.3], [139.65, 35.45], [139.6, 35.15], [139.15, 35.2], [138.85, 34.65], [138.7, 35.1], [138.2, 34.6], [137.3, 34.65], [137.0, 34.75], [136.85, 34.9], [136.6, 34.6], [136.9, 34.3], [136.3, 33.9], [135.8, 33.45], [135.4, 33.7], [135.1, 34.2], [135.4, 34.65], [135.0, 34.65], [134.4, 34.7], [133.9, 34.5], [133.4, 34.35], [132.5, 34.3], [132.0, 33.9], [131.2, 33.95], [130.9, 33.95], [130.95, 34.35], [131.4, 34.4], [132.0, 34.8], [132.6, 35.4], [133.3, 35.55], [134.3, 35.55], [135.3, 35.55], [135.6, 35.5], [136.0, 35.65], [136.05, 36.2], [136.7, 36.9], [136.75, 37.35], [137.3, 37.5], [137.0, 36.85], [137.3, 36.75], [138.2, 37.1], [138.8, 37.8], [139.4, 38.2], [139.8, 39.0], [140.0, 39.9], [139.7, 40.0], [140.0, 40.6], [140.3, 41.2], [140.65, 40.85], [141.15, 41.15], [140.95, 41.5]];
const HOKKAIDO = [[140.0, 41.4], [140.4, 41.75], [140.95, 41.75], [141.2, 42.35], [141.8, 42.6], [143.25, 41.95], [143.9, 42.9], [144.8, 42.95], [145.6, 43.3], [145.3, 43.6], [145.1, 44.15], [144.3, 44.1], [143.1, 44.6], [142.0, 45.45], [141.65, 45.3], [141.75, 44.4], [141.4, 43.75], [141.3, 43.2], [140.5, 43.25], [139.85, 42.55], [140.1, 42.2]];
const SHIKOKU = [[132.0, 33.35], [132.65, 33.75], [133.2, 33.95], [133.6, 34.05], [134.05, 34.35], [134.6, 34.2], [134.7, 33.85], [134.18, 33.25], [133.6, 33.5], [133.0, 32.75], [132.5, 32.9]];
const KYUSHU = [[130.85, 33.95], [131.05, 33.6], [131.7, 33.6], [131.8, 33.15], [131.9, 32.7], [131.45, 31.9], [131.35, 31.4], [130.65, 31.0], [130.15, 31.3], [130.35, 32.0], [130.2, 32.5], [130.55, 32.75], [130.1, 32.75], [129.75, 32.6], [129.75, 33.1], [129.6, 33.35], [130.0, 33.5], [130.4, 33.6]];
const OKINAWA = [[127.65, 26.08], [127.75, 26.2], [127.85, 26.42], [128.0, 26.6], [128.3, 26.85], [128.25, 26.65], [127.95, 26.45], [127.8, 26.15], [127.7, 26.08]];
const JP_ISLANDS = [HONSHU, HOKKAIDO, SHIKOKU, KYUSHU];
const JP_FILL = '#fde7c7';

const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;

/** Polyline with an arrowhead (marker colour must be hex). */
function flow(pts, color, o = {}) {
  const { sw = 2.6, dash } = o;
  const id = color.replace('#', '').toLowerCase();
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${P(x, y)}`).join(' ');
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ax-${id})"/>`;
}

// ---------------------------------------------------------------------------
// 7.1 Natural constraints

function archipelago() {
  const v = mapView({ lon: [124, 148], lat: [30.8, 45.8], x: 0, y: 44, w: W });
  const H2 = Math.round(v.y + v.h) + 54;
  const at = (lo, la) => v.p(lo, la);
  const isl = (ring) => geoLine(v, ring, { close: true, fill: JP_FILL, stroke: '#9a6b2f', sw: 1.2 });
  const cityDot = (lo, la, nm, dx, dy, anchor, o = {}) => {
    const [x, y] = at(lo, la);
    const mark = o.capital
      ? rect(x - 5, y - 5, 10, 10, { fill: G.red, stroke: '#ffffff', sw: 1.4 })
      : circle(x.toFixed(1), y.toFixed(1), 4.2, C.ink, '#ffffff', 1.2);
    return [mark, label(x + dx, y + dy, nm, { size: o.size ?? 12.5, anchor, weight: o.capital ? 700 : 400 })];
  };
  const tokaido = [[139.75, 35.7], [139.6, 35.45], [138.4, 34.95], [137.4, 34.78], [136.9, 35.15], [135.75, 35.0], [135.5, 34.7], [135.2, 34.69], [134.6, 34.8], [133.9, 34.65], [132.45, 34.4], [131.6, 34.05], [130.88, 33.88]];
  const [fx, fy] = at(138.73, 35.36);
  // Okinawa inset (bottom right, over the Pacific)
  const iv = mapView({ lon: [126.9, 129.0], lat: [25.85, 27.05], x: W - 182, y: v.y + v.h - 118, w: 170 });
  return svg(W, H2, [
    title(W, 'ប្រជុំកោះជប៉ុន៖ កោះធំៗទាំងបួន និងមេកាឡូប៉ូល «តូកៃដូ»'),
    mapFrame(v, [
      countries(v, ['RUS', 'CHN', 'PRK', 'KOR', 'MNG'], { fill: H.land }),
      geoLine(v, tokaido, { stroke: G.red, sw: 13, opacity: 0.28 }),
      JP_ISLANDS.map(isl),
      geoLine(v, tokaido, { stroke: G.red, sw: 2.6 }),
      // Fuji
      poly([[fx - 9, fy + 7], [fx, fy - 9], [fx + 9, fy + 7]], { fill: '#78716c', stroke: '#ffffff', sw: 1 }),
      poly([[fx - 3.4, fy - 3], [fx, fy - 9], [fx + 3.4, fy - 3]], { fill: '#ffffff', stroke: 'none' }),
      line(fx, fy + 8, fx + 4, fy + 34, { stroke: '#57534e', sw: 1 }),
      label(fx + 6, fy + 48, 'ភ្នំហ្វូជី 3 776 m', { size: 12, weight: 700, color: '#57534e', halo: H.sea }),
      // cities
      cityDot(141.35, 43.06, 'សាប់ប៉ូរ៉ូ', -8, 4, 'end'),
      cityDot(139.69, 35.69, 'តូក្យូ', 9, -4, 'start', { capital: true, size: 14 }),
      cityDot(139.64, 35.44, 'យ៉ូកូហាម៉ា', 8, 14, 'start'),
      cityDot(136.9, 35.18, 'ណាហ្គោយ៉ា', 2, -10, 'middle'),
      (() => { const [x, y] = at(135.77, 35.01); return line(x, y - 4, x - 10, y - 30, { stroke: C.ink, sw: 1 }); })(),
      cityDot(135.77, 35.01, 'ក្យូតូ', -10, -34, 'middle'),
      cityDot(135.5, 34.69, 'អូសាកា', 8, 14, 'start'),
      cityDot(135.19, 34.69, 'កូបេ', -6, 14, 'end'),
      cityDot(132.46, 34.39, 'ហ៊ីរ៉ូស៊ីម៉ា', 0, -10, 'middle'),
      cityDot(130.88, 33.88, 'គីតាក្យូស៊ូ', 4, -10, 'end'),
      cityDot(130.4, 33.59, 'ហ្វូគូអូកា', -8, 4, 'end'),
      // islands
      (() => { const [x, y] = at(142.8, 43.4); return label(x, y, 'ហុកកៃដូ', { size: 16, weight: 700, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(140.1, 38.6); return label(x, y, 'ហុងស៊ូ', { size: 16, weight: 700, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(133.4, 33.65); return label(x, y + 4, 'ស៊ីកុគុ', { size: 12.5, weight: 700, color: '#7c2d12' }); })(),
      (() => { const [x, y] = at(130.95, 32.35); return label(x, y, 'ក្យូស៊ូ', { size: 13.5, weight: 700, color: '#7c2d12' }); })(),
      // seas and neighbours
      (() => { const [x, y] = at(134.6, 39.8); return label(x, y, 'សមុទ្រជប៉ុន', { size: 15, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      (() => { const [x, y] = at(143.6, 36.2); return label(x, y, 'មហាសមុទ្រប៉ាស៊ីហ្វិក', { size: 15, italic: true, color: '#1d4ed8', halo: H.sea }); })(),
      (() => { const [x1, y1] = at(133.4, 34.22); const [x, y] = at(135.6, 32.7); return [line(x - 30, y - 10, x1, y1, { stroke: '#1d4ed8', sw: 1 }), circle(x1.toFixed(1), y1.toFixed(1), 2.4, '#1d4ed8', 'none', 0), label(x, y + 4, 'សមុទ្រក្នុង (សេតូ)', { size: 12, italic: true, color: '#1d4ed8', halo: H.sea })]; })(),
      (() => { const [x, y] = at(128.1, 35.2); return label(x, y, 'កូរ៉េខាងត្បូង', { size: 12.5, color: C.mute }); })(),
      (() => { const [x, y] = at(127.0, 40.0); return label(x, y, 'កូរ៉េខាងជើង', { size: 12.5, color: C.mute }); })(),
      (() => { const [x, y] = at(130.5, 44.6); return label(x, y, 'រុស្ស៊ី', { size: 13, color: C.mute }); })(),
      (() => { const [x, y] = at(125.2, 43.8); return label(x, y, 'ចិន', { size: 13, color: C.mute }); })(),
    ], { id: 'jpm' }),
    // inset
    rect(iv.x - 1, iv.y - 20, iv.w + 2, iv.h + 21, { fill: '#ffffff', stroke: C.mute, sw: 1 }),
    t(iv.x + iv.w / 2, iv.y - 6, 'អូគីណាវ៉ា (≈ 26° ជើង)', { size: 11.5 }),
    mapFrame(iv, [geoLine(iv, OKINAWA, { close: true, fill: JP_FILL, stroke: '#9a6b2f', sw: 1.2 })], { id: 'oki' }),
    // legend
    line(30, H2 - 30, 62, H2 - 30, { stroke: G.red, sw: 10, }),
    t(70, H2 - 25, 'មេកាឡូប៉ូលតូកៃដូ (តូក្យូ → គីតាក្យូស៊ូ)', { size: 12.5, anchor: 'start' }),
    rect(355, H2 - 35, 10, 10, { fill: G.red, stroke: '#ffffff', sw: 1 }), t(372, H2 - 25, 'រដ្ឋធានី', { size: 12.5, anchor: 'start' }),
    circle(450, H2 - 30, 4.2, C.ink, '#ffffff', 1.2), t(460, H2 - 25, 'ទីក្រុងធំ', { size: 12.5, anchor: 'start' }),
    t(560, H2 - 25, 'ជាង 4 000 កោះ · ភ្នំ 3/4 នៃផ្ទៃដី', { size: 12.5, anchor: 'start', color: C.mute }),
    line(0, H2 - 8, 0, H2 - 8, { stroke: 'none' }),
  ]);
}

function plateTectonics() {
  const H2 = 520;
  const sea = 150;
  // slab centreline (flat then bending down to the west)
  const cub = (p0, p1, p2, p3, s) => {
    const u = 1 - s;
    return [u ** 3 * p0[0] + 3 * u * u * s * p1[0] + 3 * u * s * s * p2[0] + s ** 3 * p3[0], u ** 3 * p0[1] + 3 * u * u * s * p1[1] + 3 * u * s * s * p2[1] + s ** 3 * p3[1]];
  };
  const cl = [[790, 222], [540, 224]];
  for (let i = 1; i <= 24; i++) cl.push(cub([540, 224], [450, 226], [370, 290], [210, 470], i / 24));
  const off = (k) => cl.map((p, i) => {
    const a = cl[Math.max(0, i - 1)];
    const b = cl[Math.min(cl.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L = Math.hypot(dx, dy);
    return [p[0] + (dy / L) * k, p[1] - (dx / L) * k];
  });
  const top = off(-22); // upper surface (normal points up for a leftward line)
  const bot = off(22);
  const topAtX = (x) => {
    for (let i = 1; i < top.length; i++) {
      const [x1, y1] = top[i - 1];
      const [x2, y2] = top[i];
      if ((x1 - x) * (x2 - x) <= 0) return y1 + ((x - x1) / (x2 - x1)) * (y2 - y1);
    }
    return null;
  };
  const crustTop = [[0, 128], [140, 138], [152, sea + 8], [250, sea + 14], [268, sea], [300, 118], [322, 86], [338, 86], [362, 116], [400, 130], [425, sea], [470, 182], [510, 202]];
  const slabUnder = top.filter(([x, y]) => x <= 512 && y <= 300);
  const crust = [...crustTop, ...slabUnder, [0, 300]];
  const vx = 330;
  const yMag = topAtX(vx + 40);
  const quakes = [500, 440, 390].map((x) => [x, topAtX(x)]);
  return svg(W, H2, [
    title(W, 'ហេតុអ្វីជប៉ុនរងគ្រោះ៖ កាត់ទទឹងតំបន់មុជ (ខាងលិច → ខាងកើត)'),
    rect(0, sea, W, 360, { fill: '#fed7aa', stroke: 'none' }),
    rect(0, sea, W, 80, { fill: H.sea, stroke: 'none' }),
    line(0, sea, W, sea, { stroke: '#60a5fa', sw: 1.4 }),
    poly(crust, { fill: '#d6b48a', stroke: '#92400e', sw: 1.4 }),
    poly([...top, ...bot.slice().reverse()], { fill: '#475569', stroke: '#1e293b', sw: 1.4 }),
    // magma rising to the volcano
    path(`M${P(vx + 40, yMag)} C${P(vx + 60, yMag - 50)} ${P(vx - 20, 230)} ${P(vx, 190)} S${P(vx + 4, 120)} ${P(vx, 90)}`, { stroke: '#dc2626', sw: 6, fill: 'none' }),
    `<ellipse cx="${vx}" cy="200" rx="26" ry="13" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>`,
    poly([[vx - 8, 86], [vx, 76], [vx + 8, 86]], { fill: '#dc2626', stroke: 'none' }),
    path(`M${vx},72 Q${vx - 10},62 ${vx + 2},54 Q${vx + 12},48 ${vx + 4},42`, { stroke: '#9ca3af', sw: 5, fill: 'none' }),
    // plate motion
    arr(760, 222, 600, 222, '#ffffff', { sw: 3.5 }),
    t(680, 214, '≈ 8 cm/ឆ្នាំ', { size: 11.5, color: '#ffffff', weight: 700 }),
    label(680, 262, 'ផ្ទាំងប៉ាស៊ីហ្វិក', { size: 13.5, weight: 700, color: '#1e293b', halo: '#fed7aa' }),
    label(680, 280, '(សំបកមហាសមុទ្រ ធ្ងន់)', { size: 12.5, color: '#1e293b', halo: '#fed7aa' }),
    arr(330, 352, 272, 410, '#ffffff', { sw: 3 }),
    label(250, 372, 'មុជចុះ', { size: 13, weight: 700, color: '#1e293b', anchor: 'end', halo: '#fed7aa' }),
    // earthquakes
    quakes.map(([x, y]) => iconStar(x, y, 11, '#facc15')),
    // tsunami
    iconWave(560, sea - 4, 36, '#1d4ed8', 2.4), iconWave(608, sea - 4, 36, '#1d4ed8', 2.4),
    arr(538, sea - 12, 440, sea - 12, '#1d4ed8', { sw: 2.6 }),
    label(560, sea - 26, 'រលកស៊ូណាមិ', { size: 13.5, weight: 700, color: '#1d4ed8' }),
    // labels
    label(60, 116, 'ទ្វីបអាស៊ី', { size: 13.5, weight: 700 }),
    label(200, 140, 'សមុទ្រជប៉ុន', { size: 12.5, italic: true, color: '#1d4ed8' }),
    label(690, 140, 'មហាសមុទ្រប៉ាស៊ីហ្វិក', { size: 12.5, italic: true, color: '#1d4ed8' }),
    label(388, 104, 'ប្រជុំកោះជប៉ុន', { size: 13, weight: 700, anchor: 'start' }),
    label(318, 66, 'ភ្នំភ្លើង', { size: 13, weight: 700, anchor: 'end', color: '#b91c1c' }),
    label(130, 240, 'ផ្ទាំងអឺរ៉ាស៊ី (សំបកទ្វីប ស្រាល)', { size: 13, weight: 700, color: '#78350f', halo: '#d6b48a' }),
    label(vx + 34, 236, 'ម៉ាក្មា', { size: 12.5, weight: 700, color: '#991b1b', anchor: 'start', halo: '#d6b48a' }),
    line(512, 206, 560, 290, { stroke: C.ink, sw: 1 }),
    label(564, 304, 'លេណដ្ឋានសមុទ្រ (ជ្រៅ ~8 000 m)', { size: 12.5, anchor: 'start', halo: '#fed7aa' }),
    label(600, 420, 'ម៉ង់តូ (ថ្មក្ដៅ)', { size: 13, italic: true, color: '#9a3412', halo: '#fed7aa' }),
    t(14, 172, 'ខាងលិច', { size: 12, anchor: 'start', color: C.mute }), t(W - 14, 172, 'ខាងកើត', { size: 12, anchor: 'end', color: C.mute }),
    // legend
    iconStar(30, H2 - 26, 9, '#facc15'), t(46, H2 - 21, 'ចំណុចរញ្ជួយដី', { size: 12.5, anchor: 'start' }),
    rect(170, H2 - 33, 22, 12, { fill: '#ef4444', stroke: '#991b1b', rx: 4 }), t(200, H2 - 21, 'ម៉ាក្មា → ភ្នំភ្លើង', { size: 12.5, anchor: 'start' }),
    iconWave(352, H2 - 27, 28, '#1d4ed8', 2.2), t(372, H2 - 21, 'ស៊ូណាមិ', { size: 12.5, anchor: 'start' }),
    t(460, H2 - 21, 'ផ្ទាំង 4 ជួបគ្នា៖ ប៉ាស៊ីហ្វិក ហ្វីលីពីន អឺរ៉ាស៊ី អាមេរិកខាងជើង', { size: 11.5, anchor: 'start', color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.2 Population

function agePyramids() {
  const groups = ['0–9', '10–19', '20–29', '30–39', '40–49', '50–59', '60–69', '70–79', '80+'];
  const D = [
    ['1950', [12.0, 10.2, 7.8, 6.2, 5.4, 4.0, 2.6, 1.1, 0.2], [11.6, 10.0, 8.6, 6.8, 5.4, 4.1, 2.9, 1.5, 0.4], 'រាងត្រីកោណ — ប្រជាជនក្មេង', '≈ 5%'],
    ['1985', [6.9, 8.0, 6.8, 8.2, 6.9, 5.9, 3.8, 2.3, 0.6], [6.6, 7.6, 6.6, 8.1, 7.0, 6.3, 4.6, 3.1, 1.1], 'រាងជួរឈរ — កំពុងចាស់', '≈ 10%'],
    ['2015', [4.1, 4.6, 5.0, 6.0, 7.2, 6.0, 7.0, 4.6, 2.4], [3.9, 4.4, 4.8, 5.8, 7.0, 6.0, 7.4, 5.6, 4.6], 'រាងបញ្ច្រាស — ប្រជាជនចាស់', '≈ 27%'],
  ];
  const y0 = 100;
  const h = 300;
  const pw = 214;
  const xs = [62, 292, 522];
  const rowH = h / groups.length;
  const ageY = (a) => y0 + h - (a / 10) * rowH;
  const cols = ['#7c2d12', '#b45309', '#1d4ed8'];
  return svg(W, 500, [
    title(W, 'ពីរ៉ាមីតអាយុប្រជាជនជប៉ុន 1950 · 1985 · 2015 (% នៃប្រជាជនសរុប)'),
    rect(250, 46, 12, 12, { fill: G.male, stroke: 'none', rx: 2 }), t(268, 57, 'ប្រុស', { size: 13, anchor: 'start' }),
    rect(330, 46, 12, 12, { fill: G.female, stroke: 'none', rx: 2 }), t(348, 57, 'ស្រី', { size: 13, anchor: 'start' }),
    t(420, 57, 'ក្រុមអាយុ 10 ឆ្នាំ', { size: 12.5, anchor: 'start', color: C.mute }),
    D.map(([yr, m, f], i) => pyramid({ x: xs[i], y: y0, w: pw, h, groups, male: m, female: f, max: 13, ticks: [0, 5, 10], gapW: 46, size: 10.5, title: yr }).body),
    [15, 65].map((a) => [
      line(56, ageY(a), W - 10, ageY(a), { stroke: a === 65 ? '#b91c1c' : '#15803d', sw: 1.6, dash: '6 4' }),
      t(52, ageY(a) + 4, `${a} ឆ្នាំ`, { size: 11.5, anchor: 'end', weight: 700, color: a === 65 ? '#b91c1c' : '#15803d' }),
    ]),
    D.map(([, , , desc, old], i) => [
      t(xs[i] + pw / 2, 436, desc, { size: 13, weight: 700, color: cols[i] }),
      t(xs[i] + pw / 2, 458, `អាយុលើស 65 ឆ្នាំ ${old}`, { size: 12.5, color: '#b91c1c' }),
    ]),
    t(W / 2, 488, 'តួលេខប្រហាក់ប្រហែល ដើម្បីបង្ហាញទម្រង់ · បន្ទាត់ចំណុច = អាយុ 15 និង 65 ឆ្នាំ', { size: 11.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.3 Food dependence

function foodImports() {
  const rows = [['សណ្ដែកសៀង', 90], ['ធញ្ញជាតិ', 70], ['ស្ករ', 60], ['សាច់គោ', 30]];
  const x0 = 170;
  const bw = 520;
  const rh = 62;
  const y0 = 92;
  return svg(W, 426, [
    title(W, 'ផ្នែកនៃការប្រើប្រាស់ដែលជប៉ុនត្រូវនាំចូល'),
    [0, 25, 50, 75, 100].map((p) => [
      line(x0 + (p / 100) * bw, y0 - 8, x0 + (p / 100) * bw, y0 + rows.length * rh - 14, { stroke: G.grid, sw: 1 }),
      t(x0 + (p / 100) * bw, y0 + rows.length * rh + 4, `${p}%`, { size: 11.5, color: C.mute }),
    ]),
    rows.map(([nm, p], i) => {
      const y = y0 + i * rh;
      const wI = (p / 100) * bw;
      return [
        t(x0 - 14, y + 26, nm, { size: 15, weight: 700, anchor: 'end' }),
        rect(x0, y, wI, 38, { fill: C.blue, stroke: '#ffffff', sw: 1 }),
        rect(x0 + wI, y, bw - wI, 38, { fill: '#cbd5e1', stroke: '#ffffff', sw: 1 }),
        t(x0 + wI / 2, y + 25, `នាំចូល ${p}%`, { size: 14, weight: 700, color: '#ffffff' }),
        t(x0 + wI + (bw - wI) / 2, y + 25, `${100 - p}%`, { size: 13, color: C.ink }),
      ];
    }),
    rect(190, 362, 16, 16, { fill: C.blue, stroke: 'none', rx: 3 }), t(214, 375, 'នាំចូលពីបរទេស', { size: 13.5, anchor: 'start' }),
    rect(400, 362, 16, 16, { fill: '#cbd5e1', stroke: 'none', rx: 3 }), t(424, 375, 'ផលិតក្នុងស្រុក', { size: 13.5, anchor: 'start' }),
    t(W / 2, 408, 'ជប៉ុនជាអ្នកនាំចូលផលិតផលអាហារលេខ 1 ក្នុងពិភពលោក · តួលេខប្រហាក់ប្រហែល', { size: 12, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.4 Economic organisation

function economicDualism() {
  const cx = 280;
  const top = [[cx - 80, 62], [cx + 80, 62], [cx + 160, 196], [cx - 160, 196]];
  const bot = [[cx - 172, 236], [cx + 172, 236], [cx + 262, 446], [cx - 262, 446]];
  return svg(W, 500, [
    title(W, 'ទ្វិកនិយមសេដ្ឋកិច្ចជប៉ុន'),
    poly(top, { fill: '#1e3a8a', stroke: '#1e293b', sw: 1.2 }),
    poly(bot, { fill: '#fde68a', stroke: '#b45309', sw: 1.2 }),
    t(cx, 90, 'សហគ្រាសធំៗ (កុងក្លូមេរ៉ា)', { size: 15, weight: 700, color: '#ffffff' }),
    t(cx, 113, 'Mitsubishi · Mitsui · Sumitomo', { size: 12.5, color: '#bfdbfe' }),
    t(cx, 135, 'ជុំវិញធនាគារមួយនៅកណ្ដាល', { size: 12.5, color: '#ffffff' }),
    t(cx, 158, 'ប្រាក់ខែខ្ពស់ · ការងារមួយជីវិត', { size: 12.5, color: '#ffffff' }),
    t(cx, 268, 'PME (សហគ្រាសតូច និងមធ្យម)', { size: 15, weight: 700, color: '#78350f' }),
    t(cx, 293, '90% នៃសហគ្រាសឧស្សាហកម្ម (តិចជាង 300 នាក់)', { size: 13 }),
    t(cx, 316, 'ប្រមូលកម្មករ 75%', { size: 13, weight: 700 }),
    t(cx, 339, 'ធ្វើជាអ្នកម៉ៅការបន្ត (subcontractors)', { size: 13 }),
    t(cx, 362, 'ប្រាក់ខែទាប · ការងារមិនសូវមាំ', { size: 13 }),
    line(cx - 205, 392, cx + 205, 392, { stroke: '#b45309', sw: 1, dash: '5 4' }),
    t(cx, 418, 'ម៉ៅការបន្តច្រើនជាន់ (ជាន់ទី 1, 2, 3 …)', { size: 12, color: '#92400e' }),
    // order / supply arrows across the gap
    arr(cx - 132, 182, cx - 132, 256, G.red, { sw: 3.4 }),
    arr(cx + 132, 256, cx + 132, 182, G.green, { sw: 3.4 }),
    label(cx - 144, 224, 'បញ្ជាទិញ · ស្តង់ដារ', { size: 12.5, weight: 700, color: G.red, anchor: 'end' }),
    label(cx + 144, 224, 'ផ្គត់ផ្គង់គ្រឿងបន្លាស់', { size: 12.5, weight: 700, color: '#15803d', anchor: 'start' }),
    // sogo shosha
    card(585, 150, 165, 176, 'សូហ្គោសូសា', ['ក្រុមហ៊ុនជំនួញទូទៅ', 'ទិញវត្ថុធាតុដើម', 'លក់ផលិតផលទៅក្រៅ', 'ហិរញ្ញប្បទាន · ព័ត៌មាន'], { headFill: '#ccfbf1', bodySize: 12.5, size: 15 }),
    arr(580, 190, 440, 150, G.teal, { sw: 2.4, both: true }),
    arr(580, 290, 500, 330, G.teal, { sw: 2.4, both: true }),
    arr(667, 330, 667, 384, G.teal, { sw: 2.4, both: true }),
    circle(667, 418, 30, '#e0f2fe', '#0369a1', 1.4),
    path('M637,418 L697,418 M667,388 Q650,418 667,448 M667,388 Q684,418 667,448', { stroke: '#0369a1', sw: 1, fill: 'none' }),
    t(667, 468, 'ទីផ្សារពិភពលោក', { size: 13, weight: 700, color: '#0369a1' }),
    t(cx, 476, 'កំពូលតូច — បាតធំ៖ សហគ្រាសធំៗពឹងលើ PME រាប់ពាន់', { size: 12.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.5 Growth strategy after 1973

function crisisStrategy() {
  const mids = [
    ['ចំណុចទី 1៖ ផ្លាស់រចនាសម្ព័ន្ធផលិតកម្ម', ['PME បត់បែន · ពង្រីកវិស័យសេវាកម្ម'], '#dbeafe'],
    ['ចំណុចទី 2៖ អន្តរជាតូបនីយកម្ម', ['តាំងរោងចក្ររថយន្ត អគ្គិសនី', 'និងអេឡិចត្រូនិកនៅក្រៅប្រទេស'], '#ede9fe'],
    ['ចំណុចទី 3៖ ឧស្សាហកម្មបញ្ញា', ['បោះបង់ឧស្សាហកម្មស៊ីថាមពល តម្លៃបន្ថែមទាប', '→ R&D អេឡិចត្រូនិក មនុស្សយន្ត'], '#dcfce7'],
  ];
  const my = [70, 182, 294];
  return svg(W, 430, [
    title(W, 'ពីវិបត្តិ ទៅយុទ្ធសាស្ត្របីចំណុច និងលទ្ធផល'),
    card(16, 120, 178, 214, 'វិបត្តិ', ['ប្រេងកាត 1973', 'ប្រេងកាត 1979', 'ប្រាក់យ៉េនឡើងថ្លៃ', 'ការប្រកួតប្រជែងពី', 'ប្រទេសថ្មីៗ'], { headFill: '#fee2e2', headColor: '#991b1b', bodySize: 13.5, lh: 25 }),
    mids.map(([h, b, f], i) => [
      card(244, my[i], 330, 96, h, b, { headFill: f, size: 13.5, bodySize: 12.5, lh: 20 }),
      arr(198, 227, 238, my[i] + 48, C.mute, { sw: 2.2 }),
      arr(578, my[i] + 48, 606, 227, C.mute, { sw: 2.2 }),
    ]),
    card(612, 140, 134, 174, 'លទ្ធផល', ['អតិរេក', 'ពាណិជ្ជកម្ម', 'ម្ចាស់បំណុល', 'លេខ 1 លើលោក'], { headFill: '#fef3c7', headColor: '#92400e', bodySize: 13.5, lh: 25 }),
    t(W / 2, 414, 'យុទ្ធសាស្ត្រនេះ + ផលិតភាពខ្ពស់ → ជប៉ុនដណ្ដើមទីផ្សារខាងក្រៅ', { size: 12.5, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.6 Industry and resources

function inTheWorld() {
  const v = mapView({ lon: [-15, 330], lat: [-46, 72], x: 0, y: 44, w: W, wrapBelow: -15 });
  const H2 = Math.round(v.y + v.h) + 104;
  const at = (lo, la) => v.p(lo, la);
  const pts = (arrP) => arrP.map(([lo, la]) => at(lo, la));
  const BRA = [[-60, 5], [-52, 4], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -33.7], [-57.6, -30.2], [-54, -25.5], [-58, -20], [-58, -16], [-60, -13.5], [-65, -11], [-70, -10], [-73.5, -7.5], [-70, -4], [-70, 1.5], [-67, 2], [-64, 4]];
  const GREEN = [[-73, 78], [-60, 82], [-35, 83], [-20, 81], [-18, 76], [-22, 70], [-30, 68], [-40, 65], [-43, 60], [-48, 61], [-53, 66], [-55, 70], [-60, 76]];
  const partners = ['USA', 'CAN', 'CHN', 'AUS', 'RUS'];
  const hz = hatch('jinv', '#b45309', { gap: 6, sw: 1.6 });
  const zone = (lo, la, rx, ry) => { const [x, y] = at(lo, la); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${hz.fill}" stroke="#b45309" stroke-width="1"/>`; };
  const tour = [[5, 48], [-100, 38], [-157, 20.5], [101, 14], [121, 23.7], [114.2, 22.3], [122, 12], [102, 4], [146, -32]];
  const [jx, jy] = at(138.5, 36.5);
  const OIL = '#111827';
  const GAS = '#ea580c';
  const COAL = '#92400e';
  const WHEAT = '#ca8a04';
  return svg(W, H2, [
    hz.def,
    title(W, 'ជប៉ុនក្នុងពិភពលោក៖ លំហូរវត្ថុធាតុដើម ដៃគូ វិនិយោគ និងទេសចរណ៍'),
    mapFrame(v, [
      landExtras(v).filter((_, i) => i !== 3),
      geoLine(v, GREEN.map(([lo, la]) => [lo + 360, la]), { close: true, fill: H.land, stroke: H.landLine, sw: 0.8 }),
      countries(v, ALL, { fill: H.land, fills: Object.fromEntries(partners.map((c) => [c, '#cbd5e1'])), sw: 0.5 }),
      geoLine(v, BRA.map(([lo, la]) => [lo + 360, la]), { close: true, fill: '#cbd5e1', stroke: H.landLine, sw: 0.6 }),
      zone(12, 50, 30, 18), zone(-98, 42, 46, 22), zone(-62, -12, 26, 30), zone(112, 32, 24, 16),
      tour.map(([lo, la]) => { const [x, y] = at(lo, la); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/>`; }),
      // flows into Japan
      flow(pts([[50, 26], [62, 18], [80, 6], [96, 5], [104, 2], [112, 9], [122, 22], [134, 31]]), OIL, { sw: 3.2 }),
      flow(pts([[114, 1], [120, 12], [128, 24], [136, 32]]), GAS),
      flow(pts([[118, -20], [124, -6], [130, 10], [137, 31]]), GAS),
      flow(pts([[150, -25], [152, -5], [146, 18], [141, 33]]), COAL),
      flow(pts([[-123, 49], [-150, 47], [-180, 44], [148, 38.5]].map(([lo, la]) => [lo < 0 ? lo + 360 : lo, la])), COAL),
      flow(pts([[-95, 40], [-122, 38], [-150, 35], [-180, 33], [146, 34]].map(([lo, la]) => [lo < 0 ? lo + 360 : lo, la])), WHEAT),
      flow(pts([[117, -31], [112, -14], [116, 4], [126, 20], [134, 30]]), WHEAT, { dash: '7 4' }),
      circle(jx.toFixed(1), jy.toFixed(1), 9, G.red, '#ffffff', 2),
      label(jx + 4, jy - 14, 'ជប៉ុន', { size: 14, weight: 700, color: G.red }),
      (() => { const [x, y] = at(50, 26); return label(x - 4, y - 8, 'មជ្ឈិមបូព៌ា', { size: 11.5, weight: 700, anchor: 'end' }); })(),
      (() => { const [x, y] = at(101, 3); return label(x - 6, y + 14, 'ច្រកម៉ាឡាកា', { size: 11, anchor: 'end' }); })(),
      (() => { const [x, y] = at(134, -25); return label(x, y, 'អូស្ត្រាលី', { size: 11.5 }); })(),
      (() => { const [x, y] = at(-100 + 360, 47); return label(x, y - 2, 'អាមេរិក · កាណាដា', { size: 11.5 }); })(),
      (() => { const [x, y] = at(-52 + 360, -16); return label(x - 40, y + 30, 'ប្រេស៊ីល', { size: 11.5, anchor: 'end' }); })(),
      (() => { const [x, y] = at(100, 62); return label(x, y, 'រុស្ស៊ី', { size: 11.5 }); })(),
      (() => { const [x, y] = at(14, 58); return label(x, y, 'អឺរ៉ុប', { size: 11.5 }); })(),
      (() => { const [x, y] = at(-157 + 360, 20.5); return label(x, y + 18, 'ហាវ៉ៃ', { size: 11 }); })(),
    ], { id: 'jw' }),
    // legend
    (() => {
      const y1 = v.y + v.h + 28;
      const y2 = y1 + 26;
      const y3 = y2 + 26;
      const ln = (x, y, c, dash) => `<line x1="${x}" y1="${y - 4}" x2="${x + 30}" y2="${y - 4}" stroke="${c}" stroke-width="3"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ax-${c.slice(1)})"/>`;
      return [
        ln(20, y1, OIL), t(58, y1, 'ប្រេងកាត (60% ពីមជ្ឈិមបូព៌ា)', { size: 12, anchor: 'start' }),
        ln(270, y1, GAS), t(308, y1, 'ឧស្ម័នធម្មជាតិ', { size: 12, anchor: 'start' }),
        ln(430, y1, COAL), t(468, y1, 'ធ្យូងថ្ម', { size: 12, anchor: 'start' }),
        ln(560, y1, WHEAT), t(598, y1, 'ស្រូវសាលី', { size: 12, anchor: 'start' }),
        rect(20, y2 - 12, 30, 14, { fill: '#cbd5e1', stroke: H.landLine, sw: 0.6 }), t(58, y2, 'ដៃគូពាណិជ្ជកម្មធំ', { size: 12, anchor: 'start' }),
        rect(270, y2 - 12, 30, 14, { fill: hz.fill, stroke: '#b45309', sw: 1 }), t(308, y2, 'តំបន់វិនិយោគជប៉ុន', { size: 12, anchor: 'start' }),
        `<circle cx="${445}" cy="${y2 - 5}" r="7" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/>`, t(468, y2, 'គោលដៅទេសចរណ៍ជនជាតិជប៉ុន', { size: 12, anchor: 'start' }),
        t(W / 2, y3, 'ផែនទីប្រហាក់ប្រហែល ផ្ដោតលើប៉ាស៊ីហ្វិក', { size: 11.5, color: C.mute }),
      ];
    })(),
  ]);
}

/** Simple ship in plan/side view. */
function ship(x, y, color, cargo, s = 1) {
  return [
    path(`M${x - 46 * s},${y - 8 * s} L${x + 40 * s},${y - 8 * s} L${x + 50 * s},${y} L${x + 40 * s},${y + 8 * s} L${x - 46 * s},${y + 8 * s} Z`, { fill: color, stroke: '#ffffff', sw: 1.2 }),
    rect(x - 42 * s, y - 6 * s, 12 * s, 12 * s, { fill: '#ffffff', stroke: 'none', rx: 2 }),
    cargo,
  ];
}

function kombinatPort() {
  const H2 = 500;
  const L = 185; // quay line
  const R = 556; // former coastline
  const bx = [206, 322, 438];
  const bw = 104;
  const box = (x, y, h, head, body, fill) => card(x, y, bw, h, head, body, { headFill: fill, size: 12.5, bodySize: 11.5, lh: 16 });
  const rowA = 104;
  const rowB = 300;
  return svg(W, H2, [
    title(W, '«កុំប៊ីណា» តំបន់ឧស្សាហកម្មកំពង់ផែលើដីវាតពីសមុទ្រ'),
    rect(0, 44, R, 400, { fill: H.sea, stroke: 'none' }),
    rect(R, 44, W - R, 400, { fill: '#dcfce7', stroke: 'none' }),
    rect(L, 74, R - L, 340, { fill: '#e7e5e4', stroke: '#78716c', sw: 1.4 }),
    line(L, 74, L, 414, { stroke: '#1e293b', sw: 5 }),
    line(R, 44, R, 444, { stroke: '#15803d', sw: 1.6, dash: '6 4' }),
    label(R + 6, 62, 'ឆ្នេរដើម', { size: 11.5, anchor: 'start', color: '#15803d', halo: '#dcfce7' }),
    label(L + (R - L) / 2, 92, 'ដីវាតពីសមុទ្រ', { size: 13, weight: 700, color: '#57534e', halo: '#e7e5e4' }),
    label(L - 8, 432, 'ផែជ្រៅ', { size: 12.5, weight: 700, anchor: 'end', color: '#1e293b', halo: H.sea }),
    // steel chain
    box(bx[0], rowA, 76, 'ឃ្លាំងរ៉ែ', ['រ៉ែដែក', 'ធ្យូងថ្ម'], '#fde68a'),
    box(bx[1], rowA, 76, 'ដែកថែប', ['រោងចក្រ', 'ឡដុតដែក'], '#fecaca'),
    box(bx[2], rowA, 76, 'សំណង់នាវា', ['ប្រើដែកថែប', 'ក្នុងតំបន់'], '#bfdbfe'),
    arr(bx[0] + bw + 2, rowA + 44, bx[1] - 2, rowA + 44, C.ink, { sw: 2.2 }),
    arr(bx[1] + bw + 2, rowA + 44, bx[2] - 2, rowA + 44, C.ink, { sw: 2.2 }),
    // petro chain
    box(bx[0], rowB, 90, 'ធុងប្រេង', ['ស្តុកប្រេងឆៅ'], '#e9d5ff'),
    box(bx[1], rowB, 90, 'ចម្រាញ់ប្រេង', ['សាំង · ម៉ាស៊ូត', 'ប្រេងឥន្ធនៈ'], '#fed7aa'),
    box(bx[2], rowB, 90, 'គីមីប្រេងកាត', ['ប្លាស្ទិក', 'សរសៃសំយោគ', 'កៅស៊ូសំយោគ'], '#bbf7d0'),
    arr(bx[0] + bw + 2, rowB + 48, bx[1] - 2, rowB + 48, C.ink, { sw: 2.2 }),
    arr(bx[1] + bw + 2, rowB + 48, bx[2] - 2, rowB + 48, C.ink, { sw: 2.2 }),
    // ships
    ship(78, rowA + 44, '#7c2d12', [circle(70, rowA + 44, 4, '#a8a29e', 'none', 0), circle(84, rowA + 44, 4, '#57534e', 'none', 0)]),
    label(78, rowA + 22, 'នាវាដឹករ៉ែ · ធ្យូងថ្ម', { size: 12, weight: 700, halo: H.sea }),
    arr(132, rowA + 44, L + 16, rowA + 44, '#7c2d12', { sw: 3 }),
    ship(78, rowB + 48, '#6d28d9', [rect(60, rowB + 44, 40, 8, { fill: '#c4b5fd', stroke: 'none', rx: 4 })]),
    label(78, rowB + 26, 'នាវាដឹកប្រេង', { size: 12, weight: 700, halo: H.sea }),
    arr(132, rowB + 48, L + 16, rowB + 48, '#6d28d9', { sw: 3 }),
    // exports
    ship(78, 230, '#0369a1', [rect(52, 225, 12, 10, { fill: '#f97316', stroke: 'none' }), rect(66, 225, 12, 10, { fill: '#22c55e', stroke: 'none' }), rect(80, 225, 12, 10, { fill: '#eab308', stroke: 'none' })]),
    arr(L + 150, 232, 132, 232, '#0369a1', { sw: 3.4 }),
    label(L + 92, 222, 'នាំចេញផលិតផលសម្រេច', { size: 12, weight: 700, color: '#0369a1', halo: '#e7e5e4' }),
    label(78, 268, '→ ទៅក្រៅប្រទេស', { size: 11.5, color: '#0369a1', halo: H.sea }),
    // expressway to the city
    line(bx[1] + 70, 246, W, 246, { stroke: '#57534e', sw: 10 }),
    line(bx[1] + 70, 246, W, 246, { stroke: '#facc15', sw: 1.6, dash: '10 8' }),
    label(660, 272, 'ផ្លូវល្បឿនលឿន', { size: 12, weight: 700, halo: '#dcfce7' }),
    [[600, 150], [640, 135], [690, 160], [725, 140], [620, 350], [690, 360], [660, 330]].map(([x, y], i) => (i < 4 ? iconHouse(x, y, 1.3, '#a16207') : iconFactory(x, y, 1.3, G.orange))),
    label(660, 196, 'ទីក្រុង (ដូចអូសាកា)', { size: 12.5, weight: 700, halo: '#dcfce7' }),
    label(660, 396, 'រោងចក្ររថយន្ត · ម៉ាស៊ីន', { size: 12, halo: '#dcfce7' }),
    t(W / 2, 470, 'វត្ថុធាតុដើមចូលតាមសមុទ្រ — ផលិតផលសម្រេចចេញតាមសមុទ្រ', { size: 13, weight: 700 }),
    t(W / 2, 490, 'គ្មានការដឹកជញ្ជូនផ្លូវគោកឆ្ងាយ ដែលថ្លៃ', { size: 12, color: C.mute }),
  ]);
}

// ---------------------------------------------------------------------------
// 7.7 Cars, brain industries, trade

function crate(x, y, n = 1, c = '#d97706') {
  return Array.from({ length: n }, (_, i) => rect(x + (i % 4) * 15, y - Math.floor(i / 4) * 13, 13, 11, { fill: c, stroke: '#92400e', sw: 0.8 }));
}

function justInTime() {
  const H2 = 480;
  const A = 74;
  const B = 280;
  return svg(W, H2, [
    title(W, 'ផលិតកម្មបែបប្រពៃណី ធៀបនឹង «ទាន់ពេលវេលា»'),
    // traditional
    rect(10, A - 8, W - 20, 178, { fill: '#fff7ed', stroke: '#fdba74', sw: 1.2, rx: 10 }),
    t(24, A + 14, 'ក. ផលិតកម្មបែបប្រពៃណី', { size: 14.5, weight: 700, anchor: 'start', color: '#9a3412' }),
    card(28, A + 34, 150, 74, 'អ្នកផ្គត់ផ្គង់', ['នៅឆ្ងាយ'], { headFill: '#e2e8f0', size: 13.5 }),
    block(184, A + 71, 296, A + 71, 22, '#fb923c'),
    t(238, A + 50, 'ដឹកច្រើន ម្ដង', { size: 12, weight: 700, color: '#9a3412' }),
    card(304, A + 26, 170, 130, 'ឃ្លាំងស្តុកធំ', [], { headFill: '#fed7aa', size: 13.5 }),
    crate(328, A + 104, 12),
    t(389, A + 140, 'ចំណាយ · លុយកក', { size: 12.5, weight: 700, color: G.red }),
    block(480, A + 71, 584, A + 71, 22, '#fb923c'),
    card(592, A + 34, 150, 74, 'ខ្សែដំឡើង', ['រថយន្ត'], { headFill: '#dbeafe', size: 13.5 }),
    // just in time
    rect(10, B - 8, W - 20, 186, { fill: '#f0fdf4', stroke: '#86efac', sw: 1.2, rx: 10 }),
    t(24, B + 14, 'ខ. «ទាន់ពេលវេលា» (Just-in-time)', { size: 14.5, weight: 700, anchor: 'start', color: '#166534' }),
    card(28, B + 30, 170, 84, 'PME អ្នកផ្គត់ផ្គង់', ['នៅជិតរោងចក្រ'], { headFill: '#dcfce7', size: 13.5 }),
    card(592, B + 30, 150, 84, 'ខ្សែដំឡើង', ['រថយន្ត'], { headFill: '#dbeafe', size: 13.5 }),
    [B + 52, B + 72, B + 92].map((y, i) => [arr(204, y, 584, y, G.green, { sw: 2.2 }), crate(250 + i * 90, y - 3, 1, '#4ade80')]),
    t(394, B + 46, 'តិចៗ ច្រើនដងក្នុងមួយថ្ងៃ · ផ្ទាល់ទៅខ្សែដំឡើង', { size: 12.5, weight: 700, color: '#166534' }),
    iconHouse(470, B + 128, 1.4, '#a8a29e'), cross(470, B + 128, 13, G.red, 3),
    t(492, B + 134, 'គ្មានឃ្លាំង', { size: 12.5, weight: 700, color: G.red, anchor: 'start' }),
    path(`M667,${B + 118} L667,${B + 156} L113,${B + 156} L113,${B + 120}`, { stroke: '#7c3aed', sw: 2, dash: '6 4', fill: 'none' }),
    arr(113, B + 130, 113, B + 118, '#7c3aed', { sw: 2 }),
    rect(260, B + 144, 26, 20, { fill: '#ede9fe', stroke: '#7c3aed', sw: 1.4, rx: 2 }),
    t(273, B + 158, 'K', { size: 11, weight: 700, color: '#7c3aed' }),
    label(296, B + 160, 'កាតបញ្ជា «កានបាន»៖ ស្នើតែចំនួនដែលត្រូវការ', { size: 12, weight: 700, color: '#6d28d9', anchor: 'start', halo: '#f0fdf4' }),
    t(W / 2, H2 - 14, 'គ្មានស្តុក = គ្មានលុយកកក្នុងឃ្លាំង · តែត្រូវការដឹកជញ្ជូនទាន់ម៉ោងជានិច្ច', { size: 12.5, color: C.mute }),
  ]);
}

function tradeStructure() {
  const y0 = 84;
  const h = 320;
  const xa = 150;
  const xb = 494;
  const bw = 130;
  const imp = [['ថាមពល (ប្រេង ឧស្ម័ន ធ្យូងថ្ម)', 50, '#475569'], ['វត្ថុធាតុដើម (រ៉ែ ឈើ កប្បាស)', 17, '#b45309'], ['អាហារ', 10, '#16a34a'], ['ផលិតផលឧស្សាហកម្ម', 23, '#93c5fd']];
  let acc = 0;
  const impBars = imp.map(([nm, p, c]) => {
    const hh = (p / 100) * h;
    const y = y0 + h - acc - hh;
    acc += hh;
    return [
      rect(xa, y, bw, hh, { fill: c, stroke: '#ffffff', sw: 1.5 }),
      t(xa + bw / 2, y + hh / 2 + 5, `≈ ${p}%`, { size: 14, weight: 700, color: c === '#93c5fd' ? C.ink : '#ffffff' }),
      t(xa - 10, y + hh / 2 + 5, nm, { size: 12, anchor: 'end', weight: 700 }),
    ];
  });
  const hx = (98 / 100) * h;
  const items = ['រថយន្ត', 'ម៉ាស៊ីនបង្កើតម៉ាស៊ីន', 'ឧបករណ៍សំឡេង', 'គ្រឿងអេឡិចត្រូនិក', 'សឺមីកុងឌុចទ័រ', 'មនុស្សយន្ត'];
  return svg(W, 470, [
    title(W, 'រចនាសម្ព័ន្ធពាណិជ្ជកម្មជប៉ុន'),
    t(xa + bw / 2, y0 - 14, 'នាំចូល', { size: 16, weight: 700 }),
    t(xb + bw / 2, y0 - 14, 'នាំចេញ', { size: 16, weight: 700 }),
    impBars,
    rect(xb, y0 + h - hx, bw, hx, { fill: '#1d4ed8', stroke: '#ffffff', sw: 1.5 }),
    rect(xb, y0, bw, h - hx, { fill: '#cbd5e1', stroke: '#ffffff', sw: 1 }),
    t(xb + bw / 2, y0 + 34, '98%', { size: 20, weight: 700, color: '#ffffff' }),
    items.map((s, i) => t(xb + bw / 2, y0 + 78 + i * 36, s, { size: 12.5, color: '#ffffff' })),
    t(xb + bw + 10, y0 + 8, 'ផ្សេងៗ 2%', { size: 12, anchor: 'start', color: C.mute }),
    tl(xb + bw + 10, y0 + 150, ['ផលិតផល', 'ឧស្សាហកម្ម', 'តម្លៃបន្ថែមខ្ពស់'], { size: 13, weight: 700, anchor: 'start', color: '#1d4ed8', lh: 20 }),
    // process
    arr(xa + bw + 8, 250, 352, 250, C.ink, { sw: 2.4 }),
    iconFactory(372, 252, 1.8, G.orange),
    arr(396, 250, xb - 8, 250, C.ink, { sw: 2.4 }),
    t(330, 228, 'ទិញវត្ថុធាតុដើម', { size: 12, anchor: 'middle' }),
    t(372, 292, 'កែច្នៃ', { size: 13, weight: 700, color: G.orange }),
    t(440, 228, 'លក់ផលិតផលថ្លៃ', { size: 12, anchor: 'middle' }),
    t(W / 2, 436, 'នាំចូលវត្ថុធាតុដើម និងថាមពល — នាំចេញផលិតផលតម្លៃបន្ថែមខ្ពស់', { size: 13, weight: 700 }),
    t(W / 2, 458, 'ចំណែកនាំចូលប្រហាក់ប្រហែល (ដើមទសវត្ស 1980)', { size: 11.5, color: C.mute }),
  ]);
}

export const FIGS7 = {
  'japan-archipelago-map': archipelago,
  'japan-plate-tectonics': plateTectonics,
  'japan-age-pyramids': agePyramids,
  'japan-food-imports': foodImports,
  'japan-economic-dualism': economicDualism,
  'japan-crisis-strategy': crisisStrategy,
  'japan-in-the-world': inTheWorld,
  'japan-kombinat-port': kombinatPort,
  'japan-just-in-time': justInTime,
  'japan-trade-structure': tradeStructure,
};
