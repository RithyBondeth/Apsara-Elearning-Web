// Chapter 3 «ការចូលរួមអភិវឌ្ឍសង្គម» — concept diagrams.
import { C, M, svg, title, arr, carr, t, tl, rect, line, circle, card, vbars } from './lib.mjs';

const box = (x, y, w, h, [stroke, fill], head, body, o = {}) =>
  card(x, y, w, h, head, body, { stroke, headFill: fill, headColor: stroke, ...o }).join('');

/** Citizens hold power through three separate branches. */
function powers() {
  const W = 800, H = 350;
  const out = [title(W, 'អំណាចរដ្ឋទាំង ៣ បែងចែកដាច់ពីគ្នា', { y: 36 })];
  const s = [
    [M.blue, 'នីតិបញ្ញត្តិ', ['បង្កើតច្បាប់', 'រដ្ឋសភា', 'ព្រឹទ្ធសភា']],
    [M.green, 'នីតិប្រតិបត្តិ', ['អនុវត្តច្បាប់', 'រាជរដ្ឋាភិបាល', 'ក្រសួង']],
    [M.amber, 'តុលាការ', ['កាត់ក្ដី', 'សាលាដំបូង ឧទ្ធរណ៍', 'តុលាការកំពូល']],
  ];
  s.forEach(([c, h, b], i) => {
    const x = 25 + i * 260;
    out.push(box(x, 62, 230, 145, c, h, b, { size: 18, bodySize: 15.5, lh: 29 }));
    out.push(line(x + 115, 207, x + 115, 262, { stroke: C.mute, sw: 2, dash: '5 4' }));
  });
  out.push(rect(25, 262, 750, 52, { fill: M.violet[1], stroke: M.violet[0], rx: 10, sw: 1.6 }));
  out.push(t(W / 2, 294, 'អំណាចទាំងអស់ជារបស់ប្រជាពលរដ្ឋ (មាត្រា ៥១)', { size: 17, weight: 700, color: M.violet[0] }));
  return svg(W, H, out);
}

/** Council of Ministers from top to bottom. */
function cabinet() {
  const W = 760, H = 400;
  const out = [title(W, 'គណៈរដ្ឋមន្ត្រី', { y: 36 })];
  const s = [
    [M.red, 'នាយករដ្ឋមន្ត្រី', 'ដឹកនាំរដ្ឋាភិបាល', 260],
    [M.amber, 'ឧបនាយករដ្ឋមន្ត្រី', 'ជួយនាយករដ្ឋមន្ត្រី', 340],
    [M.green, 'ទេសរដ្ឋមន្ត្រី', 'បេសកកម្មពិសេស', 420],
    [M.blue, 'រដ្ឋមន្ត្រី', 'ដឹកនាំក្រសួងមួយ', 500],
    [M.violet, 'រដ្ឋលេខាធិការ', 'ជួយរដ្ឋមន្ត្រី ឬដឹកនាំរដ្ឋលេខាធិការដ្ឋាន', 580],
  ];
  s.forEach(([c, a, b, w], i) => {
    const y = 58 + i * 66;
    out.push(rect(W / 2 - w / 2, y, w, 60, { fill: c[1], stroke: c[0], rx: 10, sw: 1.6 }));
    out.push(t(W / 2, y + 22, a, { size: 16, weight: 700, color: c[0] }), t(W / 2, y + 50, b, { size: 13.5 }));
  });
  return svg(W, H, out);
}

/** Centralisation, deconcentration, decentralisation. */
function decentral() {
  const W = 800, H = 360;
  const out = [title(W, 'អំណាចនៅទីណា?', { y: 36 })];
  const s = [
    [M.red, 'មជ្ឈការ', 'កណ្ដាលសម្រេចទាំងអស់', 1, null],
    [M.amber, 'វិសហមជ្ឈការ', 'ប្រគល់ការងារ', 1, 'ការងារ'],
    [M.green, 'វិមជ្ឈការ', 'ផ្ទេរអំណាច និងធនធាន', 0, 'អំណាច'],
  ];
  s.forEach(([c, h, b, centre, label], i) => {
    const cx = 140 + i * 260;
    out.push(rect(cx - 120, 56, 240, 280, { fill: '#ffffff', stroke: C.line, rx: 12, sw: 1.3 }));
    out.push(t(cx, 86, h, { size: 18, weight: 700, color: c[0] }));
    const solid = { fill: c[0], stroke: c[0], rx: 8, sw: 1.6 }, light = { fill: c[1], stroke: c[0], rx: 8, sw: 1.6 };
    out.push(rect(cx - 85, 104, 170, 48, centre ? solid : light), t(cx, 134, 'ថ្នាក់កណ្ដាល', { size: 15.5, weight: 700, color: centre ? '#ffffff' : c[0] }));
    out.push(rect(cx - 85, 236, 170, 48, centre ? light : solid), t(cx, 266, 'មូលដ្ឋាន', { size: 15.5, weight: 700, color: centre ? c[0] : '#ffffff' }));
    if (label) out.push(arr(cx - 30, 156, cx - 30, 232, c[0], { sw: 3 }), t(cx + 25, 200, label, { size: 15, weight: 700 }));
    else out.push(line(cx, 156, cx, 232, { stroke: C.line, sw: 2, dash: '5 5' }));
    out.push(t(cx, 316, b, { size: 14.5 }));
  });
  return svg(W, H, out);
}

/** Court levels. */
function courts() {
  const W = 760, H = 390;
  const out = [title(W, 'ថ្នាក់តុលាការ', { y: 36 })];
  const lvl = (x, y, w, c, a, b) => {
    out.push(rect(x, y, w, 72, { fill: c[1], stroke: c[0], rx: 10, sw: 1.7 }));
    out.push(t(x + w / 2, y + 31, a, { size: 18, weight: 700, color: c[0] }), t(x + w / 2, y + 56, b, { size: 14 }));
  };
  lvl(230, 58, 300, M.red, 'តុលាការកំពូល', 'ពិនិត្យជាចម្បងលើច្បាប់');
  lvl(150, 176, 460, M.amber, 'សាលាឧទ្ធរណ៍', 'ភ្នំពេញ · បាត់ដំបង · ព្រះសីហនុ · ត្បូងឃ្មុំ');
  lvl(70, 294, 380, M.green, 'សាលាដំបូង', 'រាជធានី និងខេត្ត៖ ជំនុំជម្រះលើកទីមួយ');
  lvl(470, 294, 220, M.blue, 'តុលាការយោធា', 'បទល្មើសយោធា');
  out.push(arr(260, 290, 260, 252, C.ink, { sw: 2.5 }), arr(560, 290, 560, 252, C.ink, { sw: 2.5 }), arr(380, 172, 380, 134, C.ink, { sw: 2.5 }));
  out.push(t(395, 158, 'ប្ដឹងបន្ត', { size: 13.5, anchor: 'start', color: C.mute }), t(275, 276, 'ប្ដឹងឧទ្ធរណ៍', { size: 13.5, anchor: 'start', color: C.mute }));
  return svg(W, H, out);
}

/** Criminal case in five steps. */
function criminal() {
  const W = 820, H = 260;
  const out = [title(W, 'ដំណើររឿងព្រហ្មទណ្ឌ', { y: 36 })];
  const s = [
    [M.blue, '១. នគរបាល', ['ស៊ើបអង្កេត', 'ប្រមូលភស្តុតាង']],
    [M.violet, '២. ព្រះរាជអាជ្ញា', ['ចោទប្រកាន់ ឬ', 'តម្កល់ទុក']],
    [M.amber, '៣. ស៊ើបសួរ', ['ចៅក្រមស៊ើបសួរ', 'រកការពិត']],
    [M.teal, '៤. ជំនុំជម្រះ', ['ចៅក្រមផ្សេង', 'ធ្វើសវនាការ']],
    [M.green, '៥. សាលក្រម', ['រួចខ្លួន ឬ', 'មានទោស']],
  ];
  s.forEach(([c, h, b], i) => {
    const x = 12 + i * 162;
    out.push(box(x, 64, 142, 118, c, h, b, { size: 15, bodySize: 14, lh: 28 }));
    if (i < 4) out.push(arr(x + 143, 123, x + 161, 123, C.ink, { sw: 2.2 }));
  });
  out.push(t(W / 2, 226, 'អ្នកត្រូវចោទ ត្រូវសន្មតថាគ្មានទោស រហូតដល់មានសាលក្រមស្ថាពរ', { size: 15, weight: 700, color: M.red[0] }));
  return svg(W, H, out);
}

/** Census totals. */
function census() {
  const W = 720, H = 360;
  const out = [title(W, 'ប្រជាជនកម្ពុជាតាមជំរឿន (លាននាក់)', { y: 36 })];
  out.push(...vbars({ x: 80, y: 70, w: 580, h: 230, max: 18, ticks: [0, 6, 12, 18], barW: 90, series: [{ name: 'p', color: M.blue[0] }], valueSize: 17, labelSize: 16, groups: [{ label: '1998', values: [11.4] }, { label: '2008', values: [13.4] }, { label: '2019', values: [15.6] }] }));
  out.push(t(W / 2, 346, 'ប្រភព៖ វិទ្យាស្ថានជាតិស្ថិតិ', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

/** Who chooses the head of government. */
function regimes() {
  const W = 810, H = 370;
  const out = [title(W, 'ប្រជាធិបតេយ្យ ៣ ទម្រង់', { y: 36 })];
  const cell = (cx, y, c, s, w = 150) => out.push(rect(cx - w / 2, y, w, 42, { fill: c[1], stroke: c[0], rx: 8, sw: 1.5 }), t(cx, y + 27, s, { size: 14.5, weight: 700, color: c[0] }));
  const s = [[M.blue, 'ប្រធានាធិបតី', 'ឧ. សហរដ្ឋអាមេរិក'], [M.green, 'សភានិយម', 'ឧ. ចក្រភពអង់គ្លេស'], [M.amber, 'ចម្រុះ', 'ឧ. បារាំង']];
  s.forEach(([c, h, e], i) => {
    const cx = 139 + i * 266;
    out.push(rect(cx - 128, 54, 256, 298, { fill: '#ffffff', stroke: c[0], rx: 12, sw: 1.4 }));
    out.push(t(cx, 84, h, { size: 18, weight: 700, color: c[0] }), t(cx, 338, e, { size: 14.5, color: C.mute }));
    cell(cx, 272, c, 'ប្រជាជនបោះឆ្នោត', 180);
    if (i === 1) {
      out.push(arr(cx, 268, cx, 232, c[0], { sw: 2.6 }), arr(cx, 186, cx, 148, c[0], { sw: 2.6 }));
      cell(cx, 188, c, 'សភា');
      cell(cx, 104, c, 'នាយករដ្ឋមន្ត្រី');
    } else {
      out.push(arr(cx - 62, 268, cx - 62, i ? 148 : 232, c[0], { sw: 2.6 }), arr(cx + 62, 268, cx + 62, 232, c[0], { sw: 2.6 }));
      if (!i) {
        cell(cx - 62, 188, c, 'ប្រធានាធិបតី', 116);
        cell(cx + 62, 188, c, 'សភា', 100);
      } else {
        cell(cx - 62, 104, c, 'ប្រធានាធិបតី', 116);
        cell(cx + 62, 188, c, 'សភា', 100);
        out.push(arr(cx + 62, 186, cx + 62, 148, c[0], { sw: 2.6 }));
        cell(cx + 64, 104, c, 'នាយករដ្ឋមន្ត្រី', 118);
      }
    }
  });
  return svg(W, H, out);
}

/** US checks and balances triangle. */
function checks() {
  const W = 800, H = 430;
  const out = [title(W, 'ត្រួតពិនិត្យ និងតុល្យភាព (សហរដ្ឋអាមេរិក)', { y: 36 })];
  const node = (x, y, c, a, b) => out.push(rect(x - 95, y, 190, 66, { fill: c[1], stroke: c[0], rx: 12, sw: 2 }), t(x, y + 29, a, { size: 17, weight: 700, color: c[0] }), t(x, y + 53, b, { size: 14 }));
  const B = M.blue[0], G = M.green[0], A = M.amber[0];
  out.push(arr(330, 128, 170, 326, B, { sw: 2.6 }), arr(205, 326, 358, 134, G, { sw: 2.6 }));
  out.push(arr(470, 128, 630, 326, B, { sw: 2.6 }), arr(595, 326, 442, 134, A, { sw: 2.6 }));
  out.push(arr(242, 348, 554, 348, G, { sw: 2.6 }), arr(556, 376, 244, 376, A, { sw: 2.6 }));
  node(400, 60, M.blue, 'សភាកុង', 'បង្កើតច្បាប់');
  node(143, 330, M.green, 'ប្រធានាធិបតី', 'អនុវត្តច្បាប់');
  node(657, 330, M.amber, 'តុលាការកំពូល', 'បកស្រាយច្បាប់');
  out.push(...tl(138, 190, ['ថវិកា', 'ដកតំណែង'], { size: 14.5, weight: 700, color: B, lh: 24 }));
  out.push(t(325, 252, 'វេតូ', { size: 14.5, weight: 700, color: G }));
  out.push(t(662, 202, 'អនុម័តចៅក្រម', { size: 14.5, weight: 700, color: B }));
  out.push(...tl(478, 246, ['ពិនិត្យ', 'ច្បាប់'], { size: 14.5, weight: 700, color: A, lh: 22 }));
  out.push(t(400, 336, 'តែងតាំងចៅក្រម', { size: 14.5, weight: 700, color: G }), t(400, 402, 'ពិនិត្យសេចក្តីសម្រេច', { size: 14.5, weight: 700, color: A }));
  return svg(W, H, out);
}

/** Three roads to Khmer nationality. */
function nationality() {
  const W = 800, H = 330;
  const out = [title(W, 'ផ្លូវ ៣ ទៅរកសញ្ជាតិខ្មែរ (តាមសៀវភៅ)', { y: 36 })];
  const s = [
    [M.green, '១. កំណើត', ['ឪពុក ឬម្ដាយជាខ្មែរ', 'កើតនៅទីណាក៏បាន']],
    [M.red, '២. អាពាហ៍ពិពាហ៍', ['រស់នៅជាមួយគ្នា 3 ឆ្នាំ', 'ក្រោយចុះបញ្ជី']],
    [M.blue, '៣. សុំចូលសញ្ជាតិ', ['រស់នៅកម្ពុជា 7 ឆ្នាំ', 'ចេះភាសា ចរិយាល្អ']],
  ];
  s.forEach(([c, h, b], i) => {
    const x = 25 + i * 260;
    out.push(box(x, 60, 230, 115, c, h, b, { size: 17, bodySize: 15, lh: 29 }));
    out.push(arr(x + 115, 179, i === 1 ? 400 : 400 + (i - 1) * 130, 236, c[0], { sw: 3 }));
  });
  out.push(rect(220, 240, 360, 50, { fill: M.violet[1], stroke: M.violet[0], rx: 25, sw: 2 }), t(400, 272, 'សញ្ជាតិខ្មែរ', { size: 20, weight: 700, color: M.violet[0] }));
  out.push(t(400, 316, 'ច្បាប់បានផ្លាស់ប្ដូរឆ្នាំ 2018 និង 2025៖ ពិនិត្យច្បាប់ចុងក្រោយ', { size: 13.5, color: C.mute }));
  return svg(W, H, out);
}

/** Gini scale with coins split between five people. */
function gini() {
  const W = 800, H = 330, x0 = 90, x1 = 710, y = 210;
  const X = (v) => x0 + v * (x1 - x0);
  const out = [title(W, 'មេគុណជីនី៖ ចែកកាក់ 10 ឱ្យមនុស្ស 5 នាក់', { y: 36 })];
  [[[2, 2, 2, 2, 2], M.green, 'ស្មើគ្នា'], [[0, 1, 1, 2, 6], M.amber, 'មិនស្មើ'], [[0, 0, 0, 0, 10], M.red, 'ម្នាក់មានទាំងអស់']].forEach(([p, c, name], k) => {
    const cx = [130, 400, 670][k];
    p.forEach((n, i) => {
      const px = cx - 72 + i * 36;
      out.push(line(px - 12, 178, px + 12, 178, { stroke: C.mute, sw: 2 }));
      for (let j = 0; j < n; j++) out.push(circle(px, 170 - j * 11, 5, c[0], '#ffffff', 1));
    });
    out.push(t(cx, 286, name, { size: 16, weight: 700, color: c[0] }));
  });
  out.push(line(x0, y, x1, y, { stroke: C.ink, sw: 3 }));
  for (const v of [0, 0.25, 0.5, 0.75, 1]) out.push(line(X(v), y - 8, X(v), y + 8, { stroke: C.ink, sw: 2 }), t(X(v), y + 32, String(v), { size: 15, weight: 700 }));
  out.push(t(400, 316, 'គំនូរបំព្រួញ សម្រាប់យល់គំនិត', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

/** Greenhouse effect. */
function greenhouse() {
  const W = 800, H = 400;
  const out = [title(W, 'ផលផ្ទះកញ្ចក់', { y: 36 })];
  out.push(rect(20, 56, 760, 324, { fill: '#e0f2fe', stroke: 'none', rx: 12 }));
  out.push(rect(20, 160, 760, 46, { fill: '#cbd5e1', stroke: 'none' }), t(620, 189, 'ឧស្ម័នផ្ទះកញ្ចក់ (CO₂ មេតាន…)', { size: 15, weight: 700 }));
  out.push(rect(20, 318, 760, 62, { fill: '#a3b18a', stroke: 'none', rx: 8 }), t(400, 356, 'ផ្ទៃផែនដី', { size: 17, weight: 700 }));
  out.push(circle(90, 108, 30, '#fbbf24', '#f59e0b', 2), t(90, 114, 'ព្រះអាទិត្យ', { size: 11.5, weight: 700 }));
  out.push(arr(118, 130, 240, 312, '#d97706', { sw: 5 }), t(118, 262, '១. ពន្លឺចូល', { size: 15.5, weight: 700, color: '#b45309' }));
  out.push(arr(330, 312, 330, 78, M.red[0], { sw: 4 }), t(345, 98, '២. កម្ដៅខ្លះចេញទៅលំហ', { size: 15.5, weight: 700, color: M.red[0], anchor: 'start' }));
  out.push(carr(450, 312, 505, 70, 570, 308, M.red[0], { sw: 4 }), t(590, 262, '៣. កម្ដៅខ្លះត្រឡប់មកវិញ', { size: 15.5, weight: 700, color: M.red[0], anchor: 'start' }));
  return svg(W, H, out);
}

export const FIGS3 = {
  'civ-c3-powers': powers,
  'civ-c3-cabinet': cabinet,
  'civ-c3-decentral': decentral,
  'civ-c3-courts': courts,
  'civ-c3-criminal': criminal,
  'civ-c3-census': census,
  'civ-c3-regimes': regimes,
  'civ-c3-checks': checks,
  'civ-c3-nationality': nationality,
  'civ-c3-gini': gini,
  'civ-c3-greenhouse': greenhouse,
};
