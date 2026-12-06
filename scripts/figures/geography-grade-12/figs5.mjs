// Chapter 5 (centres of the world economy) figures.
import {
  C, H, G, svg, t, tl, rect, line, path, circle, label, geoLine, mapFrame, mapView, countries, ALL, title, arr,
  landExtras, euView, euBase, ecity, usView, usBase, ucity,
} from './lib.mjs';

const W = 760;

function hubFivePowers() {
  const powers = [
    ['ហិរញ្ញវត្ថុ', 'ធនាគារ ផ្សារហ៊ុន', '#fef3c7', C.amber],
    ['ការសម្រេច', 'ទីស្នាក់ការក្រុមហ៊ុនធំៗ', '#fee2e2', G.red],
    ['ស្រាវជ្រាវ នវានុវត្តន៍', 'សាកលវិទ្យាល័យ មន្ទីរពិសោធន៍', '#dcfce7', G.green],
    ['ថ្នាំងព័ត៌មាន-ដឹកជញ្ជូន', 'ព្រលានយន្តហោះ កំពង់ផែ សារព័ត៌មាន', '#dbeafe', C.blue],
    ['នយោបាយ', 'រដ្ឋធានី អង្គការអន្តរជាតិ', '#ede9fe', C.violet],
  ];
  const cx = 380;
  const cy = 255;
  const out = [title(W, 'អំណាចទាំង 5 នៃមជ្ឈមណ្ឌលជុំវិញសេដ្ឋកិច្ច')];
  const pos = powers.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [cx + 260 * Math.cos(a), cy + 165 * Math.sin(a)];
  });
  pos.forEach(([x, y]) => out.push(line(cx, cy, x, y, { stroke: '#cbd5e1', sw: 3 })));
  out.push(circle(cx, cy, 78, '#1e293b', '#ffffff', 3));
  out.push(tl(cx, cy - 8, ['មជ្ឈមណ្ឌល', 'ជុំវិញសេដ្ឋកិច្ច'], { size: 15, weight: 700, color: '#ffffff', lh: 22 }));
  powers.forEach(([h, d, f, s], i) => {
    const [x, y] = pos[i];
    out.push(rect(x - 110, y - 36, 220, 72, { fill: f, stroke: s, sw: 2, rx: 14 }));
    out.push(t(x, y - 6, h, { size: 15, weight: 700 }), t(x, y + 18, d, { size: 12.5 }));
  });
  out.push(t(W / 2, 470, 'ឧទាហរណ៍៖ ញូយ៉ក ឡុងដ៍ ប៉ារីស តូក្យូ មានអំណាចទាំង 5 ក្នុងពេលតែមួយ', { size: 13, color: C.mute }));
  return svg(W, 486, out);
}

function stockMarkets24h() {
  const cx = 230;
  const cy = 260;
  const R = 150;
  const ang = (h) => -Math.PI / 2 + (h / 24) * Math.PI * 2;
  const P = (h, r) => [cx + r * Math.cos(ang(h)), cy + r * Math.sin(ang(h))];
  const arc = (h1, h2, r, color, sw) => {
    const [x1, y1] = P(h1, r);
    const [x2, y2] = P(h2, r);
    const large = h2 - h1 > 12 ? 1 : 0;
    return path(`M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)}`, { stroke: color, sw, fill: 'none' });
  };
  const M = [
    ['តូក្យូ', 0, 6, '#dc2626', R - 6, '09:00–15:00'],
    ['ឡុងដ៍', 8, 16.5, '#2563eb', R - 30, '08:00–16:30'],
    ['ញូយ៉ក', 14.5, 21, '#16a34a', R - 6, '09:30–16:00'],
  ];
  const out = [title(W, 'ទីផ្សារភាគហ៊ុនធំៗ ដំណើរការបន្តគ្នា 24 ម៉ោង')];
  out.push(circle(cx, cy, R + 14, '#ffffff', C.line, 1.5));
  for (let h = 0; h < 24; h++) {
    const [x1, y1] = P(h, R + 14);
    const [x2, y2] = P(h, R + (h % 3 ? 8 : 2));
    out.push(line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), { stroke: C.mute, sw: h % 3 ? 1 : 2 }));
    if (h % 3 === 0) { const [lx, ly] = P(h, R + 32); out.push(t(lx, ly + 4, `${String(h).padStart(2, '0')}:00`, { size: 12, color: C.mute })); }
  }
  M.forEach(([, h1, h2, c, r]) => out.push(arc(h1, h2, r, c, 18)));
  M.forEach(([n, h1, h2, c, r]) => { const [x, y] = P((h1 + h2) / 2, r - 34); out.push(t(x, y + 5, n, { size: 14, weight: 700, color: c })); });
  out.push(circle(cx, cy, 52, '#f1f5f9', C.line, 1), tl(cx, cy - 4, ['ម៉ោង', 'GMT'], { size: 14, weight: 700, lh: 20 }));
  // table
  out.push(rect(440, 120, 300, 40, { fill: '#e2e8f0', stroke: 'none', rx: 8 }));
  out.push(t(490, 146, 'ទីផ្សារ', { size: 14, weight: 700 }), t(600, 146, 'ម៉ោងក្នុងស្រុក', { size: 14, weight: 700 }), t(700, 146, 'GMT', { size: 14, weight: 700 }));
  M.forEach(([n, h1, h2, c, , loc], i) => {
    const y = 172 + i * 46;
    const f = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
    out.push(rect(452, y, 14, 30, { fill: c, stroke: 'none', rx: 3 }), t(476, y + 21, n, { size: 14, weight: 700, anchor: 'start' }), t(600, y + 21, loc, { size: 13 }), t(700, y + 21, `${f(h1)}–${f(h2)}`, { size: 13 }));
  });
  out.push(tl(590, 340, ['ពេលតូក្យូបិទ ឡុងដ៍បើក;', 'ពេលឡុងដ៍ជិតបិទ ញូយ៉កបើក', '→ ប្រាក់ និងភាគហ៊ុនជួញដូរពេញមួយថ្ងៃ'], { size: 13, lh: 22 }));
  return svg(W, 460, out);
}

function technopole() {
  const out = [title(W, 'គំរូតិចណូប៉ូល (បន្ទាយបច្ចេកវិទ្យា)')];
  out.push(rect(30, 60, 500, 340, { fill: '#f8fafc', stroke: C.violet, sw: 2, rx: 24, dash: '8 5' }));
  out.push(t(280, 86, 'តិចណូប៉ូល', { size: 16, weight: 700, color: '#5b21b6' }));
  const N = { uni: [140, 170], lab: [420, 170], fac: [280, 330] };
  const node = ([x, y], h, d, f, s) => [rect(x - 90, y - 34, 180, 68, { fill: f, stroke: s, sw: 2, rx: 12 }), t(x, y - 6, h, { size: 15, weight: 700 }), t(x, y + 16, d, { size: 12 })];
  out.push(arr(234, 162, 326, 162, C.ink, { sw: 2, both: true }), t(280, 150, 'ចំណេះដឹង', { size: 12.5, weight: 700 }));
  out.push(arr(170, 208, 238, 292, C.ink, { sw: 2, both: true }), t(168, 262, 'កម្មករជំនាញ', { size: 12.5, weight: 700, anchor: 'end' }));
  out.push(arr(390, 208, 322, 292, C.ink, { sw: 2, both: true }), t(392, 262, 'គំនិតថ្មី ប៉ាតង់', { size: 12.5, weight: 700, anchor: 'start' }));
  out.push(node(N.uni, 'សាកលវិទ្យាល័យ', 'បណ្ដុះជំនាញ', '#dbeafe', C.blue));
  out.push(node(N.lab, 'មន្ទីរស្រាវជ្រាវ', 'បង្កើតគំនិតថ្មី', '#dcfce7', G.green));
  out.push(node(N.fac, 'រោងចក្របច្ចេកវិទ្យាខ្ពស់', 'ផលិតផលថ្មី', '#fef3c7', C.amber));
  // support
  out.push(rect(560, 70, 180, 56, { fill: '#ede9fe', stroke: C.violet, sw: 1.5, rx: 10 }), t(650, 94, 'រដ្ឋ', { size: 14, weight: 700 }), t(650, 114, 'ថវិកា ដី ហេដ្ឋារចនា', { size: 12 }));
  out.push(rect(560, 146, 180, 56, { fill: '#fce7f3', stroke: G.pink, sw: 1.5, rx: 10 }), t(650, 170, 'ទុនឯកជន', { size: 14, weight: 700 }), t(650, 190, 'វិនិយោគ ហ៊ុន', { size: 12 }));
  out.push(arr(556, 98, 534, 120, C.violet, { sw: 2 }), arr(556, 174, 534, 184, G.pink, { sw: 2 }));
  // high-speed rail to big city
  out.push(line(530, 300, 640, 300, { stroke: '#1f2937', sw: 5 }), line(530, 300, 640, 300, { stroke: '#ffffff', sw: 2, dash: '8 6' }));
  out.push(t(585, 290, 'រថភ្លើងល្បឿនលឿន', { size: 12 }));
  [[650, 270, 20, 60], [674, 250, 22, 80], [700, 275, 18, 55], [720, 262, 18, 68]].forEach(([x, y, w, h]) => out.push(rect(x, y, w, h, { fill: '#94a3b8', stroke: '#475569', sw: 1 })));
  out.push(t(690, 352, 'ទីក្រុងធំ', { size: 14, weight: 700 }));
  out.push(t(W / 2, 432, 'ឧទាហរណ៍៖ ស៊ីលីខនវ៉ាលី (អាមេរិក) · ស៊ូគូបា (ជប៉ុន) · សូហ្វីយ៉ា-អង់ទីប៉ូលីស (បារាំង)', { size: 13, color: C.mute }));
  return svg(W, 450, out);
}

function megalopolis() {
  const out = [title(W, 'ពីទីប្រជុំក្រុង ទៅបណ្ដុំប្រជុំក្រុង និងមេកាឡូប៉ូល')];
  // (a) schematic
  out.push(rect(10, 52, 220, 380, { fill: '#ffffff', stroke: C.line, sw: 1, rx: 10 }), t(120, 78, '(ក) ការរីកលូតលាស់', { size: 14, weight: 700 }));
  [[70, 140, 18], [150, 130, 14], [110, 190, 12]].forEach(([x, y, r]) => out.push(circle(x, y, r, '#fdba74', '#c2410c', 1.2)));
  out.push(t(120, 230, 'ទីប្រជុំក្រុងដាច់ពីគ្នា', { size: 12 }));
  out.push(arr(120, 242, 120, 270, C.mute, { sw: 2 }));
  out.push(path('M50,330 Q40,290 80,288 Q110,276 150,288 Q190,292 186,330 Q190,368 140,366 Q110,380 80,366 Q44,364 50,330 Z', { fill: '#fdba74', stroke: '#c2410c', sw: 1.2 }));
  [[80, 318], [150, 312], [112, 348]].forEach(([x, y]) => out.push(circle(x, y, 5, '#9a3412', 'none', 0)));
  out.push(t(120, 398, 'រីកជាប់គ្នា →', { size: 12 }), t(120, 416, 'បណ្ដុំប្រជុំក្រុង', { size: 12, weight: 700 }));
  // (b) Europe
  const ve = euView(250, { x: 245, y: 90, lon: [-3.5, 13], lat: [43.8, 54] });
  const eu = ['lon', 'ams', 'bru', 'par', 'rur', 'fra', 'zur', 'mil', 'tur'];
  const band = [[-1.5, 53], [1, 52.8], [5.5, 53.2], [8.5, 51.8], [9.5, 49.5], [10.2, 46.6], [9.8, 44.6], [7.0, 44.6], [7.2, 46.6], [6.2, 48.6], [3.2, 48.0], [1.0, 48.2], [-0.8, 50.7]];
  out.push(rect(240, 52, 260, 380, { fill: '#ffffff', stroke: C.line, sw: 1, rx: 10 }), t(370, 78, '(ខ) មេកាឡូប៉ូលអឺរ៉ុប', { size: 14, weight: 700 }));
  out.push(mapFrame(ve, [euBase(ve, { euFill: '#fdf6e3' }), geoLine(ve, band, { close: true, fill: 'rgba(249,115,22,0.35)', stroke: '#c2410c', sw: 1.2 }), eu.map((k) => ecity(ve, k, { size: 11, dx: ['par', 'tur', 'lon'].includes(k) ? -6 : 6, anchor: ['par', 'tur', 'lon'].includes(k) ? 'end' : 'start' }))], { id: 'mge' }));
  out.push(t(370, Math.min(ve.y + ve.h + 22, 424), '«ចេកខៀវ» ឡុងដ៍ → មីឡង់', { size: 12 }));
  // (c) USA
  const vu = usView(250, { x: 505, y: 90, lon: [-80, -69], lat: [37.2, 44.2] });
  const band2 = [[-71.5, 43.2], [-70.2, 42.4], [-72.5, 41.0], [-74.5, 39.6], [-76.4, 38.6], [-77.4, 38.5], [-77.2, 39.6], [-75.3, 40.7], [-73.5, 41.8], [-71.8, 42.8]];
  out.push(rect(505, 52, 250, 380, { fill: '#ffffff', stroke: C.line, sw: 1, rx: 10 }), t(630, 78, '(គ) មេកាឡូប៉ូលអាមេរិក', { size: 14, weight: 700 }));
  out.push(mapFrame(vu, [usBase(vu, { labels: false, rivers: false }), geoLine(vu, band2, { close: true, fill: 'rgba(249,115,22,0.35)', stroke: '#c2410c', sw: 1.2 }),
    ['bos', 'ny', 'phi', 'bal', 'was'].map((k) => ucity(vu, k, { size: 11, dx: -6, anchor: 'end' })),
    (() => { const [x, y] = vu.p(-72.68, 41.76); return [circle(x, y, 3.4, C.ink, '#ffffff', 1.2), label(x + 6, y - 4, 'ហាតហ្វត', { size: 11, anchor: 'start' })]; })(),
  ], { id: 'mgu' }));
  out.push(t(630, Math.min(vu.y + vu.h + 22, 424), '«បូសវ៉ាស» បូស្តុន → វ៉ាស៊ីនតោន', { size: 12 }));
  return svg(W, 446, out);
}

function worldCentres() {
  const v = mapView({ lon: [-170, 180], lat: [-50, 75], x: 0, y: 44, w: W });
  const H2 = Math.round(v.y + v.h) + 40;
  const zone = (lo, la, rx, ry) => { const [x, y] = v.p(lo, la); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="rgba(250,204,21,0.35)" stroke="#ca8a04" stroke-width="1.2" stroke-dasharray="5 3"/>`; };
  const big = [[-74, 40.7, 'ញូយ៉ក', 8, 4, 'start'], [-0.13, 51.5, 'ឡុងដ៍', -8, -6, 'end'], [2.35, 48.86, 'ប៉ារីស', -8, 12, 'end'], [139.7, 35.7, 'តូក្យូ', 10, -6, 'start']];
  const small = [[-122.4, 37.8, 'សាន់ហ្វ្រាន់ស៊ីស្កូ', -8, -4, 'end'], [-118.2, 34, 'ឡូសអង់សឺឡេស', -8, 12, 'end'], [-96.8, 32.8, '', 0, 0, ''], [-95.4, 29.8, '', 0, 0, ''],
    [4.9, 52.4, '', 0, 0, ''], [9.2, 45.5, '', 0, 0, ''], [6.1, 46.2, '', 0, 0, ''], [8.5, 47.4, '', 0, 0, ''], [6.1, 49.6, '', 0, 0, ''],
    [135.5, 34.7, 'អូសាកា', -6, 14, 'end'], [-46.6, -23.5, 'សៅប៉ូឡូ', 8, 4, 'start'], [28, -26.2, 'ជូហានណេសប៊ឺក', 8, 4, 'start'], [103.8, 1.35, 'សិង្ហបុរី', 8, 10, 'start'], [114.2, 22.3, 'ហុងកុង', 8, 4, 'start'], [127, 37.6, 'សេអ៊ូល', -8, -4, 'end']];
  const [ux, uy] = v.p(-97, 31.3);
  const [ex, ey] = v.p(7, 48);
  return svg(W, H2, [
    title(W, 'មជ្ឈមណ្ឌលជុំវិញសេដ្ឋកិច្ចពិភពលោក'),
    mapFrame(v, [
      landExtras(v),
      countries(v, ALL, { fill: H.land }),
      zone(-95, 39, 95, 38), zone(6, 49, 34, 26), zone(137, 36, 24, 18),
      small.map(([lo, la, n, dx, dy, a]) => { const [x, y] = v.p(lo, la); return [circle(x.toFixed(1), y.toFixed(1), 4, '#2563eb', '#ffffff', 1), n ? label(x + dx, y + dy, n, { size: 11, anchor: a }) : '']; }),
      big.map(([lo, la, n, dx, dy, a]) => { const [x, y] = v.p(lo, la); return [circle(x.toFixed(1), y.toFixed(1), 8, '#dc2626', '#ffffff', 1.5), label(x + dx, y + dy, n, { size: 13, weight: 700, anchor: a })]; }),
      label(ux + 10, uy + 12, 'ដាឡាស · ហ៊ូស្តុន', { size: 11, anchor: 'start' }),
      line(ex + 6, ey + 4, ex + 40, ey + 46, { stroke: C.mute, sw: 1 }),
      label(ex + 42, ey + 58, 'អាំស្ទែដាំ មីឡង់ ហ្សឺណែវ', { size: 11, anchor: 'start' }),
      label(ex + 42, ey + 72, 'ស៊ូរិច លុចសំបួ', { size: 11, anchor: 'start' }),
    ], { id: 'wcm' }),
    circle(30, H2 - 20, 8, '#dc2626', '#ffffff', 1.5), t(44, H2 - 15, 'មជ្ឈមណ្ឌលធំ', { size: 12.5, anchor: 'start' }),
    circle(180, H2 - 20, 4, '#2563eb', '#ffffff', 1), t(192, H2 - 15, 'មជ្ឈមណ្ឌលបន្ទាប់បន្សំ', { size: 12.5, anchor: 'start' }),
    `<ellipse cx="400" cy="${H2 - 20}" rx="18" ry="9" fill="rgba(250,204,21,0.35)" stroke="#ca8a04" stroke-width="1.2" stroke-dasharray="5 3"/>`,
    t(426, H2 - 15, 'ត្រីប៉ូល (អាមេរិកខាងជើង អឺរ៉ុបខាងលិច ជប៉ុន)', { size: 12.5, anchor: 'start' }),
  ]);
}

export const FIGS5 = {
  'world-hub-five-powers': hubFivePowers,
  'stock-markets-24h': stockMarkets24h,
  'technopole-model': technopole,
  'megalopolis-diagrams': megalopolis,
  'world-economic-centres-map': worldCentres,
};
