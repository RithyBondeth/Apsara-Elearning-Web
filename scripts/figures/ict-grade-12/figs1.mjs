// Chapter 1: ការងារ និងបំណិនក្នុងសតវត្សទី២១ (education, skills, careers, information,
// online communication, listening, teamwork).
import {
  W, P, C, G, svg, t, rect, line, path, poly, circle, arr, carr, head, note, box, pill, panels, hub, vflow, hflow,
  stepNum, stick, tickMark, crossMark, stairs, fcDec, elbow, phone, router, cellTower, cloud, wifiArcs,
} from './lib.mjs';

function educationLevels() {
  const h = 500;
  const base = 372;
  return svg(W, h, [
    head(W, 'កម្រិតសិក្សាក្រោយវិទ្យាល័យ', 'ឡើងម្ដងមួយកាំ — កាំខ្ពស់ៗច្រើនតែរៀនស្របពេលធ្វើការ'),
    stairs(20, base, W - 40, [
      { lines: ['សញ្ញាបត្រ', 'មធ្យមសិក្សា', 'ទុតិយភូមិ (បាក់ឌុប)'], pal: P.slate },
      { lines: ['បរិញ្ញាបត្ររង', '២ ឆ្នាំ', 'ជំនាញអនុវត្ត'], pal: P.teal },
      { lines: ['បរិញ្ញាបត្រ', '៤ ឆ្នាំ', 'មូលដ្ឋានទូលំទូលាយ'], pal: P.blue },
      { lines: ['អនុបណ្ឌិត', '១–២ ឆ្នាំ', 'ច្រើនតែក្រោយធ្វើការ'], pal: P.violet },
      { lines: ['បណ្ឌិត', '៣ ឆ្នាំ+', 'ស្រាវជ្រាវ'], pal: P.gold },
    ], { bh: 84, rise: 46, gap: 18 }),
    // professional certificates rail
    rect(20, 396, W - 40, 62, { fill: G.orangeL, stroke: G.orange, sw: 1.6, rx: 10, dash: '6 4' }),
    t(W / 2, 421, 'វិញ្ញាបនបត្រវិជ្ជាជីវៈ (វគ្គខ្លី)', { size: 15, weight: 700, color: G.orange }),
    t(W / 2, 444, 'អាចរៀនបន្ថែមនៅគ្រប់កម្រិត ដើម្បីបញ្ជាក់ជំនាញជាក់លាក់ ឧ. បណ្ដាញ ការរចនា កម្មវិធីការិយាល័យ', { size: 12.5 }),
    note(W, h - 16, 'ជ្រើសកម្រិតតាមការងារដែលអ្នកចង់ធ្វើ មិនមែនតាមឈ្មោះសញ្ញាបត្រប៉ុណ្ណោះ'),
  ]);
}

function hardSoftSkills() {
  const h = 470;
  const p = panels(W, 76, [
    { head: 'បំណិនរឹង (Hard skills)', sub: 'រៀនបាន វាស់បាន មានវិញ្ញាបនបត្រ', pal: P.blue, mark: 'dot', items: [['ជំនាញបច្ចេកទេស', 'ឧ. ដំឡើងបណ្ដាញ សរសេរកូដ'], ['ភាសាបរទេស', 'អង់គ្លេស ចិន បារាំង…'], ['កម្មវិធីការិយាល័យ', 'Word · Excel · PowerPoint'], ['កម្មវិធីតាមវិស័យ', 'ឧ. កម្មវិធីរចនា គណនេយ្យ']] },
    { head: 'បំណិនទន់ (Soft skills)', sub: 'របៀបធ្វើការ និងរស់នៅជាមួយអ្នកដទៃ', pal: P.green, mark: 'dot', items: [['ទំនាក់ទំនង', 'និយាយ សរសេរ ស្ដាប់ឱ្យច្បាស់'], ['ការងារជាក្រុម', 'ជួយគ្នា ចែករំលែក'], ['ភាពស្មោះត្រង់', 'គេទុកចិត្តបាន'], ['ការសម្របខ្លួន', 'រៀនរបស់ថ្មីបានលឿន']] },
  ], { rowH: 46 });
  const y2 = 76 + p.h;
  return svg(W, h, [
    head(W, 'បំណិនរឹង និងបំណិនទន់', 'និយោជកចង់បានទាំងពីរ'),
    p.body,
    arr(198, y2 + 6, 330, y2 + 50, C.blue, { sw: 2.4 }),
    arr(562, y2 + 6, 430, y2 + 50, G.green, { sw: 2.4 }),
    box(250, y2 + 54, 260, 58, ['បុគ្គលិកជោគជ័យ', 'រឹង → បានការងារ · ទន់ → រីកចម្រើន'], { pal: P.gold, size: 12.5, headSize: 15.5, headColor: G.gold }),
  ]);
}

function careerLadders() {
  const rows = [
    ['ប្រព័ន្ធ IT', P.blue, ['អ្នកគ្រប់គ្រងប្រព័ន្ធ', 'វិស្វករប្រព័ន្ធ', 'នាយក IT']],
    ['កម្មវិធី', P.violet, ['អ្នកវិភាគកម្មវិធី', 'អ្នកអភិវឌ្ឍកម្មវិធី', 'អ្នកគ្រប់គ្រងគម្រោង']],
    ['ក្រាហ្វិក', P.pink, ['អ្នករចនាក្រាហ្វិក', ['នាយករចនា /', 'ម្ចាស់ក្រុមហ៊ុន']]],
    ['វេបសាយ', P.teal, ['អ្នករចនាវេបសាយ', ['អ្នកគ្រប់គ្រង', 'គម្រោងវេប']]],
    ['បណ្ដាញសង្គម', P.orange, ['អ្នកគ្រប់គ្រងប្លុក', 'តំណាងទីផ្សារ', ['អ្នកគ្រប់គ្រងទីផ្សារ', 'បណ្ដាញសង្គម']]],
    ['អប់រំ', P.green, ['គ្រូ ICT']],
    ['លក់', P.brown, ['អ្នកលក់ / អ្នកបច្ចេកទេស', 'ម្ចាស់ហាង']],
  ];
  const top = 104;
  const rh = 46;
  const gap = 10;
  const x0 = 150;
  const slotW = (W - 20 - x0 - 2 * 30) / 3;
  const h = top + rows.length * (rh + gap) + 30;
  const out = [head(W, 'គន្លងការងារក្នុងវិស័យ ICT', 'ចាប់ផ្ដើមពីការងារមូលដ្ឋាន ហើយឡើងតួនាទីតាមបទពិសោធន៍')];
  out.push(arr(x0, 84, W - 24, 84, C.mute, { sw: 2 }));
  out.push(t(x0, 77, 'ការងារដំបូង', { size: 11.5, color: C.mute, anchor: 'start' }));
  out.push(t(W - 24, 77, 'បទពិសោធន៍ និងទំនួលខុសត្រូវកើនឡើង', { size: 11.5, color: C.mute, anchor: 'end' }));
  rows.forEach(([label, pal, steps], i) => {
    const y = top + i * (rh + gap);
    out.push(pill(20 + 58, y + rh / 2, label, pal, { solid: true, w: 116, size: 12.5 }));
    steps.forEach((s, j) => {
      const x = x0 + j * (slotW + 30);
      out.push(box(x, y, slotW, rh, s, { pal, size: 12.5, bold: false }));
      if (j < steps.length - 1) out.push(arr(x + slotW + 3, y + rh / 2, x + slotW + 27, y + rh / 2, pal[0], { sw: 2 }));
    });
  });
  return svg(W, h, out);
}

function verifyInfo() {
  const x = 230;
  const w = 300;
  const steps = [
    { lines: ['ឃើញព័ត៌មាន ឬរឿងចចាមអារ៉ាម'], pal: P.slate },
    { lines: ['អ្នកណាសរសេរ?', 'ប្រភពច្បាស់ មានឈ្មោះ មានជំនាញទេ?'], pal: P.blue },
    { lines: ['សរសេរពេលណា?', 'ព័ត៌មានថ្មី ឬចាស់ហួសសម័យ?'], pal: P.blue },
    { lines: ['ការពិត ឬមតិ?', 'មានភស្តុតាង តួលេខ ប្រភពយោងទេ?'], pal: P.blue },
    { lines: ['ប្រៀបធៀបប្រភពឯករាជ្យ ២–៣'], pal: P.violet },
  ];
  const f = vflow(x, 76, w, steps.map((s, i) => ({ ...s, h: i === 0 || i === 4 ? 42 : 54 })), { gap: 22, size: 12.5 });
  const dy = f.y + 22 + 36;
  const h = dy + 116;
  return svg(W, h, [
    head(W, 'ផ្ទៀងផ្ទាត់មុនជឿ ឬចែករំលែក', ''),
    f.body,
    [1, 2, 3].map((n, i) => stepNum(x - 26, 76 + 42 + 22 + i * 76 + 27, n, P.blue, 13)),
    arr(x + w / 2, f.y + 3, x + w / 2, dy - 36 - 3, C.mute, { sw: 2.2 }),
    fcDec(x + w / 2, dy, 190, 72, ['ប្រភពស្របគ្នាទេ?']),
    elbow([[x + w / 2 - 95, dy], [130, dy], [130, dy + 44]], G.green),
    elbow([[x + w / 2 + 95, dy], [630, dy], [630, dy + 44]], G.red),
    t(x + w / 2 - 120, dy - 8, 'ស្រប', { size: 12.5, weight: 700, color: G.green }),
    t(x + w / 2 + 120, dy - 8, 'មិនស្រប', { size: 12.5, weight: 700, color: G.red }),
    box(30, dy + 46, 200, 50, ['ទុកចិត្តបាន', 'អាចប្រើ និងចែករំលែក'], { pal: P.green, size: 12.5, headColor: G.green }),
    tickMark(52, dy + 64, 7, G.green),
    box(530, dy + 46, 200, 50, ['កុំចែករំលែក', 'រង់ចាំ ឬស្វែងរកបន្ថែម'], { pal: P.red, size: 12.5, headColor: G.red }),
    crossMark(552, dy + 64, 6, G.red),
  ]);
}

function envelope(cx, cy, s = 1, pal = P.blue) {
  return [
    rect(cx - 20 * s, cy - 13 * s, 40 * s, 26 * s, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 2 }),
    path(`M${cx - 20 * s},${cy - 13 * s} L${cx},${cy + 2 * s} L${cx + 20 * s},${cy - 13 * s}`, { stroke: pal[0], sw: 1.6 }),
  ];
}
function bubble(cx, cy, w, h, pal, flip = false) {
  const tx = flip ? cx + w / 2 - 8 : cx - w / 2 + 8;
  return path(`M${cx - w / 2 + 6},${cy - h / 2} L${cx + w / 2 - 6},${cy - h / 2} Q${cx + w / 2},${cy - h / 2} ${cx + w / 2},${cy - h / 2 + 6} L${cx + w / 2},${cy + h / 2 - 6} Q${cx + w / 2},${cy + h / 2} ${cx + w / 2 - 6},${cy + h / 2} L${tx + (flip ? 0 : 8)},${cy + h / 2} L${tx},${cy + h / 2 + 7} L${tx + (flip ? -8 : 0)},${cy + h / 2} L${cx - w / 2 + 6},${cy + h / 2} Q${cx - w / 2},${cy + h / 2} ${cx - w / 2},${cy + h / 2 - 6} L${cx - w / 2},${cy - h / 2 + 6} Q${cx - w / 2},${cy - h / 2} ${cx - w / 2 + 6},${cy - h / 2} Z`, { fill: pal[1], stroke: pal[0], sw: 1.5 });
}

function onlineCommEvolution() {
  const h = 380;
  const x = 20;
  const gap = 26;
  const bw = (W - 40 - gap * 3) / 4;
  const cx = (i) => x + i * (bw + gap) + bw / 2;
  const iy = 120;
  return svg(W, h, [
    head(W, 'ការវិវត្តនៃទំនាក់ទំនងតាមអ៊ីនធឺណិត', 'ពីសារម្នាក់ទៅម្នាក់ ដល់ការចែករំលែកជាសាធារណៈ'),
    // icons
    envelope(cx(0), iy, 1.3, P.blue),
    envelope(cx(1) - 26, iy - 10, 0.9, P.teal), envelope(cx(1) + 26, iy - 10, 0.9, P.teal), envelope(cx(1), iy + 14, 0.9, P.teal),
    phone(cx(2) - 30, iy, 1.2), bubble(cx(2) + 18, iy - 14, 46, 20, P.violet), bubble(cx(2) + 30, iy + 16, 40, 18, P.green, true),
    (() => {
      const pts = [[0, -26], [-34, -4], [34, -6], [-22, 24], [24, 22], [0, 2]].map(([a, b]) => [cx(3) + a, iy + b]);
      const links = [[5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [0, 2], [1, 3], [3, 4]];
      return [links.map(([a, b]) => line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], { stroke: G.orange, sw: 1.6 })), pts.map(([a, b], i) => circle(a, b, i === 5 ? 9 : 7, i === 5 ? G.orange : G.orangeL, G.orange, 1.6))];
    })(),
    hflow(x, 170, W - 40, 100, [
      { lines: ['អ៊ីមែល', 'ម្នាក់ទៅម្នាក់', 'អត្ថបទ + ឯកសារភ្ជាប់'], pal: P.blue },
      { lines: ['ក្រុមអ៊ីមែល / វេទិកា', 'មនុស្សច្រើនពិភាក្សា', 'តាមប្រធានបទ'], pal: P.teal },
      { lines: ['កម្មវិធីផ្ញើសារ', 'ក្រុម រូបភាព វីដេអូ', 'ហៅ និងឆ្លើយភ្លាមៗ'], pal: P.violet },
      { lines: ['បណ្ដាញសង្គម', 'ចែករំលែកជាសាធារណៈ', 'ព័ត៌មានថ្មីៗរបស់មិត្ត'], pal: P.orange },
    ], { gap, size: 12.5, headSize: 14.5, headColor: true }),
    arr(30, 302, W - 30, 302, C.mute, { sw: 2.2 }),
    t(30, 324, 'មុន', { size: 12.5, color: C.mute, anchor: 'start' }),
    t(W - 30, 324, 'ឥឡូវ', { size: 12.5, color: C.mute, anchor: 'end' }),
    note(W, 354, 'ឧបករណ៍ថ្មីមិនបានលុបឧបករណ៍ចាស់ទេ — អ៊ីមែលនៅតែសំខាន់សម្រាប់ការងារផ្លូវការ'),
  ]);
}

function wifiVsMobileData() {
  const h = 470;
  const p = panels(W, 268, [
    { head: 'WiFi', pal: P.blue, mark: 'tick', items: ['ចម្ងាយខ្លី (ក្នុងផ្ទះ សាលា ហាងកាហ្វេ)', 'ឥតគិតថ្លៃ ឬថ្លៃថោក', 'រ៉ោតទ័រភ្ជាប់អ៊ីនធឺណិតតាមខ្សែ'] },
    { head: 'ទិន្នន័យចល័ត (4G / 5G)', pal: P.orange, mark: 'tick', items: ['គ្រប់ទីកន្លែងដែលមានសេវា', 'គិតថ្លៃតាមកញ្ចប់ទិន្នន័យ (GB)', 'តាមប៉មរបស់ប្រតិបត្តិករ'] },
  ], { rowH: 34 });
  return svg(W, h, [
    head(W, 'WiFi និងទិន្នន័យចល័ត', 'ផ្លូវពីរដែលទូរសព្ទភ្ជាប់ទៅអ៊ីនធឺណិត'),
    cloud(W / 2, 108, 1.15),
    t(W / 2, 112, 'អ៊ីនធឺណិត', { size: 14, weight: 700, color: C.blue }),
    // WiFi scene
    rect(40, 160, 170, 90, { fill: '#f8fafc', stroke: G.brown, sw: 1.6, rx: 4 }),
    path('M30,162 L125,124 L220,162', { stroke: G.brown, sw: 2 }),
    t(125, 244, 'ផ្ទះ / ហាងកាហ្វេ', { size: 11.5, color: C.mute }),
    router(100, 218, 1),
    wifiArcs(100, 196, 0.9, C.blue),
    phone(270, 212, 1),
    path('M128,206 Q200,180 254,204', { stroke: C.blue, sw: 1.6, dash: '4 4' }),
    carr(100, 156, 150, 110, W / 2 - 48, 106, C.blue, { sw: 2 }),
    t(150, 140, 'ខ្សែ', { size: 11.5, color: C.mute }),
    // mobile scene
    cellTower(500, 208, 1.1),
    t(500, 252, 'ប៉មប្រតិបត្តិករ', { size: 11.5, color: C.mute }),
    phone(660, 212, 1),
    path('M516,200 Q590,176 644,204', { stroke: G.orange, sw: 1.6, dash: '4 4' }),
    carr(500, 170, 470, 112, W / 2 + 48, 106, G.orange, { sw: 2 }),
    p.body,
  ]);
}

function communicationChannels() {
  const h = 420;
  const band = (y, bh, pal) => poly([[150, y], [590, y], [618, y + bh / 2], [590, y + bh], [150, y + bh]], { fill: pal[1], stroke: pal[0], sw: 1.6 });
  return svg(W, h, [
    head(W, 'ផ្លូវពីររបស់សារ', 'ពាក្យ និងសញ្ញាមិនវាចាធ្វើដំណើរក្នុងពេលតែមួយ'),
    stick(76, 150, 1.6),
    t(76, 240, 'អ្នកផ្ញើ', { size: 14, weight: 700 }),
    stick(684, 150, 1.6),
    t(684, 240, 'អ្នកទទួល', { size: 14, weight: 700 }),
    band(96, 70, P.blue),
    t(370, 122, 'ពាក្យ (វាចា)', { size: 15, weight: 700, color: C.blue }),
    pill(300, 148, 'និយាយ', P.blue), pill(420, 148, 'សរសេរ', P.blue),
    band(184, 104, P.orange),
    t(370, 210, 'សញ្ញាមិនវាចា', { size: 15, weight: 700, color: G.orange }),
    ['ទឹកមុខ', 'កាយវិការ', 'សំឡេង'].map((s, i) => pill(250 + i * 120, 238, s, P.orange)),
    ['ការសម្លឹងភ្នែក', 'ឥរិយាបថ', 'ការប៉ះ'].map((s, i) => pill(250 + i * 120, 270, s, P.orange)),
    carr(684, 262, 380, 400, 80, 262, G.green, { sw: 2.2, dash: '6 4' }),
    t(380, 352, 'មតិត្រឡប់ (feedback)៖ ឆ្លើយ ងក់ក្បាល សួរបញ្ជាក់', { size: 13, weight: 700, color: G.green }),
    note(W, h - 14, 'បើពាក្យ និងទឹកមុខផ្ទុយគ្នា អ្នកទទួលច្រើនជឿទឹកមុខជាង'),
  ]);
}

function activeListeningSteps() {
  const h = 460;
  const cx = W / 2;
  const cy = 262;
  const bw = 236;
  const bh = 66;
  const nodes = [
    { x: cx - bw / 2, y: 78, n: 1, lines: ['យកចិត្តទុកដាក់', 'បិទការរំខាន ដាក់ទូរសព្ទចុះ'], pal: P.blue },
    { x: W - 20 - bw, y: cy - bh / 2, n: 2, lines: ['បង្ហាញថាកំពុងស្ដាប់', 'ងក់ក្បាល សម្លឹងភ្នែក'], pal: P.teal },
    { x: cx - bw / 2, y: 446 - bh - 6, n: 3, lines: ['ទុកឱ្យនិយាយចប់', 'មិនកាត់សម្ដី មិនរៀបចម្លើយមុន'], pal: P.violet },
    { x: 20, y: cy - bh / 2, n: 4, lines: ['ឆ្លើយតបសមរម្យ', 'សួរបញ្ជាក់ សង្ខេបឡើងវិញ'], pal: P.green },
  ];
  return svg(W, h, [
    head(W, 'ការស្ដាប់សកម្ម ៤ ជំហាន', ''),
    circle(cx, cy, 70, C.violetL, C.violet, 2),
    t(cx, cy - 4, 'ការស្ដាប់', { size: 16, weight: 700 }),
    t(cx, cy + 18, 'សកម្ម', { size: 16, weight: 700 }),
    carr(cx + bw / 2 + 4, 111, 640, 120, 640, cy - bh / 2 - 6, C.mute, { sw: 2.2 }),
    carr(640, cy + bh / 2 + 4, 640, 400, cx + bw / 2 + 6, 407, C.mute, { sw: 2.2 }),
    carr(cx - bw / 2 - 4, 407, 120, 400, 120, cy + bh / 2 + 6, C.mute, { sw: 2.2 }),
    carr(120, cy - bh / 2 - 4, 120, 120, cx - bw / 2 - 6, 111, C.mute, { sw: 2.2 }),
    nodes.map((n) => [box(n.x, n.y, bw, bh, n.lines, { pal: n.pal, size: 12.5, headSize: 14.5, headColor: n.pal[0] }), stepNum(n.x + 4, n.y + 4, n.n, n.pal, 13)]),
  ]);
}

function teamQualities() {
  const h = 460;
  const cx = W / 2;
  const cy = 262;
  const items = [
    ['ស្ដាប់សកម្ម', P.blue], ['ទំនាក់ទំនងច្បាស់', P.teal], ['ទទួលខុសត្រូវ', P.violet], ['ជួយគ្នា', P.green],
    ['គោរពមតិផ្សេង', P.orange], ['ចែករំលែកព័ត៌មាន', P.pink], ['ដោះស្រាយទំនាស់', P.gold],
  ];
  const bw = 170;
  const bh = 42;
  const nodes = items.map(([s, pal], i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / items.length;
    const x = cx + 265 * Math.cos(a);
    const y = cy + 162 * Math.sin(a);
    return { x: x - bw / 2, y: y - bh / 2, w: bw, h: bh, lines: [s], pal, headSize: 13.5 };
  });
  return svg(W, h, [
    head(W, 'គុណសម្បត្តិរបស់សមាជិកក្រុមល្អ', ''),
    hub(cx, cy, 66, [], nodes),
    t(cx, cy - 26, 'ក្រុមការងារ', { size: 15, weight: 700 }),
    [-26, 0, 26].map((dx) => stick(cx + dx, cy - 4, 0.8, C.violet)),
  ]);
}

export const FIGS1 = {
  'education-levels': educationLevels,
  'hard-soft-skills': hardSoftSkills,
  'career-ladders': careerLadders,
  'verify-info': verifyInfo,
  'online-comm-evolution': onlineCommEvolution,
  'wifi-vs-mobile-data': wifiVsMobileData,
  'communication-channels': communicationChannels,
  'active-listening-steps': activeListeningSteps,
  'team-qualities': teamQualities,
};
