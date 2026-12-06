// Drawing kit for the Grade 12 ICT lesson figures: the English kit (boxes, panels, hubs,
// flows, pills, stick figures on top of the Geography/Chemistry primitives) plus what the
// ICT lessons need — career staircases, flowchart shapes, simple device icons (computer,
// laptop, phone, server, printer, router, cell tower, cloud) and browser windows.
import { C, G, P, t, rect, line, path, poly, circle, arr, carr, box, estW } from '../english-grade-12/lib.mjs';

export * from '../english-grade-12/lib.mjs';

/** Split a string on spaces into lines no wider than maxW at the given size. */
export function wrap(s, maxW, size = 13) {
  const words = String(s).split(' ');
  const out = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && estW(next, size) > maxW) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * Rising staircase of boxes from bottom-left to top-right, joined by arrows.
 * steps: [{ lines, pal }]. y is the baseline of the lowest step's bottom edge.
 */
export function stairs(x, y, w, steps, o = {}) {
  const n = steps.length;
  const gap = o.gap ?? 22;
  const bw = (w - gap * (n - 1)) / n;
  const bh = o.bh ?? 78;
  const rise = o.rise ?? 48;
  const out = [];
  steps.forEach((s, i) => {
    const bx = x + i * (bw + gap);
    const by = y - bh - i * rise;
    // the "step" block under each box
    out.push(rect(bx, by + bh, bw, i * rise + 0.01, { fill: '#f1f5f9', stroke: 'none' }));
    out.push(box(bx, by, bw, bh, s.lines, { pal: s.pal ?? P.slate, size: s.size ?? o.size ?? 12.5, headSize: o.headSize ?? 14, headColor: (s.pal ?? P.slate)[0] }));
    if (i < n - 1) {
      const nx = x + (i + 1) * (bw + gap);
      const ny = y - bh - (i + 1) * rise;
      out.push(carr(bx + bw * 0.7, by - 4, bx + bw + gap / 2, ny - 16, nx + bw * 0.3, ny - 4, C.mute, { sw: 2 }));
    }
  });
  out.push(line(x - 6, y, x + w + 6, y, { stroke: C.glass, sw: 1.5 }));
  return out;
}

// ---------------------------------------------------------------------------
// Flowchart shapes (centred at cx, cy).

function centred(cx, cy, linesArr, size, o = {}) {
  const ls = [].concat(linesArr);
  const lh = size * 1.35;
  return ls.map((s, i) => t(cx, cy - ((ls.length - 1) * lh) / 2 + size * 0.36 + i * lh, s, { size, weight: o.bold && i === 0 ? 700 : 400, color: o.color ?? C.ink }));
}

/** Start/end terminator (rounded oval). */
export function fcTerm(cx, cy, w, h, s, pal = P.green, o = {}) {
  return [rect(cx - w / 2, cy - h / 2, w, h, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: h / 2 }), centred(cx, cy, s, o.size ?? 13.5, { bold: true })];
}
/** Process rectangle. */
export function fcProc(cx, cy, w, h, s, pal = P.blue, o = {}) {
  return [rect(cx - w / 2, cy - h / 2, w, h, { fill: pal[1], stroke: pal[0], sw: 1.8, rx: 3 }), centred(cx, cy, s, o.size ?? 13)];
}
/** Decision diamond. */
export function fcDec(cx, cy, w, h, s, pal = P.orange, o = {}) {
  return [poly([[cx, cy - h / 2], [cx + w / 2, cy], [cx, cy + h / 2], [cx - w / 2, cy]], { fill: pal[1], stroke: pal[0], sw: 1.8 }), centred(cx, cy, s, o.size ?? 12.5, { bold: true })];
}
/** Input/output parallelogram. */
export function fcIO(cx, cy, w, h, s, pal = P.violet, o = {}) {
  const k = o.slant ?? 14;
  return [poly([[cx - w / 2 + k, cy - h / 2], [cx + w / 2 + k, cy - h / 2], [cx + w / 2 - k, cy + h / 2], [cx - w / 2 - k, cy + h / 2]], { fill: pal[1], stroke: pal[0], sw: 1.8 }), centred(cx, cy, s, o.size ?? 13)];
}
/** Elbow connector through points with an arrow at the end. */
export function elbow(pts, color = C.mute, o = {}) {
  const out = [];
  for (let i = 0; i < pts.length - 2; i++) out.push(line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], { stroke: color, sw: o.sw ?? 2 }));
  const [a, b] = pts.slice(-2);
  out.push(arr(a[0], a[1], b[0], b[1], color, { sw: o.sw ?? 2 }));
  return out;
}

// ---------------------------------------------------------------------------
// Device icons (centred at cx, cy; s = scale).

export function monitor(cx, cy, s = 1, color = C.line, screen = C.blueL) {
  return [
    rect(cx - 22 * s, cy - 17 * s, 44 * s, 29 * s, { fill: screen, stroke: color, sw: 1.8, rx: 3 }),
    line(cx, cy + 12 * s, cx, cy + 18 * s, { stroke: color, sw: 2.2 }),
    line(cx - 10 * s, cy + 19 * s, cx + 10 * s, cy + 19 * s, { stroke: color, sw: 2.4 }),
  ];
}
export function laptop(cx, cy, s = 1, color = C.line, screen = C.blueL) {
  return [
    rect(cx - 18 * s, cy - 15 * s, 36 * s, 24 * s, { fill: screen, stroke: color, sw: 1.8, rx: 2 }),
    path(`M${cx - 25 * s},${cy + 9 * s} L${cx + 25 * s},${cy + 9 * s} L${cx + 21 * s},${cy + 15 * s} L${cx - 21 * s},${cy + 15 * s} Z`, { fill: '#e2e8f0', stroke: color, sw: 1.6 }),
  ];
}
export function phone(cx, cy, s = 1, color = C.line, screen = C.blueL) {
  return [
    rect(cx - 11 * s, cy - 20 * s, 22 * s, 40 * s, { fill: '#ffffff', stroke: color, sw: 1.8, rx: 4 * s }),
    rect(cx - 8 * s, cy - 15 * s, 16 * s, 28 * s, { fill: screen, stroke: 'none' }),
    circle(cx, cy + 16.5 * s, 1.6 * s, color, color, 0.5),
  ];
}
export function server(cx, cy, s = 1, color = C.line, fill = '#f1f5f9') {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const y = cy - 21 * s + i * 14 * s;
    out.push(rect(cx - 18 * s, y, 36 * s, 12 * s, { fill, stroke: color, sw: 1.6, rx: 2 }));
    out.push(circle(cx - 12 * s, y + 6 * s, 1.8 * s, G.green, 'none', 0));
    out.push(line(cx - 4 * s, y + 6 * s, cx + 12 * s, y + 6 * s, { stroke: C.glass, sw: 1.6 }));
  }
  return out;
}
export function printer(cx, cy, s = 1, color = C.line) {
  return [
    rect(cx - 12 * s, cy - 18 * s, 24 * s, 10 * s, { fill: '#ffffff', stroke: color, sw: 1.5 }),
    rect(cx - 20 * s, cy - 8 * s, 40 * s, 18 * s, { fill: '#e2e8f0', stroke: color, sw: 1.8, rx: 3 }),
    rect(cx - 12 * s, cy + 4 * s, 24 * s, 12 * s, { fill: '#ffffff', stroke: color, sw: 1.5 }),
    circle(cx + 14 * s, cy - 2 * s, 1.8 * s, G.green, 'none', 0),
  ];
}
export function wifiArcs(cx, cy, s = 1, color = C.blue) {
  return [1, 2, 3].map((k) => path(`M${cx - 6 * k * s},${cy - 6 * k * s} A${8.5 * k * s},${8.5 * k * s} 0 0 1 ${cx + 6 * k * s},${cy - 6 * k * s}`, { stroke: color, sw: 2.2 })).concat([circle(cx, cy, 2.4 * s, color, color, 0)]);
}
export function router(cx, cy, s = 1, color = C.line) {
  return [
    line(cx - 12 * s, cy - 6 * s, cx - 16 * s, cy - 22 * s, { stroke: color, sw: 2 }),
    line(cx + 12 * s, cy - 6 * s, cx + 16 * s, cy - 22 * s, { stroke: color, sw: 2 }),
    rect(cx - 22 * s, cy - 6 * s, 44 * s, 14 * s, { fill: '#e2e8f0', stroke: color, sw: 1.8, rx: 4 }),
    [0, 1, 2].map((i) => circle(cx - 10 * s + i * 8 * s, cy + 1 * s, 1.8 * s, G.green, 'none', 0)),
  ];
}
export function cellTower(cx, cy, s = 1, color = C.line) {
  return [
    path(`M${cx - 14 * s},${cy + 24 * s} L${cx},${cy - 18 * s} L${cx + 14 * s},${cy + 24 * s} M${cx - 9 * s},${cy + 9 * s} L${cx + 9 * s},${cy + 9 * s} M${cx - 5 * s},${cy - 4 * s} L${cx + 5 * s},${cy - 4 * s}`, { stroke: color, sw: 2 }),
    circle(cx, cy - 20 * s, 3 * s, G.red, G.red, 0),
    path(`M${cx - 10 * s},${cy - 30 * s} Q${cx - 16 * s},${cy - 20 * s} ${cx - 10 * s},${cy - 10 * s} M${cx + 10 * s},${cy - 30 * s} Q${cx + 16 * s},${cy - 20 * s} ${cx + 10 * s},${cy - 10 * s}`, { stroke: G.red, sw: 1.8 }),
  ];
}
export function cloud(cx, cy, s = 1, fill = C.blueL, stroke = C.blue) {
  return path(
    `M${cx - 30 * s},${cy + 14 * s} Q${cx - 44 * s},${cy + 14 * s} ${cx - 42 * s},${cy} Q${cx - 40 * s},${cy - 12 * s} ${cx - 26 * s},${cy - 10 * s} Q${cx - 22 * s},${cy - 28 * s} ${cx - 2 * s},${cy - 24 * s} Q${cx + 12 * s},${cy - 34 * s} ${cx + 24 * s},${cy - 18 * s} Q${cx + 42 * s},${cy - 18 * s} ${cx + 42 * s},${cy} Q${cx + 44 * s},${cy + 14 * s} ${cx + 30 * s},${cy + 14 * s} Z`,
    { fill, stroke, sw: 1.8 },
  );
}

/** Browser window frame; content area starts at y + 30. */
export function browser(x, y, w, h, o = {}) {
  const color = o.color ?? C.glass;
  return [
    rect(x, y, w, h, { fill: o.fill ?? '#ffffff', stroke: color, sw: 1.6, rx: 8 }),
    path(`M${x + 1},${y + 24} L${x + 1},${y + 8} Q${x + 1},${y + 1} ${x + 8},${y + 1} L${x + w - 8},${y + 1} Q${x + w - 1},${y + 1} ${x + w - 1},${y + 8} L${x + w - 1},${y + 24} Z`, { fill: '#e2e8f0', stroke: 'none' }),
    line(x, y + 24, x + w, y + 24, { stroke: color, sw: 1 }),
    [G.red, G.gold, G.green].map((c, i) => circle(x + 12 + i * 11, y + 12, 3.6, c, 'none', 0)),
    o.url ? [rect(x + 50, y + 5, w - 62, 14, { fill: '#ffffff', stroke: 'none', rx: 7 }), t(x + 58, y + 16, o.url, { size: 10, color: C.mute, anchor: 'start' })] : '',
  ];
}

/** Grid of equal cards: items [{ head, lines, pal }], cols columns, from (x, y). */
export function cardGrid(x, y, w, items, o = {}) {
  const cols = o.cols ?? 3;
  const gap = o.gap ?? 14;
  const ch = o.h ?? 92;
  const cw = (w - gap * (cols - 1)) / cols;
  const out = [];
  items.forEach((it, i) => {
    const cx = x + (i % cols) * (cw + gap);
    const cy = y + Math.floor(i / cols) * (ch + gap);
    const [stroke, fill] = it.pal ?? P.slate;
    out.push(rect(cx, cy, cw, ch, { fill: '#ffffff', stroke, sw: 1.6, rx: 10 }));
    out.push(path(`M${cx + 1},${cy + 32} L${cx + 1},${cy + 10} Q${cx + 1},${cy + 1} ${cx + 10},${cy + 1} L${cx + cw - 10},${cy + 1} Q${cx + cw - 1},${cy + 1} ${cx + cw - 1},${cy + 10} L${cx + cw - 1},${cy + 32} Z`, { fill, stroke: 'none' }));
    out.push(t(cx + cw / 2, cy + 22, it.head, { size: o.headSize ?? 14.5, weight: 700, color: stroke }));
    const ls = it.lines ?? [];
    ls.forEach((s, j) => out.push(t(cx + cw / 2, cy + 52 + j * (o.lh ?? 18), s, { size: o.size ?? 12.5 })));
  });
  const rows = Math.ceil(items.length / cols);
  return { body: out, y: y + rows * ch + (rows - 1) * gap };
}
