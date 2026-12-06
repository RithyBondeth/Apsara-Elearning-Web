// Chapter 5: បំណិនបង្រៀន លក់ និងការងារ (teaching careers, ICT in education, computer
// sales and support, choosing a university).
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, head, note, box, panels, hub, vflow, stepNum, stick,
  tickMark, stairs, laptop, printer, monitor,
} from './lib.mjs';

function teacherPathway() {
  const h = 420;
  const gap = 34;
  const bw = (W - 40 - gap * 2) / 3;
  const bh = 96;
  const rows = [
    [
      { lines: ['បាក់ឌុប', 'សញ្ញាបត្រមធ្យមសិក្សា', 'ទុតិយភូមិ (ថ្នាក់ទី១២)'], pal: P.slate },
      { lines: ['បរិញ្ញាបត្រ ៤ ឆ្នាំ', 'វិទ្យាសាស្ត្រកុំព្យូទ័រ', 'ឬព័ត៌មានវិទ្យា'], pal: P.blue },
      { lines: ['ប្រឡងចូល', 'វិទ្យាស្ថានជាតិអប់រំ', '(NIE)'], pal: P.teal },
    ],
    [
      { lines: ['គរុកោសល្យ ១ ឆ្នាំ', 'វិធីសាស្ត្របង្រៀន ចិត្តវិទ្យា', 'ការវាយតម្លៃ កម្មសិក្សា'], pal: P.violet },
      { lines: ['គ្រូវិទ្យាល័យ', 'បង្រៀន ICT', 'នៅសាលារដ្ឋ'], pal: P.orange },
      { lines: ['៤–៥ ឆ្នាំបទពិសោធន៍', 'ក្លាយជាគ្រូ', 'មានទំនុកចិត្ត'], pal: P.green },
    ],
  ];
  const ys = [80, 250];
  let n = 0;
  return svg(W, h, [
    head(W, 'ផ្លូវក្លាយជាគ្រូ ICT នៅវិទ្យាល័យ', ''),
    rows.map((r, ri) =>
      r.map((s, i) => {
        const x = 20 + i * (bw + gap);
        n++;
        return [
          box(x, ys[ri], bw, bh, s.lines, { pal: s.pal, size: 12.5, headSize: 14.5, headColor: s.pal[0] }),
          stepNum(x + 6, ys[ri] + 6, ['១', '២', '៣', '៤', '៥', '៦'][n - 1], s.pal, 13),
          i < 2 ? arr(x + bw + 4, ys[ri] + bh / 2, x + bw + gap - 4, ys[ri] + bh / 2, C.mute, { sw: 2.2 }) : '',
        ];
      }),
    ),
    path(`M${20 + 2 * (bw + gap) + bw / 2},${ys[0] + bh + 4} L${20 + 2 * (bw + gap) + bw / 2},${ys[0] + bh + 30} L${20 + bw / 2},${ys[0] + bh + 30}`, { stroke: C.mute, sw: 2.2 }),
    arr(20 + bw / 2, ys[0] + bh + 30, 20 + bw / 2, ys[1] - 4, C.mute, { sw: 2.2 }),
    note(W, h - 30, 'ក្រៅពីសាលារដ្ឋ គ្រូ ICT ក៏អាចបង្រៀននៅសាលាឯកជន មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល ឬសាកលវិទ្យាល័យ'),
  ]);
}

function goodTeacherTraits() {
  const h = 490;
  const cx = W / 2;
  const cy = 272;
  const items = [
    ['ប្ដេជ្ញាចិត្ត', P.blue], ['រៀបចំខ្លួនល្អ', P.teal], ['រៀបចំកិច្ចតែងការ', P.violet], ['យុត្តិធម៌', P.green], ['និទានរឿងពូកែ', P.orange],
    ['បើកចំហចំពោះសំណួរ', P.pink], ['ច្នៃប្រឌិត និងចង់ដឹង', P.gold], ['ចូលចិត្តបច្ចេកវិទ្យា', P.cyan], ['មេត្តាករុណា', P.red], ['គ្រប់គ្រងថ្នាក់ល្អ', P.slate],
  ];
  const bw = 162;
  const bh = 40;
  const nodes = items.map(([s, pal], i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / items.length;
    return { x: cx + 270 * Math.cos(a) - bw / 2, y: cy + 172 * Math.sin(a) - bh / 2, w: bw, h: bh, lines: [s], pal, headSize: 13.5 };
  });
  return svg(W, h, [
    head(W, 'លក្ខណៈ ១០ នៃគ្រូបង្រៀនដ៏ល្អ', ''),
    hub(cx, cy, 62, [], nodes, { pal: P.violet }),
    stick(cx, cy - 34, 1.25, C.violet),
    t(cx, cy + 40, 'គ្រូ', { size: 15, weight: 700 }),
  ]);
}

function pedagogyApproaches() {
  const h = 460;
  const cw = 200;
  const gap = 30;
  const x0 = (W - 3 * cw - 2 * gap) / 2;
  const cols = [
    ['ផ្អែកលើចំណេះដឹង', P.blue, ['ភ្ជាប់ចំណេះដឹង', 'ទៅបំណិនវិជ្ជាជីវៈពិត', 'ឧ. វាយលិខិតតាម', 'ទម្រង់ផ្លូវការ']],
    ['សិស្សមជ្ឈមណ្ឌល', P.green, ['រៀនដោយធ្វើ', 'ធ្វើការជាក្រុម ៣ នាក់', 'គ្រូជាអ្នក', 'សម្របសម្រួល']],
    ['ផ្អែកលើការវាយតម្លៃ', P.orange, ['សិស្សវាស់', 'ការរីកចម្រើនខ្លួនឯង', 'ទទួលមតិកែលម្អ', 'ជាប្រចាំ']],
  ];
  return svg(W, h, [
    head(W, 'គោលវិធីគរុកោសល្យ ៣', ''),
    poly([[x0 - 20, 130], [W / 2, 66], [W - x0 + 20, 130]], { fill: C.violetL, stroke: C.violet, sw: 1.8 }),
    t(W / 2, 118, 'ការបង្រៀនដែលមានប្រសិទ្ធភាព', { size: 14.5, weight: 700, color: C.violet }),
    cols.map(([title, pal, lines], i) => {
      const x = x0 + i * (cw + gap);
      return [
        rect(x, 140, cw, 220, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 4 }),
        rect(x - 6, 140, cw + 12, 40, { fill: pal[0], stroke: 'none', rx: 4 }),
        t(x + cw / 2, 166, title, { size: 14, weight: 700, color: '#ffffff' }),
        lines.map((s, j) => t(x + cw / 2, 214 + j * 30, s, { size: 13 })),
      ];
    }),
    rect(x0 - 20, 370, W - 2 * x0 + 40, 60, { fill: G.slateL, stroke: G.slate, sw: 1.8, rx: 6 }),
    t(W / 2, 395, 'គាំទ្រដោយ ICT', { size: 15, weight: 700 }),
    t(W / 2, 417, 'កុំព្យូទ័រ អ៊ីនធឺណិត កម្មវិធីការិយាល័យ វេទិការៀនអនឡាញ', { size: 12.5 }),
  ]);
}

function formativeSummative() {
  const h = 470;
  const y = 196;
  const marks = [[130, 'លំហាត់ក្រុម'], [250, 'សំណួរខ្លី'], [370, 'មតិកែលម្អ'], [490, 'ពិនិត្យកិច្ចការ']];
  const p = panels(W, 282, [
    { head: 'ពេលកំពុងរៀន (formative)', pal: P.blue, mark: 'dot', items: ['ធ្វើញឹកញាប់ ក្នុងមេរៀន', 'ជួយសិស្ស និងគ្រូកែលម្អ', 'ឧ. សំណួរខ្លី លំហាត់ក្រុម'] },
    { head: 'លទ្ធផលបញ្ចប់ (summative)', pal: P.orange, mark: 'dot', items: ['ចុងជំពូក ឆមាស ឬឆ្នាំ', 'វាស់អ្វីដែលសិស្សបានរៀន', 'ឧ. ប្រឡង ពិន្ទុ ភាគរយ'] },
  ], { rowH: 34 });
  return svg(W, h, [
    head(W, 'ការវាយតម្លៃពីរប្រភេទ', 'តាមដានការរៀនពេញមួយមេរៀន មិនមែនតែនៅចុងបញ្ចប់'),
    arr(40, y, 640, y, C.line, { sw: 3 }),
    t(40, y - 14, 'ចាប់ផ្ដើមមេរៀន', { size: 12, color: C.mute, anchor: 'start' }),
    marks.map(([x, s], i) => [
      line(x, y, x, y - 34, { stroke: C.blue, sw: 1.8 }),
      poly([[x, y - 34], [x + 26, y - 28], [x, y - 22]], { fill: C.blue, stroke: 'none' }),
      circle(x, y, 6, '#ffffff', C.blue, 2.4),
      t(x, y + (i % 2 ? 46 : 26), s, { size: 12.5, color: C.blue }),
    ]),
    line(680, y + 10, 680, y - 110, { stroke: C.line, sw: 3 }),
    poly([[680, y - 110], [740, y - 92], [680, y - 74]], { fill: G.orange, stroke: 'none' }),
    t(700, y - 86, 'ប្រឡង', { size: 12, weight: 700, color: '#ffffff' }),
    t(680, y + 30, 'ចុងបញ្ចប់', { size: 12.5, weight: 700, color: G.orange }),
    p.body,
  ]);
}

function computerShop() {
  const h = 500;
  const sx = 20;
  const sw = 440;
  return svg(W, h, [
    head(W, 'ហាងកុំព្យូទ័រ៖ ក្រុមលក់ និងក្រុមបច្ចេកទេស', ''),
    // shop outline
    rect(sx, 70, sw, 370, { fill: '#fafaf9', stroke: C.line, sw: 4 }),
    line(sx, 200, sx + 300, 200, { stroke: C.line, sw: 3 }),
    line(sx + 360, 200, sx + sw, 200, { stroke: C.line, sw: 3 }),
    line(sx + 170, 440, sx + 270, 440, { stroke: '#fafaf9', sw: 6 }),
    t(sx + 220, 462, 'ទ្វារចូល', { size: 12, color: C.mute }),
    // workshop
    t(sx + 16, 94, 'ខាងក្រោយ៖ រោងជួសជុល', { size: 13.5, weight: 700, color: G.teal, anchor: 'start' }),
    rect(sx + 20, 120, 180, 48, { fill: G.tealL, stroke: G.teal, sw: 1.4, rx: 4 }),
    laptop(sx + 70, 140, 0.8), monitor(sx + 150, 140, 0.8),
    t(sx + 110, 186, 'តុជួសជុល', { size: 11.5 }),
    rect(sx + 250, 120, 170, 48, { fill: C.blueL, stroke: C.blue, sw: 1.4, rx: 4 }),
    t(sx + 335, 149, 'តុជំនួយបច្ចេកទេស', { size: 12, weight: 700 }),
    stick(sx + 235, 126, 0.7, G.teal),
    // showroom
    t(sx + 16, 228, 'ខាងមុខ៖ បន្ទប់តាំងបង្ហាញ', { size: 13.5, weight: 700, color: G.orange, anchor: 'start' }),
    rect(sx + 20, 246, 130, 70, { fill: G.orangeL, stroke: G.orange, sw: 1.4, rx: 4 }),
    laptop(sx + 55, 282, 0.7), laptop(sx + 115, 282, 0.7),
    t(sx + 85, 334, 'កុំព្យូទ័រយួរដៃ', { size: 11.5 }),
    rect(sx + 165, 246, 110, 70, { fill: G.orangeL, stroke: G.orange, sw: 1.4, rx: 4 }),
    printer(sx + 220, 284, 1),
    t(sx + 220, 334, 'ម៉ាស៊ីនបោះពុម្ព', { size: 11.5 }),
    rect(sx + 290, 246, 130, 70, { fill: G.orangeL, stroke: G.orange, sw: 1.4, rx: 4 }),
    [0, 1, 2].map((i) => rect(sx + 306 + i * 34, 266, 26, 30, { fill: '#ffffff', stroke: G.orange, sw: 1.2, rx: 3 })),
    t(sx + 355, 334, 'គ្រឿងបន្លាស់', { size: 11.5 }),
    rect(sx + 120, 360, 200, 36, { fill: '#e7e5e4', stroke: G.brown, sw: 1.4, rx: 4 }),
    t(sx + 220, 383, 'តុលក់ / បង់ប្រាក់', { size: 12, weight: 700 }),
    stick(sx + 360, 362, 0.75, G.orange),
    t(sx + 395, 400, 'អ្នកលក់', { size: 11.5, color: G.orange }),
    stick(sx + 220, 404, 0.6),
    // flow
    vflow(500, 70, 240, [
      { lines: ['អតិថិជន', 'មានតម្រូវការ ឬបញ្ហា'], pal: P.slate, h: 58 },
      { lines: ['អ្នកលក់', 'ស្ដាប់ ណែនាំផលិតផល'], pal: P.orange, h: 58 },
      { lines: ['ក្រុមបច្ចេកទេស', 'ពិនិត្យ និងរៀបចំ'], pal: P.teal, h: 58 },
      { lines: ['សេវាកម្ម', 'ដំឡើង កំណត់រចនាសម្ព័ន្ធ', 'ជួសជុល ធានា'], pal: P.green, h: 76 },
    ], { gap: 24, size: 12.5, headSize: 14, headColor: true }).body,
    note(W, h - 12, 'ហាងល្អ = លក់បានត្រឹមត្រូវ + សេវាក្រោយលក់ល្អ'),
  ]);
}

function shopTechRoles() {
  const h = 430;
  return svg(W, h, [
    head(W, 'តួនាទីបច្ចេកទេសក្នុងហាងកុំព្យូទ័រ', ''),
    stairs(40, 360, W - 80, [
      { lines: ['អ្នកជួសជុល', '(repair technician)', 'រកបញ្ហា ប៉ាន់តម្លៃ', 'ជួសជុល'], pal: P.slate },
      { lines: ['អ្នកឯកទេសជំនួយបច្ចេកទេស', '(support specialist)', 'ដំឡើង កំណត់រចនាសម្ព័ន្ធ', 'ជួយអតិថិជននៅកន្លែង'], pal: P.teal },
      { lines: ['អ្នកគ្រប់គ្រងបច្ចេកទេស', '(technical manager)', 'ចាត់ចែងក្រុម', 'សម្រេចរឿងបច្ចេកទេស'], pal: P.violet },
    ], { bh: 100, rise: 74, gap: 30, size: 12.5 }),
    arr(50, 384, W - 50, 384, C.mute, { sw: 2 }),
    t(W / 2, 408, 'បទពិសោធន៍ វិញ្ញាបនបត្រ និងបំណិនដឹកនាំកើនឡើង', { size: 12.5, color: C.mute }),
  ]);
}

function degreeLevels() {
  const h = 450;
  return svg(W, h, [
    head(W, 'កម្រិតសញ្ញាបត្រផ្នែកព័ត៌មានវិទ្យា', ''),
    stairs(20, 380, 540, [
      { lines: ['បរិញ្ញាបត្រ', '៤ ឆ្នាំ', 'មូលដ្ឋានទូលំទូលាយ', 'កម្មវិធី បណ្ដាញ ទិន្នន័យ'], pal: P.blue },
      { lines: ['អនុបណ្ឌិត', '១–២ ឆ្នាំ ឯកទេស', 'អភិវឌ្ឍកម្មវិធី រចនា', 'ប្រព័ន្ធ ឬពាណិជ្ជកម្ម'], pal: P.violet },
      { lines: ['បណ្ឌិត', '៣ ឆ្នាំ+', 'ស្រាវជ្រាវ', 'បង្កើតចំណេះដឹងថ្មី'], pal: P.gold },
    ], { bh: 104, rise: 76, gap: 24, size: 12.5 }),
    rect(586, 110, 154, 270, { fill: G.greenL, stroke: G.green, sw: 1.6, rx: 12, dash: '6 4' }),
    arr(663, 360, 663, 130, G.green, { sw: 2.4 }),
    rect(596, 200, 134, 96, { fill: '#ffffff', stroke: G.green, sw: 1.4, rx: 10 }),
    t(663, 226, 'ធ្វើការ + រៀន', { size: 14, weight: 700, color: G.green }),
    t(663, 248, 'ក្នុងពេលតែមួយ', { size: 12.5 }),
    t(663, 270, 'ថ្នាក់ល្ងាច ឬ', { size: 12, color: C.mute }),
    t(663, 288, 'ចុងសប្ដាហ៍', { size: 12, color: C.mute }),
    arr(30, 404, 550, 404, C.mute, { sw: 2 }),
    t(290, 426, 'កាន់តែខ្ពស់ កាន់តែឯកទេស', { size: 12.5, color: C.mute }),
  ]);
}

function universityChecklist() {
  const h = 420;
  const items = [
    ['ព័ត៌មានវិទ្យាជាជំនាញចម្បង', 'ដេប៉ាតឺម៉ង់ IT រឹងមាំ'],
    ['មានកម្មវិធីដែលអ្នកចង់រៀន', 'បរិញ្ញាបត្រឯកទេសត្រូវចិត្ត'],
    ['មានអនុបណ្ឌិត និងបណ្ឌិត', 'និងសកម្មភាពស្រាវជ្រាវ'],
    ['ទំនាក់ទំនងនឹងក្រុមហ៊ុន', 'កម្មសិក្សា ឱកាសការងារ'],
    ['លើកទឹកចិត្តគម្រោងផ្ទាល់ខ្លួន', 'មន្ទីរពិសោធន៍ ក្លឹប ការប្រកួត'],
    ['សមាគមនិស្សិត និងអតីតនិស្សិត', 'បណ្ដាញជួយគ្នាក្រោយបញ្ចប់'],
  ];
  const cw = (W - 40 - 20) / 2;
  const pals = [P.blue, P.violet, P.teal, P.orange, P.green, P.pink];
  return svg(W, h, [
    head(W, 'ជ្រើសសាកលវិទ្យាល័យ៖ ពិនិត្យ ៦ ចំណុច', ''),
    items.map(([a, b], i) => {
      const x = 20 + (i % 2) * (cw + 20);
      const y = 74 + Math.floor(i / 2) * 104;
      const pal = pals[i];
      return [
        rect(x, y, cw, 88, { fill: '#ffffff', stroke: pal[0], sw: 1.6, rx: 12 }),
        rect(x + 18, y + 26, 34, 34, { fill: pal[1], stroke: pal[0], sw: 2, rx: 6 }),
        tickMark(x + 35, y + 43, 9, pal[0]),
        t(x + 68, y + 38, `${['១', '២', '៣', '៤', '៥', '៦'][i]}. ${a}`, { size: 14, weight: 700, anchor: 'start', color: pal[0] }),
        t(x + 68, y + 64, b, { size: 13, anchor: 'start' }),
      ];
    }),
    note(W, h - 14, 'ទៅមើលសាលាផ្ទាល់ សួរនិស្សិតកំពុងរៀន និងពិនិត្យការទទួលស្គាល់ (accreditation)'),
  ]);
}

export const FIGS5 = {
  'teacher-pathway': teacherPathway,
  'good-teacher-traits': goodTeacherTraits,
  'pedagogy-approaches': pedagogyApproaches,
  'formative-summative': formativeSummative,
  'computer-shop': computerShop,
  'shop-tech-roles': shopTechRoles,
  'degree-levels': degreeLevels,
  'university-checklist': universityChecklist,
};
