// Chapter 2 (Cambodia 1863–1993) figures.
import {
  C, H, svg, text, lines, rect, line, path, poly, arrow, circle,
  label, mapView, countries, countryD, mapFrame, city, geoLabel, geoLine, legend, node, link, ALL,
} from './lib.mjs';

const W = 760;

// Cambodia at the 1:110m scale has only 17 points, too coarse for a map of the
// country alone, so the Cambodia-only maps use this hand-traced outline (about
// 70 points, approximate) together with the Tonle Sap lake and the main rivers.
const KH = [
  [102.91, 11.64], [102.85, 11.9], [102.76, 12.08], [102.7, 12.35], [102.53, 12.62], [102.47, 12.95], [102.4, 13.17],
  [102.35, 13.4], [102.48, 13.56], [102.56, 13.66], [102.72, 13.78], [102.88, 14.02], [103.15, 14.32], [103.55, 14.42],
  [104.05, 14.36], [104.55, 14.4], [104.95, 14.38], [105.2, 14.35], [105.45, 14.1], [105.65, 14.0], [105.9, 13.93],
  [106.15, 14.05], [106.45, 14.55], [106.75, 14.42], [107.05, 14.42], [107.38, 14.62], [107.55, 14.69], [107.48, 14.35],
  [107.6, 13.95], [107.62, 13.45], [107.48, 13.0], [107.55, 12.65], [107.55, 12.35], [107.3, 12.28], [107.0, 12.1],
  [106.75, 12.02], [106.45, 11.85], [106.42, 11.68], [106.15, 11.72], [105.95, 11.62], [105.85, 11.42], [106.15, 11.3],
  [106.22, 11.08], [106.05, 10.95], [105.85, 11.0], [105.6, 10.92], [105.3, 10.88], [105.05, 10.92], [104.95, 10.8],
  [104.75, 10.55], [104.55, 10.45], [104.45, 10.42], [104.3, 10.52], [104.15, 10.58], [103.95, 10.55], [103.75, 10.48],
  [103.55, 10.58], [103.48, 10.68], [103.62, 10.82], [103.7, 10.98], [103.45, 11.0], [103.22, 10.92], [103.1, 11.12],
  [103.08, 11.4], [102.96, 11.58], [102.91, 11.64],
];
const TONLE_SAP = [[103.62, 13.13], [103.85, 13.2], [104.05, 13.08], [104.3, 12.85], [104.52, 12.55], [104.5, 12.42], [104.3, 12.52], [104.05, 12.75], [103.8, 12.92], [103.62, 13.0]];
const TS_RIVER = [[104.5, 12.43], [104.62, 12.25], [104.72, 12.05], [104.85, 11.8], [104.93, 11.58]];
const MEKONG = [[105.9, 13.95], [105.95, 13.6], [105.97, 13.3], [106.0, 12.9], [106.02, 12.5], [105.92, 12.25], [105.72, 12.08], [105.46, 11.98], [105.25, 11.85], [105.05, 11.7], [104.93, 11.57], [105.08, 11.4], [105.25, 11.25], [105.18, 11.05], [105.12, 10.92]];
const BASSAC = [[104.93, 11.56], [104.98, 11.3], [105.02, 11.08], [105.05, 10.93]];

// Province towns used on the Cambodia maps.
const T = {
  pp: [104.92, 11.56], btb: [103.2, 13.1], srp: [103.86, 13.36], kcm: [105.46, 11.99], kra: [106.02, 12.49],
  stt: [105.97, 13.52], svr: [105.8, 11.09], tak: [104.78, 10.99], ks: [103.52, 10.63], pst: [103.92, 12.54],
  kk: [102.98, 11.62], kch: [104.67, 12.25], nl: [105.28, 11.26], snl: [106.42, 12.07], chl: [105.96, 12.26],
  kpt: [104.18, 10.61], kth: [104.89, 12.71], ksp: [104.52, 11.45], pvg: [105.32, 11.48], poi: [102.56, 13.66],
};

const khView = (w = W) => mapView({ lon: [102.1, 107.9], lat: [10.2, 14.9], x: 0, y: 0, w });

/** Neighbours, then Cambodia (traced outline), the lake and the rivers. */
function khBase(v, o = {}) {
  return [
    countries(v, ALL, { fill: H.land }),
    countries(v, ['KHM'], { fill: H.land, stroke: 'none' }),
    geoLine(v, KH, { close: true, fill: o.fill ?? '#fdf6e3', stroke: o.stroke ?? C.amber, sw: 1.6 }),
    geoLine(v, TONLE_SAP, { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
    geoLine(v, TS_RIVER, { stroke: H.seaLine, sw: 2 }),
    geoLine(v, MEKONG, { stroke: H.seaLine, sw: 2.6 }),
    geoLine(v, BASSAC, { stroke: H.seaLine, sw: 1.8 }),
    geoLabel(v, 101.2, 14.4, 'ថៃ', { size: 15, color: C.mute }),
    geoLabel(v, 106.0, 14.65, 'ឡាវ', { size: 15, color: C.mute }),
    geoLabel(v, 107.0, 11.25, 'វៀតណាម', { size: 15, color: C.mute }),
    geoLabel(v, 102.6, 10.6, 'ឈូងសមុទ្រថៃ', { size: 13, italic: true, color: C.blue }),
    o.lake === false ? '' : geoLabel(v, 104.12, 12.95, 'បឹងទន្លេសាប', { size: 11.5, italic: true, color: C.blue }),
  ];
}

/** Small aircraft symbol. */
function plane(x, y, color = C.blue) {
  return path(
    `M${x},${y - 9} L${x + 1.6},${y - 2} L${x + 9},${y + 2} L${x + 9},${y + 4} L${x + 1.6},${y + 2} L${x + 1.4},${y + 6} L${x + 4},${y + 8.5} L${x + 4},${y + 10} L${x},${y + 9} L${x - 4},${y + 10} L${x - 4},${y + 8.5} L${x - 1.4},${y + 6} L${x - 1.6},${y + 2} L${x - 9},${y + 4} L${x - 9},${y + 2} L${x - 1.6},${y - 2} Z`,
    { fill: color, stroke: color, sw: 0.6 },
  );
}

/** Anchor symbol for a port. */
function anchor(x, y, color = C.blue) {
  return [
    circle(x, y - 7, 2.6, 'none', color, 1.8),
    line(x, y - 4.5, x, y + 7, { stroke: color, sw: 2 }),
    line(x - 5, y - 1, x + 5, y - 1, { stroke: color, sw: 2 }),
    path(`M${x - 7},${y + 2} Q${x - 6},${y + 8} ${x},${y + 8} Q${x + 6},${y + 8} ${x + 7},${y + 2}`, { stroke: color, sw: 2 }),
  ];
}

/** Factory symbol (saw-tooth roof). */
function factory(x, y, color = H.orange) {
  return path(`M${x - 8},${y + 6} L${x - 8},${y - 2} L${x - 3},${y - 6} L${x - 3},${y - 2} L${x + 2},${y - 6} L${x + 2},${y - 2} L${x + 8},${y - 6} L${x + 8},${y + 6} Z`, { fill: color, stroke: H.paper, sw: 1 });
}

/** Railway: dark line with pale ties. */
function rail(v, pts, color = C.ink) {
  return [geoLine(v, pts, { stroke: color, sw: 4 }), geoLine(v, pts, { stroke: H.paper, sw: 2, dash: '5 5' })];
}

/** Event on a horizontal timeline: dot on the axis, leader line and label lines. */
function ev(x, yAxis, y, rows, o = {}) {
  const color = o.color ?? C.ink;
  const up = y < yAxis;
  const n = rows.length;
  const lh = o.lh ?? 16;
  const out = [circle(x, yAxis, o.big ? 7 : 5, o.big ? color : H.paper, color, 2)];
  out.push(line(x, up ? yAxis - 8 : yAxis + 8, x, up ? y + (n - 1) * lh + 6 : y - 15, { stroke: color, sw: 1, dash: '3 3' }));
  rows.forEach((s, i) => out.push(text(x + (o.dx ?? 0), y + i * lh, s, { size: i === 0 ? 13 : 12.5, weight: i === 0 ? 700 : 400, color: i === 0 ? color : C.ink, anchor: o.anchor ?? 'middle' })));
  return out;
}

export const FIGS2 = {
  'french-indochina-map': () => {
    const v = mapView({ lon: [98, 112], lat: [8, 23.8], x: 0, y: 0, w: 640 });
    const vnm = countryD(v, 'VNM');
    const tonkin = [[100, 24], [112, 24], [112, 19.95], [106.2, 19.95], [105.6, 20.1], [105.0, 20.2], [104.3, 20.4], [100, 20.4]];
    const cochin = [[100, 8], [112, 8], [112, 10.55], [107.6, 10.55], [107.45, 11.1], [107.2, 11.5], [106.95, 11.95], [100, 11.95]];
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['VNM'], { fill: H.goldL, stroke: C.amber, sw: 1.1 }),
      `<clipPath id="vnm"><path d="${vnm}"/></clipPath>`,
      `<g clip-path="url(#vnm)">`,
      geoLine(v, tonkin, { close: true, fill: H.orangeL, stroke: 'none' }),
      geoLine(v, cochin, { close: true, fill: H.redL, stroke: 'none' }),
      geoLine(v, tonkin.slice(2, 7), { stroke: C.amber, sw: 1.4, dash: '6 4' }),
      geoLine(v, cochin.slice(2, 7), { stroke: H.red, sw: 1.4, dash: '6 4' }),
      '</g>',
      countries(v, ['VNM'], { fill: 'none', stroke: C.amber, sw: 1.1 }),
      countries(v, ['KHM'], { fill: C.emeraldL, stroke: C.emerald, sw: 1.2 }),
      countries(v, ['LAO'], { fill: C.violetL, stroke: C.violet, sw: 1.2 }),
      geoLabel(v, 105.0, 22.05, 'តុងកឹង', { size: 16, weight: 700, color: H.orange }),
      geoLabel(v, 105.0, 21.65, '(អាណាព្យាបាល)', { size: 12, color: H.orange }),
      geoLabel(v, 108.2, 14.25, 'អាណ្ណាម', { size: 16, weight: 700, color: C.amber }),
      geoLabel(v, 108.2, 13.85, '(អាណាព្យាបាល)', { size: 12, color: C.amber }),
      geoLabel(v, 105.6, 9.75, 'កូសាំងស៊ីន', { size: 16, weight: 700, color: H.red }),
      geoLabel(v, 105.6, 9.35, '(អាណានិគមផ្ទាល់)', { size: 12, color: H.red }),
      geoLabel(v, 104.6, 13.0, 'កម្ពុជា', { size: 16, weight: 700, color: C.emerald }),
      geoLabel(v, 104.6, 12.6, '(អាណាព្យាបាល 1863)', { size: 12, color: C.emerald }),
      geoLabel(v, 102.9, 19.65, 'ឡាវ', { size: 16, weight: 700, color: C.violet }),
      geoLabel(v, 102.9, 19.25, '(អាណាព្យាបាល 1893)', { size: 12, color: C.violet }),
      city(v, 105.85, 21.03, 'ហាណូយ (រដ្ឋធានីសហព័ន្ធ)', { capital: true, dot: H.red, weight: 700, dx: 8, dy: 14 }),
      city(v, 107.58, 16.47, 'ហ្វេ', { dx: 7, dy: 4 }),
      city(v, 106.7, 10.78, 'ព្រៃនគរ', { dx: 7, dy: 4 }),
      city(v, 104.92, 11.56, 'ភ្នំពេញ', { anchor: 'end', dx: -7, dy: 13 }),
      city(v, 102.6, 17.97, 'វៀងចន្ទ', { anchor: 'end', dx: -7, dy: 4 }),
      geoLabel(v, 100.6, 15.6, 'សៀម (ថៃ)', { size: 15, color: C.mute }),
      geoLabel(v, 104.5, 23.2, 'ចិន', { size: 15, color: C.mute }),
      geoLabel(v, 98.9, 20.9, 'ភូមា', { size: 14, color: C.mute }),
      geoLabel(v, 101.6, 10.2, 'ឈូងសមុទ្រថៃ', { size: 12.5, italic: true, color: C.blue }),
      geoLabel(v, 110.6, 13.6, 'សមុទ្រចិន', { size: 12.5, italic: true, color: C.blue }),
      geoLabel(v, 110.6, 13.2, 'ខាងត្បូង', { size: 12.5, italic: true, color: C.blue }),
      geoLabel(v, 107.9, 19.45, 'ឈូងសមុទ្រតុងកឹង', { size: 12, italic: true, color: C.blue }),
    ];
    const h = Math.round(v.h);
    return svg(640, h + 92, [
      mapFrame(v, body),
      legend(24, h + 30, [[H.redL, 'អាណានិគមផ្ទាល់', H.red], [H.orangeL, 'អាណាព្យាបាល៖ តុងកឹង', C.amber]]),
      legend(250, h + 30, [[H.goldL, 'អាណាព្យាបាល៖ អាណ្ណាម', C.amber], [C.emeraldL, 'អាណាព្យាបាល៖ កម្ពុជា', C.emerald]]),
      legend(470, h + 30, [[C.violetL, 'អាណាព្យាបាល៖ ឡាវ', C.violet]]),
      text(470 + 0, h + 56, 'សហព័ន្ធបង្កើតឆ្នាំ 1887', { size: 12.5, anchor: 'start', color: C.mute }),
    ]);
  },

  'french-colonial-administration': () => {
    const gg = [70, 84, 300, 74];
    const rs = [70, 206, 300, 74];
    const rp = [70, 328, 300, 74];
    const king = [430, 206, 290, 74];
    const off = [430, 328, 290, 74];
    const fr = { fill: C.blueL, stroke: C.blue, size: 16, bodySize: 13 };
    const kh = { fill: C.amberL, stroke: C.amber, size: 16, bodySize: 13 };
    return svg(W, 470, [
      text(W / 2, 30, 'រចនាសម្ព័ន្ធអំណាចក្រោយកំណែទម្រង់ឆ្នាំ 1884', { size: 17, weight: 700 }),
      text(220, 68, 'មន្ត្រីបារាំង (អំណាចពិត)', { size: 14, weight: 700, color: C.blue }),
      text(575, 190, 'ស្ថាប័នខ្មែរ (អំណាចតែឈ្មោះ)', { size: 14, weight: 700, color: C.amber }),
      node(...gg, 'អគ្គទេសាភិបាល', ['ហាណូយ — ដឹកនាំសហព័ន្ធឥណ្ឌូចិន'], fr),
      node(...rs, 'រ៉េស៊ីដង់ស៊ុបពែរីយ៉េ', ['ភ្នំពេញ — ដឹកនាំប្រទេសកម្ពុជា'], fr),
      node(...rp, 'រ៉េស៊ីដង់ខេត្ត', ['8 ខេត្ត (បង្រួមពី 58 ខេត្ត)'], fr),
      node(...king, 'ព្រះមហាក្សត្រ', ['លែងមានសិទ្ធិសម្រេចអ្វីទៀត', 'យល់ព្រមតាមរ៉េស៊ីដង់ស៊ុបពែរីយ៉េ'], { ...kh, bodySize: 12.5 }),
      node(...off, 'មន្ត្រីខ្មែរតាមខេត្ត', ['អនុវត្តតាមបញ្ជារ៉េស៊ីដង់ខេត្ត'], kh),
      link(gg, rs, 'blue'),
      link(rs, rp, 'blue'),
      link(rs, king, 'blue'),
      link(rp, off, 'blue'),
      text(400, 236, 'ត្រួតត្រា', { size: 12, color: C.blue }),
      text(400, 358, 'បញ្ជា', { size: 12, color: C.blue }),
      path('M70,121 C20,121 20,365 66,365', { stroke: C.mute, sw: 1.4, dash: '5 4' }),
      text(16, 250, 'តែងតាំង', { size: 12, color: C.mute, anchor: 'start' }),
      text(232, 304, 'តាមសំណើរ៉េស៊ីដង់ស៊ុបពែរីយ៉េ', { size: 11.5, color: C.mute, anchor: 'start' }),
      rect(130, 424, 500, 32, { fill: H.redL, stroke: H.red, sw: 1.2, rx: 8 }),
      text(380, 445, 'លទ្ធផល៖ កម្ពុជាពីប្រទេសក្រោមអាណាព្យាបាល ក្លាយជាអាណានិគម', { size: 13.5, weight: 700, color: H.red }),
    ]);
  },

  'independence-crusade-1953': () => {
    const w = 920;
    const x0 = 40;
    const x1 = 880;
    const yA = 220;
    // Month m (1–12) and day d → x, from 1 February to 15 November 1953.
    const X = (m, d) => x0 + ((m - 2 + (d - 1) / 30) / 9.5) * (x1 - x0);
    const months = ['កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា'];
    const out = [line(x0, yA, x1, yA, { stroke: C.line, sw: 2 })];
    months.forEach((s, i) => {
      out.push(line(X(i + 2, 1), yA - 5, X(i + 2, 1), yA + 5, { stroke: C.line, sw: 1.5 }));
      out.push(text(X(i + 2, 16), yA + 22, s, { size: 12, color: C.mute }));
    });
    const bars = [
      [X(2, 9), X(5, 31), 'ការតស៊ូក្រៅប្រទេស (បារាំង កាណាដា អាមេរិក)', C.blueL, C.blue],
      [X(6, 1), X(8, 28), 'សៀមរាប · ជីវពល 400 000 នាក់', C.amberL, C.amber],
      [X(8, 29), X(11, 9), 'ការផ្ទេរអំណាច', C.emeraldL, C.emerald],
    ];
    for (const [a, b, s, f, st] of bars) {
      out.push(rect(a, yA + 34, b - a, 24, { fill: f, stroke: st, sw: 1, rx: 5 }));
      out.push(text((a + b) / 2, yA + 51, s, { size: 12, weight: 700, color: st }));
    }
    out.push(
      ev(X(2, 9), yA, 150, ['9 កុម្ភៈ', 'យាងទៅបារាំង'], { color: C.blue }),
      ev(X(3, 5), yA, 70, ['5 មីនា', 'ផ្ញើសារទៅប្រធានាធិបតី', 'វ៉ាំងសង់ អូរីយ៉ូល'], { color: C.blue }),
      ev(X(4, 12), yA, 150, ['12 មេសា', 'សន្និសីទកាសែត', 'វិទ្យុកាណាដា'], { color: C.blue }),
      ev(X(4, 19), yA, 330, ['19 មេសា', 'កាសែតញូវយ៉កថែម'], { color: C.blue }),
      ev(X(6, 12), yA, 110, ['12 មិថុនា', 'ប្រកាសនៅសៀមរាប'], { color: C.amber }),
      ev(X(8, 29), yA, 150, ['29 សីហា', 'ផ្ទេរតុលាការ', 'និងប៉ូលិស'], { color: C.emerald }),
      ev(X(10, 17), yA, 70, ['17 តុលា', 'ផ្ទេរអធិបតេយ្យភាព', 'ផ្នែកយោធា'], { color: C.emerald }),
      ev(X(11, 8), yA, 330, ['8 វិច្ឆិកា', 'យាងចូលភ្នំពេញ'], { color: C.emerald, anchor: 'end', dx: 6 }),
      ev(X(11, 9), yA, 150, ['9 វិច្ឆិកា 1953', 'ថ្ងៃឯករាជ្យជាតិ'], { color: H.red, big: true, anchor: 'end', dx: 10 }),
    );
    out.push(text(w / 2, 30, 'បូជនីយកិច្ចដើម្បីឯករាជ្យ ឆ្នាំ 1953', { size: 17, weight: 700 }));
    return svg(w, 370, out);
  },

  'cambodia-neutrality': () => {
    const west = [24, 70, 220, 120];
    const kh = [272, 78, 216, 104];
    const east = [516, 70, 220, 120];
    return svg(W, 470, [
      text(W / 2, 30, 'កម្ពុជាអព្យាក្រឹតក្នុងសង្គ្រាមត្រជាក់ (1955–1970)', { size: 17, weight: 700 }),
      node(...west, 'ប្លុកសេរី', ['សហរដ្ឋអាមេរិក', 'ថៃ · វៀតណាមខាងត្បូង'], { fill: C.blueL, stroke: C.blue, size: 16 }),
      node(...east, 'ប្លុកកុម្មុយនិស្ត', ['សហភាពសូវៀត · ចិន', 'វៀតណាមខាងជើង'], { fill: H.redL, stroke: H.red, size: 16 }),
      node(...kh, 'កម្ពុជា', ['នយោបាយអព្យាក្រឹត', 'មិនចូលប្លុកណាមួយ'], { fill: C.emeraldL, stroke: C.emerald, size: 18, sw: 2.4 }),
      arrow(250, 130, 266, 130, 'blue', { sw: 2.5 }),
      arrow(510, 130, 494, 130, 'rose', { sw: 2.5 }),
      text(134, 218, 'សម្ពាធ៖', { size: 13, weight: 700, color: C.blue }),
      lines(134, 240, ['ថៃគាំទ្រពួកខ្មែរសេរី', 'បិទព្រំដែន ប៉ះទង្គិចយោធា', 'ជំនួយភាគច្រើនជាជំនួយយោធា'], { size: 12.5, lh: 19 }),
      text(626, 218, 'សម្ពាធ៖', { size: 13, weight: 700, color: H.red }),
      lines(626, 240, ['ទ័ពវៀតកុង និងវៀតណាមខាងជើង', 'ឈ្លានពានខេត្តតាមព្រំដែន'], { size: 12.5, lh: 19 }),
      text(380, 218, 'ជំហានសំខាន់ៗ', { size: 13, weight: 700, color: C.emerald }),
      lines(380, 240, ['1955 សន្និសីទបានដុង', '14 ធ្នូ 1955 ចូលជាសមាជិក UN', '1963 បដិសេធជំនួយអាមេរិក', '1965 ផ្ដាច់ទំនាក់ទំនងការទូត', 'ជាមួយអាមេរិក'], { size: 12.5, lh: 19 }),
      rect(24, 344, 712, 40, { fill: H.orangeL, stroke: H.orange, sw: 1.2, rx: 8 }),
      text(380, 369, 'ប្រទេសជិតខាង (វៀតណាម ឡាវ) កំពុងស្ថិតក្នុងសង្គ្រាម — កម្ពុជារស់នៅដោយសន្តិភាពប្រមាណ 15 ឆ្នាំ', { size: 13, weight: 700, color: H.orange }),
      arrow(380, 392, 380, 412, 'ink'),
      text(380, 438, '18 មីនា 1970៖ រដ្ឋប្រហារ — នយោបាយអព្យាក្រឹតត្រូវបញ្ចប់', { size: 14, weight: 700, color: H.red }),
    ]);
  },

  'sangkum-infrastructure-map': () => {
    const v = khView();
    const P = (k) => v.p(...T[k]);
    const road4 = [T.pp, [104.52, 11.45], [104.25, 11.32], [103.98, 11.05], [103.8, 10.85], [103.6, 10.68], T.ks];
    const rail2 = [T.pp, [104.85, 11.25], T.tak, [104.5, 10.78], T.kpt, [103.9, 10.62], [103.65, 10.62], T.ks];
    const rail1 = [T.pp, [104.5, 11.95], [104.2, 12.3], T.pst, [103.55, 12.85], T.btb, [102.97, 13.59], T.poi];
    const [ksx, ksy] = P('ks');
    const [ppx, ppy] = P('pp');
    const [srx, sry] = P('srp');
    const body = [
      khBase(v),
      rail(v, rail1, C.mute),
      geoLine(v, road4, { stroke: H.red, sw: 4 }),
      rail(v, rail2),
      anchor(ksx - 14, ksy + 6),
      anchor(ppx + 16, ppy - 14),
      plane(ppx - 18, ppy - 4),
      plane(srx + 14, sry - 14),
      factory(...P('kcm')), factory(...P('chl')), factory(...v.p(104.3, 10.84)),
      city(v, ...T.pp, 'ភ្នំពេញ', { capital: true, dot: H.red, weight: 700, size: 14, dx: 9, dy: 16 }),
      city(v, ...T.ks, '', { dot: C.blue }),
      label(ksx + 8, ksy + 30, 'កំពង់ផែក្រុងព្រះសីហនុ', { size: 13, weight: 700, color: C.blue, anchor: 'start' }),
      label(ksx + 8, ksy + 46, '(កំពង់សោម, 1955–1960)', { size: 11.5, color: C.blue, anchor: 'start' }),
      label(ppx - 30, ppy - 2, 'ពោធិ៍ចិនតុង', { size: 11.5, color: C.blue, anchor: 'end' }),
      label(srx + 26, sry - 16, 'អាកាសយានដ្ឋានសៀមរាប (1959)', { size: 11.5, color: C.blue, anchor: 'start' }),
      city(v, ...T.srp, 'សៀមរាប', { dx: -8, dy: 16, anchor: 'end' }),
      city(v, ...T.btb, 'បាត់ដំបង', { anchor: 'end', dx: -7, dy: -4 }),
      city(v, ...T.tak, 'តាកែវ', { dx: 7, dy: 4 }),
      city(v, ...T.kpt, 'កំពត', { anchor: 'end', dx: -6, dy: 16 }),
      city(v, ...T.pst, 'ពោធិ៍សាត់', { dx: 7, dy: 4 }),
      label(...(([x, y]) => [x + 12, y + 16])(P('kcm')), 'វាយនភណ្ឌ (កំពង់ចាម)', { size: 11.5, color: H.orange, anchor: 'start' }),
      label(...(([x, y]) => [x + 12, y + 4])(P('chl')), 'ក្រដាស (ឆ្លូង)', { size: 11.5, color: H.orange, anchor: 'start' }),
      label(...(([x, y]) => [x + 12, y + 2])(v.p(104.3, 10.84)), 'ស៊ីម៉ងត៍ (ចក្រីទីង)', { size: 11.5, color: H.orange, anchor: 'start' }),
      geoLabel(v, 103.55, 11.42, 'ផ្លូវជាតិលេខ 4', { size: 13, weight: 700, color: H.red }),
      geoLabel(v, 103.55, 11.27, '(1956, 226 km)', { size: 11.5, color: H.red }),
      geoLabel(v, 104.4, 11.12, 'ផ្លូវដែកខ្សែទី 2', { size: 12.5, weight: 700, color: C.ink }),
      geoLabel(v, 104.4, 10.99, '(1960, 270 km)', { size: 11.5, color: C.ink }),
      geoLabel(v, 103.05, 12.62, 'ផ្លូវដែកខ្សែទី 1', { size: 11.5, color: C.mute }),
      geoLabel(v, 103.05, 12.48, '(សម័យបារាំង)', { size: 11, color: C.mute }),
    ];
    const h = Math.round(v.h);
    return svg(W, h + 92, [
      mapFrame(v, body),
      legend(24, h + 30, [['line', 'ផ្លូវជាតិលេខ 4', H.red], ['line', 'ផ្លូវដែកខ្សែទី 2 (ខ្សែទី 1 ពណ៌ប្រផេះ)', C.ink]]),
      anchor(338, h + 26), text(352, h + 30, 'កំពង់ផែ', { size: 13, anchor: 'start' }),
      plane(338, h + 52), text(352, h + 56, 'អាកាសយានដ្ឋាន', { size: 13, anchor: 'start' }),
      factory(498, h + 26), text(512, h + 30, 'រោងចក្រ', { size: 13, anchor: 'start' }),
    ]);
  },

  'coup-1970-causes': () => {
    const res = [240, 300, 280, 70];
    const items = [
      [[24, 92, 228, 150], 'វិបត្តិសេដ្ឋកិច្ច', ['ផ្ដាច់ជំនួយអាមេរិក (1963)', 'ជាតូបនីយកម្មពាណិជ្ជកម្ម', 'ស្រូវជាង 1/4 លក់លួចលាក់', '(1967)'], C.amberL, C.amber],
      [[266, 92, 228, 150], 'កម្លាំងកុម្មុយនិស្តរីកធំ', ['សាឡុត ស ទៅវៀតណាម', 'និងចិន (1965)', 'បះបោរសំឡូត (1967)', 'ទ័ពវៀតណាមឈរជើងព្រំដែន'], C.roseL, C.rose],
      [[508, 92, 228, 150], 'វិបត្តិផ្ទៃក្នុងរដ្ឋាភិបាល', ['លន់ នល់ – សិរីមតៈ ឃុបឃិត', '(ចុងឆ្នាំ 1969)', 'សម្ដេចគង់នៅបារាំង', 'កុបកម្មស្ថានទូត (មីនា 1970)'], C.violetL, C.violet],
    ];
    const out = [
      text(W / 2, 30, 'មូលហេតុនៃរដ្ឋប្រហារថ្ងៃទី 18 មីនា 1970', { size: 17, weight: 700 }),
      rect(12, 50, 736, 340, { fill: 'none', stroke: C.mute, sw: 1.2, rx: 12, dash: '6 5' }),
      text(28, 74, 'បរិបទ៖ សង្គ្រាមវៀតណាម និងសង្គ្រាមត្រជាក់', { size: 13, weight: 700, color: C.mute, anchor: 'start' }),
    ];
    for (const [box, t, b, f, st] of items) {
      out.push(node(...box, t, b, { fill: f, stroke: st, size: 15, bodySize: 12.5, lh: 20 }));
      out.push(link(box, res, 'ink'));
    }
    out.push(node(...res, 'រដ្ឋប្រហារ 18 មីនា 1970', ['លន់ នល់ និងសិរីមតៈ ទម្លាក់សម្ដេច សីហនុ'], { fill: H.redL, stroke: H.red, size: 16, bodySize: 12.5, sw: 2.2 }));
    out.push(arrow(380, 394, 380, 418, 'ink'));
    out.push(node(250, 422, 260, 40, '', ['9 តុលា 1970 ប្រកាសសាធារណរដ្ឋខ្មែរ'], { fill: H.slateL, stroke: C.ink, bodySize: 13.5 }));
    return svg(W, 476, out);
  },

  'khmer-republic-collapse': () => {
    const center = [270, 236, 220, 84];
    const items = [
      ['១. អំពើពុករលួយ', ['ការដឹកនាំទន់ខ្សោយ បក្សពួកនិយម'], [24, 62], C.amberL, C.amber],
      ['២. ពឹងលើជំនួយអាមេរិក', ['ឈប់ទម្លាក់គ្រាប់បែក (1973)', 'និងកាត់បន្ថយជំនួយ'], [486, 62], C.blueL, C.blue],
      ['៣. កុម្មុយនិស្តកាន់តែខ្លាំង', ['គាំទ្រដោយវៀតណាមខាងជើង និងចិន'], [10, 396], C.roseL, C.rose],
      ['៤. ការឡោមព័ទ្ធភ្នំពេញ', ['កាត់ផ្ដាច់ទន្លេមេគង្គ (មករា 1975)'], [500, 396], C.violetL, C.violet],
      ['៥. សេដ្ឋកិច្ចដួលរលំ', ['អតិផរណា កង្វះស្បៀង', 'ជនភៀសសឹក ~2 លាននាក់នៅភ្នំពេញ'], [255, 446], C.emeraldL, C.emerald],
    ];
    const out = [text(W / 2, 30, 'មូលហេតុនៃការដួលរលំរបបសាធារណរដ្ឋខ្មែរ', { size: 17, weight: 700 })];
    out.push(node(...center, 'សាធារណរដ្ឋខ្មែរដួលរលំ', ['17 មេសា 1975'], { fill: H.redL, stroke: H.red, size: 16, bodySize: 14, sw: 2.2 }));
    for (const [t, b, [x, y], f, st] of items) {
      const box = [x, y, 250, 90];
      out.push(node(...box, t, b, { fill: f, stroke: st, size: 14.5, bodySize: 12.5 }));
      out.push(link(box, center, 'ink'));
    }
    return svg(W, 556, out);
  },

  'dk-zones-map': () => {
    const v = khView();
    const zones = [
      [103.1, 12.78, 'ពាយ័ព្យ (560)', ['ពោធិ៍សាត់ បាត់ដំបង'], C.emeraldL, C.emerald],
      [104.95, 12.98, 'ឧត្តរ (303)', ['កំពង់ធំ', 'កំពង់ចាម (លិចទន្លេមេគង្គ)'], C.blueL, C.blue],
      [106.85, 13.3, 'ឦសាន (108)', ['រតនគិរី មណ្ឌលគិរី', 'ក្រចេះ ស្ទឹងត្រែង (ខ្លះ)'], C.cyanL, C.cyan],
      [105.95, 11.5, 'បូព៌ា (203)', ['ព្រៃវែង ស្វាយរៀង', 'កំពង់ចាម (កើតទន្លេមេគង្គ)'], C.roseL, C.rose],
      [104.5, 10.92, 'និរតី (405)', ['តាកែវ កំពត', 'កំពង់ស្ពឺ កណ្ដាល (ខ្លះ)'], C.amberL, C.amber],
      [103.5, 11.72, 'បស្ចិម (401)', ['កោះកុង កំពង់ឆ្នាំង', 'កំពង់ស្ពឺ (ខ្លះ)'], C.violetL, C.violet],
    ];
    const body = [khBase(v, { lake: false })];
    for (const [lo, la, t, b, f, st] of zones) {
      const [x, y] = v.p(lo, la);
      const bw = 176;
      const bh = 24 + b.length * 17;
      body.push(rect(x - bw / 2, y - bh / 2, bw, bh, { fill: f, stroke: st, sw: 1.8, rx: 9 }));
      body.push(text(x, y - bh / 2 + 19, t, { size: 15, weight: 700, color: st }));
      b.forEach((s, i) => body.push(text(x, y - bh / 2 + 38 + i * 17, s, { size: 12, color: C.ink })));
    }
    const auto = [[103.85, 14.0, 'តំបន់ស្វយ័ត 106', 'សៀមរាប ឧត្តរមានជ័យ'], [105.15, 13.98, 'តំបន់ស្វយ័ត 103', 'ព្រះវិហារ']];
    for (const [lo, la, t, s] of auto) {
      const [x, y] = v.p(lo, la);
      body.push(rect(x - 74, y - 20, 148, 40, { fill: H.slateL, stroke: H.slate, sw: 1.2, rx: 7, dash: '4 3' }));
      body.push(text(x, y - 3, t, { size: 12.5, weight: 700, color: H.slate }), text(x, y + 13, s, { size: 11.5, color: H.slate }));
    }
    body.push(
      city(v, ...T.pp, 'ភ្នំពេញ', { capital: true, dot: H.red, weight: 700, dx: 8, dy: -6 }),
      city(v, ...T.ks, 'ក្រុងកំពង់សោម (ដាច់ដោយឡែក)', { dot: H.slate, color: H.slate, size: 12, dx: -4, dy: 20, anchor: 'start' }),
    );
    const h = Math.round(v.h);
    return svg(W, h + 76, [
      mapFrame(v, body),
      text(24, h + 28, 'ស្លាកបង្ហាញតែទីតាំងប្រហាក់ប្រហែល — ព្រំដែនភូមិភាគមិនត្រូវបានគូរទេ។ 6 ភូមិភាគ 32 តំបន់ (1976)។', { size: 13, anchor: 'start', color: C.ink }),
      text(24, h + 52, '1977៖ បង្កើតភូមិភាគកណ្ដាល នៅទីតាំងអតីតភូមិភាគឧត្តរ ហើយភូមិភាគឧត្តរថ្មីផ្លាស់ទៅតំបន់សៀមរាប។', { size: 13, anchor: 'start', color: C.mute }),
    ]);
  },

  'dk-state-structure': () => {
    const party = [210, 56, 340, 72];
    const pres = [20, 186, 230, 76];
    const assem = [265, 186, 230, 76];
    const gov = [510, 186, 230, 76];
    const deps = [
      [430, 320, 'អៀង សារី', 'ការបរទេស'],
      [560, 320, 'វ៉ន វេត', 'សេដ្ឋកិច្ច'],
      [690, 320, 'សុន សេន', 'ការពារជាតិ'],
    ];
    const out = [
      text(W / 2, 30, 'រចនាសម្ព័ន្ធគ្រប់គ្រងរដ្ឋកម្ពុជាប្រជាធិបតេយ្យ', { size: 17, weight: 700 }),
      node(...party, '"អង្គការ"', ['បក្សកុម្មុយនិស្តកម្ពុជា — គណៈកម្មាធិការអចិន្ត្រៃយ៍'], { fill: H.redL, stroke: H.red, size: 16, bodySize: 12.5, sw: 2.2 }),
      node(...pres, 'គណៈប្រធានរដ្ឋ', ['ប្រធាន៖ ខៀវ សំផន', '(ប្រមុខរដ្ឋ)'], { fill: C.amberL, stroke: C.amber }),
      node(...assem, 'សភាតំណាងប្រជាជន', ['ប្រធាន៖ នួន ជា', '250 អាសនៈ'], { fill: C.amberL, stroke: C.amber }),
      node(...gov, 'រដ្ឋាភិបាល', ['នាយករដ្ឋមន្ត្រី៖ ប៉ុល ពត'], { fill: C.amberL, stroke: C.amber }),
      line(380, 128, 380, 156, { stroke: H.red, sw: 2 }),
      line(135, 156, 625, 156, { stroke: H.red, sw: 2 }),
      arrow(135, 156, 135, 182, 'rose'), arrow(380, 156, 380, 182, 'rose'), arrow(625, 156, 625, 182, 'rose'),
      text(392, 150, 'សម្រេចគ្រប់យ៉ាង', { size: 11.5, color: H.red, anchor: 'start' }),
      line(625, 262, 625, 290, { stroke: C.amber, sw: 1.8 }),
      line(430, 290, 690, 290, { stroke: C.amber, sw: 1.8 }),
      text(560, 280, 'ឧបនាយករដ្ឋមន្ត្រីបីរូប', { size: 12, color: C.amber, weight: 700 }),
    ];
    for (const [x, y, n, m] of deps) {
      out.push(line(x, 290, x, y, { stroke: C.amber, sw: 1.8 }));
      out.push(node(x - 60, y, 120, 58, n, [m], { fill: H.paper, stroke: C.amber, size: 14, bodySize: 12 }));
    }
    const lv = ['ភូមិភាគ', 'តំបន់', 'ស្រុក', 'ឃុំ / សហករណ៍'];
    out.push(text(200, 312, 'ការគ្រប់គ្រងមូលដ្ឋាន (ក្រោមអង្គការ)', { size: 13, weight: 700, color: H.slate }));
    lv.forEach((s, i) => {
      const y = 326 + i * 30;
      out.push(rect(110, y, 180, 24, { fill: H.slateL, stroke: H.slate, sw: 1, rx: 5 }));
      out.push(text(200, y + 17, s, { size: 12.5, weight: 600 }));
      if (i) out.push(arrow(200, y - 6, 200, y - 1, 'mute', { sw: 1.4 }));
    });
    return svg(W, 460, out);
  },

  'dk-cooperatives': () => {
    const st = [
      [30, 'ក្រុមប្រវាស់ដៃ', '1970–1975', ['10–30 គ្រួសារ', 'ក្នុងតំបន់រំដោះ'], 1, C.amberL, C.amber],
      [280, 'សហករណ៍កម្រិតទាប', '1975', ['ច្រើនគ្រួសារ', 'ឬភូមិមួយទាំងមូល'], 2, H.orangeL, H.orange],
      [530, 'សហករណ៍កម្រិតខ្ពស់', '1977', ['3–4 ភូមិ', 'ឬឃុំមួយទាំងមូល'], 4, H.redL, H.red],
    ];
    const out = [text(W / 2, 30, 'ការវិវត្តនៃសហករណ៍របស់ខ្មែរក្រហម', { size: 17, weight: 700 })];
    const house = (x, y, c) => poly([[x - 9, y], [x - 9, y - 10], [x, y - 18], [x + 9, y - 10], [x + 9, y]], { fill: c, stroke: C.ink, sw: 1 });
    for (const [x, t, yr, b, n, f, s] of st) {
      out.push(rect(x, 60, 200, 230, { fill: f, stroke: s, sw: 1.8, rx: 12 }));
      out.push(text(x + 100, 90, t, { size: 15.5, weight: 700, color: s }));
      out.push(text(x + 100, 114, yr, { size: 14, weight: 700 }));
      out.push(lines(x + 100, 236, b, { size: 13, lh: 20 }));
      // Houses: one per village-sized unit, laid out in a small grid.
      const k = n * 3;
      const cols = Math.min(k, 6);
      for (let i = 0; i < k; i++) {
        const cx = x + 100 + ((i % cols) - (cols - 1) / 2) * 24;
        const cy = 160 + Math.floor(i / cols) * 26;
        out.push(house(cx, cy, H.paper));
      }
    }
    out.push(arrow(236, 175, 274, 175, 'ink', { sw: 2.5 }), arrow(486, 175, 524, 175, 'ink', { sw: 2.5 }));
    out.push(rect(30, 312, 700, 40, { fill: H.slateL, stroke: H.slate, sw: 1.2, rx: 8 }));
    out.push(text(380, 337, 'ក្នុងសហករណ៍៖ រស់ ធ្វើការ និងហូបរួមគ្នា — គ្មានកម្មសិទ្ធិឯកជន', { size: 14, weight: 700, color: H.slate }));
    return svg(W, 372, out);
  },

  'dk-security-system': () => {
    const cx = 290;
    const tiers = [
      [60, 150, 'មន្ទីរ ស-21 (ទួលស្លែង)', 'ថ្នាក់ជាតិ — មន្ទីរសន្តិសុខមជ្ឈិម', H.red, H.redL],
      [150, 250, 'ថ្នាក់ភូមិភាគ', 'មន្ទីរសន្តិសុខភូមិភាគ', H.orange, H.orangeL],
      [250, 360, 'ថ្នាក់មូលដ្ឋាន', 'តំបន់ ស្រុក ឃុំ', C.amber, C.amberL],
    ];
    const half = (y) => 28 + ((y - 60) / 300) * 200;
    const out = [text(W / 2, 30, 'ប្រព័ន្ធមន្ទីរសន្តិសុខរបស់ខ្មែរក្រហម (បីថ្នាក់)', { size: 17, weight: 700 })];
    for (const [y0, y1, t, s, c, f] of tiers) {
      out.push(poly([[cx - half(y0), y0], [cx + half(y0), y0], [cx + half(y1), y1], [cx - half(y1), y1]], { fill: f, stroke: c, sw: 1.8 }));
      const my = (y0 + y1) / 2;
      out.push(text(cx, my + (y0 === 60 ? 12 : 0), t, { size: y0 === 60 ? 14 : 16, weight: 700, color: c }));
      out.push(text(cx, my + (y0 === 60 ? 30 : 20), s, { size: 12, color: C.ink }));
    }
    const notes = [
      [105, 'កម្មាភិបាល និងកងទ័ពខ្មែរក្រហម', 'ជាប់ចោទពីបទក្បត់បដិវត្តន៍', H.red],
      [200, 'យុទ្ធជន និងកម្មាភិបាល', 'ប្រព្រឹត្តកំហុសក្នុងភូមិភាគ', H.orange],
      [305, 'អតីតទាហាន មន្ត្រីសាធារណរដ្ឋ', 'ប្រជាជនសាមញ្ញ (លួចអាហារ រត់ចោល...)', C.amber],
    ];
    for (const [y, a, b, c] of notes) {
      out.push(line(cx + half(y) + 6, y, 540, y, { stroke: c, sw: 1, dash: '3 3' }));
      out.push(text(548, y - 4, a, { size: 12.5, weight: 700, color: c, anchor: 'start' }));
      out.push(text(548, y + 13, b, { size: 11.5, color: C.ink, anchor: 'start' }));
    }
    out.push(text(548, 72, 'អ្នកទោស', { size: 13, weight: 700, color: C.mute, anchor: 'start' }));
    out.push(rect(60, 380, 460, 34, { fill: H.slateL, stroke: H.slate, sw: 1.2, rx: 8 }));
    out.push(text(290, 402, 'មន្ទីរសន្តិសុខ (គុក) ជិត 200 កន្លែងនៅទូទាំងប្រទេស', { size: 13.5, weight: 700, color: H.slate }));
    return svg(W, 432, out);
  },

  'liberation-1979-map': () => {
    const v = khView();
    const E = H.red;
    const M = H.orange;
    const L = C.amber;
    const pts = [
      ['kra', 'ក្រចេះ', '30 ធ្នូ', E, -8, -10, 'end'],
      ['chl', 'ឆ្លូង', '30 ធ្នូ', E, 8, 12, 'start'],
      ['snl', 'ស្នួល', '30 ធ្នូ', E, 8, 4, 'start'],
      ['svr', 'ស្វាយរៀង', '3 មករា', E, -6, 18, 'end'],
      ['stt', 'ស្ទឹងត្រែង', '4 មករា', E, 8, -4, 'start'],
      ['nl', 'អ្នកលឿង', '5–6 មករា', M, -8, 16, 'end'],
      ['kcm', 'កំពង់ចាម', '5–6 មករា', M, -8, -12, 'end'],
      ['pp', 'ភ្នំពេញ', '7 មករា', M, -10, -16, 'end'],
      ['tak', 'តាកែវ', '7 មករា', M, -8, 12, 'end'],
      ['ks', 'កំពង់សោម', '7 មករា', M, 8, 14, 'start'],
      ['srp', 'សៀមរាប', '10 មករា', L, 8, -6, 'start'],
      ['kch', 'កំពង់ឆ្នាំង', '11 មករា', L, -8, -8, 'end'],
      ['btb', 'បាត់ដំបង', '13 មករា', L, -8, -8, 'end'],
      ['pst', 'ពោធិ៍សាត់', '14–17 មករា', L, -8, 14, 'end'],
      ['kk', 'កោះកុង', '14–17 មករា', L, 8, 4, 'start'],
    ];
    const body = [khBase(v, { lake: false })];
    const A = (a, b) => {
      const [x1, y1] = v.p(...a);
      const [x2, y2] = v.p(...b);
      const k = 0.86;
      return arrow(x1, y1, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, 'rose', { sw: 2.4, dash: '7 4' });
    };
    body.push(
      A([107.85, 12.3], T.kra), A([107.85, 13.75], T.stt), A([106.35, 10.95], T.svr), A(T.svr, T.nl), A(T.nl, T.pp),
      A(T.pp, T.kch), A(T.kch, T.pst), A(T.pst, T.btb), A(T.btb, T.srp), A(T.pp, T.tak), A(T.pp, T.ks),
    );
    for (const [k, n, d, c, dx, dy, an] of pts) {
      const [x, y] = v.p(...T[k]);
      const cap = k === 'pp';
      body.push(cap
        ? rect(x - 5, y - 5, 10, 10, { fill: c, stroke: H.paper, sw: 1.4 })
        : circle(x, y, 5, c, H.paper, 1.4));
      body.push(label(x + dx, y + dy, n, { size: cap ? 14.5 : 13, weight: 700, anchor: an }));
      body.push(label(x + dx, y + dy + 15, d, { size: 12, weight: 700, color: c, anchor: an }));
    }
    const h = Math.round(v.h);
    return svg(W, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [[E, '30 ធ្នូ 1978 – 4 មករា 1979', E]]),
      legend(260, h + 32, [[M, '5–7 មករា 1979', M]]),
      legend(420, h + 32, [[L, '10–17 មករា 1979', L]]),
      line(596, h + 28, 626, h + 28, { stroke: C.rose, sw: 2.4, dash: '7 4' }),
      text(634, h + 32, 'ទិសវាយលុក (ប្រហាក់ប្រហែល)', { size: 12, anchor: 'start' }),
    ]);
  },

  'peace-process-1987-1993': () => {
    const w = 920;
    const yA = 220;
    const X = (yr) => 40 + ((yr - 1987.5) / 6.6) * 840;
    const out = [line(X(1987.5), yA, X(1994.1), yA, { stroke: C.line, sw: 2 })];
    for (let y = 1988; y <= 1994; y++) {
      out.push(line(X(y), yA - 5, X(y), yA + 5, { stroke: C.line, sw: 1.5 }));
      out.push(text(X(y), yA + 22, String(y), { size: 12, color: C.mute }));
    }
    out.push(rect(X(1992.2), yA + 32, X(1993.75) - X(1992.2), 24, { fill: C.cyanL, stroke: C.cyan, sw: 1.2, rx: 5 }));
    out.push(text((X(1992.2) + X(1993.75)) / 2, yA + 49, 'បេសកកម្ម UNTAC (1992–1993)', { size: 12, weight: 700, color: C.cyan }));
    out.push(
      ev(X(1987.92), yA, 150, ['2 ធ្នូ 1987', 'ហ្វែរអង់តាដឺណ័រ', 'សីហនុ – ហ៊ុន សែន'], { color: C.violet }),
      ev(X(1989.33), yA, 290, ['30 មេសា 1989', 'រដ្ឋកម្ពុជា'], { color: C.blue }),
      ev(X(1989.58), yA, 80, ['កក្កដា–សីហា 1989', 'សន្និសីទប៉ារីសលើកទី 1'], { color: C.violet }),
      ev(X(1989.73), yA, 340, ['26 កញ្ញា 1989', 'វៀតណាមដកទ័ពចុងក្រោយ'], { color: C.blue }),
      ev(X(1990.69), yA, 150, ['10 កញ្ញា 1990', 'បង្កើត SNC (12 រូប)'], { color: C.violet }),
      ev(X(1991.48), yA, 290, ['23–24 មិថុនា 1991', 'ប៉ាតាយ៉ា (ភាគីទាំងបួន)'], { color: C.violet }),
      ev(X(1991.81), yA, 80, ['23 តុលា 1991', 'កិច្ចព្រមព្រៀងសន្តិភាព', 'ទីក្រុងប៉ារីស'], { color: H.red, big: true }),
      ev(X(1993.4), yA, 340, ['23–28 ឧសភា 1993', 'បោះឆ្នោត (20 គណបក្ស)'], { color: C.cyan }),
      ev(X(1993.73), yA, 150, ['24 កញ្ញា 1993', 'រដ្ឋធម្មនុញ្ញថ្មី', 'ព្រះរាជាណាចក្រកម្ពុជាទី 2'], { color: H.red, big: true, anchor: 'end', dx: 14 }),
    );
    out.push(text(w / 2, 30, 'ដំណើរការសន្តិភាពកម្ពុជា 1987–1993', { size: 17, weight: 700 }));
    return svg(w, 384, out);
  },
};
