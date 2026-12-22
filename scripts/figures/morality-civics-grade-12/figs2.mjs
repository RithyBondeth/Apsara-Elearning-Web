// Chapter 2 «វប្បធម៌សន្តិភាព» — concept diagrams.
import { C, M, svg, title, arr, t, tl, rect, line, circle, card } from './lib.mjs';

const box = (x, y, w, h, [stroke, fill], head, body, o = {}) =>
  card(x, y, w, h, head, body, { stroke, headFill: fill, headColor: stroke, ...o }).join('');

/** Four steps of the 38 blessings, easy to hard. */
function mangala() {
  const W = 800, H = 400;
  const out = [title(W, 'ជណ្ដើរមង្គល ៣៨ ប្រការ', { y: 36 })];
  const s = [
    [M.blue, 'ទី១–១០', 'កសាងខ្លួន', ['មិត្តល្អ ការរៀន', 'ជំនាញ វិន័យ']],
    [M.teal, 'ទី១១–២០', 'គ្រួសារ និងសង្គម', ['តបគុណ ធ្វើទាន', 'ការងារសុចរិត']],
    [M.amber, 'ទី២១–៣០', 'អភិវឌ្ឍចិត្ត', ['គោរព ដឹងគុណ', 'អត់ធន់']],
    [M.green, 'ទី៣១–៣៨', 'ចិត្តបរិសុទ្ធ', ['គ្មានលោភ ទោស មោហ', 'ចិត្តស្ងប់']],
  ];
  s.forEach(([c, n, h, b], i) => {
    const x = 30 + i * 187, top = 230 - i * 50;
    out.push(rect(x, top, 180, 370 - top, { fill: c[1], stroke: c[0], rx: 8, sw: 1.6 }));
    out.push(t(x + 90, top + 30, n, { size: 15, weight: 700, color: c[0] }));
    out.push(t(x + 90, top + 58, h, { size: 16, weight: 700 }));
    out.push(...tl(x + 90, top + 88, b, { size: 14, lh: 25 }));
  });
  out.push(arr(50, 195, 185, 158, C.ink, { sw: 2.5 }), t(100, 150, 'ពីងាយ ទៅពិបាក', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Tree of kinds of law. */
function laws() {
  const W = 800, H = 380;
  const out = [title(W, 'ប្រភេទច្បាប់', { y: 36 })];
  const node = (x, y, w, h, c, lines) => {
    out.push(rect(x - w / 2, y, w, h, { fill: c[1], stroke: c[0], rx: 10, sw: 1.6 }));
    lines.forEach((l, i) => out.push(t(x, y + 26 + i * 23, l, { size: i ? 13.5 : 16, weight: i ? 400 : 700, color: i ? C.ink : c[0] })));
  };
  const link = (x1, y1, x2, y2) => {
    const m = (y1 + y2) / 2;
    out.push(line(x1, y1, x1, m, { stroke: C.mute, sw: 1.6 }), line(x1, m, x2, m, { stroke: C.mute, sw: 1.6 }), line(x2, m, x2, y2, { stroke: C.mute, sw: 1.6 }));
  };
  const top = [[110, M.violet, 'ច្បាប់អមតៈ', 'ប្រើជានិច្ច'], [300, M.amber, 'ច្បាប់លោកិយ', 'ប្រើក្នុងពេលកំណត់'], [490, M.green, 'ច្បាប់ធម្មជាតិ', 'ដឹងតាមហេតុផល'], [685, M.blue, 'ច្បាប់វិជ្ជមាន', 'គេប្រកាសឱ្យប្រើ']];
  top.forEach(([x]) => link(400, 98, x, 140));
  node(400, 58, 150, 40, M.teal, ['ច្បាប់']);
  top.forEach(([x, c, a, b]) => node(x, 140, 172, 66, c, [a, b]));
  const sub = [[350, 'ពីអាទិទេព', 'តាមជំនឿសាសនា'], [525, 'ពីមនុស្ស', 'រដ្ឋ និងអាជ្ញាធរ'], [700, 'ច្បាប់សាសនា', 'សហគមន៍សាសនា']];
  sub.forEach(([x]) => link(685, 206, x, 260));
  sub.forEach(([x, a, b]) => node(x, 260, 162, 66, M.blue, [a, b]));
  out.push(t(400, 360, 'ច្បាប់វិជ្ជមានចែកតាមអ្នកដែលបង្កើតវា', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** The 30 articles in five groups. */
function udhr() {
  const W = 800, H = 400;
  const out = [title(W, 'មាត្រាទាំង ៣០ ក្នុង ៥ ក្រុម', { y: 36 })];
  const s = [
    [M.violet, 'មាត្រា ១–២', 'គ្រឹះ', 'សេរី ស្មើគ្នា គ្មានការរើសអើង', 2],
    [M.red, 'មាត្រា ៣–១១', 'សុវត្ថិភាព និងយុត្តិធម៌', 'រស់ គ្មានទារុណកម្ម តុលាការយុត្តិធម៌', 9],
    [M.blue, 'មាត្រា ១២–២១', 'ជីវិតឯកជន និងសេរីភាព', 'សញ្ជាតិ ជំនឿ បញ្ចេញមតិ បោះឆ្នោត', 10],
    [M.green, 'មាត្រា ២២–២៧', 'សេដ្ឋកិច្ច សង្គម វប្បធម៌', 'ការងារ សុខភាព ការអប់រំ', 6],
    [M.amber, 'មាត្រា ២៨–៣០', 'សណ្ដាប់ធ្នាប់ និងកាតព្វកិច្ច', 'គោរពសិទ្ធិអ្នកដទៃ', 3],
  ];
  s.forEach(([c, a, h, b, n], i) => {
    const y = 60 + i * 65;
    out.push(rect(30, y, 740, 56, { fill: c[1], stroke: c[0], rx: 10, sw: 1.5 }));
    out.push(t(110, y + 34, a, { size: 15.5, weight: 700, color: c[0] }));
    out.push(line(190, y + 8, 190, y + 48, { stroke: c[0], sw: 1 }));
    out.push(t(205, y + 24, h, { size: 15.5, weight: 700, anchor: 'start' }), t(205, y + 45, b, { size: 13.5, anchor: 'start' }));
    for (let k = 0; k < n; k++) out.push(circle(580 + k * 18, y + 28, 6, c[0], c[0], 1));
  });
  return svg(W, H, out);
}

/** Water tank: four taps in, four leaks out. */
function wealth() {
  const W = 800, H = 380;
  const out = [title(W, 'អាងទ្រព្យ៖ អ្វីហូរចូល អ្វីហូរចេញ', { y: 36 })];
  out.push(rect(310, 90, 180, 230, { fill: '#ffffff', stroke: C.ink, rx: 8, sw: 2.5 }));
  out.push(rect(313, 180, 174, 137, { fill: M.blue[1], stroke: 'none', rx: 6 }));
  out.push(t(400, 245, 'ទ្រព្យ', { size: 24, weight: 700, color: M.blue[0] }));
  const inn = ['ខំរកដោយសុចរិត', 'ចេះថែរក្សា', 'រាប់អានមិត្តល្អ', 'ចាយមានតុល្យភាព'];
  const ex = ['ប្រព្រឹត្តខុសផ្លូវភេទ', 'ផឹកស្រា', 'លេងល្បែង', 'រាប់អានមិត្តអាក្រក់'];
  out.push(t(140, 76, 'ធ្វើឱ្យកើន', { size: 16, weight: 700, color: M.green[0] }), t(660, 76, 'ធ្វើឱ្យវិនាស', { size: 16, weight: 700, color: M.red[0] }));
  inn.forEach((s, i) => {
    const y = 92 + i * 60;
    out.push(rect(25, y, 230, 46, { fill: M.green[1], stroke: M.green[0], rx: 10, sw: 1.5 }), t(140, y + 29, s, { size: 15.5, weight: 700 }), arr(258, y + 23, 306, y + 23, M.green[0], { sw: 3 }));
    out.push(rect(545, y, 230, 46, { fill: M.red[1], stroke: M.red[0], rx: 10, sw: 1.5 }), t(660, y + 29, ex[i], { size: 15.5, weight: 700 }), arr(494, y + 23, 541, y + 23, M.red[0], { sw: 3 }));
  });
  out.push(t(400, 358, 'បើកក្បាលម៉ាស៊ីនបៃតង បិទរន្ធក្រហម ទើបអាងពេញ', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Each precept protects one right. */
function precepts() {
  const W = 800, H = 390;
  const out = [title(W, 'សីល ៥ ការពារសិទ្ធិ ៥', { y: 36 })];
  const s = [
    [M.red, 'មិនសម្លាប់', 'សិទ្ធិរស់រានមានជីវិត'],
    [M.amber, 'មិនលួច', 'សិទ្ធិកម្មសិទ្ធិ'],
    [M.violet, 'មិនប្រព្រឹត្តខុសក្នុងផ្លូវភេទ', 'សិទ្ធិលើរាងកាយ និងគ្រួសារ'],
    [M.blue, 'មិនកុហក', 'សិទ្ធិទទួលព័ត៌មានពិត'],
    [M.green, 'មិនប្រើគ្រឿងស្រវឹង', 'សិទ្ធិរស់ដោយសុវត្ថិភាព និងថ្លៃថ្នូរ'],
  ];
  s.forEach(([c, a, b], i) => {
    const y = 62 + i * 62;
    out.push(circle(48, y + 24, 19, c[0], c[0], 1), t(48, y + 30, String(i + 1), { size: 17, weight: 700, color: '#ffffff' }));
    out.push(rect(80, y, 280, 48, { fill: c[1], stroke: c[0], rx: 10, sw: 1.5 }), t(220, y + 30, a, { size: 16, weight: 700, color: c[0] }));
    out.push(arr(366, y + 24, 440, y + 24, c[0], { sw: 3 }));
    out.push(rect(446, y, 324, 48, { fill: '#ffffff', stroke: c[0], rx: 10, sw: 1.5 }), t(608, y + 30, b, { size: 16, weight: 700 }));
  });
  return svg(W, H, out);
}

/** Four groups of child rights. */
function child() {
  const W = 800, H = 330;
  const out = [title(W, 'សិទ្ធិកុមារ ៤ ក្រុម', { y: 36 })];
  const s = [
    [M.red, 'រស់រានមានជីវិត', ['អាហារ', 'ទឹកស្អាត', 'វ៉ាក់សាំង', 'ផ្ទះ']],
    [M.blue, 'អភិវឌ្ឍ', ['រៀន', 'លេង', 'សម្រាក', 'វប្បធម៌']],
    [M.amber, 'ទទួលការការពារ', ['គ្មានហិង្សា', 'គ្មានពលកម្មធ្ងន់', 'គ្មានការជួញដូរ', 'គ្មានការរើសអើង']],
    [M.green, 'ចូលរួម', ['បញ្ចេញមតិ', 'ដឹងព័ត៌មាន', 'បង្កើតក្រុម', 'ឱ្យគេស្ដាប់']],
  ];
  s.forEach(([c, h, b], i) => out.push(box(20 + i * 193, 62, 180, 190, c, h, b, { size: 16, bodySize: 15, lh: 33 })));
  out.push(t(W / 2, 290, 'កុមារ = មនុស្សអាយុក្រោម 18 ឆ្នាំ', { size: 16, weight: 700 }));
  return svg(W, H, out);
}

export const FIGS2 = {
  'civ-c2-mangala': mangala,
  'civ-c2-laws': laws,
  'civ-c2-udhr': udhr,
  'civ-c2-wealth': wealth,
  'civ-c2-precepts': precepts,
  'civ-c2-child': child,
};
