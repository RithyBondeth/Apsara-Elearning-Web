// Drawing kit for the Grade 12 English lesson figures: the Geography kit (chemistry
// primitives, map helpers, charts, icons) plus the layouts the English lessons reuse —
// grammar timelines, do/don't panels, before→after rows, scales, hubs, flows and
// letter pages. Labels are mostly English (what the student practises) with short
// Khmer glosses, drawn in the system Khmer font stack.
import { C, H, G, svg, t, tl, rect, line, path, poly, circle, arr, carr, card, estW } from '../geography-grade-12/lib.mjs';

export * from '../geography-grade-12/lib.mjs';

/** Standard figure width. */
export const W = 760;

/** Soft palette pairs [stroke, fill] used across the English figures. */
export const P = {
  blue: [C.blue, C.blueL],
  green: [G.green, G.greenL],
  red: [G.red, G.redL],
  orange: [G.orange, G.orangeL],
  violet: [C.violet, C.violetL],
  teal: [G.teal, G.tealL],
  gold: [G.gold, G.goldL],
  pink: [G.pink, G.pinkL],
  slate: [G.slate, G.slateL],
  cyan: [C.cyan, C.cyanL],
  brown: [G.brown, G.brownL],
};

/** Figure title (+ optional Khmer subtitle). Returns elements; content starts ~y=66 (or 84 with sub). */
export function head(w, title, sub) {
  return [t(w / 2, 32, title, { size: 19, weight: 700 }), sub ? t(w / 2, 56, sub, { size: 14, color: C.mute }) : ''];
}

/** Small note line at the bottom. */
export function note(w, y, s, o = {}) {
  return t(w / 2, y, s, { size: o.size ?? 12.5, color: o.color ?? C.mute, italic: o.italic ?? true });
}

/** Rounded box with centred lines (first line bold if `bold`). */
export function box(x, y, w, h, linesArr, o = {}) {
  const [stroke, fill] = o.pal ?? P.slate;
  const size = o.size ?? 14;
  const lh = o.lh ?? size * 1.4;
  const arrL = Array.isArray(linesArr) ? linesArr : [linesArr];
  const top = y + h / 2 - ((arrL.length - 1) * lh) / 2 + size * 0.36;
  const anchor = o.anchor ?? 'middle';
  const tx = anchor === 'start' ? x + (o.padX ?? 12) : x + w / 2;
  return [
    rect(x, y, w, h, { fill: o.fill ?? fill, stroke: o.stroke ?? stroke, sw: o.sw ?? 1.6, rx: o.rx ?? 10, dash: o.dash }),
    arrL.map((s, i) =>
      t(tx, top + i * lh, s, {
        size: i === 0 && o.headSize ? o.headSize : size,
        weight: (o.bold ?? true) && i === 0 ? 700 : 400,
        color: i === 0 && o.headColor ? o.headColor : C.ink,
        anchor,
        italic: o.italic,
      }),
    ),
  ];
}

/** Coloured pill label. */
export function pill(cx, cy, s, pal = P.slate, o = {}) {
  const size = o.size ?? 13;
  const w = o.w ?? estW(s, size) + 22;
  const h = o.h ?? size + 12;
  return [rect(cx - w / 2, cy - h / 2, w, h, { fill: o.solid ? pal[0] : pal[1], stroke: pal[0], sw: 1.3, rx: h / 2 }), t(cx, cy + size * 0.36, s, { size, weight: 700, color: o.solid ? '#ffffff' : C.ink })];
}

/** Tick and cross glyphs drawn as paths. */
export function tickMark(x, y, r = 8, color = G.green) {
  return path(`M${x - r},${y} L${x - r * 0.3},${y + r * 0.7} L${x + r},${y - r * 0.8}`, { stroke: color, sw: 3 });
}
export function crossMark(x, y, r = 7, color = G.red) {
  return [line(x - r, y - r, x + r, y + r, { stroke: color, sw: 3 }), line(x - r, y + r, x + r, y - r, { stroke: color, sw: 3 })];
}

/**
 * Two side-by-side panels with a heading strip and bullet rows.
 * panels: [{ head, sub?, pal, mark: 'tick'|'cross'|'plus'|'minus'|'dot', items: [string | [main, small]] }]
 */
export function panels(w, y, panelsArr, o = {}) {
  const gap = o.gap ?? 24;
  const n = panelsArr.length;
  const pw = (w - 40 - gap * (n - 1)) / n;
  const rowH = o.rowH ?? 34;
  const maxItems = Math.max(...panelsArr.map((p) => p.items.length));
  const h = o.h ?? 52 + maxItems * rowH + 14;
  const out = [];
  panelsArr.forEach((p, i) => {
    const x = 20 + i * (pw + gap);
    const [stroke, fill] = p.pal;
    out.push(rect(x, y, pw, h, { fill: '#ffffff', stroke, sw: 1.8, rx: 12 }));
    out.push(path(`M${x + 1},${y + 44} L${x + 1},${y + 12} Q${x + 1},${y + 1} ${x + 12},${y + 1} L${x + pw - 12},${y + 1} Q${x + pw - 1},${y + 1} ${x + pw - 1},${y + 12} L${x + pw - 1},${y + 44} Z`, { fill, stroke: 'none' }));
    out.push(t(x + pw / 2, y + 22, p.head, { size: 16, weight: 700, color: stroke }));
    if (p.sub) out.push(t(x + pw / 2, y + 38, p.sub, { size: 12, color: C.mute }));
    p.items.forEach((it, j) => {
      const yy = y + 52 + j * rowH + rowH / 2;
      const [main, small] = Array.isArray(it) ? it : [it];
      const mx = x + 22;
      if (p.mark === 'tick') out.push(tickMark(mx, yy, 6, stroke));
      else if (p.mark === 'cross') out.push(crossMark(mx, yy, 5, stroke));
      else if (p.mark === 'plus') out.push(t(mx, yy + 6, '+', { size: 20, weight: 700, color: stroke }));
      else if (p.mark === 'minus') out.push(t(mx, yy + 6, '−', { size: 20, weight: 700, color: stroke }));
      else out.push(circle(mx, yy, 4, stroke, stroke, 1));
      if (small) {
        out.push(t(mx + 16, yy - 2, main, { size: o.size ?? 14, anchor: 'start' }));
        out.push(t(mx + 16, yy + 14, small, { size: 12, anchor: 'start', color: C.mute }));
      } else out.push(t(mx + 16, yy + 5, main, { size: o.size ?? 14, anchor: 'start' }));
    });
  });
  return { body: out, h };
}

/**
 * Rows of "before → after" boxes. rows: [[left, right]] (strings or string arrays).
 */
export function pairs(w, y, rows, o = {}) {
  const { leftHead, rightHead, lp = P.red, rp = P.green, rowH = 54, gap = 12, lw = 300, size = 14, arrowLabel } = o;
  const out = [];
  const lx = 20;
  const rx = w - 20 - lw;
  let yy = y;
  if (leftHead) {
    out.push(pill(lx + lw / 2, yy + 12, leftHead, lp, { solid: true }));
    out.push(pill(rx + lw / 2, yy + 12, rightHead, rp, { solid: true }));
    yy += 34;
  }
  rows.forEach(([l, r]) => {
    out.push(box(lx, yy, lw, rowH, l, { pal: lp, size, bold: false }));
    out.push(box(rx, yy, lw, rowH, r, { pal: rp, size, bold: false }));
    out.push(arr(lx + lw + 10, yy + rowH / 2, rx - 10, yy + rowH / 2, C.mute, { sw: 2.2 }));
    if (arrowLabel) out.push(t((lx + lw + rx) / 2, yy + rowH / 2 - 8, arrowLabel, { size: 11, color: C.mute }));
    yy += rowH + gap;
  });
  return { body: out, y: yy };
}

/**
 * Horizontal grammar timeline with a NOW marker.
 * Returns { X, body } where X(v) maps v∈[0,1] to x. Use with mark/wave/span helpers.
 */
export function tline(x0, x1, y, o = {}) {
  const X = (v) => x0 + v * (x1 - x0);
  const body = [arr(x0, y, x1 + 6, y, C.line, { sw: 2.2 })];
  if (o.past !== false) body.push(t(x0, y + 24, o.leftLabel ?? 'past · អតីតកាល', { size: 12, color: C.mute, anchor: 'start' }));
  if (o.future !== false) body.push(t(x1, y + 24, o.rightLabel ?? 'future · អនាគត', { size: 12, color: C.mute, anchor: 'end' }));
  if (o.now != null) {
    body.push(line(X(o.now), y - 46, X(o.now), y + 10, { stroke: G.red, sw: 2, dash: '5 4' }));
    body.push(t(X(o.now), y - 52, 'NOW', { size: 13, weight: 700, color: G.red }));
  }
  return { X, body };
}

/** X mark (a finished event) on a timeline at x with a label above or below. */
export function xmark(x, y, labelLines = [], o = {}) {
  const color = o.color ?? C.violet;
  const above = o.above ?? true;
  const lines = Array.isArray(labelLines) ? labelLines : [labelLines];
  const ly = above ? y - 16 - (lines.length - 1) * 16 : y + 30;
  return [crossMark(x, y, 7, color), ...lines.map((s, i) => t(x, ly + i * 16, s, { size: o.size ?? 13, color: i === 0 ? color : C.ink, weight: i === 0 ? 700 : 400 }))];
}

/** Wavy line (an action in progress) from xa to xb at height y. */
export function wave(xa, xb, y, color = C.cyan, o = {}) {
  const amp = o.amp ?? 6;
  const step = o.step ?? 12;
  let d = `M${xa},${y}`;
  for (let x = xa, k = 0; x < xb; x += step, k++) {
    const nx = Math.min(x + step, xb);
    d += ` Q${(x + nx) / 2},${y + (k % 2 ? amp : -amp) * 1.6} ${nx},${y}`;
  }
  return path(d, { stroke: color, sw: o.sw ?? 3 });
}

/** Bracket spanning xa→xb above (or below) y with a label. */
export function span(xa, xb, y, s, o = {}) {
  const color = o.color ?? C.blue;
  const up = o.above ?? true;
  const k = up ? -1 : 1;
  const yy = y + k * (o.off ?? 18);
  return [
    path(`M${xa},${y + k * 6} L${xa},${yy} L${xb},${yy} L${xb},${y + k * 6}`, { stroke: color, sw: 2 }),
    t((xa + xb) / 2, yy + (up ? -8 : 18), s, { size: o.size ?? 13, color, weight: 700 }),
  ];
}

/**
 * Gradient scale of steps left→right. steps: [{ head, sub?, ex?, pal }]
 */
export function scale(w, y, steps, o = {}) {
  const n = steps.length;
  const gap = o.gap ?? 10;
  const bw = (w - 40 - gap * (n - 1)) / n;
  const bh = o.h ?? 70;
  const out = [];
  out.push(arr(26, y - 18, w - 26, y - 18, C.mute, { sw: 2 }));
  out.push(t(26, y - 26, o.leftLabel ?? 'weak', { size: 12, color: C.mute, anchor: 'start' }));
  out.push(t(w - 26, y - 26, o.rightLabel ?? 'strong', { size: 12, color: C.mute, anchor: 'end' }));
  steps.forEach((s, i) => {
    const x = 20 + i * (bw + gap);
    out.push(box(x, y, bw, bh, [s.head, ...(s.sub ? [].concat(s.sub) : [])], { pal: s.pal, size: 13, headSize: 16, headColor: s.pal[0] }));
    if (s.ex) [].concat(s.ex).forEach((e, j) => out.push(t(x + bw / 2, y + bh + 20 + j * 16, e, { size: 12, italic: true })));
  });
  return out;
}

/**
 * Hub: a centre circle with boxes around it joined by arrows (inward or outward).
 * nodes: [{ x, y, w, h, lines, pal }]
 */
export function hub(cx, cy, r, centreLines, nodes, o = {}) {
  const [cs, cf] = o.pal ?? P.violet;
  const out = [];
  for (const n of nodes) {
    const bx = n.x + n.w / 2;
    const by = n.y + n.h / 2;
    const dx = bx - cx;
    const dy = by - cy;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const tb = Math.min(n.w / 2 / Math.abs(dx || 1e-9), n.h / 2 / Math.abs(dy || 1e-9));
    const ex = bx - dx * tb - ux * 6;
    const ey = by - dy * tb - uy * 6;
    const sx = cx + ux * (r + 6);
    const sy = cy + uy * (r + 6);
    out.push(o.inward ? arr(ex, ey, sx, sy, n.pal[0], { sw: 2.2 }) : arr(sx, sy, ex, ey, n.pal[0], { sw: 2.2 }));
  }
  out.push(circle(cx, cy, r, cf, cs, 2));
  const cl = [].concat(centreLines);
  const lh = o.lh ?? 18;
  cl.forEach((s, i) => out.push(t(cx, cy - ((cl.length - 1) * lh) / 2 + 5 + i * lh, s, { size: i === 0 ? o.centreSize ?? 16 : 13, weight: i === 0 ? 700 : 400 })));
  for (const n of nodes) out.push(box(n.x, n.y, n.w, n.h, n.lines, { pal: n.pal, size: n.size ?? 13, headSize: n.headSize ?? 14, headColor: n.pal[0] }));
  return out;
}

/** Vertical chain of boxes joined by arrows. items: [{ lines, pal, h? }] */
export function vflow(x, y, w, items, o = {}) {
  const gap = o.gap ?? 26;
  const out = [];
  let yy = y;
  items.forEach((it, i) => {
    const h = it.h ?? o.h ?? 52;
    out.push(box(x, yy, w, h, it.lines, { pal: it.pal ?? P.slate, size: it.size ?? o.size ?? 13.5, headSize: o.headSize, headColor: o.headColor ? it.pal?.[0] : undefined, anchor: o.anchor }));
    if (i < items.length - 1) out.push(arr(x + w / 2, yy + h + 3, x + w / 2, yy + h + gap - 3, C.mute, { sw: 2.2 }));
    yy += h + gap;
  });
  return { body: out, y: yy - gap };
}

/** Horizontal chain of boxes joined by arrows. items: [{ lines, pal }] */
export function hflow(x, y, totalW, h, items, o = {}) {
  const gap = o.gap ?? 26;
  const n = items.length;
  const bw = (totalW - gap * (n - 1)) / n;
  const out = [];
  items.forEach((it, i) => {
    const bx = x + i * (bw + gap);
    out.push(box(bx, y, bw, h, it.lines, { pal: it.pal ?? P.slate, size: it.size ?? o.size ?? 13, headSize: o.headSize, headColor: o.headColor ? it.pal?.[0] : undefined }));
    if (i < n - 1) out.push(arr(bx + bw + 3, y + h / 2, bx + bw + gap - 3, y + h / 2, C.mute, { sw: 2.2 }));
  });
  return out;
}

/** Numbered step circle. */
export function stepNum(x, y, n, pal = P.blue, r = 14) {
  return [circle(x, y, r, pal[0], pal[0], 1), t(x, y + 5, String(n), { size: 14, weight: 700, color: '#ffffff' })];
}

/**
 * Event timeline. events: [{ at, label: string|string[], color?, above? }]; at is a value
 * in the axis units. bands: [{ from, to, label, fill }].
 */
export function eventLine(w, y, from, to, events, o = {}) {
  const x0 = o.x0 ?? 40;
  const x1 = o.x1 ?? w - 40;
  const X = (v) => x0 + ((v - from) / (to - from)) * (x1 - x0);
  const out = [];
  for (const b of o.bands ?? []) {
    out.push(rect(X(b.from), y - (b.h ?? 10), X(b.to) - X(b.from), (b.h ?? 10) * 2, { fill: b.fill, stroke: 'none', rx: 4 }));
    if (b.label) out.push(t((X(b.from) + X(b.to)) / 2, y + (b.labelDy ?? 30), b.label, { size: 12, weight: 700, color: b.color ?? C.ink }));
  }
  out.push(line(x0, y, x1, y, { stroke: C.line, sw: 2.4 }));
  for (const tk of o.ticks ?? []) {
    out.push(line(X(tk), y - 5, X(tk), y + 5, { stroke: C.line, sw: 1.5 }));
    out.push(t(X(tk), y + 20, o.tickFmt ? o.tickFmt(tk) : String(tk), { size: 11, color: C.mute }));
  }
  events.forEach((e, i) => {
    const above = e.above ?? i % 2 === 0;
    const x = X(e.at);
    const lines = [].concat(e.label);
    const len = e.len ?? o.len ?? 44;
    const color = e.color ?? C.blue;
    const ly = above ? y - len : y + len;
    out.push(line(x, y, x, ly, { stroke: color, sw: 1.4, dash: '3 3' }));
    out.push(circle(x, y, 5.5, '#ffffff', color, 2.4));
    const size = e.size ?? o.size ?? 12.5;
    const lh = size * 1.3;
    const anchor = e.anchor ?? 'middle';
    lines.forEach((s, j) => {
      const yy = above ? ly - 6 - (lines.length - 1 - j) * lh : ly + size + 2 + j * lh;
      out.push(t(x + (e.dx ?? 0), yy, s, { size, anchor, weight: j === 0 ? 700 : 400, color: j === 0 ? color : C.ink }));
    });
  });
  return { X, body: out };
}

/** A sheet of paper with grey text lines; returns { body, x, y, w, h }. */
export function paper(x, y, w, h, o = {}) {
  return [
    rect(x + 4, y + 4, w, h, { fill: '#e5e7eb', stroke: 'none', rx: 4 }),
    rect(x, y, w, h, { fill: '#ffffff', stroke: C.glass, sw: 1.2, rx: 4 }),
    o.fold ? path(`M${x + w - 22},${y} L${x + w},${y + 22}`, { stroke: C.glass, sw: 1 }) : '',
  ];
}

/** Grey placeholder text lines inside a paper. */
export function scribble(x, y, w, n, o = {}) {
  const gap = o.gap ?? 9;
  return Array.from({ length: n }, (_, i) => line(x, y + i * gap, x + (i === n - 1 && n > 1 ? w * 0.6 : w), y + i * gap, { stroke: o.color ?? '#cbd5e1', sw: o.sw ?? 3 }));
}

/** Callout label with a leader line from (x, y) to the label box at (lx, ly). */
export function callout(x, y, lx, ly, linesArr, o = {}) {
  const pal = o.pal ?? P.blue;
  const lines = [].concat(linesArr);
  const size = o.size ?? 12.5;
  const w = o.w ?? Math.max(...lines.map((s) => estW(s, size))) + 20;
  const h = lines.length * size * 1.35 + 10;
  const anchorRight = o.side === 'left';
  const bx = anchorRight ? lx - w : lx;
  return [
    line(x, y, anchorRight ? lx : lx, ly, { stroke: pal[0], sw: 1.4 }),
    circle(x, y, 3.5, pal[0], pal[0], 1),
    rect(bx, ly - h / 2, w, h, { fill: pal[1], stroke: pal[0], sw: 1.2, rx: 7 }),
    lines.map((s, i) => t(bx + 10, ly - h / 2 + 5 + size + i * size * 1.35, s, { size, anchor: 'start', weight: i === 0 ? 700 : 400 })),
  ];
}

/** Simple stick figure (head + body) — for people in diagrams. */
export function stick(x, y, s = 1, color = C.ink, o = {}) {
  const r = 7 * s;
  return [
    circle(x, y, r, o.fill ?? '#ffffff', color, 1.8),
    line(x, y + r, x, y + r + 20 * s, { stroke: color, sw: 2.2 }),
    line(x - 11 * s, y + r + 8 * s, x + 11 * s, y + r + 8 * s, { stroke: color, sw: 2.2 }),
    line(x, y + r + 20 * s, x - 9 * s, y + r + 34 * s, { stroke: color, sw: 2.2 }),
    line(x, y + r + 20 * s, x + 9 * s, y + r + 34 * s, { stroke: color, sw: 2.2 }),
  ];
}

/** Line chart: pts [[x, y]] in data units. */
export function lineChart({ x, y, w, h, xr, yr, pts, color = G.red, xticks = [], yticks = [], yfmt = (v) => v, xfmt = (v) => v }) {
  const X = (v) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w;
  const Y = (v) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h;
  const out = [];
  for (const tk of yticks) {
    out.push(line(x, Y(tk), x + w, Y(tk), { stroke: G.grid, sw: 1 }));
    out.push(t(x - 8, Y(tk) + 4, yfmt(tk), { size: 11.5, color: C.mute, anchor: 'end' }));
  }
  for (const tk of xticks) out.push(t(X(tk), y + h + 20, xfmt(tk), { size: 11.5, color: C.mute }));
  out.push(line(x, y + h, x + w, y + h, { stroke: C.line, sw: 1.5 }));
  out.push(line(x, y, x, y + h, { stroke: C.line, sw: 1.5 }));
  const d = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ');
  out.push(path(`${d} L${X(pts.at(-1)[0]).toFixed(1)},${Y(yr[0])} L${X(pts[0][0]).toFixed(1)},${Y(yr[0])} Z`, { fill: color, stroke: 'none', opacity: 0.12 }));
  out.push(path(d, { stroke: color, sw: 3 }));
  return { X, Y, body: out };
}

export { C, H, G, svg, t, tl, rect, line, path, poly, circle, arr, carr, card, estW };
