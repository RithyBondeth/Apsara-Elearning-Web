// Chapter 1 «តម្លៃមនុស្ស» — concept diagrams.
import { C, M, svg, title, arr, t, tl, rect, line, circle, card } from './lib.mjs';

const box = (x, y, w, h, [stroke, fill], head, body, o = {}) =>
  card(x, y, w, h, head, body, { stroke, headFill: fill, headColor: stroke, ...o }).join('');

/** Number line for intelligence quotient = mental age / real age. */
function intelligenceScale() {
  const W = 760, H = 300, x0 = 60, x1 = 700, y = 150;
  const X = (v) => x0 + (v / 1.5) * (x1 - x0);
  const out = [title(W, 'លទ្ធផលបញ្ញា = អាយុបញ្ញា ÷ អាយុពិត', { y: 36 })];
  const bands = [[0, 0.7, M.red, 'ខ្សោយបញ្ញា'], [0.7, 1, M.amber, 'បញ្ញាអន់'], [1, 1.5, M.green, 'ឈ្លាសវៃ']];
  for (const [a, b, [s, f], name] of bands) {
    out.push(rect(X(a), y - 30, X(b) - X(a), 60, { fill: f, stroke: s, sw: 1.4 }));
    out.push(t((X(a) + X(b)) / 2, y + 6, name, { size: 16, weight: 700, color: s }));
  }
  for (const v of [0, 0.7, 1, 1.5]) {
    out.push(line(X(v), y + 30, X(v), y + 42, { stroke: C.ink, sw: 1.5 }));
    out.push(t(X(v), y + 62, String(v), { size: 15, weight: 700 }));
  }
  out.push(arr(X(1), 88, X(1), y - 32, M.blue[0], { sw: 2.5 }));
  out.push(t(X(1), 78, 'ស្មើ 1 = ធម្មតា', { size: 15, weight: 700, color: M.blue[0] }));
  out.push(t(W / 2, 262, 'ឧទាហរណ៍៖ អាយុបញ្ញា 12 ឆ្នាំ ÷ អាយុពិត 10 ឆ្នាំ = 1.2 (ឈ្លាសវៃ)', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Three stages of a sensation. */
function sensationStages() {
  const W = 800, H = 290;
  const out = [title(W, 'ដំណាក់ទាំងបីនៃឥន្ទ្រិយារម្មណ៍', { y: 36 })];
  const s = [
    [M.blue, '១. រូបវិទ្យា', ['ភ្ញោចប៉ះសរីរាង្គ', 'វិញ្ញាណ', 'ឧ. ជាតិជូរប៉ះអណ្ដាត']],
    [M.amber, '២. សរីរវិទ្យា', ['សរសៃប្រសាទនាំសារ', 'ទៅខួរក្បាល', 'ឧ. ពីអណ្ដាតទៅខួរក្បាល']],
    [M.green, '៣. ចិត្តវិទ្យា', ['ខួរក្បាលបកស្រាយ', 'ហើយយើងដឹង', 'ឧ. «ជូរ!»']],
  ];
  s.forEach(([c, h, b], i) => {
    out.push(box(25 + i * 265, 70, 220, 150, c, h, b, { size: 17, bodySize: 14.5, lh: 27 }));
    if (i < 2) out.push(arr(250 + i * 265, 145, 285 + i * 265, 145, C.ink, { sw: 2.5 }));
  });
  out.push(t(W / 2, 260, 'បើសារមិនទៅដល់ខួរក្បាល គ្មានឥន្ទ្រិយារម្មណ៍ទេ', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Deduction goes down from a law, induction goes up from cases. */
function deductionInduction() {
  const W = 800, H = 400;
  const out = [title(W, 'វិចារពីរ មានដំណើរផ្ទុយគ្នា', { y: 36 })];
  const metals = ['ទង់ដែង', 'ដែក', 'អាលុយមីញ៉ូម'];
  const half = (x, c, name, down) => {
    out.push(t(x + 180, 72, name, { size: 17, weight: 700, color: c[0] }));
    out.push(rect(x + 40, 90, 280, 56, { fill: c[1], stroke: c[0], rx: 10, sw: 1.6 }));
    out.push(t(x + 180, 114, 'ច្បាប់ទូទៅ', { size: 13, color: C.mute }));
    out.push(t(x + 180, 135, 'លោហៈទាំងអស់ចម្លងអគ្គិសនី', { size: 14.5, weight: 700 }));
    const items = down ? ['ទង់ដែង'] : metals;
    items.forEach((m, i) => {
      const cx = x + (down ? 180 : 60 + i * 120);
      out.push(rect(cx - 54, 264, 108, 56, { fill: '#ffffff', stroke: c[0], rx: 10, sw: 1.4 }));
      out.push(t(cx, 288, m, { size: 14, weight: 700 }));
      out.push(t(cx, 308, 'ចម្លង', { size: 13, color: C.mute }));
      const top = x + (down ? 180 : 120 + i * 60);
      out.push(down ? arr(top, 150, cx, 260, c[0], { sw: 3 }) : arr(cx, 260, top, 150, c[0], { sw: 3 }));
    });
    out.push(t(x + 180, 354, down ? 'ទូទៅ → ពិសេស' : 'ពិសេស → ទូទៅ', { size: 16, weight: 700, color: c[0] }));
  };
  half(20, M.blue, 'អនុមានញែក', true);
  half(420, M.green, 'អនុមានរួម', false);
  out.push(line(400, 62, 400, 370, { stroke: C.line, sw: 1.2, dash: '6 5' }));
  return svg(W, H, out);
}

/** From need to action. */
function willProcess() {
  const W = 800, H = 400;
  const out = [title(W, 'លំនាំនៃឆន្ទៈ', { y: 36 })];
  const s = [
    [M.blue, '១. តម្រូវការ', ['ខ្វះអ្វីមួយ', '«ត្រូវការចំណេះ»']],
    [M.teal, '២. បំណង', ['ចង់បាន មិនទាន់ច្បាស់', '«ចង់រៀនអ្វីមួយ»']],
    [M.violet, '៣. ចំណង់', ['ច្បាស់ និងខ្លាំង', '«ចង់ជាប់បាក់ឌុប»']],
    [M.red, '៤. តស៊ូខាងក្នុង', ['ហេតុផលប្រកួតគ្នា', '«រៀន ឬលេងហ្គេម?»']],
    [M.amber, '៥. សម្រេចចិត្ត', ['ជ្រើសរើសមួយ', '«រៀន 2 ម៉ោង»']],
    [M.green, '៦. សកម្មភាព', ['ធ្វើ និងទទួលខុសត្រូវ', '«អង្គុយរៀន»']],
  ];
  const pos = (i) => (i < 3 ? [25 + i * 265, 65] : [25 + (5 - i) * 265, 235]);
  s.forEach(([c, h, b], i) => {
    const [x, y] = pos(i);
    out.push(box(x, y, 220, 110, c, h, b, { size: 16, bodySize: 14.5, lh: 26 }));
  });
  out.push(arr(249, 120, 286, 120, C.ink, { sw: 2.5 }), arr(514, 120, 551, 120, C.ink, { sw: 2.5 }));
  out.push(arr(665, 180, 665, 231, C.ink, { sw: 2.5 }));
  out.push(arr(551, 290, 514, 290, C.ink, { sw: 2.5 }), arr(286, 290, 249, 290, C.ink, { sw: 2.5 }));
  out.push(t(W / 2, 380, 'ឆន្ទៈ = គ្រប់គ្រងគំនិត និងទង្វើ ដើម្បីសម្រេចគោលបំណង', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Eight values: four that keep us alive, four that give life meaning. */
function valueLevels() {
  const W = 800, H = 370;
  const out = [title(W, 'តម្លៃទាំង 8 របស់មនុស្ស', { y: 36 })];
  const row = (y, [s, f], name, sub, items) => {
    out.push(rect(20, y, 760, 125, { fill: f, stroke: s, rx: 12, sw: 1.4 }));
    out.push(t(110, y + 58, name, { size: 18, weight: 700, color: s }));
    out.push(t(110, y + 84, sub, { size: 13.5, color: C.ink }));
    items.forEach(([a, b], i) => {
      const x = 205 + i * 142;
      out.push(rect(x, y + 22, 132, 80, { fill: '#ffffff', stroke: s, rx: 10, sw: 1.2 }));
      out.push(t(x + 66, y + 55, a, { size: 16, weight: 700, color: s }));
      out.push(t(x + 66, y + 82, b, { size: 13, color: C.mute }));
    });
  };
  row(60, M.violet, 'ថ្នាក់ខ្ពស់', 'ធ្វើឱ្យជីវិតមានន័យ', [['បញ្ញា', 'សច្ចភាព'], ['សោភ័ណ', 'សិល្បៈ'], ['សីលតម្លៃ', 'ស្មោះត្រង់'], ['សាសនា', 'ជំនឿ']]);
  row(200, M.amber, 'ថ្នាក់ទាប', 'ធ្វើឱ្យរស់បាន', [['ជីវសាស្ត្រ', 'អាហារ សុខភាព'], ['សេដ្ឋកិច្ច', 'ប្រាក់'], ['ឥទ្ធិពល', 'ការកម្សាន្ត'], ['សង្គម', 'មិត្តភាព']]);
  out.push(t(W / 2, 352, 'ថ្នាក់ទាបជាមូលដ្ឋាន មិនមែនមានន័យថាមិនសំខាន់ទេ', { size: 14, color: C.mute }));
  return svg(W, H, out);
}

/** Tree of responsibility types. */
function responsibilityTypes() {
  const W = 800, H = 430;
  const out = [title(W, 'ប្រភេទនៃទំនួលខុសត្រូវ', { y: 36 })];
  const L = (...p) => { for (let i = 0; i < p.length - 1; i++) out.push(line(...p[i], ...p[i + 1], { stroke: '#64748b', sw: 1.8 })); };
  L([400, 104], [400, 124]); L([150, 144], [150, 124], [540, 124], [540, 144]);
  L([540, 250], [540, 270]); L([410, 290], [410, 270], [665, 270], [665, 290]);
  out.push(rect(290, 60, 220, 44, { fill: '#e2e8f0', stroke: '#475569', rx: 10, sw: 1.5 }));
  out.push(t(400, 89, 'ទំនួលខុសត្រូវ', { size: 18, weight: 700 }));
  out.push(box(30, 144, 240, 116, M.green, 'ផ្នែកសីលវិជ្ជា', ['ចំពោះមនសិការខ្លួនឯង', 'ត្រូវការចំណេះ + សេរីភាព'], { size: 16, bodySize: 14, lh: 26 }));
  out.push(box(420, 144, 240, 106, M.blue, 'ផ្នែកសង្គម', ['ចំពោះច្បាប់ និងសង្គម'], { size: 16, bodySize: 14, lh: 26 }));
  out.push(box(295, 290, 230, 116, M.amber, 'រដ្ឋប្បវេណី', ['សងសំណងការខូចខាត', 'ឧ. គោស៊ីស្រូវគេ'], { size: 16, bodySize: 14, lh: 26 }));
  out.push(box(550, 290, 230, 116, M.red, 'ព្រហ្មទណ្ឌ', ['ដាក់ទោសបទល្មើស', 'លហុ · មជ្ឈិម · ឧក្រិដ្ឋ'], { size: 16, bodySize: 14, lh: 26 }));
  return svg(W, H, out);
}

/** Three forms of justice, each with the question it answers and a balance. */
function justiceForms() {
  const W = 800, H = 340;
  const out = [title(W, 'ទម្រង់ទាំង 3 នៃយុត្តិធម៌', { y: 36 })];
  const s = [
    [M.blue, 'ការប្ដូរ', 'ឱ្យ', 'ទទួល', ['តម្លៃស្មើគ្នាទេ?', 'ឧ. ទិញ និងលក់']],
    [M.green, 'ការបែងចែក', 'ចំណែក', 'ខិតខំ', ['ចែកសមរម្យទេ?', 'ឧ. អាហារូបករណ៍']],
    [M.red, 'ការបង្ក្រាប', 'ទោស', 'កំហុស', ['ទោសសមនឹងកំហុសទេ?', 'ឧ. ការពិន័យ']],
  ];
  s.forEach(([c, h, a, b, body], i) => {
    const x = 20 + i * 260, cx = x + 120;
    out.push(rect(x, 60, 240, 260, { fill: '#ffffff', stroke: c[0], rx: 12, sw: 1.5 }));
    out.push(t(cx, 92, h, { size: 18, weight: 700, color: c[0] }));
    out.push(line(cx, 115, cx, 225, { stroke: c[0], sw: 4 }), line(cx - 30, 226, cx + 30, 226, { stroke: c[0], sw: 4 }));
    out.push(line(cx - 65, 125, cx + 65, 125, { stroke: c[0], sw: 3 }), circle(cx, 120, 6, c[0], c[0], 1));
    [[cx - 65, a], [cx + 65, b]].forEach(([px, label]) => {
      out.push(line(px, 125, px - 36, 165, { stroke: c[0], sw: 1.3 }), line(px, 125, px + 36, 165, { stroke: c[0], sw: 1.3 }));
      out.push(rect(px - 42, 165, 84, 32, { fill: c[1], stroke: c[0], rx: 6, sw: 1.3 }));
      out.push(t(px, 187, label, { size: 14, weight: 700 }));
    });
    out.push(...tl(cx, 262, body, { size: 14.5, lh: 28 }));
  });
  return svg(W, H, out);
}

export const FIGS1 = {
  'civ-c1-intelligence-scale': intelligenceScale,
  'civ-c1-sensation-stages': sensationStages,
  'civ-c1-deduction-induction': deductionInduction,
  'civ-c1-will-process': willProcess,
  'civ-c1-value-levels': valueLevels,
  'civ-c1-responsibility-types': responsibilityTypes,
  'civ-c1-justice-forms': justiceForms,
};
