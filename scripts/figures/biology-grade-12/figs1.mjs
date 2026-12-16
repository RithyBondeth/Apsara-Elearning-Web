// ជំពូកទី១៖ ស៊ីមណូស្ពែម និងអង់ស្យូស្ពែម — lesson figures (schematic, not to scale).
import { B, C, G, svg, t, title, rect, line, path, circle, ell, callout, lifeRing, arr, scatter } from './lib.mjs';

const rad = (d) => (d * Math.PI) / 180;

// ── Leaf shapes of the four gymnosperm groups ──────────────────────────────
function gymnoLeaves() {
  const W = 840;
  const H = 340;
  const out = [title(W, 'រាងស្លឹកសំខាន់ៗរបស់ស៊ីមណូស្ពែម')];
  const cols = [105, 315, 525, 735];
  const base = 250;

  // 1. Cycad: feather-like leaf — rachis with paired leaflets.
  {
    const x = cols[0];
    out.push(path(`M${x},${base} Q${x + 6},${base - 90} ${x - 4},${base - 180}`, { stroke: B.leaf, sw: 3 }));
    for (let i = 0; i < 11; i++) {
      const y = base - 22 - i * 15;
      const len = 58 - Math.abs(i - 4) * 5;
      for (const s of [-1, 1]) {
        out.push(path(`M${x + 1},${y} Q${x + s * len * 0.5},${y - 14} ${x + s * len},${y - 20}`, { stroke: B.leaf, sw: 4.5 }));
      }
    }
  }

  // 2. Ginkgo: fan leaf with a notch and radiating veins on a long stalk.
  {
    const x = cols[1];
    const top = base - 165;
    out.push(line(x, base, x, base - 60, { stroke: B.leaf, sw: 3 }));
    const fan = `M${x},${base - 60} L${x - 78},${top + 22} Q${x - 50},${top - 8} ${x - 6},${top + 16} L${x},${top + 40} L${x + 6},${top + 16} Q${x + 50},${top - 8} ${x + 78},${top + 22} Z`;
    out.push(path(fan, { fill: B.leafM, stroke: B.leaf, sw: 2 }));
    for (let a = -45; a <= 45; a += 9) {
      const r = 92;
      out.push(line(x, base - 60, x + r * Math.sin(rad(a)), base - 60 - r * Math.cos(rad(a)) * 0.92, { stroke: B.leaf, sw: 0.9 }));
    }
  }

  // 3. Pine: twig with needles in pairs.
  {
    const x = cols[2];
    out.push(path(`M${x - 6},${base} L${x + 4},${base - 175}`, { stroke: B.stem, sw: 5 }));
    for (let i = 0; i < 8; i++) {
      const y = base - 25 - i * 20;
      const xx = x - 6 + (10 * (base - y)) / 175;
      for (const [dx, dy] of [
        [-62, -40],
        [-48, -56],
        [62, -40],
        [48, -56],
      ]) {
        out.push(line(xx, y, xx + dx * (0.75 + 0.03 * (i % 3)), y + dy * 0.8, { stroke: B.leaf, sw: 2.2 }));
      }
    }
  }

  // 4. Scale leaves pressed along the shoots (cypress-like).
  {
    const x = cols[3];
    const shoot = (x0, y0, x1, y1) => {
      const n = 9;
      const o = [line(x0, y0, x1, y1, { stroke: B.leaf, sw: 7 })];
      const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
      for (let i = 0; i <= n; i++) {
        const px = x0 + ((x1 - x0) * i) / n;
        const py = y0 + ((y1 - y0) * i) / n;
        o.push(ell(px, py, 9, 6, { fill: B.leafM, stroke: B.leaf, sw: 1.2, rot: ang }));
      }
      return o;
    };
    out.push(shoot(x, base, x, base - 175), shoot(x, base - 60, x - 60, base - 135), shoot(x, base - 100, x + 58, base - 168));
  }

  const labels = [
    ['រាងស្លាបបក្សី', 'ប្រង់'],
    ['រាងផ្លិត', 'គីងកូ'],
    ['រាងម្ជុល (ពីរៗ)', 'ស្រល់'],
    ['រាងស្រកា', 'កូនីហ្វែរខ្លះ'],
  ];
  labels.forEach(([a, b], i) => {
    out.push(t(cols[i], base + 38, a, { size: 15, weight: 700 }), t(cols[i], base + 62, b, { size: 14, color: C.mute }));
  });
  for (const x of [210, 420, 630]) out.push(line(x, 60, x, H - 20, { stroke: G.grid, sw: 1 }));
  return svg(W, H, out);
}

// ── Pine life cycle ────────────────────────────────────────────────────────
function pineLifeCycle() {
  return svg(
    920,
    580,
    lifeRing(
      920,
      580,
      'វដ្តជីវិតស្រល់ (ស៊ីមណូស្ពែម)',
      [
        ['ដើមស្រល់ពេញវ័យ', 'ស្ព័រភីត 2n', '2n'],
        ['កោនឈ្មោល និងកោនញី', 'លើដើមតែមួយ 2n', '2n'],
        ['មីក្រូស្ព័រ និងមេហ្គាស្ព័រ', 'ស្ព័រ n', 'n'],
        ['គ្រាប់លំអង និងអូអូស្វ៊ែ', 'កាម៉េតូភីត n', 'n'],
        ['ស៊ីកូត', 'ក្នុងអូវុល 2n', '2n'],
        ['គ្រាប់ (មានអំប្រីយ៉ុង)', 'នៅលើស្រកាកោន 2n', '2n'],
        ['កូនស្រល់', '2n', '2n'],
      ],
      { 1: 'មេយ៉ូស', 3: 'ដំណើរលំអង + បង្កកំណើត', 5: 'ដុះពន្លក' },
      { labelPush: 46 },
    ),
  );
}

// ── Leaf cross-section ─────────────────────────────────────────────────────
function leafSection() {
  const W = 840;
  const H = 470;
  const x0 = 40;
  const x1 = 560;
  const out = [title(W, 'កាត់ទទឹងស្លឹក (គំនូសសាមញ្ញ)')];
  const yC = 62;
  const yE1 = 68;
  const yP = 96;
  const yS = 190;
  const yE2 = 318;
  const yB = 344;

  // Air-space background for the mesophyll.
  out.push(rect(x0, yP, x1 - x0, yE2 - yP, { fill: '#f0fdf4', stroke: 'none' }));
  // Cuticle (wax).
  out.push(rect(x0, yC, x1 - x0, yE1 - yC, { fill: '#fde68a', stroke: '#ca8a04', sw: 1 }));
  out.push(rect(x0, yE2 + (yB - yE2), x1 - x0, 5, { fill: '#fde68a', stroke: '#ca8a04', sw: 1 }));
  // Upper epidermis.
  for (let x = x0; x < x1; x += 32) out.push(rect(x, yE1, 32, yP - yE1, { fill: B.cell, stroke: B.wall, sw: 1.2 }));
  // Palisade cells with chloroplasts.
  for (let x = x0 + 2; x + 22 <= x1; x += 25) {
    out.push(rect(x, yP + 3, 22, yS - yP - 8, { fill: '#bbf7d0', stroke: B.leaf, sw: 1.2, rx: 10 }));
    for (let k = 0; k < 6; k++) out.push(ell(x + 7 + (k % 2) * 8, yP + 16 + k * 13, 3.4, 5, { fill: B.leaf, stroke: 'none' }));
  }
  // Vein (bundle) with xylem above and phloem below.
  const vx = 300;
  const vy = 252;
  out.push(circle(vx, vy, 40, '#fefce8', B.wall, 1.4));
  for (const [dx, dy] of [
    [-16, -18],
    [0, -22],
    [16, -18],
    [-8, -6],
    [8, -6],
  ])
    out.push(circle(vx + dx, vy + dy, 7, B.waterL, B.water, 1.4));
  for (const [dx, dy] of [
    [-14, 14],
    [0, 20],
    [14, 14],
    [-4, 8],
    [6, 8],
  ])
    out.push(circle(vx + dx, vy + dy, 4.5, B.sugarL, B.sugar, 1.2));
  // Spongy cells, loosely packed and avoiding the vein and the stoma chamber.
  const pts = scatter(40, x0 + 14, yS + 10, x1 - x0 - 28, yE2 - yS - 22, 34, 11).filter(
    ([x, y]) => Math.hypot(x - vx, y - vy) > 58 && !(x > 405 && x < 475 && y > 270),
  );
  for (const [x, y] of pts) {
    out.push(ell(x, y, 15, 11, { fill: '#dcfce7', stroke: B.leaf, sw: 1.1, rot: (x * 7) % 60 }));
    out.push(ell(x - 4, y - 2, 2.6, 3.6, { fill: B.leaf, stroke: 'none' }), ell(x + 5, y + 2, 2.6, 3.6, { fill: B.leaf, stroke: 'none' }));
  }
  // Lower epidermis with a stoma at x 425–455.
  for (let x = x0; x < x1; x += 32) {
    if (x + 32 > 410 && x < 470) continue;
    out.push(rect(x, yE2, 32, yB - yE2, { fill: B.cell, stroke: B.wall, sw: 1.2 }));
  }
  out.push(rect(392, yE2, 18, yB - yE2, { fill: B.cell, stroke: B.wall, sw: 1.2 }), rect(470, yE2, 24, yB - yE2, { fill: B.cell, stroke: B.wall, sw: 1.2 }));
  out.push(ell(424, yE2 + 13, 13, 15, { fill: '#bbf7d0', stroke: B.leaf, sw: 1.6 }), ell(456, yE2 + 13, 13, 15, { fill: '#bbf7d0', stroke: B.leaf, sw: 1.6 }));
  // Gas exchange arrows through the stoma.
  out.push(arr(430, 420, 436, 352, B.water, { sw: 2 }), t(400, 438, 'CO₂ ចូល', { size: 13, color: B.water, weight: 700 }));
  out.push(arr(448, 352, 470, 412, G.red, { sw: 2 }), t(500, 432, 'O₂, H₂O ចេញ', { size: 13, color: G.red, weight: 700 }));

  const L = 600;
  out.push(
    callout(520, 65, L, 62, 'ស្រទាប់ក្រមួន', { color: '#a16207' }),
    callout(520, 82, L, 92, 'អេពីឌែមលើ'),
    callout(530, 140, L, 140, 'ស្រទាប់ប៉ាលីសាត', { color: B.leaf, weight: 700 }),
    callout(532, 208, L, 214, 'ស្រទាប់ស្ពុង', { color: B.leaf, weight: 700 }),
    callout(316, 236, L, 242, 'ស៊ីឡែម (នាំទឹក)', { color: B.water }),
    callout(314, 266, L, 268, 'ផ្លូអែម (នាំស្ករ)', { color: B.sugar }),
    callout(440, 294, L, 294, 'ចន្លោះខ្យល់', { color: C.mute }),
    callout(520, 332, L, 320, 'អេពីឌែមក្រោម'),
    callout(440, 330, L, 348, 'ស្តូម៉ាត (រន្ធ)', { weight: 700 }),
    callout(458, 340, L, 378, 'កោសិកាល្បាត'),
  );
  return svg(W, H, out);
}

// ── Flower, longitudinal section ───────────────────────────────────────────
function flower() {
  const W = 840;
  const H = 520;
  const cx = 420;
  const out = [title(W, 'ផ្នែកផ្សេងៗនៃផ្កាពេញលេញ (កាត់បណ្ដោយ)')];
  const male = '#1d4ed8';
  const female = '#be123c';

  // Stalk and receptacle.
  out.push(rect(cx - 9, 392, 18, 110, { fill: B.leafM, stroke: B.leaf, sw: 1.6 }));
  out.push(path(`M${cx - 60},${384} Q${cx},${420} ${cx + 60},${384} L${cx + 40},${372} L${cx - 40},${372} Z`, { fill: B.leafM, stroke: B.leaf, sw: 1.6 }));
  // Sepals.
  for (const s of [-1, 1]) {
    out.push(path(`M${cx + s * 34},${386} C${cx + s * 90},${400} ${cx + s * 140},${380} ${cx + s * 160},${346} C${cx + s * 110},${350} ${cx + s * 70},${360} ${cx + s * 38},${374} Z`, { fill: '#4ade80', stroke: B.leaf, sw: 1.6 }));
  }
  // Petals.
  for (const s of [-1, 1]) {
    out.push(path(`M${cx + s * 40},${376} C${cx + s * 120},${350} ${cx + s * 220},${250} ${cx + s * 200},${130} C${cx + s * 150},${160} ${cx + s * 80},${260} ${cx + s * 30},${360} Z`, { fill: B.petalL, stroke: B.petal, sw: 2 }));
  }
  // Ovary with ovules, style, stigma.
  out.push(ell(cx, 326, 42, 50, { fill: '#fff1f2', stroke: female, sw: 2 }));
  for (const [dx, dy] of [
    [-14, -18],
    [14, -18],
    [-14, 12],
    [14, 12],
  ])
    out.push(ell(cx + dx, 326 + dy, 9, 11, { fill: '#fecdd3', stroke: female, sw: 1.2 }), line(cx, 326 + dy, cx + dx * 0.4, 326 + dy, { stroke: female, sw: 1 }));
  out.push(rect(cx - 6, 176, 12, 104, { fill: '#fff1f2', stroke: female, sw: 1.6 }));
  out.push(ell(cx, 168, 26, 12, { fill: '#fecdd3', stroke: female, sw: 2 }));
  for (let k = -3; k <= 3; k++) out.push(circle(cx + k * 6.5, 158 + Math.abs(k) * 1.4, 2.2, '#fde68a', '#ca8a04', 0.8));
  // Stamens.
  for (const s of [-1, 1]) {
    out.push(path(`M${cx + s * 34},${370} Q${cx + s * 70},${300} ${cx + s * 86},${214}`, { stroke: male, sw: 2.4 }));
    out.push(ell(cx + s * 88, 196, 11, 22, { fill: B.pollenL, stroke: '#ca8a04', sw: 1.8, rot: s * 12 }));
    for (let k = 0; k < 5; k++) out.push(circle(cx + s * (82 + (k % 2) * 9), 182 + k * 7, 2, B.pollen, B.pollen, 0.5));
  }

  out.push(
    callout(cx - 22, 166, 140, 110, 'ស្ទិចម៉ាត', { color: female, weight: 700 }),
    callout(cx - 96, 192, 140, 160, 'ប្លោកលំអង', { color: male, weight: 700 }),
    callout(cx - 66, 290, 140, 238, 'ទងកេសរឈ្មោល', { color: male, weight: 700 }),
    callout(cx - 170, 220, 140, 300, 'ស្រទាប់ផ្កា', { color: B.petal }),
    callout(cx - 130, 362, 140, 372, 'ត្របកផ្កា', { color: B.leaf }),
    callout(cx - 6, 470, 140, 450, 'ទងផ្កា', { color: B.leaf }),
    callout(cx + 6, 232, 680, 232, 'កកេសរញី', { color: female, weight: 700 }),
    callout(cx + 38, 330, 680, 306, 'អូវែ', { color: female, weight: 700 }),
    callout(cx + 14, 338, 680, 352, 'អូវុល', { color: female }),
  );
  // Groupings.
  out.push(
    rect(578, 400, 254, 96, { fill: '#ffffff', stroke: G.grid, rx: 10 }),
    t(590, 426, 'កេសរឈ្មោល = ប្លោកលំអង + ទងកេសរឈ្មោល', { size: 12, anchor: 'start', color: male }),
    t(590, 452, 'កេសរញី = ស្ទិចម៉ាត + កកេសរញី', { size: 12, anchor: 'start', color: female }),
    t(590, 474, '            + អូវែ (មានអូវុល)', { size: 12, anchor: 'start', color: female }),
  );
  return svg(W, H, out);
}

// ── Double fertilisation in the ovule ─────────────────────────────────────
function doubleFertilisation() {
  const W = 880;
  const H = 600;
  const cx = 320;
  const out = [title(W, 'ការបង្កកំណើតទ្វេក្នុងអូវុល')];
  // Ovule wall with micropyle gap at the bottom.
  out.push(ell(cx, 262, 170, 200, { fill: '#fdf4ff', stroke: '#a21caf', sw: 2.2 }));
  out.push(rect(cx - 9, 450, 18, 20, { fill: '#fbfaf5', stroke: 'none' }));
  // Embryo sac.
  out.push(ell(cx, 250, 92, 152, { fill: '#ffffff', stroke: B.nucleus, sw: 1.8 }));
  // Antipodals (3).
  for (const [x, y] of [
    [cx - 22, 124],
    [cx + 22, 124],
    [cx, 152],
  ])
    out.push(circle(x, y, 15, B.cell, B.wall, 1.2), circle(x, y, 4.5, B.nucleus, B.nucleus, 0.5));
  // Polar nuclei (2) in the central cell.
  out.push(circle(cx - 14, 240, 9, B.nucleusL, B.nucleus, 1.6), circle(cx + 14, 240, 9, B.nucleusL, B.nucleus, 1.6));
  // Egg + synergids near the micropyle.
  out.push(ell(cx - 38, 370, 16, 22, { fill: B.cell, stroke: B.wall, sw: 1.2 }), ell(cx + 38, 370, 16, 22, { fill: B.cell, stroke: B.wall, sw: 1.2 }));
  out.push(circle(cx, 350, 22, '#fff1f2', '#be123c', 1.8), circle(cx, 346, 6, '#be123c', '#be123c', 0.5));
  // Pollen tube from the stigma (top left) round to the micropyle.
  const tube = `M70,84 C60,300 110,520 ${cx},512 C${cx + 6},500 ${cx},470 ${cx},400`;
  out.push(path(tube, { stroke: B.pollen, sw: 17 }), path(tube, { stroke: B.pollenL, sw: 12 }));
  // Sperm cells and where they go.
  out.push(ell(cx + 4, 404, 4, 7, { fill: '#1d4ed8', stroke: 'none' }), ell(cx - 4, 414, 4, 7, { fill: '#1d4ed8', stroke: 'none' }));
  out.push(arr(cx - 6, 400, cx - 12, 376, '#1d4ed8', { sw: 1.8, dash: '4 3' }));
  out.push(path(`M${cx + 8},400 Q${cx + 70},330 ${cx + 6},256`, { stroke: '#1d4ed8', sw: 1.8, dash: '4 3' }), arr(cx + 14, 266, cx + 6, 254, '#1d4ed8', { sw: 1.8 }));

  const L = 560;
  out.push(
    t(60, 70, 'បំពង់លំអង (មកពីស្ទិចម៉ាត)', { size: 14, weight: 700, color: '#a16207', anchor: 'start' }),
    callout(cx + 120, 120, L, 92, 'អូវុល', { color: '#a21caf', weight: 700 }),
    callout(cx + 36, 124, L, 128, 'កោសិកាអង់ទីប៉ូត (៣)'),
    callout(cx + 89, 210, L, 170, 'ថង់អំប្រីយ៉ុង', { color: B.nucleus, weight: 700 }),
    callout(cx + 22, 240, L, 222, 'ណ្វៃយ៉ូប៉ូលែ (២)', { color: B.nucleus }),
    callout(cx + 20, 350, L, 300, 'អូអូស្វ៊ែ', { color: '#be123c', weight: 700 }),
    callout(cx + 52, 378, L, 352, 'កោសិកាស៊ីណែរហ្ស៊ីត (២)'),
    callout(cx + 6, 408, L, 400, 'ស្ពែម៉ាតូសូអ៊ីត (២)', { color: '#1d4ed8', weight: 700 }),
    callout(cx + 10, 458, L, 446, 'មីក្រូពីល'),
  );
  out.push(
    rect(40, 532, 800, 56, { fill: '#ffffff', stroke: G.grid, rx: 10 }),
    t(440, 554, 'ស្ពែម៉ាតូសូអ៊ីត ១ (n) + អូអូស្វ៊ែ (n) → ស៊ីកូត (2n) → អំប្រីយ៉ុង', { size: 14, weight: 700, color: '#be123c' }),
    t(440, 578, 'ស្ពែម៉ាតូសូអ៊ីត ២ (n) + ណ្វៃយ៉ូប៉ូលែ ២ (n + n) → អាល់ប៊ុយមែន (3n)', { size: 14, weight: 700, color: B.nucleus }),
  );
  return svg(W, H, out);
}

// ── Flowering-plant life cycle ─────────────────────────────────────────────
function angioLifeCycle() {
  return svg(
    920,
    580,
    lifeRing(
      920,
      580,
      'វដ្តជីវិតរុក្ខជាតិមានផ្កា (អង់ស្យូស្ពែម)',
      [
        ['រុក្ខជាតិពេញវ័យ', 'ស្ព័រភីត 2n', '2n'],
        ['ផ្កា', 'ប្លោកលំអង និងអូវុល 2n', '2n'],
        ['មីក្រូស្ព័រ និងមេហ្គាស្ព័រ', 'ស្ព័រ n', 'n'],
        ['គ្រាប់លំអង និងថង់អំប្រីយ៉ុង', 'កាម៉េតូភីត n', 'n'],
        ['ការបង្កកំណើតទ្វេ', 'ស៊ីកូត 2n + អាល់ប៊ុយមែន 3n', '2n'],
        ['គ្រាប់នៅក្នុងផ្លែ', 'អូវុល → គ្រាប់, អូវែ → ផ្លែ', '2n'],
        ['កូនរុក្ខជាតិ', '2n', '2n'],
      ],
      { 1: 'មេយ៉ូស', 3: 'ដំណើរលំអង', 5: 'ដុះពន្លក' },
      { hw: 116, labelPush: 44 },
    ),
  );
}

// ── Monocots vs dicots: five differences ──────────────────────────────────
function monoDicot() {
  const W = 840;
  const H = 640;
  const rowH = 108;
  const top = 92;
  const colX = [210, 525];
  const colW = 315;
  const out = [title(W, 'ម៉ូណូកូទីលេដូន និងឌីកូទីលេដូន៖ ភាពខុសគ្នាទាំងប្រាំ')];
  out.push(
    rect(colX[0], 48, colW - 6, 36, { fill: '#e0f2fe', stroke: 'none', rx: 8 }),
    t(colX[0] + colW / 2, 72, 'ម៉ូណូកូទីលេដូន', { size: 16, weight: 700, color: '#0369a1' }),
    rect(colX[1], 48, colW - 6, 36, { fill: '#fef3c7', stroke: 'none', rx: 8 }),
    t(colX[1] + colW / 2, 72, 'ឌីកូទីលេដូន', { size: 16, weight: 700, color: '#b45309' }),
  );
  const rows = ['កូទីលេដុង', 'សរសៃស្លឹក', 'បាច់សរសៃនាំក្នុងដើម', 'ផ្នែកនៃផ្កា', 'ឫស'];
  const captions = [
    ['មួយ', 'ពីរ'],
    ['ស្រប', 'បែកមែក (សំណាញ់)'],
    ['រាយប៉ាយពេញដើម', 'តម្រៀបជារង្វង់'],
    ['ពហុគុណនៃ ៣', 'ពហុគុណនៃ ៤ ឬ ៥'],
    ['ឫសស្លែ', 'ឫសកែវ'],
  ];
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i) out.push(line(20, y, W - 20, y, { stroke: G.grid, sw: 1 }));
    out.push(t(28, y + rowH / 2 + 5, r, { size: 15, weight: 700, anchor: 'start' }));
    captions[i].forEach((c, j) => out.push(t(colX[j] + 160, y + rowH / 2 + 5, c, { size: 14, anchor: 'start' })));
  });
  const cy = (i) => top + i * rowH + rowH / 2;
  const dx = (j) => colX[j] + 80;

  // Row 0: seeds cut open.
  out.push(ell(dx(0), cy(0), 46, 30, { fill: '#fef9c3', stroke: B.stem, sw: 1.6 }), ell(dx(0) + 14, cy(0), 22, 20, { fill: B.leafM, stroke: B.leaf, sw: 1.4 }));
  out.push(ell(dx(1), cy(1 - 1), 46, 30, { fill: '#fef9c3', stroke: B.stem, sw: 1.6 }));
  out.push(ell(dx(1), cy(0) - 11, 38, 12, { fill: B.leafM, stroke: B.leaf, sw: 1.4 }), ell(dx(1), cy(0) + 11, 38, 12, { fill: B.leafM, stroke: B.leaf, sw: 1.4 }));

  // Row 1: leaves.
  {
    const x = dx(0);
    const y = cy(1);
    out.push(path(`M${x - 70},${y + 10} Q${x},${y - 34} ${x + 70},${y - 6} Q${x},${y + 26} ${x - 70},${y + 10} Z`, { fill: B.leafL, stroke: B.leaf, sw: 1.6 }));
    for (const k of [-8, -3, 2, 7]) out.push(path(`M${x - 66},${y + 9} Q${x},${y + k - 6} ${x + 66},${y - 5}`, { stroke: B.leaf, sw: 0.9 }));
    const x2 = dx(1);
    out.push(path(`M${x2 - 62},${y} Q${x2},${y - 44} ${x2 + 62},${y} Q${x2},${y + 44} ${x2 - 62},${y} Z`, { fill: B.leafL, stroke: B.leaf, sw: 1.6 }));
    out.push(line(x2 - 62, y, x2 + 60, y, { stroke: B.leaf, sw: 1.6 }));
    for (const k of [-40, -18, 4, 26]) {
      const h = 0.8 * 22 * (1 - ((k + 14) / 62) ** 2);
      out.push(line(x2 + k, y, x2 + k + 14, y - h, { stroke: B.leaf, sw: 1 }), line(x2 + k, y, x2 + k + 14, y + h, { stroke: B.leaf, sw: 1 }));
    }
  }

  // Row 2: stem cross-sections.
  {
    const y = cy(2);
    out.push(circle(dx(0), y, 42, '#f0fdf4', B.leaf, 1.6), circle(dx(1), y, 42, '#f0fdf4', B.leaf, 1.6));
    for (const [px, py] of scatter(16, dx(0) - 30, y - 30, 60, 60, 13, 5).filter(([px, py]) => Math.hypot(px - dx(0), py - y) < 34))
      out.push(ell(px, py, 4, 5, { fill: B.waterL, stroke: B.water, sw: 1 }));
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      out.push(ell(dx(1) + 28 * Math.cos(a), y + 28 * Math.sin(a), 4.5, 6, { fill: B.waterL, stroke: B.water, sw: 1, rot: (a * 180) / Math.PI + 90 }));
    }
  }

  // Row 3: flowers with 3 and 5 petals.
  for (const [j, n] of [
    [0, 3],
    [1, 5],
  ]) {
    const x = dx(j);
    const y = cy(3);
    for (let k = 0; k < n; k++) {
      const a = -90 + (360 / n) * k;
      out.push(ell(x + 22 * Math.cos(rad(a)), y + 22 * Math.sin(rad(a)), 22, 12, { fill: B.petalL, stroke: B.petal, sw: 1.4, rot: a }));
    }
    out.push(circle(x, y, 8, B.pollenL, B.pollen, 1.4));
  }

  // Row 4: roots.
  {
    const y = cy(4) - 40;
    const x = dx(0);
    out.push(line(x, y - 8, x, y + 4, { stroke: B.leaf, sw: 4 }));
    for (let k = -4; k <= 4; k++) out.push(path(`M${x},${y + 4} Q${x + k * 6},${y + 40} ${x + k * 11},${y + 78}`, { stroke: B.stem, sw: 1.6 }));
    const x2 = dx(1);
    out.push(line(x2, y - 8, x2, y + 4, { stroke: B.leaf, sw: 4 }));
    out.push(path(`M${x2 - 7},${y + 4} L${x2},${y + 84} L${x2 + 7},${y + 4} Z`, { fill: '#fde68a', stroke: B.stem, sw: 1.4 }));
    for (const [yy, s] of [
      [24, -1],
      [34, 1],
      [48, -1],
      [58, 1],
      [70, -1],
    ])
      out.push(path(`M${x2},${y + yy} Q${x2 + s * 16},${y + yy + 4} ${x2 + s * 30},${y + yy + 14}`, { stroke: B.stem, sw: 1.2 }));
  }
  return svg(W, H, out);
}

export const FIGS1 = {
  'bio-c1-gymno-leaves': gymnoLeaves,
  'bio-c1-pine-life-cycle': pineLifeCycle,
  'bio-c1-leaf-section': leafSection,
  'bio-c1-flower': flower,
  'bio-c1-double-fertilisation': doubleFertilisation,
  'bio-c1-angio-life-cycle': angioLifeCycle,
  'bio-c1-mono-dicot': monoDicot,
};
