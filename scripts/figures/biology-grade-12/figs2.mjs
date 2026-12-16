// ជំពូកទី២៖ ការលូតលាស់ និងតំណបរំញោចរុក្ខជាតិ — lesson figures (schematic, not to scale).
import { B, C, G, svg, t, title, rect, line, path, circle, ell, callout, arr, carr, block } from './lib.mjs';

const rad = (d) => (d * Math.PI) / 180;
const pol = (cx, cy, r, a) => [+(cx + r * Math.cos(rad(a))).toFixed(1), +(cy + r * Math.sin(rad(a))).toFixed(1)];

/** A coleoptile drawn as a thick rounded stroke, base at (x, y), height h, top shifted by bend. */
function coleoptile(x, y, h, bend = 0, o = {}) {
  const { w = 18, cut = false } = o;
  const d = `M${x},${y} Q${x},${y - h * 0.55} ${x + bend},${y - h}`;
  return [
    path(d, { stroke: B.leaf, sw: w + 3, join: 'round' }).replace('stroke-linecap="round"', `stroke-linecap="${cut ? 'butt' : 'round'}"`),
    path(d, { stroke: '#bbf7d0', sw: w - 2 }).replace('stroke-linecap="round"', `stroke-linecap="${cut ? 'butt' : 'round'}"`),
  ];
}

function lightRays(x, y, n = 3, len = 34) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(arr(x, y + i * 14, x + len, y + i * 14, '#ca8a04', { sw: 1.8 }));
  out.push(t(x + len / 2, y - 10, 'ពន្លឺ', { size: 12, color: '#a16207', weight: 700 }));
  return out;
}

// ── Water path in a root cross-section ─────────────────────────────────────
function rootWaterPath() {
  const W = 900;
  const H = 520;
  const cx = 400;
  const cy = 285;
  const out = [title(W, 'ផ្លូវទឹកពីដី ទៅស៊ីឡែមឫស (កាត់ទទឹងឫស)')];
  // Soil particles on the left.
  for (const [x, y, r] of [
    [40, 150, 16],
    [62, 196, 13],
    [36, 240, 18],
    [42, 336, 16],
    [76, 372, 12],
    [104, 130, 11],
    [110, 400, 13],
  ])
    out.push(circle(x, y + 30, r + 4, B.waterL, 'none', 0), circle(x, y + 30, r, '#d6b98c', '#a16207', 1));
  // Epidermis ring + cortex cells.
  out.push(circle(cx, cy, 196, '#f0fdf4', B.leaf, 1.6));
  for (let r = 172; r >= 100; r -= 24) {
    const n = Math.floor((2 * Math.PI * r) / 24);
    for (let i = 0; i < n; i++) {
      const [x, y] = pol(cx, cy, r, (360 / n) * i + (r % 48 ? 6 : 0));
      out.push(circle(+x.toFixed(1), +y.toFixed(1), 10.5, '#ffffff', '#86a98f', 1));
    }
  }
  // Endodermis ring.
  for (let i = 0; i < 30; i++) {
    const a = 12 * i;
    const [x, y] = pol(cx, cy, 80, a);
    out.push(ell(x, y, 8, 5, { fill: '#fde68a', stroke: '#a16207', sw: 1, rot: a + 90 }));
  }
  // Central cylinder with a 4-armed xylem star and phloem between the arms.
  out.push(circle(cx, cy, 70, '#fefce8', C.mute, 1.2));
  for (const a of [0, 90, 180, 270]) {
    for (let k = 0; k < 4; k++) {
      const [x, y] = pol(cx, cy, 12 + k * 13, a);
      out.push(circle(+x.toFixed(1), +y.toFixed(1), 6.5 - k * 0.6, B.waterL, B.water, 1.4));
    }
    const [px, py] = pol(cx, cy, 40, a + 45);
    out.push(circle(+px.toFixed(1), +py.toFixed(1), 9, B.sugarL, B.sugar, 1.2));
  }
  out.push(circle(cx, cy, 8, B.waterL, B.water, 1.4));
  // Root hairs on the left side.
  for (const a of [150, 165, 180, 195, 210]) {
    const [x1, y1] = pol(cx, cy, 196, a);
    const [x2, y2] = pol(cx, cy, 262, a + (a - 180) * 0.2);
    out.push(line(x1, y1, x2, y2, { stroke: B.leaf, sw: 7 }), line(x1, y1, x2, y2, { stroke: '#f0fdf4', sw: 4 }));
  }
  // The water path.
  const P = [
    [58, cy],
    [110, cy],
    [170, cy],
    [230, cy - 5],
    [262, cy + 7],
    [290, cy - 5],
    [318, cy + 3],
    [362, cy],
  ];
  for (let i = 0; i < P.length - 1; i++) out.push(arr(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], B.water, { sw: 2.6 }));
  out.push(t(80, cy + 26, 'ទឹកដី', { size: 13, color: B.water, weight: 700 }));

  const L = 660;
  const [hx, hy] = pol(cx, cy, 229, 213);
  out.push(
    callout(hx, hy, 250, 56, 'រោមឫស (ស្រូបទឹក អូស្មូស)', { color: B.leaf, weight: 700 }),
    callout(cx + 140, cy - 136, L, 104, 'អេពីឌែម'),
    callout(cx + 120, cy - 100, L, 150, 'សំបក (កោសិកាធំៗ)'),
    callout(...pol(cx, cy, 80, -40), L, 196, 'អង់ដូឌែម', { color: '#a16207', weight: 700 }),
    callout(cx + 50, cy - 30, L, 242, 'ស៊ីឡាំងកណ្ដាល'),
    callout(cx + 51, cy, L, 288, 'ស៊ីឡែម (ទឹកឡើងទៅដើម)', { color: B.water, weight: 700 }),
    callout(...pol(cx, cy, 40, 45), L, 334, 'ផ្លូអែម', { color: B.sugar }),
  );
  out.push(t(W / 2, H - 14, 'ផ្លូវ៖ រោមឫស → សំបក → អង់ដូឌែម → ស៊ីឡែម', { size: 15, weight: 700, color: B.water }));
  return svg(W, H, out);
}

// ── Three forces that move water up ────────────────────────────────────────
function waterAscent() {
  const W = 840;
  const H = 580;
  const x = 230;
  const out = [title(W, 'កម្លាំងបីដែលនាំទឹកឡើងក្នុងរុក្ខជាតិ')];
  // Soil.
  out.push(rect(20, 440, 420, 120, { fill: '#f5e6cc', stroke: 'none' }));
  // Roots.
  for (const [dx, dy] of [
    [-70, 90],
    [-30, 110],
    [0, 115],
    [35, 105],
    [80, 80],
  ])
    out.push(path(`M${x},440 Q${x + dx * 0.4},${440 + dy * 0.6} ${x + dx},${440 + dy}`, { stroke: B.stem, sw: 3 }));
  // Stem with a xylem column of water molecules.
  out.push(rect(x - 16, 120, 32, 322, { fill: '#dcfce7', stroke: B.leaf, sw: 2, rx: 6 }));
  out.push(rect(x - 6, 128, 12, 312, { fill: B.waterL, stroke: B.water, sw: 1.4, rx: 4 }));
  for (let y = 138; y < 436; y += 13) out.push(circle(x, y, 4.2, B.water, B.water, 0.5));
  // Leaves with vapour leaving.
  for (const [lx, ly, rot] of [
    [x - 82, 140, -20],
    [x + 82, 150, 20],
    [x - 70, 230, -12],
    [x + 74, 250, 14],
  ]) {
    out.push(ell(lx, ly, 66, 22, { fill: B.leafM, stroke: B.leaf, sw: 1.6, rot }));
    out.push(line(lx + (lx < x ? 60 : -60), ly + (rot < 0 ? 18 : -10) * 0, x, ly + 4, { stroke: B.leaf, sw: 2 }));
  }
  for (const [ax, ay, bx, by] of [
    [x - 120, 112, x - 150, 72],
    [x + 128, 120, x + 160, 80],
    [x - 100, 206, x - 140, 176],
  ])
    out.push(arr(ax, ay, bx, by, '#0891b2', { sw: 2, dash: '5 4' }));
  out.push(t(x - 150, 64, 'ចំហាយទឹក', { size: 12, color: '#0891b2', weight: 700 }));
  // Big flow arrow beside the stem.
  out.push(block(x + 40, 420, x + 40, 160, 14, '#bfdbfe', { stroke: B.water }));
  // Force cards.
  const card = (y, h, n, head, lines, col, fill) => {
    const o = [rect(470, y, 340, h, { fill, stroke: col, sw: 1.6, rx: 10 }), t(486, y + 28, `${n} ${head}`, { size: 15, weight: 700, color: col, anchor: 'start' })];
    lines.forEach((s, i) => o.push(t(486, y + 54 + i * 22, s, { size: 13, anchor: 'start' })));
    return o;
  };
  out.push(
    card(70, 110, '②', 'ការទាញនៃវិភាយចំហាយទឹក', ['ទឹកហួតចេញពីស្លឹកតាមស្តូម៉ាត', 'កោសិកាស្លឹកទាញទឹកពីស៊ីឡែម'], '#0891b2', '#ecfeff'),
    card(230, 110, '③', 'ជួរទឹកមិនដាច់', ['ម៉ូលេគុលទឹកស្អិតជាប់គ្នា', 'និងទាក់ទាញនឹងភ្នាសបំពង់ស៊ីឡែម'], B.water, B.waterL),
    card(400, 110, '①', 'សម្ពាធឫស', ['ឫសរុញទឹកឡើងពីក្រោម', '(ត្រូវការថាមពលពីដង្ហើមកោសិកា)'], B.stem, '#fef3c7'),
  );
  out.push(line(300, 125, 470, 125, { stroke: G.grid, sw: 1.2, dash: '4 4' }), line(250, 285, 470, 285, { stroke: G.grid, sw: 1.2, dash: '4 4' }), line(250, 470, 470, 455, { stroke: G.grid, sw: 1.2, dash: '4 4' }));
  return svg(W, H, out);
}

// ── Guard cells: open vs closed ────────────────────────────────────────────
function stomata() {
  const W = 840;
  const H = 420;
  const out = [title(W, 'ស្តូម៉ាតបើក និងស្តូម៉ាតបិទ')];
  const panel = (cx, open) => {
    const cy = 200;
    const o = [rect(cx - 190, 60, 380, 290, { fill: '#f8fafc', stroke: G.grid, rx: 12 })];
    // Surrounding epidermal cells.
    for (const [dx, dy, rx, ry] of [
      [-130, -70, 52, 50],
      [-140, 60, 48, 56],
      [130, -64, 52, 52],
      [136, 66, 50, 52],
    ])
      o.push(ell(cx + dx, cy + dy, rx, ry, { fill: '#ffffff', stroke: B.wall, sw: 1.2 }));
    const bulge = open ? 30 : 4;
    for (const s of [-1, 1]) {
      const ix = cx + s * 4;
      const outer = `M${ix},${cy - 84} Q${cx + s * 82},${cy} ${ix},${cy + 84}`;
      const inner = `Q${ix + s * bulge},${cy} ${ix},${cy - 84}`;
      o.push(path(`${outer} ${inner} Z`, { fill: open ? '#bbf7d0' : '#dcfce7', stroke: B.leaf, sw: 1.6 }));
      o.push(path(`M${ix},${cy + 84} ${inner}`, { stroke: B.leaf, sw: 5 }));
      for (const k of [-40, -10, 20, 48]) o.push(ell(cx + s * (open ? 40 : 30), cy + k, 4, 6, { fill: B.leaf, stroke: 'none' }));
      // K+ and water arrows.
      const ax = cx + s * 150;
      const bx = cx + s * 70;
      if (open) {
        o.push(arr(ax, cy - 20, bx, cy - 20, '#7c3aed', { sw: 2.2 }), t((ax + bx) / 2, cy - 30, 'K⁺', { size: 14, weight: 700, color: '#7c3aed' }));
        o.push(arr(ax, cy + 30, bx, cy + 30, B.water, { sw: 2.2 }), t((ax + bx) / 2, cy + 22, 'H₂O', { size: 13, weight: 700, color: B.water }));
      } else {
        o.push(arr(bx, cy - 20, ax, cy - 20, '#7c3aed', { sw: 2.2 }), t((ax + bx) / 2, cy - 30, 'K⁺', { size: 14, weight: 700, color: '#7c3aed' }));
        o.push(arr(bx, cy + 30, ax, cy + 30, B.water, { sw: 2.2 }), t((ax + bx) / 2, cy + 22, 'H₂O', { size: 13, weight: 700, color: B.water }));
      }
    }
    o.push(
      t(cx, 376, open ? 'ក. ស្តូម៉ាតបើក' : 'ខ. ស្តូម៉ាតបិទ', { size: 16, weight: 700 }),
      t(cx, 400, open ? 'K⁺ និងទឹកចូល → កោសិកាល្បាតពោង កោង' : 'K⁺ និងទឹកចេញ → កោសិកាល្បាតស្រពោន ត្រង់', { size: 13, color: C.mute }),
    );
    return o;
  };
  out.push(panel(215, true), panel(625, false));
  out.push(callout(215 + 6, 200, 300, 80, 'អូស្យូល (រន្ធ)', { size: 12 }), callout(215 - 36, 170, 110, 80, 'កោសិកាល្បាត', { size: 12, color: B.leaf }));
  return svg(W, H, out);
}

// ── Pressure-flow ──────────────────────────────────────────────────────────
function pressureFlow() {
  const W = 840;
  const H = 540;
  const out = [title(W, 'ទ្រឹស្ដីហូរសម្ពាធក្នុងផ្លូអែម')];
  const xX = 200;
  const xP = 330;
  // Source and sink cells.
  out.push(rect(470, 70, 250, 110, { fill: B.leafL, stroke: B.leaf, sw: 1.8, rx: 14 }), t(595, 100, 'ប្រភព (កោសិកាស្លឹក)', { size: 15, weight: 700, color: B.leaf }), t(595, 126, 'រស្មីសំយោគផលិតស្ករ', { size: 13 }));
  for (let i = 0; i < 9; i++) out.push(circle(500 + (i % 5) * 40 + (i > 4 ? 20 : 0), 150 + (i > 4 ? 14 : 0), 5, '#fdba74', B.sugar, 1));
  out.push(rect(470, 380, 250, 110, { fill: '#fef3c7', stroke: B.stem, sw: 1.8, rx: 14 }), t(595, 410, 'កន្លែងប្រើ/ស្តុក (ឫស ផ្លែ)', { size: 15, weight: 700, color: B.stem }), t(595, 436, 'ស្ករ → ថាមពល ឬអាមីដុង', { size: 13 }));
  // Xylem and phloem tubes.
  out.push(rect(xX - 18, 80, 36, 410, { fill: B.waterL, stroke: B.water, sw: 1.8, rx: 8 }), rect(xP - 18, 80, 36, 410, { fill: '#fff7ed', stroke: B.sugar, sw: 1.8, rx: 8 }));
  for (let i = 0; i < 26; i++) {
    const y = 96 + i * 15;
    const n = Math.max(1, Math.round(4 - i / 8));
    for (let k = 0; k < n; k++) out.push(circle(xP - 10 + k * 7, y + (k % 2) * 4, 3, '#fdba74', B.sugar, 0.8));
  }
  out.push(t(xX, 72, 'ស៊ីឡែម', { size: 14, weight: 700, color: B.water }), t(xP, 72, 'ផ្លូអែម', { size: 14, weight: 700, color: B.sugar }));
  // Flows.
  out.push(arr(468, 150, xP + 22, 150, B.sugar, { sw: 2.6 }), t(410, 140, 'ស្ករចូល (សកម្ម)', { size: 12, color: B.sugar, weight: 700 }));
  out.push(arr(xX + 20, 120, xP - 20, 120, B.water, { sw: 2.4 }), t((xX + xP) / 2, 112, 'ទឹកចូល', { size: 12, color: B.water, weight: 700 }));
  out.push(block(xP + 34, 200, xP + 34, 360, 12, '#fed7aa', { stroke: B.sugar }));
  out.push(t(xP + 66, 290, 'រុក្ខរសហូរ', { size: 13, weight: 700, color: B.sugar, anchor: 'start' }));
  out.push(arr(xP + 22, 430, 468, 430, B.sugar, { sw: 2.6 }));
  out.push(arr(xP - 20, 460, xX + 20, 460, B.water, { sw: 2.4 }), t((xX + xP) / 2, 452, 'ទឹកចេញ', { size: 12, color: B.water, weight: 700 }));
  out.push(block(xX - 34, 360, xX - 34, 200, 12, '#bfdbfe', { stroke: B.water }), t(xX - 56, 290, 'ទឹកឡើង', { size: 13, weight: 700, color: B.water, anchor: 'end' }));
  // Pressure notes.
  out.push(t((xX + xP) / 2, 205, 'សម្ពាធខ្ពស់', { size: 13, weight: 700, color: G.red }), t((xX + xP) / 2, 372, 'សម្ពាធទាប', { size: 13, weight: 700, color: '#2563eb' }));
  out.push(arr((xX + xP) / 2, 214, (xX + xP) / 2, 352, C.mute, { sw: 1.4, dash: '4 4' }));
  out.push(t(W / 2, H - 14, 'ស្ករ ផ្លាស់ទីពីប្រភព (សម្ពាធខ្ពស់) ទៅកន្លែងប្រើ (សម្ពាធទាប)', { size: 14, weight: 700 }));
  return svg(W, H, out);
}

// ── Root-tip zones ─────────────────────────────────────────────────────────
function rootTip() {
  const W = 760;
  const H = 580;
  const x0 = 320;
  const w = 100;
  const out = [title(W, 'តំបន់ទាំងបីនៃចុងឫស')];
  // Cells: zone 3 (60–250), zone 2 (250–400), zone 1 (400–460).
  const rows = [];
  let y = 60;
  while (y < 250) rows.push([y, 38, 'z3']), (y += 38);
  y = 250;
  let h = 36;
  while (y < 400) rows.push([y, h, 'z2']), (y += h), (h = Math.max(12, h - 6));
  y = 400;
  while (y < 462) rows.push([y, 10, 'z1']), (y += 10);
  for (const [ry, rh, z] of rows) {
    for (let k = 0; k < 5; k++) {
      const fill = z === 'z1' ? '#ede9fe' : z === 'z2' ? '#dcfce7' : '#f0fdf4';
      const st = z === 'z1' ? B.nucleus : B.leaf;
      out.push(rect(x0 + k * 20, ry, 20, rh, { fill, stroke: st, sw: 0.8 }));
      if (z === 'z1') out.push(circle(x0 + k * 20 + 10, ry + 5, 2, B.nucleus, B.nucleus, 0.3));
    }
  }
  // Xylem strand in zone 3.
  out.push(rect(x0 + 44, 60, 12, 190, { fill: B.waterL, stroke: B.water, sw: 1.2 }));
  // Root cap.
  out.push(path(`M${x0 - 6},${458} Q${x0 - 6},${540} ${x0 + w / 2},${548} Q${x0 + w + 6},${540} ${x0 + w + 6},${458} Z`, { fill: '#fde68a', stroke: '#a16207', sw: 1.6 }));
  // Root hairs in zone 3.
  for (let yy = 80; yy < 240; yy += 22) {
    out.push(path(`M${x0},${yy} Q${x0 - 30},${yy + 4} ${x0 - 62},${yy - 8}`, { stroke: B.leaf, sw: 2 }));
    out.push(path(`M${x0 + w},${yy + 10} Q${x0 + w + 30},${yy + 14} ${x0 + w + 62},${yy + 2}`, { stroke: B.leaf, sw: 2 }));
  }
  // Zone brackets.
  const br = (y1, y2, n, s, col) => [
    line(x0 + w + 92, y1 + 4, x0 + w + 92, y2 - 4, { stroke: col, sw: 2.4 }),
    line(x0 + w + 86, y1 + 4, x0 + w + 98, y1 + 4, { stroke: col, sw: 2.4 }),
    line(x0 + w + 86, y2 - 4, x0 + w + 98, y2 - 4, { stroke: col, sw: 2.4 }),
    t(x0 + w + 110, (y1 + y2) / 2 - 4, n, { size: 15, weight: 700, color: col, anchor: 'start' }),
    t(x0 + w + 110, (y1 + y2) / 2 + 18, s, { size: 13, anchor: 'start' }),
  ];
  out.push(
    br(60, 250, '③ តំបន់បំលែងឯកទេស', 'រោមឫស ស៊ីឡែម ផ្លូអែម', B.leaf),
    br(250, 400, '② តំបន់លូតវែង', 'កោសិកាស្រូបទឹក លូតវែង', '#15803d'),
    br(400, 462, '① តំបន់ចំណែកកោសិកា', 'មេជាលិកា (មីតូសច្រើន)', B.nucleus),
  );
  out.push(
    callout(x0 + 50, 520, 150, 520, 'ស្រោមឫស (ការពារ)', { color: '#a16207', weight: 700 }),
    callout(x0 - 30, 125, 150, 110, 'រោមឫស', { color: B.leaf, weight: 700 }),
    callout(x0 + 50, 180, 150, 210, 'ស៊ីឡែមកំពុងកើត', { color: B.water }),
  );
  return svg(W, H, out);
}

// ── Secondary growth in a woody stem ───────────────────────────────────────
function secondaryGrowth() {
  const W = 840;
  const H = 480;
  const cx = 250;
  const cy = 258;
  const out = [title(W, 'កាត់ទទឹងដើមឈើ៖ ការលូតលាស់ផ្នែកទទឹង')];
  out.push(circle(cx, cy, 200, '#a16207', '#78350f', 2)); // cork / bark
  out.push(circle(cx, cy, 186, '#d6b98c', '#92400e', 1)); // cork cambium + cortex
  out.push(circle(cx, cy, 176, '#fed7aa', B.sugar, 1.2)); // phloem II
  out.push(circle(cx, cy, 160, '#bbf7d0', B.leaf, 2.4)); // cambium
  const rings = [154, 128, 104, 82, 62, 44];
  rings.forEach((r, i) => {
    out.push(circle(cx, cy, r, i < 2 ? '#fef9c3' : '#fde68a', '#a16207', 1));
    out.push(circle(cx, cy, r - 5, i < 2 ? '#fefce8' : '#fef3c7', 'none', 0));
  });
  out.push(circle(cx, cy, 22, '#f5f5f4', C.mute, 1)); // pith
  for (let a = 0; a < 360; a += 30) {
    const [x1, y1] = pol(cx, cy, 24, a);
    const [x2, y2] = pol(cx, cy, 174, a);
    out.push(line(x1, y1, x2, y2, { stroke: '#d6d3d1', sw: 1 }));
  }
  const L = 560;
  out.push(
    callout(...pol(cx, cy, 193, -40), L, 70, 'ល្បែស (សំបក)', { color: '#78350f', weight: 700 }),
    callout(...pol(cx, cy, 186, -32), L, 112, 'ស្រទាប់មេក្រៅ'),
    callout(...pol(cx, cy, 168, -22), L, 154, 'ផ្លូអែមទី២', { color: B.sugar, weight: 700 }),
    callout(...pol(cx, cy, 160, -12), L, 196, 'ស្រទាប់មេក្នុង', { color: B.leaf, weight: 700 }),
    callout(...pol(cx, cy, 141, -2), L, 242, 'ឈើស្រាយ (ស៊ីឡែមទី២ ថ្មី នៅដឹកទឹក)', { color: '#a16207' }),
    callout(...pol(cx, cy, 72, 10), L, 288, 'ឈើខ្លឹម (ស៊ីឡែមចាស់ លែងដឹកទឹក)', { color: '#92400e' }),
    callout(cx + 8, cy + 4, L, 334, 'បណ្ដូល'),
  );
  out.push(
    rect(L - 10, 370, 270, 84, { fill: '#ffffff', stroke: G.grid, rx: 10 }),
    t(L + 2, 396, 'ស្រទាប់មេក្នុង៖ ស៊ីឡែមទី២ → ខាងក្នុង', { size: 13, anchor: 'start', color: '#a16207' }),
    t(L + 2, 420, 'ស្រទាប់មេក្នុង៖ ផ្លូអែមទី២ → ខាងក្រៅ', { size: 13, anchor: 'start', color: B.sugar }),
    t(L + 2, 444, 'ស្រទាប់វង់មួយ ≈ មួយឆ្នាំ (រូបនេះ៖ ៦ វង់)', { size: 13, anchor: 'start' }),
  );
  return svg(W, H, out);
}

// ── Coleoptile experiments ─────────────────────────────────────────────────
function coleoptileExperiments() {
  const W = 900;
  const H = 400;
  const base = 300;
  const out = [title(W, 'ពិសោធន៍លើកូលេអុបទីល')];
  const xs = [75, 225, 375, 525, 675, 825];
  const soil = (x) => [ell(x, base + 6, 40, 9, { fill: '#d6b98c', stroke: '#a16207', sw: 1 })];
  const caps = [
    ['① ពន្លឺពីម្ខាង', 'កោងទៅរកពន្លឺ'],
    ['② កាត់កំពូល', 'មិនលូត មិនកោង'],
    ['③ មួកស្រអាប់', 'លូត តែមិនកោង'],
    ['④ ចាហួយចន្លោះកំពូល', 'លូតធម្មតា'],
    ['⑤ បន្ទះមីកា', 'មិនលូត'],
    ['⑥ ចាហួយម្ខាង (ងងឹត)', 'កោងចេញពីចាហួយ'],
  ];
  // ① bends to light.
  out.push(soil(xs[0]), lightRays(xs[0] - 70, 104, 3, 26), coleoptile(xs[0], base, 160, -20));
  // ② tip removed.
  out.push(soil(xs[1]), lightRays(xs[1] - 70, 104, 3, 26), coleoptile(xs[1], base, 96, 0, { cut: true }));
  out.push(path(`M${xs[1] + 30},${120} q10,-26 20,0 z`, { fill: '#bbf7d0', stroke: B.leaf, sw: 1.6 }), t(xs[1] + 40, 104, 'កំពូលកាត់ចោល', { size: 11, color: C.mute }));
  // ③ opaque cap.
  out.push(soil(xs[2]), lightRays(xs[2] - 70, 104, 3, 26), coleoptile(xs[2], base, 160, 0));
  out.push(path(`M${xs[2] - 13},${base - 150} Q${xs[2]},${base - 186} ${xs[2] + 13},${base - 150} Z`, { fill: '#1f2937', stroke: '#1f2937', sw: 1 }));
  // ④ gelatin block between tip and stump.
  out.push(soil(xs[3]), coleoptile(xs[3], base, 120, 0, { cut: true }), rect(xs[3] - 14, base - 132, 28, 12, { fill: '#fde68a', stroke: '#a16207', sw: 1.2 }), coleoptile(xs[3], base - 132, 34, 0));
  // ⑤ mica.
  out.push(soil(xs[4]), coleoptile(xs[4], base, 92, 0, { cut: true }), rect(xs[4] - 16, base - 98, 32, 5, { fill: '#94a3b8', stroke: '#475569', sw: 1 }), coleoptile(xs[4], base - 98, 34, 0));
  // ⑥ agar block on one side, dark.
  out.push(soil(xs[5]), coleoptile(xs[5], base, 130, -26, { cut: true }), rect(xs[5] - 28, base - 142, 20, 12, { fill: '#fde68a', stroke: '#a16207', sw: 1.2, rx: 2 }));
  out.push(t(xs[5] - 6, base - 152, 'ចាហួយមានអុកស៊ីន', { size: 11, color: '#a16207' }));
  caps.forEach(([a, b], i) => out.push(t(xs[i], base + 40, a, { size: 13, weight: 700 }), t(xs[i], base + 62, b, { size: 12, color: C.mute })));
  for (const x of [150, 300, 450, 600, 750]) out.push(line(x, 60, x, H - 20, { stroke: G.grid, sw: 1 }));
  return svg(W, H, out);
}

// ── Phototropism: auxin moves to the shaded side ───────────────────────────
function phototropism() {
  const W = 880;
  const H = 440;
  const out = [title(W, 'រស្មីទំនោរទិស៖ អុកស៊ីនផ្លាស់ទីទៅខាងងងឹត')];
  // Panel A: straight coleoptile in section with auxin dots.
  const x = 230;
  const top = 90;
  const bot = 360;
  out.push(path(`M${x - 40},${bot} L${x - 40},${top + 40} Q${x},${top - 20} ${x + 40},${top + 40} L${x + 40},${bot} Z`, { fill: '#f0fdf4', stroke: B.leaf, sw: 2 }));
  out.push(line(x, top + 22, x, bot, { stroke: G.grid, sw: 1, dash: '4 4' }));
  for (let y = top + 80; y < bot - 10; y += 26) {
    out.push(circle(x - 22, y, 3.5, '#fb923c', B.sugar, 0.8));
    for (const dx of [12, 24, 32]) out.push(circle(x + dx, y + (dx % 24) - 6, 3.5, '#fb923c', B.sugar, 0.8));
  }
  out.push(carr(x - 16, top + 40, x, top + 10, x + 18, top + 44, B.sugar, { sw: 2.4 }));
  out.push(lightRays(x - 160, 170, 4, 60));
  out.push(
    t(x - 60, bot + 30, 'ខាងពន្លឺ៖ អុកស៊ីនតិច លូតតិច', { size: 13, anchor: 'end' }),
    t(x + 60, bot + 30, 'ខាងងងឹត៖ អុកស៊ីនច្រើន លូតច្រើន', { size: 13, anchor: 'start', weight: 700, color: B.sugar }),
    callout(x + 6, top + 30, x + 90, top + 10, 'កំពូល (ផលិតអុកស៊ីន)', { size: 12 }),
    t(x, 60, 'ក. ពេលទទួលពន្លឺពីម្ខាង', { size: 15, weight: 700 }),
  );
  // Panel B: result.
  const x2 = 720;
  out.push(path(`M${x2},${bot} Q${x2},${bot - 160} ${x2 - 80},${top + 20}`, { stroke: B.leaf, sw: 44 }), path(`M${x2},${bot} Q${x2},${bot - 160} ${x2 - 80},${top + 20}`, { stroke: '#f0fdf4', sw: 38 }));
  out.push(lightRays(x2 - 200, 150, 4, 50));
  out.push(t(x2 - 20, 60, 'ខ. លទ្ធផល៖ កោងទៅរកពន្លឺ', { size: 15, weight: 700 }), t(x2, bot + 30, 'តំបន់លូតលាស់កោង', { size: 13 }));
  out.push(line(490, 70, 490, H - 30, { stroke: G.grid, sw: 1 }));
  return svg(W, H, out);
}

export const FIGS2 = {
  'bio-c2-root-water-path': rootWaterPath,
  'bio-c2-water-ascent': waterAscent,
  'bio-c2-stomata': stomata,
  'bio-c2-pressure-flow': pressureFlow,
  'bio-c2-root-tip': rootTip,
  'bio-c2-secondary-growth': secondaryGrowth,
  'bio-c2-coleoptile-experiments': coleoptileExperiments,
  'bio-c2-phototropism': phototropism,
};
