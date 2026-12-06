// Chapters 1–3: Applying for a Job · Buddhism · A Detective Story.
import {
  W, P, C, G, svg, t, rect, line, path, circle, arr, carr, head, note, box, pill, panels, tline,
  xmark, wave, span, scale, eventLine, paper, scribble, callout, stick, crossMark,
} from './lib.mjs';

// ---------------------------------------------------------------- Chapter 1

function jobAdvertAnatomy() {
  const h = 470;
  const ax = 40, ay = 76, aw = 330, ah = 360;
  const cx = 500, cy = 96, cw = 220, ch = 320;
  return svg(W, h, [
    head(W, 'A job advertisement and a CV', 'ការផ្សាយការងារ និងប្រវត្តិរូបសង្ខេប'),
    // advert
    paper(ax, ay, aw, ah),
    rect(ax, ay, aw, 46, { fill: C.blue, stroke: 'none', rx: 4 }),
    t(ax + aw / 2, ay + 30, 'MEKONG RIVER HOTEL', { size: 17, weight: 700, color: '#ffffff' }),
    t(ax + aw / 2, ay + 80, 'is looking for a', { size: 13, color: C.mute }),
    t(ax + aw / 2, ay + 106, 'TOUR GUIDE', { size: 22, weight: 700, color: G.orange }),
    t(ax + 20, ay + 146, 'Requirements:', { size: 13, weight: 700, anchor: 'start' }),
    t(ax + 30, ay + 168, '• good spoken English', { size: 13, anchor: 'start' }),
    t(ax + 30, ay + 188, '• Grade 12 certificate', { size: 13, anchor: 'start' }),
    t(ax + 30, ay + 208, '• friendly and reliable', { size: 13, anchor: 'start' }),
    t(ax + 20, ay + 244, 'Send a letter and CV to:', { size: 13, weight: 700, anchor: 'start' }),
    t(ax + 30, ay + 266, 'The Manager, PO Box 12, Phnom Penh', { size: 12.5, anchor: 'start' }),
    rect(ax + 20, ay + 296, aw - 40, 40, { fill: G.redL, stroke: G.red, sw: 1.2, rx: 6 }),
    t(ax + aw / 2, ay + 321, 'Closing date: 30 June', { size: 14, weight: 700, color: G.red }),
    // callouts on advert (left side labels)
    callout(ax + aw - 10, ay + 23, 392, ay + 22, ['company', 'ក្រុមហ៊ុន'], { pal: P.blue, w: 82 }),
    // CV
    paper(cx, cy, cw, ch, { fold: true }),
    t(cx + cw / 2, cy + 30, 'CURRICULUM VITAE', { size: 14, weight: 700 }),
    ...[
      ['Personal details', 'name, date of birth, address', P.violet],
      ['Education', 'schools, certificates', P.green],
      ['Skills', 'languages, computers', P.orange],
      ['Experience', 'jobs, volunteer work', P.teal],
    ].flatMap(([hd, sub, pal], i) => {
      const yy = cy + 56 + i * 64;
      return [
        rect(cx + 14, yy, cw - 28, 52, { fill: pal[1], stroke: pal[0], sw: 1.2, rx: 6 }),
        t(cx + 24, yy + 21, hd, { size: 13.5, weight: 700, anchor: 'start', color: pal[0] }),
        t(cx + 24, yy + 40, sub, { size: 12, anchor: 'start' }),
      ];
    }),
    // labels between advert and CV
    callout(ax + aw - 10, ay + 106, 392, ay + 92, ['job title', 'មុខតំណែង'], { pal: P.orange, w: 82 }),
    callout(ax + aw - 10, ay + 188, 392, ay + 178, ['requirements', 'លក្ខខណ្ឌ'], { pal: P.green, w: 96 }),
    callout(ax + aw - 10, ay + 266, 392, ay + 262, ['how to apply', 'របៀបដាក់ពាក្យ'], { pal: P.violet, w: 96 }),
    callout(ax + aw - 20, ay + 316, 392, ay + 340, ['deadline', 'ថ្ងៃផុតកំណត់'], { pal: P.red, w: 82 }),
    note(W, h - 14, 'A CV lists facts; the letter explains why you are right for the job.'),
  ]);
}

function relativeWhoWhich() {
  const h = 400;
  return svg(W, h, [
    head(W, 'Joining two sentences with who / which', 'ភ្ជាប់ប្រយោគពីរដោយ who / which'),
    box(40, 78, 300, 46, 'A: The hotel needs guides.', { pal: P.blue, bold: false, size: 15 }),
    box(420, 78, 300, 46, 'B: It is in Phnom Penh.', { pal: P.orange, bold: false, size: 15 }),
    t(552, 150, 'It  →  which', { size: 15, weight: 700, color: G.orange }),
    carr(570, 126, 520, 190, 420, 212, G.orange, { sw: 2.2 }),
    carr(190, 126, 200, 180, 250, 208, C.blue, { sw: 2.2 }),
    rect(40, 214, 680, 54, { fill: '#ffffff', stroke: C.line, sw: 1.6, rx: 10 }),
    t(76, 248, 'The hotel', { size: 17, weight: 700, color: C.blue, anchor: 'start' }),
    t(160, 248, 'which needs guides', { size: 17, weight: 700, color: G.orange, anchor: 'start' }),
    t(330, 248, 'is in Phnom Penh.', { size: 17, anchor: 'start' }),
    t(380, 290, 'The relative clause goes straight after the noun it describes.', { size: 13, color: C.mute }),
    box(110, 314, 250, 60, ['who  →  people', 'the manager who interviewed me'], { pal: P.violet, size: 13, headSize: 16, headColor: C.violet }),
    box(400, 314, 250, 60, ['which  →  things', 'the job which I applied for'], { pal: P.teal, size: 13, headSize: 16, headColor: G.teal }),
  ]);
}

function applicationLetterLayout() {
  const h = 560;
  const x = 196, y = 70, w = 330, hh = 470;
  const lab = (yy, n, s, pal) => [
    line(x + w + 6, yy, 548, yy, { stroke: pal[0], sw: 1.2, dash: '3 3' }),
    ...stepLabel(548, yy, n, s, pal),
  ];
  return svg(W, h, [
    head(W, 'Layout of a formal job application letter'),
    paper(x, y, w, hh),
    // sender address top right
    scribble(x + 200, y + 24, 120, 3),
    t(x + 200, y + 60, '12 June 2026', { size: 11, anchor: 'start', color: C.mute }),
    scribble(x + 20, y + 84, 130, 3),
    t(x + 20, y + 126, 'Dear Sir or Madam,', { size: 12.5, anchor: 'start', weight: 700 }),
    rect(x + 16, y + 140, w - 32, 58, { fill: C.blueL, stroke: 'none', rx: 4 }), scribble(x + 24, y + 154, w - 50, 4),
    rect(x + 16, y + 206, w - 32, 84, { fill: G.greenL, stroke: 'none', rx: 4 }), scribble(x + 24, y + 220, w - 50, 7),
    rect(x + 16, y + 298, w - 32, 58, { fill: G.orangeL, stroke: 'none', rx: 4 }), scribble(x + 24, y + 312, w - 50, 4),
    t(x + 20, y + 382, 'I look forward to hearing from you.', { size: 12, anchor: 'start', italic: true }),
    t(x + 20, y + 410, 'Yours faithfully,', { size: 12.5, anchor: 'start', weight: 700 }),
    path(`M${x + 24},${y + 436} q12,-14 22,0 t22,0 t22,-4`, { stroke: C.ink, sw: 1.6 }),
    t(x + 24, y + 456, 'Sokha Chea', { size: 11.5, anchor: 'start', color: C.mute }),
    // labels left
    ...stepLabelLeft(x - 6, y + 34, 'your address', P.slate),
    ...stepLabelLeft(x - 6, y + 94, "receiver's address", P.slate),
    ...stepLabelLeft(x - 6, y + 122, 'greeting', P.slate),
    // labels right
    lab(y + 168, 1, ['Paragraph 1', 'why you are writing'], P.blue),
    lab(y + 248, 2, ['Paragraph 2', 'education & experience'], P.green),
    lab(y + 326, 3, ['Paragraph 3', 'why you suit the job'], P.orange),
    lab(y + 406, 4, ['Ending', 'Yours faithfully, name'], P.violet),
  ]);
}
function stepLabel(x, y, n, lines, pal) {
  return [circle(x + 12, y, 12, pal[0], pal[0], 1), t(x + 12, y + 5, String(n), { size: 13, weight: 700, color: '#ffffff' }), t(x + 32, y - 3, lines[0], { size: 14, weight: 700, anchor: 'start', color: pal[0] }), t(x + 32, y + 15, lines[1], { size: 12.5, anchor: 'start' })];
}
function stepLabelLeft(x, y, s, pal) {
  return [line(x - 4, y, x - 30, y, { stroke: pal[0], sw: 1.2, dash: '3 3' }), t(x - 36, y + 4, s, { size: 12.5, anchor: 'end', color: pal[0] })];
}

function tenseReviewTimeline() {
  const h = 430;
  const tlx = tline(60, 700, 250, { now: 0.55 });
  const X = tlx.X;
  return svg(W, h, [
    head(W, 'Six tenses on one timeline', 'tense ទាំង ៦ នៅលើបន្ទាត់ពេលវេលា'),
    tlx.body,
    // past simple
    xmark(X(0.1), 250, ['past simple', 'I applied last week.'], { color: C.violet }),
    // past continuous wave + x
    wave(X(0.22), X(0.4), 214, C.cyan),
    crossMark(X(0.32), 214, 6, G.orange),
    t(X(0.31), 186, 'past continuous', { size: 13, weight: 700, color: C.cyan }),
    t(X(0.31), 168, 'I was working when he called.', { size: 12.5 }),
    // present perfect arrow
    arr(X(0.12), 300, X(0.55), 300, G.green, { sw: 3 }),
    t(X(0.33), 322, 'present perfect', { size: 13, weight: 700, color: G.green }),
    t(X(0.33), 340, 'I have worked here since 2024.', { size: 12.5 }),
    // present continuous wave around now
    wave(X(0.49), X(0.63), 250 - 0.1, G.pink),
    t(X(0.56), 120, 'present continuous', { size: 13, weight: 700, color: G.pink }),
    t(X(0.56), 138, 'I am writing a letter now.', { size: 12.5 }),
    line(X(0.56), 144, X(0.56), 238, { stroke: G.pink, sw: 1, dash: '2 3' }),
    // present simple: dots repeated
    ...[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((v) => circle(X(v), 384, 4, C.blue, C.blue, 1)),
    line(X(0.1), 384, X(0.95), 384, { stroke: C.blue, sw: 1, dash: '2 4' }),
    t(X(0.52), 410, 'present simple — habits & facts: I go to work every day.', { size: 12.5, color: C.blue }),
    // future
    xmark(X(0.86), 250, ['future (will)', 'I will start in July.'], { color: G.orange }),
  ]);
}

function interviewTips() {
  const p = panels(W, 78, [
    { head: 'DO ✓', sub: 'គួរធ្វើ', pal: P.green, mark: 'tick', items: ['arrive early', 'dress neatly', 'listen carefully', 'answer with examples', 'ask a question at the end'] },
    { head: "DON'T ✗", sub: 'មិនគួរធ្វើ', pal: P.red, mark: 'cross', items: ['arrive late', 'interrupt the interviewer', 'give one-word answers', 'say bad things about your old job', 'look at your phone'] },
  ], { rowH: 38, size: 14.5 });
  return svg(W, 78 + p.h + 30, [head(W, 'Job interview tips', 'គន្លឹះសម្ភាសន៍ការងារ'), p.body]);
}

function definingNondefining() {
  const h = 380;
  return svg(W, h, [
    head(W, 'Defining vs non-defining relative clauses'),
    pill(140, 84, 'DEFINING — no commas', P.blue, { solid: true }),
    rect(30, 104, 700, 58, { fill: '#ffffff', stroke: C.blue, sw: 1.6, rx: 10 }),
    t(48, 140, 'The hotel', { size: 16, anchor: 'start', weight: 700 }),
    rect(128, 118, 360, 32, { fill: C.blueL, stroke: 'none', rx: 6 }),
    t(138, 140, 'which was built by a French architect', { size: 16, anchor: 'start', color: C.blue, weight: 700 }),
    t(496, 140, 'is seventy years old.', { size: 16, anchor: 'start' }),
    t(380, 186, '"Which hotel?" — the clause tells us which one. It is necessary.', { size: 13, color: C.blue }),
    pill(160, 228, 'NON-DEFINING — commas', P.orange, { solid: true }),
    rect(30, 248, 700, 58, { fill: '#ffffff', stroke: G.orange, sw: 1.6, rx: 10 }),
    t(48, 284, 'The hotel', { size: 16, anchor: 'start', weight: 700 }),
    rect(124, 262, 262, 32, { fill: G.orangeL, stroke: G.orange, sw: 1, rx: 6, dash: '4 3' }),
    t(130, 284, ', which is seventy years old,', { size: 16, anchor: 'start', color: G.orange, weight: 700 }),
    t(392, 284, 'was built by a French architect.', { size: 16, anchor: 'start' }),
    t(380, 330, 'Extra information — you can remove it and the sentence still makes sense.', { size: 13, color: G.orange }),
    t(380, 356, 'Non-defining clauses never use "that".', { size: 12.5, color: C.mute, italic: true }),
  ]);
}

// ---------------------------------------------------------------- Chapter 2

function pastPerfectTimeline() {
  const h = 330;
  const tl = tline(60, 700, 200, { now: 0.92 });
  const X = tl.X;
  return svg(W, h, [
    head(W, 'Past perfect: the earlier past', 'អតីតកាលនៃអតីតកាល'),
    tl.body,
    wave(X(0.06), X(0.36), 200, C.violet, { amp: 0 }),
    rect(X(0.06), 192, X(0.36) - X(0.06), 16, { fill: C.violetL, stroke: C.violet, sw: 1.4, rx: 8 }),
    t(X(0.21), 168, '1  had lived in the palace', { size: 14, weight: 700, color: C.violet }),
    t(X(0.21), 150, '(past perfect)', { size: 12, color: C.mute }),
    xmark(X(0.56), 200, ['2  left the palace', '(past simple)'], { color: G.orange, above: false }),
    carr(X(0.37), 186, X(0.47), 146, X(0.55), 184, C.mute, { sw: 2 }),
    t(380, 300, 'Prince Siddhartha had lived in the palace for 29 years before he left it.', { size: 13.5 }),
  ]);
}

function threeJewels() {
  const h = 470;
  const pts = [[380, 120], [210, 300], [550, 300]];
  return svg(W, h, [
    head(W, 'The Three Jewels', 'ត្រៃរតន៍'),
    path(`M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]} L${pts[2][0]},${pts[2][1]} Z`, { fill: G.goldL, stroke: G.gold, sw: 2 }),
    box(290, 76, 180, 64, ['the Buddha', 'the one who found and taught the way'], { pal: P.gold, size: 11.5, headSize: 16, headColor: G.gold }),
    box(90, 270, 220, 64, ['the Dharma', 'the teaching — the way to follow'], { pal: P.orange, size: 11.5, headSize: 16, headColor: G.orange }),
    box(450, 270, 220, 64, ['the Sangha', 'the community of monks'], { pal: P.brown, size: 11.5, headSize: 16, headColor: G.brown }),
    t(380, 236, 'ព្រះពុទ្ធ · ព្រះធម៌ · ព្រះសង្ឃ', { size: 15, weight: 700, color: G.brown }),
    // monks ↔ people
    box(80, 380, 200, 50, 'monks', { pal: P.orange, size: 15 }),
    box(480, 380, 200, 50, 'people', { pal: P.blue, size: 15 }),
    arr(290, 394, 470, 394, G.orange, { sw: 2.4 }),
    t(380, 382, 'teach the Dharma, perform ceremonies', { size: 12.5, color: G.orange }),
    arr(470, 418, 290, 418, C.blue, { sw: 2.4 }),
    t(380, 446, 'give food, look after the monks and pagodas', { size: 12.5, color: C.blue }),
  ]);
}

function pastPerfectContinuous() {
  const h = 300;
  const tl = tline(60, 700, 190, { now: 0.9 });
  const X = tl.X;
  return svg(W, h, [
    head(W, 'Past perfect continuous', 'សកម្មភាពបន្តរហូតដល់ពេលមួយក្នុងអតីតកាល'),
    tl.body,
    wave(X(0.04), X(0.56), 190, C.violet, { sw: 3.4 }),
    span(X(0.04), X(0.56), 168, 'for many days', { color: C.violet }),
    t(X(0.3), 230, 'had been sitting under the Bodhi tree', { size: 14, weight: 700, color: C.violet }),
    xmark(X(0.56), 190, [], { color: G.orange }),
    t(X(0.6), 140, 'he discovered the truth', { size: 14, weight: 700, color: G.orange, anchor: 'start' }),
    line(X(0.56), 182, X(0.6), 146, { stroke: G.orange, sw: 1.2 }),
    t(380, 272, 'had been + V-ing: an action that continued up to another past moment', { size: 13, color: C.mute }),
  ]);
}

function buddhismCambodiaTimeline() {
  const h = 360;
  const ev = eventLine(W, 200, 0, 100, [
    { at: 4, label: ['early centuries AD', 'Hinduism & Buddhism arrive'], color: G.gold, above: true, anchor: 'start', dx: -12 },
    { at: 22, label: ['Angkor period', 'kings support Hinduism', 'or Buddhism'], color: G.brown, above: false },
    { at: 42, label: ['c. 13th–14th c.', 'Theravada Buddhism becomes', 'the main religion'], color: G.orange, above: true },
    { at: 62, label: ['1975–1979', 'Khmer Rouge: pagodas', 'closed, monks killed'], color: G.red, above: false },
    { at: 76, label: ['1979 →', 'pagodas rebuilt'], color: G.green, above: true, len: 30 },
    { at: 94, label: ['1993 Constitution', 'Buddhism = state religion;', 'freedom of belief'], color: C.blue, above: true, len: 92, anchor: 'end', dx: 40 },
  ], { bands: [{ from: 58, to: 66, fill: G.redL }], len: 52, x1: W - 90 });
  return svg(W, h, [head(W, 'Buddhism in Cambodian history (simplified)'), ev.body, note(W, h - 12, 'Not to scale — the early centuries are compressed.')]);
}

function forSince() {
  const h = 300;
  const tl = tline(60, 700, 180, { now: 0.86 });
  const X = tl.X;
  return svg(W, h, [
    head(W, 'since + a point · for + a length of time'),
    tl.body,
    circle(X(0.2), 180, 8, G.red, G.red, 1),
    t(X(0.2), 210, '2016', { size: 14, weight: 700, color: G.red }),
    t(X(0.2), 228, 'since 2016 (point)', { size: 13, color: G.red }),
    span(X(0.2), X(0.86), 168, 'for ten years (length)', { color: C.blue, off: 26 }),
    arr(X(0.21) + 10, 180, X(0.86) - 6, 180, C.blue, { sw: 3 }),
    rect(110, 250, 540, 36, { fill: '#ffffff', stroke: C.line, sw: 1.2, rx: 8 }),
    t(380, 274, 'She has worked here since 2016  =  for ten years.', { size: 15, weight: 700 }),
  ]);
}

// ---------------------------------------------------------------- Chapter 3

function adviceStrengthScale() {
  const h = 280;
  return svg(W, h, [
    head(W, 'How strong is the advice?', 'កម្លាំងនៃដំបូន្មាន និងកាតព្វកិច្ច'),
    scale(W, 110, [
      { head: 'could', sub: 'a light idea', ex: ['You could ask', 'the police.'], pal: P.green },
      { head: 'should / ought to', sub: 'advice', ex: ['You ought to', 'stay at home.'], pal: P.blue },
      { head: 'had better', sub: 'warning — or trouble!', ex: ["You'd better be", 'careful.'], pal: P.orange },
      { head: 'must / have to', sub: 'obligation', ex: ['You must tell', 'the truth.'], pal: P.red },
    ], { leftLabel: 'light · ស្រាល', rightLabel: 'strong · ខ្លាំង', h: 74 }),
  ]);
}

function futurePerfectTimeline() {
  const h = 320;
  const tl = tline(60, 700, 190, { now: 0.08 });
  const X = tl.X;
  return svg(W, h, [
    head(W, 'Future perfect: finished before a future point'),
    tl.body,
    xmark(X(0.45), 190, ['police prepare the trap', '(finished)'], { color: G.green }),
    line(X(0.78), 120, X(0.78), 230, { stroke: G.red, sw: 3 }),
    t(X(0.78), 112, 'she arrives at Heathrow', { size: 14, weight: 700, color: G.red }),
    arr(X(0.47), 214, X(0.77), 214, C.mute, { sw: 1.6, dash: '4 3' }),
    t(380, 270, 'By the time she arrives, the police will have prepared the trap.', { size: 14.5, weight: 700 }),
    t(380, 294, 'will have + V3 = completed before that future moment', { size: 13, color: C.mute }),
  ]);
}

function courtroom() {
  const h = 470;
  const lab = (x, y, en, km, pal) => [t(x, y, en, { size: 13.5, weight: 700, color: pal[0] }), t(x, y + 17, km, { size: 12 })];
  return svg(W, h, [
    head(W, 'Who is who in a courtroom', 'នរណានៅទីណាក្នុងតុលាការ'),
    rect(40, 70, 680, 370, { fill: '#fdfaf3', stroke: G.brown, sw: 2, rx: 6 }),
    // judge bench
    rect(270, 84, 220, 50, { fill: G.brownL, stroke: G.brown, sw: 1.6, rx: 6 }),
    ...stick(380, 96, 0.55, G.brown),
    lab(380, 154, 'judge', 'ចៅក្រម', P.brown),
    // witness box
    rect(540, 160, 110, 60, { fill: G.tealL, stroke: G.teal, sw: 1.4, rx: 6 }),
    ...stick(595, 170, 0.5, G.teal),
    lab(595, 240, 'witness', 'សាក្សី', P.teal),
    // jury left
    rect(60, 140, 150, 120, { fill: C.violetL, stroke: C.violet, sw: 1.4, rx: 6 }),
    ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => circle(90 + c * 45, 165 + r * 35, 9, '#ffffff', C.violet, 1.5))),
    lab(135, 280, 'jury (in some countries)', 'គណៈវិនិច្ឆ័យ', P.violet),
    // lawyers tables
    rect(230, 290, 130, 40, { fill: C.blueL, stroke: C.blue, sw: 1.4, rx: 6 }),
    lab(295, 350, 'prosecutor', 'ព្រះរាជអាជ្ញា', P.blue),
    rect(400, 290, 130, 40, { fill: G.greenL, stroke: G.green, sw: 1.4, rx: 6 }),
    lab(465, 350, 'defence lawyer', 'មេធាវីការពារក្ដី', P.green),
    // accused
    rect(560, 290, 120, 50, { fill: G.redL, stroke: G.red, sw: 1.4, rx: 6 }),
    ...stick(620, 296, 0.45, G.red),
    lab(620, 360, 'the accused', 'ជនជាប់ចោទ', P.red),
    // public
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => circle(120 + i * 75, 412, 8, '#ffffff', C.mute, 1.4)),
    t(380, 434, 'public · សាធារណជន', { size: 12.5, color: C.mute }),
  ]);
}

export const FIGS1 = {
  'job-advert-anatomy': jobAdvertAnatomy,
  'relative-who-which': relativeWhoWhich,
  'application-letter-layout': applicationLetterLayout,
  'tense-review-timeline': tenseReviewTimeline,
  'interview-tips': interviewTips,
  'defining-nondefining': definingNondefining,
  'past-perfect-timeline': pastPerfectTimeline,
  'three-jewels': threeJewels,
  'past-perfect-continuous': pastPerfectContinuous,
  'buddhism-cambodia-timeline': buddhismCambodiaTimeline,
  'for-since': forSince,
  'advice-strength-scale': adviceStrengthScale,
  'future-perfect-timeline': futurePerfectTimeline,
  courtroom,
};
