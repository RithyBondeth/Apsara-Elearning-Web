// Chapter 1 (world history 1919–1991, global problems, globalization) figures.
import {
  C, H, svg, text, lines, rect, line, path, arrow, curveArrow, circle,
  label, mapView, countries, mapFrame, city, geoLabel, geoLine, legend, node, link, axis, ALL,
} from './lib.mjs';

const W = 760;

/** Point at distance km and bearing deg from (lon, lat) on a sphere. */
function dest(lon, lat, km, deg) {
  const R = 6371;
  const d = km / R;
  const b = (deg * Math.PI) / 180;
  const f1 = (lat * Math.PI) / 180;
  const l1 = (lon * Math.PI) / 180;
  const f2 = Math.asin(Math.sin(f1) * Math.cos(d) + Math.cos(f1) * Math.sin(d) * Math.cos(b));
  const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(f1), Math.cos(d) - Math.sin(f1) * Math.sin(f2));
  return [(l2 * 180) / Math.PI, (f2 * 180) / Math.PI];
}
const geoCircle = (lon, lat, km, from = 0, to = 360) => {
  const pts = [];
  for (let a = from; a <= to; a += 4) pts.push(dest(lon, lat, km, a));
  return pts;
};

/** Leader-line label for a short bar on a timeline. */
function tag(x, yBar, yText, s, o = {}) {
  const up = yText < yBar;
  return [
    line(x, yBar + (up ? -1 : 1) * 2, x, yText + (up ? 6 : -16), { stroke: C.mute, sw: 1 }),
    text(x, yText, s, { size: o.size ?? 13, weight: o.weight ?? 600, color: o.color ?? C.ink }),
    o.sub ? text(x, yText + 15, o.sub, { size: 11, color: C.mute }) : '',
  ];
}

export const FIGS1 = {
  'usa-separation-of-powers': () => {
    const leg = [40, 70, 250, 130];
    const exe = [470, 70, 250, 130];
    const jud = [255, 300, 250, 130];
    return svg(W, 470, [
      node(...leg, 'នីតិបញ្ញត្តិ', ['សភា (កុងគ្រេស)', 'ព្រឹទ្ធសភា + សភាតំណាងរាស្ត្រ', 'អនុម័តច្បាប់ និងថវិកា'], { fill: C.blueL, stroke: C.blue }),
      node(...exe, 'នីតិប្រតិបត្តិ', ['ប្រធានាធិបតី (អាណត្តិ 4 ឆ្នាំ)', 'អនុវត្តច្បាប់', 'អគ្គមេបញ្ជាការកងទ័ព'], { fill: C.roseL, stroke: C.rose }),
      node(...jud, 'តុលាការ', ['តុលាការកំពូល (ចៅក្រម 9 រូប)', 'កាន់តំណែងអស់មួយជីវិត', 'ពិនិត្យថាច្បាប់ស្របរដ្ឋធម្មនុញ្ញ'], { fill: C.amberL, stroke: C.amber }),
      arrow(296, 118, 464, 118, 'ink', { both: true }),
      text(380, 106, 'veto / ដាក់ទោស', { size: 12, color: C.mute }),
      arrow(180, 206, 290, 294, 'ink', { both: true }),
      text(196, 262, 'អនុម័តចៅក្រម', { size: 12, color: C.mute, anchor: 'end' }),
      arrow(580, 206, 470, 294, 'ink', { both: true }),
      text(564, 262, 'តែងតាំងចៅក្រម', { size: 12, color: C.mute, anchor: 'start' }),
      text(380, 30, 'ការបែងចែកអំណាចជាបី និងការត្រួតពិនិត្យគ្នាទៅវិញទៅមក', { size: 17, weight: 700 }),
      text(380, 225, 'រដ្ឋធម្មនុញ្ញ 1787', { size: 14, weight: 700, color: C.violet }),
    ]);
  },

  'usa-depression-cycle': () => {
    const cx = 380;
    const cy = 250;
    const boxes = [
      [cx - 130, 60, 260, 70, 'ប្រជាជនកាត់បន្ថយការទិញ', C.roseL, C.rose],
      [cx + 150, cy - 35, 220, 70, 'រោងចក្រកាត់បន្ថយផលិតកម្ម', C.amberL, C.amber],
      [cx - 130, 370, 260, 70, 'កម្មករបាត់បង់ការងារ', C.blueL, C.blue],
      [cx - 370, cy - 35, 220, 70, 'ប្រជាជនកាន់តែគ្មានប្រាក់', C.violetL, C.violet],
    ];
    const out = boxes.map(([x, y, w, h, s, f, st]) => node(x, y, w, h, s, [], { fill: f, stroke: st, size: 15 }));
    out.push(curveArrow(cx + 135, 100, cx + 250, 120, cx + 262, cy - 40, 'ink'));
    out.push(curveArrow(cx + 262, cy + 40, cx + 250, 380, cx + 135, 405, 'ink'));
    out.push(curveArrow(cx - 135, 405, cx - 250, 380, cx - 262, cy + 40, 'ink'));
    out.push(curveArrow(cx - 262, cy - 40, cx - 250, 120, cx - 135, 95, 'ink'));
    out.push(circle(cx, cy, 70, H.redL, H.red, 1.6));
    out.push(lines(cx, cy - 8, ['វិបត្តិ', '1929–1933'], { size: 16, weight: 700, color: H.red }));
    out.push(text(cx, 34, 'រង្វង់កាចសាហាវនៃមហាវិបត្តិសេដ្ឋកិច្ច', { size: 17, weight: 700 }));
    out.push(text(cx, 475, 'ធនាគារ និងក្រុមហ៊ុនក្ស័យធន → វិបត្តិកាន់តែធ្ងន់ធ្ងរ', { size: 13, color: C.mute }));
    return svg(W, 490, out);
  },

  'usa-new-deal-agencies': () => {
    const cols = [
      ['ជួយសង្គ្រោះ (Relief)', 'ជួយអ្នកក្រ និងអ្នកអត់ការងារភ្លាមៗ', C.roseL, C.rose, [['FERA', '500 លានដុល្លារជូនរដ្ឋនានា'], ['CWA', 'ការងារបណ្ដោះអាសន្ន 4 លាននាក់'], ['CCC', 'យុវជន 18–25 ឆ្នាំ ដាំឈើ ការពារព្រៃ']]],
      ['ស្ដារឡើងវិញ (Recovery)', 'ស្ដារសេដ្ឋកិច្ចឱ្យដំណើរការវិញ', C.amberL, C.amber, [['ច្បាប់ធនាគារបន្ទាន់', 'បើកតែធនាគាររឹងមាំ (1933)'], ['PWA', 'សាងសង់ទំនប់ ស្ពាន ផ្លូវ'], ['AAA', 'ដំឡើងតម្លៃកសិផល']]],
      ['កែទម្រង់ (Reform)', 'ការពារកុំឱ្យវិបត្តិកើតម្ដងទៀត', C.emeraldL, C.emerald, [['HOLC', 'កម្ចីសងបំណុលផ្ទះ'], ['ច្បាប់ធានារ៉ាប់រងសង្គម', 'ប្រាក់សោធន និងប្រាក់អត់ការងារ (1935)']]],
    ];
    const out = [text(W / 2, 32, 'វិធានការថ្មី (New Deal) របស់ ហ្វ្រង់ឃ្លីន ឌី. រ៉ូស្វែល៖ "3R"', { size: 17, weight: 700 })];
    cols.forEach(([t, sub, f, st, items], i) => {
      const x = 22 + i * 246;
      out.push(rect(x, 52, 226, 400, { fill: f, stroke: st, sw: 1.6, rx: 12 }));
      out.push(text(x + 113, 82, t, { size: 15, weight: 700 }));
      out.push(text(x + 113, 104, sub, { size: 11.5, color: C.mute }));
      items.forEach(([n, d], j) => {
        out.push(node(x + 12, 122 + j * 106, 202, 90, n, [d], { fill: '#ffffff', stroke: st, size: 15, bodySize: 12, sw: 1.2 }));
      });
    });
    return svg(W, 470, out);
  },

  'cuba-missile-crisis-1962': () => {
    const v = mapView({ lon: [-125, -60], lat: [10, 50], x: 0, y: 0, w: W });
    const cu = [-79.5, 22];
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['USA'], { fill: H.goldL, stroke: C.amber, sw: 1 }),
      countries(v, ['CUB'], { fill: H.redL, stroke: H.red, sw: 1.2 }),
      geoLine(v, geoCircle(...cu, 2000), { stroke: H.red, sw: 2, dash: '7 5', close: true }),
      geoLine(v, geoCircle(...cu, 4000), { stroke: H.orange, sw: 2, dash: '7 5', close: true }),
      geoLine(v, geoCircle(-78.5, 22.5, 850, 0, 150), { stroke: C.blue, sw: 3, dash: '2 6' }),
      geoLabel(v, -100, 39.5, 'សហរដ្ឋអាមេរិក', { size: 18, weight: 700, color: C.amber }),
      geoLabel(v, -102, 23.5, 'ម៉ិកស៊ិក', { size: 15, color: C.mute }),
      geoLabel(v, -77.5, 20.4, 'គុយបា', { size: 15, weight: 700, color: H.red }),
      city(v, -77.04, 38.9, 'វ៉ាស៊ីនតោន', { capital: true, dot: C.amber, weight: 700 }),
      city(v, -74.0, 40.7, 'ញូវយ៉ក', { dx: 7, dy: -4 }),
      city(v, -87.6, 41.9, 'ឈីកាហ្គោ'),
      city(v, -95.4, 29.8, 'ហ៊ូស្តុន'),
      city(v, -118.2, 34.05, 'ឡូសអេនជឺឡេស'),
      city(v, -80.2, 25.8, 'ម៉ៃអាមី', { dy: -4 }),
      city(v, -82.36, 23.13, 'ហាវ៉ាណា', { capital: true, dot: H.red, anchor: 'end', dx: -8, dy: 14 }),
      geoLabel(v, -67.5, 25.6, 'ខ្សែហ៊ុំព័ទ្ធសមុទ្រ', { size: 13, color: C.blue, weight: 700 }),
      geoLabel(v, -67.5, 24.3, 'របស់អាមេរិក', { size: 13, color: C.blue, weight: 700 }),
    ];
    const h = Math.round(v.h);
    return svg(W, h + 96, [
      mapFrame(v, body),
      legend(24, h + 30, [
        ['line', 'ចម្ងាយមីស៊ីលរយៈមធ្យម ≈ 2 000 km', H.red],
        ['line', 'ចម្ងាយមីស៊ីលរយៈឆ្ងាយ ≈ 4 000 km', H.orange],
      ], { dash: ['7 5', '7 5'] }),
      legend(420, h + 30, [
        ['line', 'ការហ៊ុំព័ទ្ធសមុទ្រ (ខែតុលា 1962)', C.blue],
        [H.redL, 'គុយបា (សម្ព័ន្ធមិត្តសូវៀត)', H.red],
      ], { dash: ['2 6'] }),
    ]);
  },

  'usa-presidents-1933-1993': () => {
    const w = 900;
    const { X, body } = axis(40, 860, 200, 1933, 1993, [1933, 1945, 1953, 1961, 1969, 1977, 1981, 1989, 1993]);
    const pres = [
      [1933, 1945, 'រ៉ូស្វែល', 'Roosevelt', 'D'],
      [1945, 1953, 'ទ្រូម៉ាន់', 'Truman', 'D'],
      [1953, 1961, 'អេសិនហោវ័រ', 'Eisenhower', 'R'],
      [1961, 1963.9, 'កេណ្ណឺឌី', 'Kennedy', 'D'],
      [1963.9, 1969, 'ចនសុន', 'Johnson', 'D'],
      [1969, 1974.6, 'និចសុន', 'Nixon', 'R'],
      [1974.6, 1977, 'ហ្វដ', 'Ford', 'R'],
      [1977, 1981, 'កាទ័រ', 'Carter', 'D'],
      [1981, 1989, 'រីហ្គេន', 'Reagan', 'R'],
      [1989, 1993, 'ប៊ូស', 'Bush', 'R'],
    ];
    const out = [body];
    pres.forEach(([a, b, k, e, p], i) => {
      const fill = p === 'D' ? C.blueL : H.redL;
      const st = p === 'D' ? C.blue : H.red;
      out.push(rect(X(a), 150, X(b) - X(a), 36, { fill, stroke: st, sw: 1.4 }));
      const mid = (X(a) + X(b)) / 2;
      const wide = X(b) - X(a) > 70;
      if (wide) {
        out.push(text(mid, 166, k, { size: 13, weight: 700 }), text(mid, 181, e, { size: 10.5, color: C.mute }));
      } else {
        out.push(tag(mid, 150, i % 2 ? 98 : 122, k, { sub: e }));
      }
    });
    const events = [
      [1933, 'វិធានការថ្មី'],
      [1941, 'ចូលសង្គ្រាមលោក'],
      [1947, 'គោលលទ្ធិទ្រូម៉ាន់'],
      [1962, 'វិបត្តិគុយបា'],
      [1969, 'អាប៉ូឡូ 11'],
      [1974, 'វ៉ាទើហ្គេត'],
      [1987, 'សន្ធិសញ្ញា INF'],
    ];
    events.forEach(([yr, s], i) => {
      const x = X(yr);
      const y = 262 + (i % 2) * 34;
      out.push(line(x, 224, x, y - 14, { stroke: C.violet, sw: 1, dash: '3 3' }), circle(x, 200, 4, C.violet, C.violet));
      out.push(text(i === 0 ? x - 4 : x, y, `${yr} ${s}`, { size: 12.5, color: C.violet, weight: 600, anchor: i === 0 ? 'start' : 'middle' }));
    });
    out.push(legend(300, 340, [[C.blueL, 'គណបក្សប្រជាធិបតេយ្យ', C.blue]], {}), legend(500, 340, [[H.redL, 'គណបក្សសាធារណរដ្ឋ', H.red]], {}));
    out.push(text(w / 2, 34, 'ប្រធានាធិបតីសហរដ្ឋអាមេរិក 1933–1993', { size: 17, weight: 700 }));
    return svg(w, 360, out);
  },

  'uk-british-isles-map': () => {
    const v = mapView({ lon: [-11, 4], lat: [49.6, 59.2], x: 0, y: 0, w: 560 });
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['GBR'], { fill: H.redL, stroke: H.red, sw: 1.1 }),
      countries(v, ['IRL'], { fill: H.greenL, stroke: H.green, sw: 1.1 }),
      geoLine(v, [[-3.06, 54.98], [-2.6, 55.17], [-2.2, 55.45], [-2.03, 55.8]], { stroke: H.red, sw: 1.4, dash: '5 4' }),
      geoLine(v, [[-3.08, 53.3], [-3.0, 52.9], [-3.15, 52.5], [-2.95, 52.0], [-2.7, 51.75], [-2.65, 51.6]], { stroke: H.red, sw: 1.4, dash: '5 4' }),
      geoLabel(v, -1.4, 52.7, 'អង់គ្លេស', { size: 16, weight: 700, color: H.red }),
      geoLabel(v, -4.3, 57.0, 'ស្កុតឡែន', { size: 16, weight: 700, color: H.red }),
      geoLabel(v, -3.75, 52.35, 'វែល', { size: 15, weight: 700, color: H.red }),
      geoLabel(v, -6.75, 54.75, 'អៀរឡង់', { size: 12.5, weight: 700, color: H.red }),
      geoLabel(v, -6.75, 54.48, 'ខាងជើង', { size: 12.5, weight: 700, color: H.red }),
      geoLabel(v, -8.1, 53.0, 'សាធារណរដ្ឋ', { size: 14, weight: 700, color: H.green }),
      geoLabel(v, -8.1, 52.72, 'អៀរឡង់', { size: 14, weight: 700, color: H.green }),
      city(v, -0.13, 51.5, 'ឡុងដ៍', { capital: true, dot: H.red, weight: 700 }),
      city(v, -3.19, 55.95, 'អេឌីនបឺក'),
      city(v, -3.18, 51.48, 'កាឌីហ្វ', { dy: 14, dx: 4 }),
      city(v, -5.93, 54.6, 'បែលហ្វាស', { dx: 6, dy: -6 }),
      city(v, -6.26, 53.35, 'ឌុបលីន', { capital: true, dot: H.green, weight: 700 }),
      geoLabel(v, -1.0, 50.25, 'ច្រកសមុទ្រម៉ង់ស៍', { size: 13, color: C.blue, italic: true }),
      geoLabel(v, 2.4, 56.2, 'សមុទ្រ', { size: 13, color: C.blue, italic: true }),
      geoLabel(v, 2.4, 55.85, 'ខាងជើង', { size: 13, color: C.blue, italic: true }),
      geoLabel(v, -9.6, 57.2, 'មហាសមុទ្រ', { size: 13, color: C.blue, italic: true }),
      geoLabel(v, -9.6, 56.85, 'អាត្លង់ទិក', { size: 13, color: C.blue, italic: true }),
      geoLabel(v, 2.6, 49.85, 'បារាំង', { size: 13, color: C.mute }),
    ];
    const h = Math.round(v.h);
    return svg(560, h + 70, [
      mapFrame(v, body),
      legend(24, h + 30, [[H.redL, 'ចក្រភពអង់គ្លេស (៤ ផ្នែក)', H.red]]),
      legend(300, h + 30, [[H.greenL, 'សាធារណរដ្ឋអៀរឡង់', H.green]]),
    ]);
  },

  'uk-decolonization-timeline': () => {
    const { X, body } = axis(50, 720, 190, 1945, 1965, [1945, 1950, 1955, 1960, 1965]);
    const ev = [
      [1947, ['ឥណ្ឌា', 'ប៉ាគីស្ថាន'], 'up', H.orange],
      [1948, ['ភូមា', 'ស្រីលង្កា'], 'down', H.orange],
      [1949, ['អៀរឡង់ចេញពី', 'កុម្មុងវែល'], 'up2', C.mute],
      [1957, ['ហ្គាណា', 'ម៉ាឡេស៊ី'], 'up', H.green],
      [1960, ['នីហ្សេរីយ៉ា'], 'down', H.green],
      [1961, ['អាហ្វ្រិកខាងត្បូង', 'ចេញពីកុម្មុងវែល'], 'up', C.mute],
      [1963, ['កេនយ៉ា'], 'down', H.green],
    ];
    const out = [body];
    for (const [yr, names, pos, col] of ev) {
      const x = X(yr);
      const yT = pos === 'up' ? 92 : pos === 'up2' ? 40 : 262;
      out.push(circle(x, 190, 6, col, C.ink, 1));
      out.push(line(x, pos === 'down' ? 197 : 183, x, pos === 'down' ? yT - 18 : yT + names.length * 18 - 4, { stroke: col, sw: 1.2 }));
      out.push(text(x, yT, String(yr), { size: 13, weight: 700, color: col }));
      out.push(lines(x, yT + 18, names, { size: 13.5, lh: 18 }));
    }
    out.push(rect(X(1945), 312, X(1951) - X(1945), 22, { fill: H.orangeL, stroke: H.orange, sw: 1, rx: 4 }));
    out.push(text((X(1945) + X(1951)) / 2, 328, 'អាស៊ី', { size: 12.5, weight: 700, color: H.orange }));
    out.push(rect(X(1956), 312, X(1965) - X(1956), 22, { fill: H.greenL, stroke: H.green, sw: 1, rx: 4 }));
    out.push(text((X(1956) + X(1965)) / 2, 328, 'អាស៊ីអាគ្នេយ៍ និងអាហ្វ្រិក', { size: 12.5, weight: 700, color: H.green }));
    return svg(W, 350, out);
  },

  'uk-prime-ministers-1945-1997': () => {
    const w = 900;
    const { X, body } = axis(40, 860, 200, 1945, 1997, [1945, 1951, 1957, 1964, 1970, 1974, 1979, 1990, 1997]);
    const pms = [
      [1945, 1951, 'អាតលី', 'Attlee', 'L'],
      [1951, 1955.3, 'ឈើឈីល', 'Churchill', 'C'],
      [1955.3, 1957, 'អ៊ីដិន', 'Eden', 'C'],
      [1957, 1963.8, 'ម៉ាក់មីឡាន', 'Macmillan', 'C'],
      [1963.8, 1964.8, 'ដូក្លាស-ហ៊ុម', 'Douglas-Home', 'C'],
      [1964.8, 1970.5, 'វិលសុន', 'Wilson', 'L'],
      [1970.5, 1974.2, 'ហ៊ីត', 'Heath', 'C'],
      [1974.2, 1976.3, 'វិលសុន', 'Wilson', 'L'],
      [1976.3, 1979.4, 'កាឡាហាន', 'Callaghan', 'L'],
      [1979.4, 1990.9, 'ថាត់ឆឺ', 'Thatcher', 'C'],
      [1990.9, 1997.3, 'មេជើ', 'Major', 'C'],
    ];
    const out = [body];
    let k = 0;
    pms.forEach(([a, b, kh, e, p]) => {
      const fill = p === 'L' ? H.redL : C.blueL;
      const st = p === 'L' ? H.red : C.blue;
      out.push(rect(X(a), 150, X(b) - X(a), 36, { fill, stroke: st, sw: 1.4 }));
      const mid = (X(a) + X(b)) / 2;
      if (X(b) - X(a) > 80) out.push(text(mid, 166, kh, { size: 13, weight: 700 }), text(mid, 181, e, { size: 10.5, color: C.mute }));
      else out.push(tag(mid, 150, k++ % 2 ? 96 : 122, kh, { sub: e }));
    });
    out.push(arrow(X(1997.3), 168, X(1997.3) + 26, 168, 'rose'), text(X(1997.3) + 30, 140, 'ប្លែរ (1997)', { size: 12, color: H.red, anchor: 'end' }));
    const ev = [[1947, 'ឥណ្ឌាឯករាជ្យ'], [1956, 'វិបត្តិស៊ុយអេ'], [1973, 'ចូលសហគមន៍អឺរ៉ុប'], [1982, 'សង្គ្រាមហ្វក់ឡែន']];
    ev.forEach(([yr, s], i) => {
      const x = X(yr);
      out.push(circle(x, 200, 4, C.violet, C.violet), line(x, 224, x, 250 + (i % 2) * 30, { stroke: C.violet, sw: 1, dash: '3 3' }));
      out.push(text(x, 264 + (i % 2) * 30, `${yr} ${s}`, { size: 12.5, weight: 600, color: C.violet }));
    });
    out.push(legend(290, 330, [[H.redL, 'គណបក្សការងារ', H.red]]), legend(480, 330, [[C.blueL, 'គណបក្សអភិរក្ស', C.blue]]));
    out.push(text(w / 2, 34, 'នាយករដ្ឋមន្ត្រីចក្រភពអង់គ្លេស 1945–1997', { size: 17, weight: 700 }));
    return svg(w, 350, out);
  },

  'france-liberation-1944': () => {
    const v = mapView({ lon: [-5.5, 10.5], lat: [41.2, 51.8], x: 0, y: 0, w: 640 });
    const P = (lo, la) => v.p(lo, la);
    const arr = (a, b, col = 'emerald', sw = 4) => {
      const [x1, y1] = P(...a);
      const [x2, y2] = P(...b);
      return arrow(x1, y1, x2, y2, col, { sw });
    };
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['FRA'], { fill: C.amberL, stroke: C.amber, sw: 1.2 }),
      arr([-1.2, 50.9], [-0.6, 49.45], 'rose', 4),
      arr([6.4, 41.9], [6.5, 43.2], 'rose', 4),
      arr([-0.4, 49.1], [2.0, 48.9]),
      arr([0.2, 48.6], [-1.6, 48.0]),
      arr([2.6, 49.1], [4.4, 50.3]),
      arr([2.8, 48.7], [5.6, 48.7]),
      arr([5.0, 43.6], [4.9, 45.6]),
      arr([5.1, 46.0], [5.9, 47.5]),
      city(v, 2.35, 48.86, 'ប៉ារីស — 25.8.1944', { capital: true, dot: H.red, weight: 700, dy: 22, dx: 0, anchor: 'middle' }),
      city(v, 4.85, 45.76, 'លីយ៉ុង — 3.9.1944', { dx: 9 }),
      city(v, 3.43, 46.13, 'វិស៊ី', { anchor: 'end', dx: -8 }),
      city(v, 5.37, 43.3, 'ម៉ាសៃ', { anchor: 'end', dx: -8, dy: 2 }),
      geoLabel(v, -1.9, 50.35, 'ន័រម៉ង់ឌី', { size: 14, weight: 700, color: H.red }),
      geoLabel(v, -1.9, 50.05, '6 មិថុនា 1944', { size: 13, color: H.red }),
      geoLabel(v, 7.9, 42.55, 'ប្រូវ៉ង់ស៍', { size: 14, weight: 700, color: H.red }),
      geoLabel(v, 7.9, 42.25, '15 សីហា 1944', { size: 13, color: H.red }),
      geoLabel(v, 1.6, 46.9, 'បារាំង', { size: 20, weight: 700, color: C.amber }),
      geoLabel(v, 9.0, 51.2, 'អាល្លឺម៉ង់', { size: 13, color: C.mute }),
      geoLabel(v, -3.2, 42.1, 'អេស្ប៉ាញ', { size: 13, color: C.mute }),
      geoLabel(v, -1.5, 51.55, 'អង់គ្លេស', { size: 13, color: C.mute }),
      geoLabel(v, 9.8, 44.9, 'អ៊ីតាលី', { size: 13, color: C.mute }),
    ];
    const h = Math.round(v.h);
    return svg(640, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [['line', 'ការចុះចតរបស់សម្ព័ន្ធមិត្ត', H.red]]),
      legend(300, h + 32, [['line', 'ការវាយរំដោះទឹកដី', C.emerald]]),
    ]);
  },

  'france-fifth-republic-institutions': () => {
    const pres = [270, 60, 220, 92];
    const gov = [40, 210, 230, 92];
    const parl = [400, 190, 330, 132];
    const cons = [40, 360, 230, 92];
    const ppl = [400, 380, 330, 64];
    return svg(W, 470, [
      text(W / 2, 32, 'ស្ថាប័នសំខាន់ៗនៃសាធារណរដ្ឋទី៥ (រដ្ឋធម្មនុញ្ញ 1958)', { size: 17, weight: 700 }),
      node(...pres, 'ប្រធានាធិបតី', ['អាណត្តិ 7 ឆ្នាំ (5 ឆ្នាំ ចាប់ពី 2002)', 'មានអំណាចខ្លាំងបំផុត'], { fill: C.roseL, stroke: C.rose }),
      node(...gov, 'រដ្ឋាភិបាល', ['ដឹកនាំដោយនាយករដ្ឋមន្ត្រី', 'អនុវត្តនយោបាយជាតិ'], { fill: C.amberL, stroke: C.amber }),
      rect(...parl, { fill: C.blueL, stroke: C.blue, sw: 1.6, rx: 10 }),
      text(565, 214, 'សភា (រដ្ឋសភាពីរ)', { size: 15, weight: 700 }),
      node(412, 228, 150, 82, 'សភាជាតិ', ['អាណត្តិ 5 ឆ្នាំ', 'ប្រជាជនបោះឆ្នោត'], { fill: '#fff', stroke: C.blue, size: 14, bodySize: 12 }),
      node(568, 228, 150, 82, 'ព្រឹទ្ធសភា', ['បោះឆ្នោតប្រយោល', 'ពិនិត្យច្បាប់'], { fill: '#fff', stroke: C.blue, size: 14, bodySize: 12 }),
      node(...cons, 'ក្រុមប្រឹក្សាធម្មនុញ្ញ', ['សមាជិក 9 រូប', 'ពិនិត្យភាពស្របរដ្ឋធម្មនុញ្ញ'], { fill: C.violetL, stroke: C.violet }),
      node(...ppl, 'ប្រជាជន', ['បោះឆ្នោតសកល (ប្រជាមតិ)'], { fill: C.emeraldL, stroke: C.emerald }),
      link(pres, gov, 'ink'),
      text(150, 178, 'តែងតាំងនាយករដ្ឋមន្ត្រី', { size: 12, color: C.mute }),
      link(pres, parl, 'ink'),
      text(560, 150, 'អាចរំលាយសភាជាតិ', { size: 12, color: C.mute }),
      arrow(395, 256, 276, 256, 'ink', { dash: '6 4' }),
      text(336, 246, 'ទទួលខុសត្រូវ', { size: 11.5, color: C.mute }),
      text(336, 274, 'ចំពោះសភា', { size: 11.5, color: C.mute }),
      arrow(565, 375, 565, 326, 'emerald'),
      curveArrow(735, 405, 752, 180, 495, 104, 'emerald', { dash: '6 4' }),
      text(728, 352, 'បោះឆ្នោតប្រធានាធិបតី', { size: 11.5, color: C.emerald, anchor: 'end' }),
    ]);
  },

  'germany-occupation-zones': () => {
    const v = mapView({ lon: [5.3, 15.8], lat: [47.1, 55.2], x: 0, y: 0, w: 600 });
    const inner = [[10.9, 54.0], [10.75, 53.6], [10.6, 53.35], [11.3, 53.1], [11.0, 52.85], [10.8, 52.5], [10.95, 52.0], [10.6, 51.85], [10.3, 51.6], [10.0, 51.3], [10.1, 51.0], [10.0, 50.65], [10.6, 50.35], [11.4, 50.35], [11.9, 50.4], [12.1, 50.3]];
    const ring = (pts) => pts.map(([lo, la], i) => `${i ? 'L' : 'M'}${v.p(lo, la).map((n) => n.toFixed(1)).join(',')}`).join('') + 'Z';
    const soviet = ring([[10.9, 56], ...inner, [12.3, 50.1], [13.0, 50.2], [14.0, 50.4], [15.5, 50.5], [20, 50.5], [20, 56]]);
    const british = ring([[4, 56], [10.9, 56], [10.9, 54.0], [10.75, 53.6], [10.6, 53.35], [11.3, 53.1], [11.0, 52.85], [10.8, 52.5], [10.95, 52.0], [10.6, 51.85], [10.3, 51.6], [9.9, 51.4], [9.6, 51.42], [9.1, 51.45], [8.6, 51.2], [8.15, 50.9], [7.7, 50.62], [7.2, 50.4], [6.4, 50.3], [4, 50.3]]);
    const french = ring([[4, 50.3], [6.4, 50.3], [7.2, 50.4], [7.75, 50.55], [8.0, 50.1], [8.35, 49.6], [8.45, 49.0], [8.6, 48.6], [9.2, 48.35], [9.6, 48.2], [9.9, 47.9], [9.95, 47.5], [9.7, 46.5], [4, 46.5]]);
    const us = ring([[4, 46], [20, 46], [20, 56], [4, 56]]);
    const ZONE = { us: '#c4b5fd', uk: '#fecaca', fr: '#bbf7d0', su: '#fde68a' };
    const body = [
      countries(v, ALL, { fill: H.land }),
      `<clipPath id="deu"><path d="${countries(v, ['DEU'])[0].match(/d="([^"]+)"/)[1]}"/></clipPath>`,
      `<g clip-path="url(#deu)">`,
      `<path d="${us}" fill="${ZONE.us}"/>`,
      `<path d="${british}" fill="${ZONE.uk}"/>`,
      `<path d="${french}" fill="${ZONE.fr}"/>`,
      `<path d="${soviet}" fill="${ZONE.su}"/>`,
      '</g>',
      countries(v, ['DEU'], { fill: 'none', stroke: C.ink, sw: 1.4 }),
      geoLine(v, inner, { stroke: C.ink, sw: 2.6 }),
      circle(...v.p(13.4, 52.52), 9, '#ffffff', H.red, 2.2),
      geoLabel(v, 13.4, 52.98, 'ប៊ែកឡាំង', { size: 14, weight: 700, color: H.red }),
      geoLabel(v, 9.3, 52.75, 'តំបន់អង់គ្លេស', { size: 14, weight: 700 }),
      geoLabel(v, 7.0, 49.6, 'តំបន់', { size: 14, weight: 700 }),
      geoLabel(v, 7.0, 49.3, 'បារាំង', { size: 14, weight: 700 }),
      geoLabel(v, 11.2, 49.0, 'តំបន់អាមេរិក', { size: 14, weight: 700 }),
      geoLabel(v, 12.8, 51.45, 'តំបន់សូវៀត', { size: 14, weight: 700 }),
      city(v, 7.1, 50.73, 'បុន', { capital: true, dot: C.blue, weight: 700, dx: -8, anchor: 'end' }),
      city(v, 8.8, 53.08, 'ប្រេម៉ិន', { dx: -7, anchor: 'end', dy: -5 }),
      geoLabel(v, 14.9, 52.9, 'ប៉ូឡូញ', { size: 13, color: C.mute }),
      geoLabel(v, 14.6, 49.6, 'ឆេកូស្លូវ៉ាគី', { size: 13, color: C.mute }),
      geoLabel(v, 6.0, 52.5, 'ហូឡង់', { size: 12, color: C.mute }),
      geoLabel(v, 6.1, 48.0, 'បារាំង', { size: 13, color: C.mute }),
      geoLabel(v, 13.6, 47.5, 'អូទ្រីស', { size: 13, color: C.mute }),
      geoLabel(v, 9.6, 55.0, 'ដាណឺម៉ាក', { size: 12, color: C.mute }),
    ];
    const h = Math.round(v.h);
    return svg(600, h + 96, [
      mapFrame(v, body),
      legend(24, h + 30, [[ZONE.us, 'តំបន់អាមេរិក'], [ZONE.uk, 'តំបន់អង់គ្លេស']]),
      legend(210, h + 30, [[ZONE.fr, 'តំបន់បារាំង'], [ZONE.su, 'តំបន់សូវៀត']]),
      text(390, h + 30, '→ អាល្លឺម៉ង់ខាងលិច (1949)', { size: 12.5, anchor: 'start' }),
      text(390, h + 52, '→ អាល្លឺម៉ង់ខាងកើត (1949)', { size: 12.5, anchor: 'start' }),
    ]);
  },

  'germany-reunification-steps': () => {
    const steps = [
      ['ដំណាក់កាលទី១', '1 កក្កដា 1990', 'ឯកភាពរូបិយវត្ថុ', ['ខាងកើតឈប់ប្រើម៉ាក់ខាងកើត', 'ហើយប្រើប្រាក់ដឺតម៉ាក់'], C.amberL, C.amber],
      ['ដំណាក់កាលទី២', '12 កញ្ញា 1990', 'ឯកភាពផ្នែកអន្តរជាតិ', ['សន្ធិសញ្ញា "២+៤"', 'អាល្លឺម៉ង់ ២ + មហាអំណាច ៤'], C.blueL, C.blue],
      ['ដំណាក់កាលទី៣', '3 តុលា 1990', 'ឯកភាពផ្នែកនយោបាយ', ['រដ្ឋទាំង ៥ ខាងកើត', 'ចូលសហព័ន្ធអាល្លឺម៉ង់'], C.emeraldL, C.emerald],
    ];
    const out = [text(W / 2, 34, 'ពីការដួលរលំជញ្ជាំងប៊ែកឡាំង ដល់អាល្លឺម៉ង់តែមួយ', { size: 17, weight: 700 })];
    out.push(node(300, 52, 160, 50, '9 វិច្ឆិកា 1989', ['ជញ្ជាំងប៊ែកឡាំងដួលរលំ'], { fill: H.slateL, stroke: C.mute, size: 13, bodySize: 12 }));
    steps.forEach(([n, d, t, body, f, st], i) => {
      const x = 22 + i * 248;
      out.push(rect(x, 130, 220, 220, { fill: f, stroke: st, sw: 1.8, rx: 14 }));
      out.push(circle(x + 110, 130, 22, st, st), text(x + 110, 137, String(i + 1), { size: 20, weight: 700, color: '#fff' }));
      out.push(text(x + 110, 178, n, { size: 13, color: C.mute }));
      out.push(text(x + 110, 204, d, { size: 16, weight: 700, color: st }));
      out.push(text(x + 110, 236, t, { size: 15, weight: 700 }));
      out.push(lines(x + 110, 272, body, { size: 13, lh: 22 }));
      if (i < 2) out.push(arrow(x + 224, 240, x + 244, 240, 'ink', { sw: 2.5 }));
    });
    out.push(path('M300,77 L132,77 L132,100', { stroke: C.mute, sw: 1.4, dash: '4 4' }), arrow(132, 96, 132, 104, 'mute', { sw: 1.4 }));
    return svg(W, 370, out);
  },

  'italy-map': () => {
    const v = mapView({ lon: [6.2, 19.2], lat: [36.4, 47.3], x: 0, y: 0, w: 600 });
    const po = [[7.4, 45.2], [8.2, 45.5], [9.2, 45.55], [10.4, 45.35], [11.6, 45.3], [12.4, 45.2], [12.5, 44.8], [11.6, 44.65], [10.4, 44.75], [9.2, 44.85], [8.0, 44.75], [7.5, 44.85]];
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['ITA'], { fill: C.emeraldL, stroke: C.emerald, sw: 1.2 }),
      geoLine(v, po, { close: true, fill: '#fde68a', stroke: C.amber, sw: 1.2, opacity: 0.9 }),
      geoLabel(v, 10.1, 45.06, 'វាលទំនាបប៉ូ', { size: 13, weight: 700, color: C.amber }),
      city(v, 12.5, 41.9, 'រ៉ូម', { capital: true, dot: H.red, weight: 700, dx: 9, dy: 10 }),
      city(v, 9.19, 45.46, 'មីឡង់', { dy: -7, dx: 4 }),
      city(v, 7.69, 45.07, 'តូរីណូ', { anchor: 'end', dx: -7, dy: -5 }),
      city(v, 8.93, 44.41, 'ហ្សេណូវ', { anchor: 'end', dx: -7, dy: 12 }),
      city(v, 12.33, 45.44, 'វ៉េនីស', { dy: -7 }),
      city(v, 11.34, 44.49, 'បូឡូញ៉ា', { dy: 14, dx: 2 }),
      city(v, 11.25, 43.77, 'ហ្វ្លូរ៉ង់', { anchor: 'end', dx: -7, dy: 6 }),
      city(v, 14.27, 40.85, 'ណាប៉ូលី', { dx: 8 }),
      city(v, 12.45, 43.94, 'សាន់ម៉ារីណូ', { dx: 8, dy: -4, dot: C.violet, color: C.violet }),
      geoLabel(v, 11.2, 41.55, 'បុរីវ៉ាទីកង់ (ក្នុងរ៉ូម)', { size: 12, color: C.violet }),
      geoLabel(v, 14.1, 37.55, 'ស៊ីស៊ីល', { size: 15, weight: 700, color: C.emerald }),
      geoLabel(v, 9.05, 40.0, 'សាដែញ', { size: 15, weight: 700, color: C.emerald }),
      geoLabel(v, 16.4, 39.2, 'ខាងត្បូង៖', { size: 12.5, color: C.mute }),
      geoLabel(v, 16.4, 38.92, 'តំបន់កសិកម្ម', { size: 12.5, color: C.mute }),
      geoLabel(v, 15.9, 46.6, 'អូទ្រីស', { size: 12, color: C.mute }),
      geoLabel(v, 7.0, 46.65, 'ស្វីស', { size: 12, color: C.mute }),
      geoLabel(v, 6.9, 43.7, 'បារាំង', { size: 12, color: C.mute }),
      geoLabel(v, 17.6, 45.4, 'យូហ្គោស្លាវី', { size: 12, color: C.mute }),
      geoLabel(v, 15.4, 42.9, 'សមុទ្រអាដ្រីយ៉ាទិក', { size: 12, italic: true, color: C.blue }),
      geoLabel(v, 11.4, 39.7, 'សមុទ្រទីរេនៀន', { size: 12, italic: true, color: C.blue }),
    ];
    const h = Math.round(v.h);
    return svg(600, h + 66, [
      mapFrame(v, body),
      legend(24, h + 30, [['#fde68a', 'វាលទំនាបប៉ូ (ឧស្សាហកម្ម និងកសិកម្មខាងជើង)', C.amber]]),
      legend(420, h + 30, [[C.violet, 'សាធារណរដ្ឋតូចៗ', C.violet]]),
    ]);
  },

  'italy-institutions': () => {
    const pres = [255, 60, 250, 92];
    const pm = [30, 220, 240, 92];
    const parl = [380, 200, 350, 132];
    const court = [30, 370, 240, 82];
    const ppl = [380, 380, 350, 64];
    return svg(W, 470, [
      text(W / 2, 32, 'ស្ថាប័នសាធារណរដ្ឋអ៊ីតាលី (រដ្ឋធម្មនុញ្ញ 1 មករា 1948)', { size: 17, weight: 700 }),
      node(...pres, 'ប្រធានាធិបតី', ['អាណត្តិ 7 ឆ្នាំ', 'គ្មានអនុប្រធានាធិបតី'], { fill: C.roseL, stroke: C.rose }),
      node(...pm, 'នាយករដ្ឋមន្ត្រី', ['និងរដ្ឋាភិបាល', 'ត្រូវការទំនុកចិត្តពីសភា'], { fill: C.amberL, stroke: C.amber }),
      rect(...parl, { fill: C.blueL, stroke: C.blue, sw: 1.6, rx: 10 }),
      text(555, 224, 'សភា (រដ្ឋសភាពីរ)', { size: 15, weight: 700 }),
      node(392, 238, 160, 82, 'សភាតំណាងរាស្ត្រ', ['630 រូប'], { fill: '#fff', stroke: C.blue, size: 14, bodySize: 12.5 }),
      node(560, 238, 160, 82, 'ព្រឹទ្ធសភា', ['315 រូបជាប់ឆ្នោត', '+ សមាជិកអស់មួយជីវិត'], { fill: '#fff', stroke: C.blue, size: 14, bodySize: 12 }),
      node(...court, 'តុលាការធម្មនុញ្ញ', ['ចៅក្រម 15 រូប'], { fill: C.violetL, stroke: C.violet }),
      node(...ppl, 'ប្រជាជន', ['បោះឆ្នោតជ្រើសរើសសភា'], { fill: C.emeraldL, stroke: C.emerald }),
      link(pres, pm, 'ink'),
      text(130, 180, 'តែងតាំង', { size: 12.5, color: C.mute }),
      arrow(555, 196, 470, 156, 'blue'),
      text(600, 176, 'សភាទាំងពីរជ្រើសរើស', { size: 12, color: C.blue }),
      arrow(376, 266, 276, 266, 'blue', { dash: '6 4' }),
      text(326, 256, 'ផ្ដល់ទំនុកចិត្ត', { size: 11.5, color: C.blue }),
      arrow(555, 376, 555, 336, 'emerald'),
    ]);
  },

  'ussr-15-republics': () => {
    const w = 860;
    const v = mapView({ lon: [19, 182], lat: [34.5, 78], x: 0, y: 0, w, wrapBelow: -100 });
    const reps = [
      ['RUS', 'រុស្ស៊ី', '#fde68a'],
      ['UKR', 'អ៊ុយក្រែន', '#bfdbfe'],
      ['BLR', 'បេឡារុស្ស', '#bbf7d0'],
      ['UZB', 'អ៊ូសបេគីស្ថាន', '#fecaca'],
      ['KAZ', 'កាហ្សាក់ស្ថាន', '#ddd6fe'],
      ['GEO', 'ហ្សកហ្ស៊ី', '#fbcfe8'],
      ['AZE', 'អាស៊ែបៃហ្សង់', '#bae6fd'],
      ['LTU', 'លីទុយអានី', '#fed7aa'],
      ['MDA', 'ម៉ុលដាវី', '#a7f3d0'],
      ['LVA', 'ឡេតូនី', '#fecdd3'],
      ['KGZ', 'កៀហ្ស៊ីស៊ីស្ថាន', '#c7d2fe'],
      ['TJK', 'តាជីគីស្ថាន', '#fef08a'],
      ['ARM', 'អាមេនី', '#e9d5ff'],
      ['TKM', 'តួកម៉េនីស្ថាន', '#bef264'],
      ['EST', 'អេស្តូនី', '#99f6e4'],
    ];
    const fills = Object.fromEntries(reps.map(([c, , f]) => [c, f]));
    const at = {
      RUS: [95, 63], UKR: [31.5, 49], BLR: [28, 53.6], UZB: [63.5, 41.6], KAZ: [67, 48.3], GEO: [43.6, 42.2], AZE: [48, 40.2], LTU: [23.8, 55.3],
      MDA: [28.5, 47.2], LVA: [25.5, 56.9], KGZ: [74.5, 41.5], TJK: [71, 38.7], ARM: [44.8, 40.2], TKM: [59, 39.3], EST: [25.6, 58.7],
    };
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, reps.map(([c]) => c), { fills, stroke: C.line, sw: 0.9 }),
    ];
    reps.forEach(([c], i) => {
      const [x, y] = v.p(...at[c]);
      if (c === 'RUS') body.push(label(x, y + 6, '១ រុស្ស៊ី', { size: 22, weight: 700 }));
      else body.push(circle(x, y, 8.5, '#ffffff', C.ink, 1), text(x, y + 4.5, String(i + 1), { size: 11, weight: 700 }));
    });
    body.push(city(v, 37.6, 55.75, 'ម៉ូស្គូ', { capital: true, dot: H.red, weight: 700, dx: 8, dy: -6 }));
    body.push(geoLabel(v, 100, 44.6, 'ម៉ុងហ្គោលី', { size: 12, color: C.mute }), geoLabel(v, 110, 38, 'ចិន', { size: 14, color: C.mute }));
    const h = Math.round(v.h);
    const leg = reps.slice(1).map(([, n, f], i) => [f, `${i + 2} ${n}`]);
    return svg(w, h + 130, [
      mapFrame(v, body),
      legend(24, h + 30, leg.slice(0, 4), { size: 12.5 }),
      legend(234, h + 30, leg.slice(4, 8), { size: 12.5 }),
      legend(444, h + 30, leg.slice(8, 11), { size: 12.5 }),
      legend(654, h + 30, leg.slice(11, 14), { size: 12.5 }),
    ]);
  },

  'ussr-perestroika-glasnost': () => {
    const out = [text(W / 2, 32, 'កំណែទម្រង់របស់ហ្គ័រប៉ាឆូវ (1985–1991)', { size: 17, weight: 700 })];
    const a = [40, 60, 310, 120];
    const b = [410, 60, 310, 120];
    out.push(node(...a, 'ប៉េរេស្ត្រូយកា', ['"ការរៀបចំឡើងវិញ" — កំណែទម្រង់សេដ្ឋកិច្ច', 'បញ្ចូលធាតុទីផ្សារ សហគ្រាសឯកជនតូចៗ', 'កាត់បន្ថយការចំណាយយោធា'], { fill: C.amberL, stroke: C.amber, bodySize: 12.5 }));
    out.push(node(...b, 'គ្លាសណូស្ត', ['"ការបើកចំហ" — សេរីភាពនយោបាយ', 'សារព័ត៌មានរិះគន់បាន', 'ដោះលែងអ្នកទោសនយោបាយ'], { fill: C.blueL, stroke: C.blue, bodySize: 12.5 }));
    const a2 = [40, 220, 310, 86];
    const b2 = [410, 220, 310, 86];
    out.push(node(...a2, 'ផលវិបាក', ['ខ្វះទំនិញ អតិផរណា', 'ផែនការចាស់ និងទីផ្សារថ្មីប៉ះទង្គិចគ្នា'], { fill: '#fff', stroke: C.amber, size: 14, bodySize: 12.5 }));
    out.push(node(...b2, 'ផលវិបាក', ['ការរិះគន់គណបក្សកុម្មុយនិស្ត', 'ជាតិនិយមក្នុងសាធារណរដ្ឋនានា'], { fill: '#fff', stroke: C.blue, size: 14, bodySize: 12.5 }));
    out.push(link(a, a2, 'amber'), link(b, b2, 'blue'));
    const c = [200, 350, 360, 60];
    const d = [200, 450, 360, 64];
    out.push(node(...c, 'រដ្ឋប្រហារបរាជ័យ (សីហា 1991)', [], { fill: H.orangeL, stroke: H.orange, size: 14 }));
    out.push(node(...d, 'សហភាពសូវៀតរលាយ (ធ្នូ 1991)', ['សាធារណរដ្ឋទាំង 15 ក្លាយជាប្រទេសឯករាជ្យ'], { fill: H.redL, stroke: H.red, size: 14, bodySize: 12.5 }));
    out.push(link(a2, c, 'ink'), link(b2, c, 'ink'), link(c, d, 'rose'));
    return svg(W, 530, out);
  },

  'berlin-divided': () => {
    const out = [];
    out.push(rect(20, 20, 720, 460, { fill: '#fde68a', stroke: C.amber, sw: 1.2, rx: 4 }));
    out.push(text(380, 50, 'អាល្លឺម៉ង់ខាងកើត (សូវៀត)', { size: 17, weight: 700, color: C.amber }));
    const city = 'M180,140 C230,95 400,90 520,110 C620,130 650,200 640,270 C632,350 560,420 430,425 C300,432 200,410 160,350 C120,290 130,190 180,140 Z';
    out.push(path(city, { fill: '#fef3c7', stroke: C.amber, sw: 1.4 }));
    const fr = 'M180,140 C230,95 300,92 345,95 L350,215 L270,215 L160,205 C155,180 165,155 180,140 Z';
    const uk = 'M160,205 L270,215 L350,215 L355,285 L300,300 L150,330 C130,290 140,240 160,205 Z';
    const us = 'M150,330 L300,300 L355,285 L395,300 L420,345 L430,425 C300,432 200,410 160,350 Z';
    out.push(path(fr, { fill: C.emeraldL, stroke: 'none' }), path(uk, { fill: '#fecaca', stroke: 'none' }), path(us, { fill: '#bfdbfe', stroke: 'none' }));
    const west = 'M180,140 C230,95 300,92 345,95 L350,215 L355,285 L395,300 L420,345 L430,425 C300,432 200,410 160,350 C120,290 130,190 180,140 Z';
    out.push(path(west, { stroke: C.ink, sw: 4.5 }));
    out.push(path(west, { stroke: '#fff', sw: 1.2, dash: '2 6' }));
    out.push(line(345, 95, 350, 215, { stroke: C.ink, sw: 4.5 }));
    out.push(text(250, 170, 'ផ្នែកបារាំង', { size: 15, weight: 700 }));
    out.push(text(250, 262, 'ផ្នែកអង់គ្លេស', { size: 15, weight: 700 }));
    out.push(text(300, 375, 'ផ្នែកអាមេរិក', { size: 15, weight: 700 }));
    out.push(text(510, 250, 'ប៊ែកឡាំងខាងកើត', { size: 16, weight: 700, color: H.red }));
    out.push(text(510, 272, '(ផ្នែកសូវៀត — រដ្ឋធានី GDR)', { size: 12.5, color: H.red }));
    out.push(rect(338, 200, 24, 18, { fill: C.ink, stroke: 'none' }), text(404, 196, 'ទ្វារប្រង់ដិនប៊ឺក', { size: 12, anchor: 'start' }));
    out.push(line(362, 205, 400, 196, { stroke: C.mute, sw: 1 }));
    out.push(text(255, 452, 'ប៊ែកឡាំងខាងលិច — ដែនដីកោះនៃប្លុកសេរី', { size: 14, weight: 700, color: C.blue }));
    out.push(line(110, 300, 152, 300, { stroke: C.ink, sw: 4.5 }), text(104, 296, 'ជញ្ជាំង', { size: 13, weight: 700, anchor: 'end' }), text(104, 314, '1961–1989', { size: 12, anchor: 'end' }));
    out.push(arrow(150, 380, 40, 440, 'blue', { dash: '6 4' }));
    out.push(lines(64, 410, ['ទៅអាល្លឺម៉ង់', 'ខាងលិច', '≈ 160 km'], { size: 12, color: C.blue, lh: 16 }));
    return svg(W, 500, out);
  },

  'czechoslovakia-1993': () => {
    const v = mapView({ lon: [11.6, 23.4], lat: [47.2, 51.4], x: 0, y: 0, w: 700 });
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, ['CZE'], { fill: C.violetL, stroke: C.violet, sw: 1.3 }),
      countries(v, ['SVK'], { fill: H.redL, stroke: H.red, sw: 1.3 }),
      geoLabel(v, 15.3, 49.65, 'សាធារណរដ្ឋឆែក', { size: 17, weight: 700, color: C.violet }),
      geoLabel(v, 19.6, 48.85, 'សាធារណរដ្ឋស្លូវ៉ាគី', { size: 16, weight: 700, color: H.red }),
      city(v, 14.42, 50.08, 'ប្រាក', { capital: true, dot: C.violet, weight: 700, dy: -7 }),
      city(v, 17.11, 48.15, 'ប្រាទីស្លាវ៉ា', { capital: true, dot: H.red, weight: 700, dy: 14, dx: 6 }),
      city(v, 16.61, 49.2, 'ប៊្រីណូ', { dx: 7 }),
      geoLabel(v, 13.0, 50.75, 'តំបន់ស៊ុយដែត', { size: 12, italic: true, color: C.violet }),
      geoLabel(v, 13.0, 50.55, '(មុយនិច 1938)', { size: 11, italic: true, color: C.violet }),
      geoLabel(v, 12.4, 51.2, 'អាល្លឺម៉ង់', { size: 13, color: C.mute }),
      geoLabel(v, 18.6, 51.1, 'ប៉ូឡូញ', { size: 13, color: C.mute }),
      geoLabel(v, 14.6, 47.8, 'អូទ្រីស', { size: 13, color: C.mute }),
      geoLabel(v, 19.6, 47.5, 'ហុងគ្រី', { size: 13, color: C.mute }),
      geoLabel(v, 22.9, 48.6, 'អ៊ុយក្រែន', { size: 12, color: C.mute }),
    ];
    const h = Math.round(v.h);
    return svg(700, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [[C.violetL, 'សាធារណរដ្ឋឆែក', C.violet]]),
      legend(220, h + 32, [[H.redL, 'សាធារណរដ្ឋស្លូវ៉ាគី', H.red]]),
      text(676, h + 32, 'បែងចែកដោយសន្តិវិធី៖ 1 មករា 1993', { size: 13, weight: 700, anchor: 'end' }),
    ]);
  },

  'poland-borders-1945': () => {
    const v = mapView({ lon: [8.5, 32], lat: [47.6, 56.4], x: 0, y: 0, w: W });
    const prewar = [[17.7, 54.8], [18.8, 54.62], [18.9, 54.25], [19.2, 53.9], [19.3, 53.4], [20.0, 53.2], [21.0, 53.2], [22.0, 53.4], [22.8, 53.9], [23.0, 54.25], [24.0, 54.3], [24.6, 54.5], [25.6, 55.2], [26.6, 55.7], [27.5, 55.4], [27.8, 54.6], [27.5, 53.8], [27.0, 52.9], [27.7, 52.4], [27.5, 51.6], [27.0, 51.3], [26.3, 50.6], [26.4, 50.0], [26.2, 49.4], [26.3, 48.6], [25.6, 48.0], [24.6, 47.95], [23.4, 48.6], [22.6, 49.1], [22.0, 49.25], [21.0, 49.4], [20.0, 49.2], [19.4, 49.6], [18.8, 49.5], [18.3, 49.9], [18.6, 50.6], [18.4, 51.0], [17.6, 51.2], [17.1, 51.6], [16.3, 52.1], [16.0, 52.5], [16.6, 52.9], [17.1, 53.3], [17.4, 53.9], [17.2, 54.4], [17.7, 54.8]];
    const body = [
      countries(v, ALL, { fill: H.land }),
      geoLine(v, prewar, { close: true, fill: '#fecaca', stroke: 'none', opacity: 0.85 }),
      countries(v, ['POL'], { fill: '#bbf7d0', stroke: C.emerald, sw: 1.4, opacity: 0.92 }),
      geoLine(v, prewar, { close: true, stroke: H.red, sw: 2.2, dash: '7 5' }),
      geoLabel(v, 18.6, 51.55, 'ប៉ូឡូញក្រោយ 1945', { size: 17, weight: 700, color: C.emerald }),
      geoLabel(v, 25.7, 52.2, 'ទឹកដីបាត់បង់', { size: 13.5, weight: 700, color: H.red }),
      geoLabel(v, 25.7, 51.85, 'ទៅឱ្យសូវៀត', { size: 13.5, weight: 700, color: H.red }),
      geoLabel(v, 15.4, 53.5, 'ទទួលពី', { size: 13, weight: 700, color: C.emerald }),
      geoLabel(v, 15.4, 53.2, 'អាល្លឺម៉ង់', { size: 13, weight: 700, color: C.emerald }),
      geoLabel(v, 17.0, 50.9, 'ស៊ីលេស៊ី', { size: 12, color: C.emerald }),
      city(v, 21.01, 52.23, 'វ៉ារស្សាវ៉ា', { capital: true, dot: H.red, weight: 700, dy: -7 }),
      city(v, 18.65, 54.35, 'ហ្គដាន់ស្កឺ', { dx: 6, dy: -6 }),
      city(v, 19.94, 50.06, 'ក្រាកូវ', { dx: 6, dy: 12 }),
      city(v, 24.03, 49.84, 'លវីវ', { dx: 6 }),
      city(v, 25.28, 54.69, 'វីលនីញូស', { dx: 6, dy: -6 }),
      geoLabel(v, 14.35, 51.6, 'ខ្សែអូឌែរ–ណៃស៍', { size: 12.5, italic: true, anchor: 'end', color: C.ink }),
      geoLabel(v, 24.1, 50.8, 'ខ្សែគឺហ្សុន', { size: 12.5, italic: true, color: C.ink }),
      geoLabel(v, 11.3, 52.4, 'អាល្លឺម៉ង់', { size: 13, color: C.mute }),
      geoLabel(v, 29.5, 54.4, 'សហភាពសូវៀត', { size: 13, color: C.mute }),
      geoLabel(v, 15.3, 49.4, 'ឆេកូស្លូវ៉ាគី', { size: 12, color: C.mute }),
      geoLabel(v, 16.5, 55.6, 'សមុទ្របាល់ទិក', { size: 12.5, italic: true, color: C.blue }),
    ];
    const [ax1, ay1] = v.p(27.6, 53.0);
    const [ax2, ay2] = v.p(24.4, 53.0);
    const [bx1, by1] = v.p(17.4, 52.6);
    const [bx2, by2] = v.p(14.9, 52.6);
    body.push(arrow(ax1, ay1, ax2, ay2, 'ink', { sw: 3 }), arrow(bx1, by1, bx2, by2, 'ink', { sw: 3 }));
    const h = Math.round(v.h);
    return svg(W, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [['line', 'ព្រំដែនប៉ូឡូញ 1921–1939', H.red]], { dash: ['7 5'] }),
      legend(280, h + 32, [['#bbf7d0', 'ប៉ូឡូញក្រោយ 1945', C.emerald]]),
      legend(500, h + 32, [['#fecaca', 'ទឹកដីប្រគល់ឱ្យសូវៀត', H.red]]),
    ]);
  },

  'yugoslavia-republics': () => {
    const v = mapView({ lon: [13.2, 23.4], lat: [40.6, 46.9], x: 0, y: 0, w: 700 });
    const fills = { SVN: '#bbf7d0', HRV: '#bfdbfe', BIH: '#fde68a', SRB: '#fecaca', KOS: '#fecaca', MNE: '#ddd6fe', MKD: '#fed7aa' };
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, Object.keys(fills), { fills, stroke: C.line, sw: 1.1 }),
      countries(v, ['KOS'], { fill: 'none', stroke: H.red, sw: 1.2 }),
    ];
    const lab = [
      [14.8, 46.15, 'ស្លូវេនី', '1.9 លាន', [14.51, 46.05, 'លុយប្លៀណា']],
      [16.0, 45.45, 'ក្រូអាស៊ី', '4.6 លាន', [15.98, 45.81, 'ហ្សាគ្រែប']],
      [17.75, 44.35, 'បូស្នី-ហឺហ្សេហ្គូវីណា', '4.1 លាន', [18.41, 43.86, 'សារ៉ាយ៉េវ៉ូ']],
      [20.9, 44.0, 'ស៊ែប៊ី', '9.3 លាន', [20.46, 44.82, 'បែលក្រាដ']],
      [19.25, 42.85, 'ម៉ុងតេណេហ្គ្រោ', '0.6 លាន', [19.26, 42.44, 'ប៉ូដហ្គូរីកា']],
      [21.7, 41.55, 'ម៉ាសេដ្វាន', '1.9 លាន', [21.43, 42.0, 'ស្កុបព្យេ']],
    ];
    for (const [lo, la, n, pop, [clo, cla, cn]] of lab) {
      body.push(geoLabel(v, lo, la, n, { size: 15, weight: 700 }), geoLabel(v, lo, la - 0.22, pop, { size: 12.5, color: C.mute }));
      body.push(city(v, clo, cla, cn, { capital: cn === 'បែលក្រាដ', dot: cn === 'បែលក្រាដ' ? H.red : C.ink, size: 11.5, dx: 6, dy: -4 }));
    }
    body.push(geoLabel(v, 20.9, 42.62, 'កូសូវ៉ូ', { size: 12, color: H.red }), geoLabel(v, 19.9, 45.55, 'វ៉ូយវ៉ូឌីណា', { size: 12, color: H.red }));
    body.push(geoLabel(v, 15.0, 43.2, 'សមុទ្រអាដ្រីយ៉ាទិក', { size: 12.5, italic: true, color: C.blue }));
    body.push(geoLabel(v, 18.5, 46.6, 'ហុងគ្រី', { size: 12, color: C.mute }), geoLabel(v, 22.5, 45.6, 'រូម៉ានី', { size: 12, color: C.mute }), geoLabel(v, 22.9, 42.9, 'ប៊ុលហ្គារី', { size: 12, color: C.mute }), geoLabel(v, 20.0, 41.1, 'អាល់បានី', { size: 12, color: C.mute }), geoLabel(v, 13.8, 45.9, 'អ៊ីតាលី', { size: 12, color: C.mute, anchor: 'start' }));
    const h = Math.round(v.h);
    return svg(700, h + 64, [
      mapFrame(v, body),
      text(24, h + 34, 'លេខក្រោមឈ្មោះ = ចំនួនប្រជាជនប្រហាក់ប្រហែល (ទសវត្សរ៍ 1980)។ ស៊ែប៊ីរួមទាំងខេត្តស្វយ័តកូសូវ៉ូ និងវ៉ូយវ៉ូឌីណា។', { size: 12.5, anchor: 'start' }),
    ]);
  },

  'yugoslavia-breakup': () => {
    const v = mapView({ lon: [13.2, 23.4], lat: [40.6, 46.9], x: 0, y: 0, w: 700 });
    const col = { y91: '#fecaca', y92: '#fde68a', y06: '#ddd6fe', y08: '#a7f3d0', srb: '#e2e8f0' };
    const fills = { SVN: col.y91, HRV: col.y91, MKD: col.y91, BIH: col.y92, MNE: col.y06, KOS: col.y08, SRB: col.srb };
    const body = [
      countries(v, ALL, { fill: H.land }),
      countries(v, Object.keys(fills), { fills, stroke: C.line, sw: 1.1 }),
    ];
    const lab = [
      [14.8, 46.15, 'ស្លូវេនី', '25.6.1991'],
      [16.0, 45.45, 'ក្រូអាស៊ី', '25.6.1991'],
      [17.75, 44.35, 'បូស្នី-ហឺហ្សេហ្គូវីណា', '1992'],
      [20.9, 44.0, 'ស៊ែប៊ី', 'នៅសល់ (2006)'],
      [19.25, 42.85, 'ម៉ុងតេណេហ្គ្រោ', '2006'],
      [21.7, 41.55, 'ម៉ាសេដ្វាន', '1991'],
      [20.9, 42.62, 'កូសូវ៉ូ', '2008'],
    ];
    for (const [lo, la, n, yr] of lab) body.push(geoLabel(v, lo, la, n, { size: 14.5, weight: 700 }), geoLabel(v, lo, la - 0.22, yr, { size: 13, weight: 700, color: H.red }));
    body.push(city(v, 19.0, 45.35, 'វូកូវ៉ា', { dx: -7, anchor: 'end', dot: H.red, size: 12 }));
    body.push(city(v, 19.3, 44.1, 'ស្រេប្រេនីកា', { dx: -7, anchor: 'end', dot: H.red, size: 12, dy: 12 }));
    body.push(city(v, 18.41, 43.86, 'សារ៉ាយ៉េវ៉ូ', { dot: C.ink, size: 12, dy: 13, dx: -4, anchor: 'end' }));
    body.push(geoLabel(v, 15.0, 43.2, 'សមុទ្រអាដ្រីយ៉ាទិក', { size: 12.5, italic: true, color: C.blue }));
    const h = Math.round(v.h);
    return svg(700, h + 70, [
      mapFrame(v, body),
      legend(24, h + 32, [[col.y91, 'ឯករាជ្យ 1991']]),
      legend(170, h + 32, [[col.y92, '1992']]),
      legend(260, h + 32, [[col.y06, '2006']]),
      legend(350, h + 32, [[col.y08, '2008']]),
      legend(440, h + 32, [[H.red, 'កន្លែងសង្គ្រាមធ្ងន់ធ្ងរ', H.red]]),
    ]);
  },

  'global-problems': () => {
    const pop = [270, 56, 220, 76];
    const need = [270, 186, 220, 64];
    const env = [30, 300, 220, 96];
    const food = [270, 300, 220, 96];
    const pov = [510, 300, 220, 96];
    const mig = [150, 450, 220, 76];
    const inst = [390, 450, 220, 76];
    return svg(W, 560, [
      node(...pop, 'កំណើនប្រជាជន', ['ពិភពលោក > 8 ពាន់លាននាក់'], { fill: C.violetL, stroke: C.violet }),
      node(...need, 'តម្រូវការកើនឡើង', ['ស្បៀង ទឹក ថាមពល ដី'], { fill: '#fff', stroke: C.violet, size: 14 }),
      node(...env, 'បរិស្ថាន', ['បាត់បង់ព្រៃឈើ', 'រំលោះស្រទាប់អូហ្សូន', 'បំពុលទឹក និងខ្យល់'], { fill: C.emeraldL, stroke: C.emerald, bodySize: 12.5 }),
      node(...food, 'សន្តិសុខស្បៀង', ['ខ្វះអាហារ ទឹកស្អាត', 'ដែនកំណត់បដិវត្តន៍បៃតង'], { fill: C.amberL, stroke: C.amber, bodySize: 12.5 }),
      node(...pov, 'ភាពក្រីក្រ', ['គម្លាតអ្នកមាន–អ្នកក្រ', 'ខ្វះការអប់រំ និងសុខាភិបាល'], { fill: H.orangeL, stroke: H.orange, bodySize: 12.5 }),
      node(...mig, 'ចំណាកស្រុក', ['ជនភៀសខ្លួន អន្តោប្រវេសន៍'], { fill: C.blueL, stroke: C.blue, bodySize: 12.5 }),
      node(...inst, 'អស្ថិរភាព', ['សង្គ្រាម ភេរវកម្ម'], { fill: H.redL, stroke: H.red, bodySize: 12.5 }),
      link(pop, need, 'violet'),
      link(need, env, 'ink'), link(need, food, 'ink'), link(need, pov, 'ink'),
      link(pov, mig, 'ink'), link(pov, inst, 'ink'), link(food, mig, 'ink', { dash: '5 4' }),
      link(env, food, 'ink', { dash: '5 4', both: true }),
      text(W / 2, 30, 'បញ្ហាសកលលោកទាក់ទងគ្នាទៅវិញទៅមក', { size: 17, weight: 700 }),
      text(W / 2, 548, 'គ្មានប្រទេសណាអាចដោះស្រាយតែម្នាក់ឯងបានទេ → ត្រូវការកិច្ចសហប្រតិបត្តិការអន្តរជាតិ', { size: 13, color: C.mute }),
    ]);
  },

  'global-problems-root-causes': () => {
    const center = [270, 230, 220, 90];
    const items = [
      ['១. កំណើនសេដ្ឋកិច្ចហួសកម្រិត', ['មិនស៊ីចង្វាក់នឹងធនធានផែនដី'], [30, 60], C.amberL, C.amber],
      ['២. ផលវិបាកនៃបច្ចេកវិទ្យា', ['ផ្សែង កាកសំណល់ ការបំពុល'], [480, 60], C.blueL, C.blue],
      ['៣. កំណើនប្រជាជន', ['ក្រីក្រ ខ្វះទឹក ខ្វះអគ្គិសនី'], [10, 400], C.violetL, C.violet],
      ['៤. ការចំណាយលើសព្វាវុធ', ['ធនធានទៅកងទ័ព ជំនួសការអភិវឌ្ឍ'], [500, 400], H.redL, H.red],
      ['៥. ភាពយឺតយ៉ាវរបស់ស្ថាប័ន', ['ឆ្លើយតបមិនទាន់ពេលវេលា'], [255, 440], C.emeraldL, C.emerald],
    ];
    const out = [text(W / 2, 30, 'ប្រភពមូលដ្ឋានទាំង ៥ នៃបញ្ហាសកលលោក', { size: 17, weight: 700 })];
    out.push(node(...center, 'បញ្ហាសកលលោក', ['បរិស្ថាន ស្បៀង សង្គ្រាម', 'ភាពក្រីក្រ ភេរវកម្ម'], { fill: H.slateL, stroke: C.ink, size: 16, bodySize: 12.5 }));
    for (const [t, b, [x, y], f, st] of items) {
      const box = [x, y, 250, 86];
      out.push(node(...box, t, b, { fill: f, stroke: st, size: 14, bodySize: 12.5 }));
      out.push(link(box, center, 'ink'));
    }
    return svg(W, 550, out);
  },

  'globalization-organizations': () => {
    const out = [text(W / 2, 30, 'អង្គការ និងក្រុមប្រទេសក្នុងសកលភាវូបនីយកម្ម', { size: 17, weight: 700 })];
    const tiers = [
      ['កម្រិតសកល', C.blueL, C.blue, [['UN', 'អង្គការសហប្រជាជាតិ (1945)'], ['IMF', 'មូលនិធិរូបិយវត្ថុអន្តរជាតិ'], ['WB', 'ធនាគារពិភពលោក'], ['WTO', 'អង្គការពាណិជ្ជកម្មពិភពលោក (1995)']]],
      ['កម្រិតតំបន់', C.emeraldL, C.emerald, [['EU', 'សហភាពអឺរ៉ុប'], ['ASEAN', 'អាស៊ីអាគ្នេយ៍ (1967)'], ['OAS', 'រដ្ឋនៃទ្វីបអាមេរិក'], ['OAU', 'ឯកភាពអាហ្វ្រិក']]],
      ['តាមផលប្រយោជន៍', C.amberL, C.amber, [['OPEC', 'ប្រទេសនាំចេញប្រេង'], ['OIC', 'សន្និសីទប្រទេសឥស្លាម'], ['G-7', 'ប្រទេសឧស្សាហកម្ម (1975)'], ['G-20', 'ក្រោយវិបត្តិ 1997–1998']]],
    ];
    tiers.forEach(([t, f, st, orgs], i) => {
      const y = 54 + i * 140;
      out.push(rect(20, y, 720, 124, { fill: f, stroke: st, sw: 1.6, rx: 12 }));
      out.push(text(36, y + 28, t, { size: 15, weight: 700, anchor: 'start', color: st }));
      orgs.forEach(([code, name], j) => {
        out.push(node(36 + j * 176, y + 44, 164, 66, code, [name], { fill: '#fff', stroke: st, size: 16, bodySize: 11.5, sw: 1.1 }));
      });
    });
    out.push(text(W / 2, 486, 'សហគ្រាសពហុជាតិ និងអ៊ីនធឺណិត ក៏ជំរុញសកលភាវូបនីយកម្មផងដែរ', { size: 13, color: C.mute }));
    return svg(W, 500, out);
  },
};
