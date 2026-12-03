// Chapter 3 (Southeast Asia and the Middle East) figures.
import {
  C, H, svg, text, line, path, circle,
  label, mapView, countries, countryD, mapFrame, city, geoLabel, geoLine, legend, node, ALL,
} from './lib.mjs';

const W = 760;

/** Label with a thin leader line from a map point (for small countries). */
function leader(v, lo, la, tx, ty, s, o = {}) {
  const [x, y] = v.p(lo, la);
  const [lx, ly] = v.p(tx, ty);
  return [
    line(x, y, lx + (o.anchor === 'end' ? 4 : -4), ly - 4, { stroke: o.color ?? C.ink, sw: 0.9 }),
    circle(x, y, 2.2, o.color ?? C.ink, o.color ?? C.ink, 1),
    label(lx, ly, s, { size: o.size ?? 13, weight: o.weight ?? 700, color: o.color ?? C.ink, anchor: o.anchor ?? 'end' }),
  ];
}

export const FIGS3 = {
  'southeast-asia-independence': () => {
    const v = mapView({ lon: [92, 128], lat: [-11, 24], x: 0, y: 0, w: W });
    const UK = ['#fecaca', H.red];
    const FR = ['#bfdbfe', C.blue];
    const NL = [H.orangeL, H.orange];
    const US = [C.violetL, C.violet];
    const PT = [H.slateL, H.slate];
    const TH = ['#fde68a', C.amber];
    const fill = { MMR: UK, MYS: UK, BRN: UK, VNM: FR, LAO: FR, KHM: FR, IDN: NL, PHL: US, TLS: PT, THA: TH };
    const body = [countries(v, ALL, { fill: H.land })];
    for (const [c, [f, s]] of Object.entries(fill)) body.push(countries(v, [c], { fill: f, stroke: s, sw: 1.1 }));
    const yr = (lo, la, name, year, color, o = {}) => [
      geoLabel(v, lo, la, name, { size: o.size ?? 14, weight: 700, color }),
      geoLabel(v, lo, la - 0.95, year, { size: o.ysize ?? 15, weight: 700, color: C.ink }),
    ];
    const [sx, sy] = v.p(103.82, 1.35);
    body.push(
      yr(96.2, 21.6, 'ភូមា', '1948', H.red),
      yr(101.0, 15.6, 'ថៃ', 'មិនដែលជាអាណានិគម', C.amber, { ysize: 12 }),
      yr(102.8, 19.6, 'ឡាវ', '1953', C.blue, { size: 13 }),
      yr(104.9, 13.1, 'កម្ពុជា', '1953', C.blue, { size: 13 }),
      yr(108.6, 15.6, 'វៀតណាម', '1945', C.blue),
      yr(122.4, 13.3, 'ហ្វីលីពីន', '1946', C.violet),
      yr(102.1, 4.6, 'ម៉ាឡេស៊ី', '1957', H.red),
      yr(115.2, 5.6, 'ព្រុយណេ', '1984', H.red, { size: 12.5, ysize: 13 }),
      yr(113.5, -1.2, 'ឥណ្ឌូណេស៊ី', '1945', H.orange, { size: 16 }),
      yr(125.6, -10.0, 'ទីម័រខាងកើត', '2002', H.slate, { size: 12, ysize: 12.5 }),
      circle(sx, sy, 4.5, H.red, H.paper, 1.4),
      label(sx + 8, sy + 16, 'សិង្ហបុរី 1965', { size: 12.5, weight: 700, color: H.red, anchor: 'start' }),
      geoLabel(v, 103.5, 22.9, 'ចិន', { size: 14, color: C.mute }),
      geoLabel(v, 93.4, 23.2, 'ឥណ្ឌា', { size: 13, color: C.mute }),
      geoLabel(v, 113.5, 13.5, 'សមុទ្រចិនខាងត្បូង', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 96.0, 3.0, 'មហាសមុទ្រឥណ្ឌា', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 125.0, 20.5, 'មហាសមុទ្រប៉ាស៊ីហ្វិក', { size: 13, italic: true, color: C.blue }),
    );
    const h = Math.round(v.h);
    return svg(W, h + 98, [
      mapFrame(v, body),
      text(24, h + 26, 'ប្រទេសអាណានិគម (ពណ៌) · លេខ = ឆ្នាំឯករាជ្យ', { size: 13, weight: 700, anchor: 'start' }),
      legend(24, h + 52, [[UK[0], 'អង់គ្លេស', UK[1]], [FR[0], 'បារាំង', FR[1]]]),
      legend(190, h + 52, [[NL[0], 'ហូឡង់', NL[1]], [US[0], 'សហរដ្ឋអាមេរិក', US[1]]]),
      legend(390, h + 52, [[PT[0], 'ព័រទុយហ្គាល់ (បន្ទាប់មកឥណ្ឌូណេស៊ី)', PT[1]], [TH[0], 'ថៃ — រក្សាឯករាជ្យបាន', TH[1]]]),
    ]);
  },

  'vietnam-divided-1954': () => {
    const v = mapView({ lon: [99, 112], lat: [8, 24], x: 0, y: 0, w: 620 });
    const north = [[99, 24.5], [112, 24.5], [112, 17.0], [99, 17.0]];
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['VNM'], { fill: '#bfdbfe', stroke: C.blue, sw: 1.1 }),
      `<clipPath id="vnm"><path d="${countryD(v, 'VNM')}"/></clipPath>`,
      `<g clip-path="url(#vnm)">`,
      geoLine(v, north, { close: true, fill: '#fecaca', stroke: 'none' }),
      '</g>',
      countries(v, ['VNM'], { fill: 'none', stroke: C.ink, sw: 1.1 }),
      countries(v, ['KHM'], { fill: C.emeraldL, stroke: C.emerald, sw: 1.1 }),
      countries(v, ['LAO'], { fill: C.violetL, stroke: C.violet, sw: 1.1 }),
      geoLine(v, [[106.1, 17.0], [107.6, 17.0]], { stroke: H.red, sw: 3, dash: '8 5' }),
      geoLabel(v, 108.5, 17.15, 'ខ្សែស្របទី 17', { size: 14, weight: 700, color: H.red, anchor: 'start' }),
      geoLabel(v, 108.5, 16.75, '(ហ្សឺណែវ 1954)', { size: 12, color: H.red, anchor: 'start' }),
      geoLabel(v, 105.0, 22.35, 'វៀតណាមខាងជើង', { size: 16, weight: 700, color: H.red }),
      geoLabel(v, 105.0, 21.95, '(កុម្មុយនិស្ត)', { size: 12.5, color: H.red }),
      geoLabel(v, 107.9, 13.4, 'វៀតណាមខាងត្បូង', { size: 16, weight: 700, color: C.blue }),
      geoLabel(v, 107.9, 13.0, '(គាំទ្រដោយអាមេរិក)', { size: 12.5, color: C.blue }),
      geoLabel(v, 104.6, 12.9, 'កម្ពុជា', { size: 15, weight: 700, color: C.emerald }),
      geoLabel(v, 103.0, 19.2, 'ឡាវ', { size: 15, weight: 700, color: C.violet }),
      geoLabel(v, 101.0, 15.4, 'ថៃ', { size: 14, color: C.mute }),
      geoLabel(v, 104.5, 23.3, 'ចិន', { size: 14, color: C.mute }),
      geoLabel(v, 110.0, 12.0, 'សមុទ្រចិនខាងត្បូង', { size: 12.5, italic: true, color: C.blue }),
      geoLabel(v, 107.9, 19.6, 'ឈូងសមុទ្រតុងកឹង', { size: 12, italic: true, color: C.blue }),
      city(v, 105.85, 21.03, 'ហាណូយ', { capital: true, dot: H.red, weight: 700, anchor: 'end', dx: -8, dy: 14 }),
      city(v, 106.68, 20.86, 'ហៃផុង', { dx: 7, dy: -4 }),
      city(v, 106.7, 10.78, 'ព្រៃនគរ', { capital: true, dot: C.blue, weight: 700, dx: 8, dy: 4 }),
      city(v, 107.58, 16.47, 'ហ្វេ', { dx: 7, dy: 6 }),
      city(v, 104.92, 11.56, 'ភ្នំពេញ', { anchor: 'end', dx: -7, dy: 13 }),
      city(v, 102.6, 17.97, 'វៀងចន្ទ', { anchor: 'end', dx: -7, dy: 4 }),
    ];
    const [dx, dy] = v.p(103.02, 21.39);
    body.push(
      path(`M${dx},${dy - 9} L${dx + 2.6},${dy - 3} L${dx + 9},${dy - 3} L${dx + 4},${dy + 1.5} L${dx + 6},${dy + 8} L${dx},${dy + 4} L${dx - 6},${dy + 8} L${dx - 4},${dy + 1.5} L${dx - 9},${dy - 3} L${dx - 2.6},${dy - 3} Z`, { fill: H.orange, stroke: H.paper, sw: 1 }),
      label(dx - 10, dy - 12, 'ឌៀនបៀនភូ (1954)', { size: 13, weight: 700, color: H.orange, anchor: 'start' }),
    );
    const h = Math.round(v.h);
    return svg(620, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [['#fecaca', 'វៀតណាមខាងជើង', H.red]]),
      legend(190, h + 32, [['#bfdbfe', 'វៀតណាមខាងត្បូង', C.blue]]),
      legend(370, h + 32, [['line', 'ខ្សែបែងចែក 1954–1975', H.red]], { dash: ['8 5'] }),
    ]);
  },

  'thailand-political-cycle': () => {
    const cx = 380;
    const cy = 250;
    const R = 150;
    const steps = [
      ['រដ្ឋប្រហារយោធា', 'យោធាដណ្ដើមអំណាច', H.redL, H.red],
      ['រដ្ឋធម្មនុញ្ញថ្មី', 'លុបចោលច្បាប់ចាស់', C.amberL, C.amber],
      ['ការបោះឆ្នោត', 'បង្កើតសភាថ្មី', C.blueL, C.blue],
      ['រដ្ឋាភិបាលស៊ីវិល', 'វិបត្តិ ឬបាតុកម្ម', C.emeraldL, C.emerald],
    ];
    const bw = 190;
    const bh = 64;
    const pos = steps.map((_, i) => {
      const a = (-90 + i * 90) * (Math.PI / 180);
      return [cx + R * 1.45 * Math.cos(a), cy + R * Math.sin(a)];
    });
    const out = [text(W / 2, 30, 'វដ្ដនយោបាយថៃក្រោយបដិវត្តន៍ 1932', { size: 17, weight: 700 })];
    // Clockwise arcs between neighbouring boxes.
    for (let i = 0; i < 4; i++) {
      const [x1, y1] = pos[i];
      const [x2, y2] = pos[(i + 1) % 4];
      const mx = (x1 + x2) / 2 + (x1 + x2 - 2 * cx) * 0.35;
      const my = (y1 + y2) / 2 + (y1 + y2 - 2 * cy) * 0.35;
      const sx = x1 + (x2 > x1 ? bw / 2 : -bw / 2) * (Math.abs(y2 - y1) < 1 ? 1 : 0.55);
      const sy = y1 + (y2 > y1 ? bh / 2 : -bh / 2);
      const ex = x2 + (x1 > x2 ? bw / 2 : -bw / 2) * 0.55;
      const ey = y2 + (y1 > y2 ? bh / 2 : -bh / 2) * 0.2;
      out.push(`<path d="M${sx.toFixed(1)},${sy.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${C.line}" stroke-width="2.2" marker-end="url(#ah-ink)"/>`);
    }
    steps.forEach(([t, b, f, s], i) => {
      const [x, y] = pos[i];
      out.push(node(x - bw / 2, y - bh / 2, bw, bh, t, [b], { fill: f, stroke: s, size: 16, bodySize: 12.5 }));
    });
    out.push(circle(cx, cy, 70, '#fef9c3', H.gold, 2));
    out.push(text(cx, cy - 12, 'ព្រះមហាក្សត្រ', { size: 16, weight: 700, color: C.amber }));
    out.push(text(cx, cy + 8, 'អ្នកសម្របសម្រួល', { size: 12.5 }));
    out.push(text(cx, cy + 26, '(ឧ. វិបត្តិ 1973)', { size: 12, color: C.mute }));
    out.push(text(cx, 478, 'យោធាថៃជាកម្លាំងនយោបាយសំខាន់ — រដ្ឋប្រហារកើតឡើងម្ដងហើយម្ដងទៀត', { size: 13, color: C.mute }));
    return svg(W, 496, out);
  },

  'middle-east-map': () => {
    const v = mapView({ lon: [20, 63], lat: [11, 42], x: 0, y: 0, w: W });
    const main = ['TUR', 'SYR', 'IRN', 'IRQ', 'LBN', 'JOR', 'ISR', 'SAU', 'YEM', 'EGY', 'SDN', 'LBY'];
    const fills = { TUR: C.blueL, SYR: H.greenL, IRN: C.violetL, IRQ: H.orangeL, LBN: H.pinkL, JOR: H.tealL, ISR: '#bfdbfe', SAU: '#fde68a', YEM: H.slateL, EGY: C.amberL, SDN: H.greenL, LBY: H.pinkL };
    const toTripoli = [[44.39, 35.47], [43.4, 35.0], [42.35, 34.15], [40.9, 34.4], [38.8, 34.6], [36.7, 34.7], [35.84, 34.44]];
    const toHaifa = [[42.35, 34.15], [40.5, 33.4], [38.2, 32.5], [36.2, 32.35], [35.5, 32.6], [34.99, 32.79]];
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, main, { fills, stroke: C.mute, sw: 0.9 }),
      countries(v, ['PSX'], { fill: H.land, stroke: C.mute, sw: 0.8 }),
      geoLine(v, toTripoli, { stroke: C.ink, sw: 4.5 }), geoLine(v, toTripoli, { stroke: H.orange, sw: 2.5 }),
      geoLine(v, toHaifa, { stroke: C.ink, sw: 4.5 }), geoLine(v, toHaifa, { stroke: H.orange, sw: 2.5 }),
      geoLabel(v, 35.0, 39.0, 'ទួរគី', { size: 15, weight: 700 }),
      geoLabel(v, 39.2, 35.6, 'ស៊ីរី', { size: 14, weight: 700 }),
      geoLabel(v, 43.8, 32.2, 'អ៊ីរ៉ាក់', { size: 15, weight: 700 }),
      geoLabel(v, 54.5, 32.6, 'អ៊ីរ៉ង់', { size: 16, weight: 700 }),
      geoLabel(v, 45.0, 23.6, 'អារ៉ាប៊ីសាអូឌីត', { size: 16, weight: 700 }),
      geoLabel(v, 47.5, 15.6, 'យេម៉ែន', { size: 14, weight: 700 }),
      geoLabel(v, 29.6, 26.4, 'អេហ្ស៊ីប', { size: 16, weight: 700 }),
      geoLabel(v, 30.5, 16.4, 'ស៊ូដង់', { size: 15, weight: 700 }),
      geoLabel(v, 22.8, 27.4, 'លីប៊ី', { size: 15, weight: 700 }),
      geoLabel(v, 37.3, 30.6, 'ហ្ស៊កដានី', { size: 12.5, weight: 700 }),
      leader(v, 35.84, 34.44, 31.0, 35.3, 'ទ្រីប៉ូលី', { color: H.orange }),
      leader(v, 35.9, 33.75, 31.0, 34.3, 'លីបង់'),
      leader(v, 34.99, 32.79, 31.0, 33.3, 'ហៃហ្វា', { color: H.orange }),
      leader(v, 34.85, 31.2, 31.0, 32.3, 'អ៊ីស្រាអែល'),
      geoLabel(v, 24.5, 34.6, 'សមុទ្រមេឌីទែរ៉ាណេ', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 38.4, 20.4, 'សមុទ្រក្រហម', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 51.6, 27.6, 'ឈូងសមុទ្រពែក្ស', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 33.0, 41.5, 'សមុទ្រខ្មៅ', { size: 13, italic: true, color: C.blue }),
      city(v, 44.39, 35.47, 'គីរគុក', { dot: H.orange, weight: 700, dx: 8, dy: -4 }),
      city(v, 35.84, 34.44, '', { dot: H.orange }),
      city(v, 34.99, 32.79, '', { dot: H.orange }),
      city(v, 44.37, 33.31, 'បាកដាដ', { capital: true, size: 12, dx: 7, dy: 14 }),
      city(v, 31.24, 30.04, 'គែរ', { capital: true, size: 12, dx: -7, dy: 4, anchor: 'end' }),
      city(v, 51.39, 35.69, 'តេហេរ៉ង់', { capital: true, size: 12, dx: 7, dy: 4 }),
      city(v, 46.72, 24.69, 'រីយ៉ាដ', { capital: true, size: 12, dx: 7, dy: 14 }),
      city(v, 32.86, 39.93, 'អង់ការ៉ា', { capital: true, size: 12, dx: 7, dy: 4 }),
    ];
    const h = Math.round(v.h);
    return svg(W, h + 66, [
      mapFrame(v, body),
      line(24, h + 28, 54, h + 28, { stroke: C.ink, sw: 4.5 }), line(24, h + 28, 54, h + 28, { stroke: H.orange, sw: 2.5 }),
      text(62, h + 32, 'បំពង់បង្ហូរប្រេងពីគីរគុក ទៅទ្រីប៉ូលី (ស៊ីរី–លីបង់) និងទៅហៃហ្វា (ហ្ស៊កដានី–ប៉ាឡេស្ទីន)', { size: 13, anchor: 'start' }),
      text(24, h + 54, 'ប្រទេសមានពណ៌ = ប្រទេសទាំង 12 ក្នុងមេរៀន · ផែនទីប្រហាក់ប្រហែល', { size: 12, anchor: 'start', color: C.mute }),
    ]);
  },

  'israel-1967-map': () => {
    const v = mapView({ lon: [31.6, 37.4], lat: [27.6, 33.7], x: 0, y: 0, w: 560 });
    const sinaiBox = [[32.3, 31.8], [32.27, 30.6], [32.55, 29.95], [32.62, 29.5], [33.3, 28.4], [34.3, 27.4], [35.5, 27.4], [35.5, 31.8]];
    const gaza = [[34.22, 31.31], [34.48, 31.6], [34.56, 31.54], [34.37, 31.33], [34.27, 31.22]];
    const golan = [[35.62, 33.27], [35.82, 33.28], [35.84, 32.87], [35.72, 32.71], [35.64, 32.71], [35.6, 32.9], [35.63, 33.1]];
    const OCC = H.redL;
    const OS = H.red;
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['ISR'], { fill: '#bfdbfe', stroke: C.blue, sw: 1.4 }),
      `<clipPath id="egy"><path d="${countryD(v, 'EGY')}"/></clipPath>`,
      `<g clip-path="url(#egy)">`,
      geoLine(v, sinaiBox, { close: true, fill: OCC, stroke: 'none' }),
      '</g>',
      geoLine(v, sinaiBox.slice(0, 4), { stroke: OS, sw: 1.6, dash: '5 4' }),
      countries(v, ['PSX'], { fill: OCC, stroke: OS, sw: 1.4 }),
      geoLine(v, gaza, { close: true, fill: OCC, stroke: OS, sw: 1.4 }),
      geoLine(v, golan, { close: true, fill: OCC, stroke: OS, sw: 1.4 }),
      geoLabel(v, 33.8, 29.75, 'ឧបទ្វីបស៊ីណៃ', { size: 17, weight: 700, color: OS }),
      geoLabel(v, 33.8, 29.45, '(ពីអេហ្ស៊ីប)', { size: 12.5, color: OS }),
      geoLabel(v, 33.0, 28.7, 'ប្រគល់ឱ្យអេហ្ស៊ីបវិញ (សន្ធិសញ្ញា 1979)', { size: 11.5, color: C.mute }),
      leader(v, 34.36, 31.42, 33.3, 31.9, 'តំបន់កាសា', { color: OS }),
      label(...(([x, y]) => [x, y + 15])(v.p(33.3, 31.9)), '(ពីអេហ្ស៊ីប)', { size: 11.5, color: OS, anchor: 'end' }),
      leader(v, 35.3, 31.95, 36.35, 31.75, 'តំបន់ខាងលិច', { color: OS, anchor: 'start' }),
      label(...(([x, y]) => [x, y + 16])(v.p(36.35, 31.75)), 'ទន្លេហ្ស៊កដង់', { size: 13, weight: 700, color: OS, anchor: 'start' }),
      label(...(([x, y]) => [x, y + 31])(v.p(36.35, 31.75)), '(ពីហ្ស៊កដានី)', { size: 11.5, color: OS, anchor: 'start' }),
      leader(v, 35.75, 33.05, 36.35, 33.2, 'ខ្ពង់រាបហ្គោឡង់', { color: OS, anchor: 'start' }),
      label(...(([x, y]) => [x, y + 15])(v.p(36.35, 33.2)), '(ពីស៊ីរី)', { size: 11.5, color: OS, anchor: 'start' }),
      geoLabel(v, 34.75, 30.75, 'អ៊ីស្រាអែល', { size: 14, weight: 700, color: C.blue }),
      geoLabel(v, 32.0, 29.3, 'អេហ្ស៊ីប', { size: 15, color: C.mute }),
      geoLabel(v, 36.6, 30.3, 'ហ្ស៊កដានី', { size: 15, color: C.mute }),
      geoLabel(v, 36.9, 33.55, 'ស៊ីរី', { size: 14, color: C.mute }),
      geoLabel(v, 35.55, 33.6, 'លីបង់', { size: 12.5, color: C.mute, anchor: 'end' }),
      geoLabel(v, 36.2, 28.4, 'អារ៉ាប៊ីសាអូឌីត', { size: 13, color: C.mute }),
      geoLabel(v, 33.1, 32.9, 'សមុទ្រមេឌីទែរ៉ាណេ', { size: 13, italic: true, color: C.blue }),
      geoLabel(v, 31.68, 30.55, 'ព្រែកជីកស៊ុយអេ', { size: 11.5, italic: true, color: C.blue, anchor: 'start' }),
      city(v, 35.22, 31.78, 'យេរូសាឡឹម', { capital: false, dot: C.ink, size: 12, dx: -7, dy: 4, anchor: 'end' }),
    ];
    const h = Math.round(v.h);
    return svg(560, h + 66, [
      mapFrame(v, body),
      legend(24, h + 32, [['#bfdbfe', 'អ៊ីស្រាអែល (ព្រំដែនមុនឆ្នាំ 1967)', C.blue]]),
      legend(300, h + 32, [[OCC, 'ទឹកដីកាន់កាប់ក្នុងសង្គ្រាម 1967', OS]]),
    ]);
  },
};
