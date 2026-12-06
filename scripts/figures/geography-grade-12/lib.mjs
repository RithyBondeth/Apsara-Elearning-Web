// Drawing kit for the Grade 12 Geography lesson figures: the History kit (chemistry
// primitives + Natural Earth 1:110m map helpers) plus data charts, coloured arrows,
// a hand-traced Cambodia, coarse outlines for the continents the 110m extract leaves
// out, and the Great Lakes / Mississippi for the United States maps.
//
// Every chart is drawn from the numbers quoted in its lesson; shapes that are only
// schematic (regions, zones, flows) are labelled as such in the lesson caption.
import { C, H, svg as baseSvg, text, rect, line, path, poly, circle, geoLine, countries, ALL, label, mapView } from '../history-grade-12/lib.mjs';

export * from '../history-grade-12/lib.mjs';

/** Extra palette for charts (fills + darker strokes). */
export const G = {
  green: '#16a34a',
  greenL: '#dcfce7',
  red: '#dc2626',
  redL: '#fee2e2',
  orange: '#ea580c',
  orangeL: '#ffedd5',
  slate: '#475569',
  slateL: '#e2e8f0',
  teal: '#0d9488',
  tealL: '#ccfbf1',
  gold: '#ca8a04',
  goldL: '#fef9c3',
  pink: '#db2777',
  pinkL: '#fce7f3',
  brown: '#92400e',
  brownL: '#fde7c7',
  male: '#2563eb',
  female: '#db2777',
  grid: '#e5e7eb',
};

const fmt = (n) => (typeof n === 'number' ? +n.toFixed(2) : n);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** svg() wrapper that adds arrowhead markers for any colour used by arr(). */
export function svg(w, h, body) {
  const out = baseSvg(w, h, body);
  const used = [...new Set([...out.matchAll(/url\(#ax-([0-9a-f]{6})\)/g)].map((m) => m[1]))];
  if (!used.length) return out;
  const defs = used
    .map(
      (c) =>
        `<marker id="ax-${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#${c}"/></marker>`,
    )
    .join('');
  return out.replace('<defs>', `<defs>${defs}`);
}

/** Arrow in any hex colour (markers are added by svg()). */
export function arr(x1, y1, x2, y2, color = C.ink, o = {}) {
  const { sw = 2, dash, both = false, opacity } = o;
  const id = color.replace('#', '').toLowerCase();
  return `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}${opacity != null ? ` opacity="${opacity}"` : ''} marker-end="url(#ax-${id})"${both ? ` marker-start="url(#ax-${id})"` : ''}/>`;
}

/** Curved arrow (quadratic) in any hex colour. */
export function carr(x1, y1, cx, cy, x2, y2, color = C.ink, o = {}) {
  const { sw = 2, dash, both = false } = o;
  const id = color.replace('#', '').toLowerCase();
  return `<path d="M${fmt(x1)},${fmt(y1)} Q${fmt(cx)},${fmt(cy)} ${fmt(x2)},${fmt(y2)}" fill="none" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ax-${id})"${both ? ` marker-start="url(#ax-${id})"` : ''}/>`;
}

/** Wide block arrow (for flows) from (x1,y1) to (x2,y2), shaft width w. */
export function block(x1, y1, x2, y2, w, fill, o = {}) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const nx = -uy;
  const ny = ux;
  const head = o.head ?? Math.min(len * 0.45, w * 1.4 + 10);
  const hw = o.headW ?? w * 1.9 + 6;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const pts = [
    [x1 + (nx * w) / 2, y1 + (ny * w) / 2],
    [bx + (nx * w) / 2, by + (ny * w) / 2],
    [bx + (nx * hw) / 2, by + (ny * hw) / 2],
    [x2, y2],
    [bx - (nx * hw) / 2, by - (ny * hw) / 2],
    [bx - (nx * w) / 2, by - (ny * w) / 2],
    [x1 - (nx * w) / 2, y1 - (ny * w) / 2],
  ];
  return poly(pts, { fill, stroke: o.stroke ?? 'none', sw: o.sw ?? 1 });
}

/** Text that wraps nothing but supports an opacity/halo-free small label. */
export function t(x, y, s, o = {}) {
  return text(fmt(x), fmt(y), s, o);
}

/** Several left/centre aligned lines. */
export function tl(x, y, arrS, o = {}) {
  const lh = o.lh ?? (o.size ?? 14) * 1.45;
  return arrS.map((s, i) => t(x, y + i * lh, s, o));
}

/** Rounded box with a coloured header strip and body lines. */
export function card(x, y, w, h, head, body = [], o = {}) {
  const { fill = '#ffffff', stroke = C.line, headFill = C.violetL, headColor = C.ink, size = 15, bodySize = 13, align = 'middle', lh, headH = size + 16 } = o;
  const out = [
    rect(x, y, w, h, { fill, stroke, sw: 1.4, rx: 10 }),
    path(`M${x + 1},${y + headH} L${x + 1},${y + 10} Q${x + 1},${y + 1} ${x + 10},${y + 1} L${x + w - 10},${y + 1} Q${x + w - 1},${y + 1} ${x + w - 1},${y + 10} L${x + w - 1},${y + headH} Z`, { fill: headFill, stroke: 'none' }),
    line(x, y + headH, x + w, y + headH, { stroke, sw: 1 }),
    t(x + w / 2, y + headH / 2 + size * 0.36, head, { size, weight: 700, color: headColor }),
  ];
  const step = lh ?? bodySize * 1.5;
  const bx = align === 'start' ? x + 12 : x + w / 2;
  body.forEach((s, i) => out.push(t(bx, y + headH + 8 + bodySize + i * step, s, { size: bodySize, anchor: align })));
  return out;
}

/** Light hatching pattern definition + fill reference. */
export function hatch(id, color, o = {}) {
  const { gap = 7, sw = 1.4, angle = 45, bg = 'none' } = o;
  return {
    def: `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">${bg !== 'none' ? `<rect width="${gap}" height="${gap}" fill="${bg}"/>` : ''}<line x1="0" y1="0" x2="0" y2="${gap}" stroke="${color}" stroke-width="${sw}"/></pattern></defs>`,
    fill: `url(#${id})`,
  };
}

/** Dotted pattern definition + fill reference. */
export function dots(id, color, o = {}) {
  const { gap = 8, r = 1.4, bg = 'none' } = o;
  return {
    def: `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse">${bg !== 'none' ? `<rect width="${gap}" height="${gap}" fill="${bg}"/>` : ''}<circle cx="${gap / 2}" cy="${gap / 2}" r="${r}" fill="${color}"/></pattern></defs>`,
    fill: `url(#${id})`,
  };
}

// ---------------------------------------------------------------------------
// Charts

/** Format a number with thin spaces as thousands separators (Khmer textbook style). */
export function num(n, dp = 0) {
  const s = Number(n).toFixed(dp);
  const [a, b] = s.split('.');
  return a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (b ? '.' + b : '');
}

/**
 * Horizontal bars. rows: [{ label, value, color?, text? }]. Bars start at x + labelW.
 */
export function hbars({ x, y, w, rows, max, labelW = 150, rowH = 34, barH = 22, color = C.blue, unit = '', size = 13, valueSize = 13, ticks }) {
  const bw = w - labelW - 70;
  const X = (v) => x + labelW + (v / max) * bw;
  const out = [];
  if (ticks) {
    for (const tk of ticks) {
      out.push(line(X(tk), y - 6, X(tk), y + rows.length * rowH - (rowH - barH) + 4, { stroke: G.grid, sw: 1 }));
      out.push(t(X(tk), y + rows.length * rowH + 10, `${num(tk, tk % 1 ? 1 : 0)}${unit}`, { size: 11, color: C.mute }));
    }
  }
  rows.forEach((r, i) => {
    const yy = y + i * rowH;
    out.push(t(x + labelW - 10, yy + barH / 2 + size * 0.36, r.label, { size, anchor: 'end', weight: r.bold ? 700 : 400 }));
    out.push(rect(x + labelW, yy, Math.max(1, (r.value / max) * bw), barH, { fill: r.color ?? color, stroke: 'none', rx: 3 }));
    out.push(t(X(r.value) + 7, yy + barH / 2 + valueSize * 0.36, r.text ?? `${r.value}${unit}`, { size: valueSize, anchor: 'start', weight: r.bold ? 700 : 600, color: r.textColor ?? C.ink }));
  });
  return out;
}

/**
 * Vertical grouped bars. groups: [{ label, values: [..] }], series: [{ name, color }].
 */
export function vbars({ x, y, w, h, groups, series, max, ticks = [], unit = '', barW, gap = 8, valueFmt = (v) => `${v}${unit}`, labelSize = 13, valueSize = 12, showValues = true }) {
  const out = [];
  const Y = (v) => y + h - (v / max) * h;
  for (const tk of ticks) {
    out.push(line(x, Y(tk), x + w, Y(tk), { stroke: G.grid, sw: 1 }));
    out.push(t(x - 8, Y(tk) + 4, `${num(tk, tk % 1 ? 1 : 0)}${unit}`, { size: 11, color: C.mute, anchor: 'end' }));
  }
  out.push(line(x, y + h, x + w, y + h, { stroke: C.line, sw: 1.5 }));
  const gw = w / groups.length;
  const n = series.length;
  const bw = barW ?? Math.min(46, (gw - 24 - gap * (n - 1)) / n);
  groups.forEach((g, gi) => {
    const gx = x + gi * gw + (gw - (n * bw + (n - 1) * gap)) / 2;
    g.values.forEach((v, si) => {
      if (v == null) return;
      const bx = gx + si * (bw + gap);
      out.push(rect(fmt(bx), fmt(Y(v)), fmt(bw), fmt(y + h - Y(v)), { fill: series[si].color, stroke: 'none', rx: 2 }));
      if (showValues) out.push(t(bx + bw / 2, Y(v) - 6, valueFmt(v), { size: valueSize, weight: 600 }));
    });
    const lab = Array.isArray(g.label) ? g.label : [g.label];
    lab.forEach((s, li) => out.push(t(x + gi * gw + gw / 2, y + h + 20 + li * 16, s, { size: labelSize })));
  });
  return out;
}

/** Legend row(s) for chart series: [{ name, color }] laid out horizontally. */
export function keyRow(x, y, series, o = {}) {
  const { size = 13, gap = 26, box = 13 } = o;
  const out = [];
  let xx = x;
  for (const s of series) {
    out.push(rect(xx, y - box + 2, box, box, { fill: s.color, stroke: s.stroke ?? 'none', rx: 2 }));
    out.push(t(xx + box + 6, y, s.name, { size, anchor: 'start' }));
    xx += box + 6 + estW(s.name, size) + gap;
  }
  return out;
}

/** Rough text width estimate (Khmer glyphs are wide). */
export function estW(s, size = 13) {
  let w = 0;
  for (const ch of String(s)) {
    const c = ch.codePointAt(0);
    if (c >= 0x1780 && c <= 0x17ff) w += /[ា-៓]/.test(ch) ? 0.05 : 0.62;
    else if (ch === ' ') w += 0.3;
    else w += 0.56;
  }
  return w * size;
}

/** Centred legend (horizontal) at y spanning width W. */
export function keyCentered(W, y, series, o = {}) {
  const { size = 13, gap = 26, box = 13 } = o;
  const total = series.reduce((a, s) => a + box + 6 + estW(s.name, size) + gap, -gap);
  return keyRow((W - total) / 2, y, series, o);
}

/** 100% stacked horizontal bars. rows: [{ label, parts: [..] }], series [{name,color}]. */
export function stackH({ x, y, w, rows, series, labelW = 140, rowH = 44, barH = 28, size = 13, minLabel = 6, suffix = '%', textColors }) {
  const out = [];
  const bw = w - labelW;
  rows.forEach((r, i) => {
    const yy = y + i * rowH;
    const total = r.total ?? r.parts.reduce((a, b) => a + b, 0);
    out.push(t(x + labelW - 10, yy + barH / 2 + size * 0.36, r.label, { size, anchor: 'end', weight: 600 }));
    let xx = x + labelW;
    r.parts.forEach((v, j) => {
      const pw = (v / total) * bw;
      out.push(rect(fmt(xx), yy, fmt(pw), barH, { fill: series[j].color, stroke: '#ffffff', sw: 1 }));
      if ((v / total) * 100 >= minLabel) out.push(t(xx + pw / 2, yy + barH / 2 + 4.5, `${v}${suffix}`, { size: 12.5, weight: 700, color: textColors?.[j] ?? '#ffffff' }));
      xx += pw;
    });
  });
  return out;
}

const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

/**
 * Pie / donut. parts: [{ value, color, label, text? }]. Labels outside with leaders
 * (or inside when inside: true and the slice is big enough).
 */
export function pie(cx, cy, r, parts, o = {}) {
  const { inner = 0, start = -Math.PI / 2, labelR = r + 22, size = 13, inside = false, insideMin = 0.08, stroke = '#ffffff', leaders = true, center } = o;
  const total = parts.reduce((a, p) => a + p.value, 0);
  const out = [];
  let a = start;
  for (const p of parts) {
    const da = (p.value / total) * Math.PI * 2;
    const a2 = a + da;
    const large = da > Math.PI ? 1 : 0;
    const [x1, y1] = polar(cx, cy, r, a);
    const [x2, y2] = polar(cx, cy, r, a2);
    let d;
    if (inner > 0) {
      const [x3, y3] = polar(cx, cy, inner, a2);
      const [x4, y4] = polar(cx, cy, inner, a);
      d = `M${fmt(x1)},${fmt(y1)} A${r},${r} 0 ${large} 1 ${fmt(x2)},${fmt(y2)} L${fmt(x3)},${fmt(y3)} A${inner},${inner} 0 ${large} 0 ${fmt(x4)},${fmt(y4)} Z`;
    } else {
      d = `M${cx},${cy} L${fmt(x1)},${fmt(y1)} A${r},${r} 0 ${large} 1 ${fmt(x2)},${fmt(y2)} Z`;
    }
    if (da >= Math.PI * 2 - 1e-6) out.push(circle(cx, cy, r, p.color, stroke, 1.5));
    else out.push(path(d, { fill: p.color, stroke, sw: 1.5 }));
    const mid = (a + a2) / 2;
    const txt = p.text ?? `${p.value}%`;
    if (inside && p.value / total >= insideMin) {
      const [lx, ly] = polar(cx, cy, inner ? (r + inner) / 2 : r * 0.62, mid);
      out.push(t(lx, ly + 4.5, txt, { size: size, weight: 700, color: p.textColor ?? '#ffffff' }));
      if (p.label && p.labelOutside !== false) {
        const [ox, oy] = polar(cx, cy, labelR, mid);
        out.push(t(ox, oy + 4, p.label, { size, anchor: Math.cos(mid) >= 0 ? 'start' : 'end' }));
      }
    } else if (p.label || txt) {
      const [ex, ey] = polar(cx, cy, r + 4, mid);
      const [ox, oy] = polar(cx, cy, labelR, mid);
      const right = Math.cos(mid) >= 0;
      if (leaders) out.push(line(fmt(ex), fmt(ey), fmt(ox), fmt(oy), { stroke: C.mute, sw: 1 }));
      const lx = ox + (right ? 5 : -5) + (p.dx ?? 0);
      const ly = oy + (p.dy ?? 0);
      out.push(t(lx, ly + 4, p.label ? `${p.label} ${txt}` : txt, { size, anchor: right ? 'start' : 'end' }));
    }
    a = a2;
  }
  if (center) out.push(...(Array.isArray(center) ? center : [center]).map((s, i, arrS) => t(cx, cy + 5 + (i - (arrS.length - 1) / 2) * 18, s, { size: i === 0 ? 15 : 12.5, weight: i === 0 ? 700 : 400 })));
  return out;
}

/**
 * Population pyramid. groups (bottom → top) labels, male/female values (%).
 */
export function pyramid({ x, y, w, h, groups, male, female, max, ticks = [], title: ttl, gapW = 52, size = 11 }) {
  const out = [];
  const half = (w - gapW) / 2;
  const rowH = h / groups.length;
  const cxL = x + half;
  const cxR = x + half + gapW;
  const XL = (v) => cxL - (v / max) * half;
  const XR = (v) => cxR + (v / max) * half;
  for (const tk of ticks) {
    out.push(line(XL(tk), y, XL(tk), y + h, { stroke: G.grid, sw: 1 }));
    out.push(line(XR(tk), y, XR(tk), y + h, { stroke: G.grid, sw: 1 }));
    out.push(t(XL(tk), y + h + 15, `${tk}`, { size: 10.5, color: C.mute }));
    out.push(t(XR(tk), y + h + 15, `${tk}`, { size: 10.5, color: C.mute }));
  }
  groups.forEach((g, i) => {
    const yy = y + h - (i + 1) * rowH;
    out.push(rect(fmt(XL(male[i])), fmt(yy + 1), fmt(cxL - XL(male[i])), fmt(rowH - 2), { fill: G.male, stroke: 'none' }));
    out.push(rect(fmt(cxR), fmt(yy + 1), fmt(XR(female[i]) - cxR), fmt(rowH - 2), { fill: G.female, stroke: 'none' }));
    out.push(t(x + half + gapW / 2, yy + rowH / 2 + size * 0.36, g, { size, color: C.ink }));
  });
  out.push(line(cxL, y, cxL, y + h, { stroke: C.line, sw: 1 }));
  out.push(line(cxR, y, cxR, y + h, { stroke: C.line, sw: 1 }));
  if (ttl) out.push(t(x + w / 2, y - 12, ttl, { size: 15, weight: 700 }));
  return { body: out, XL, XR, rowH, cxL, cxR };
}

/** Nodes on a circle joined by curved arrows (a cycle diagram). */
export function cycleArrows(cx, cy, R, n, color = C.mute, o = {}) {
  const { start = -Math.PI / 2, pad = 0.34, sw = 2.4 } = o;
  const out = [];
  for (let i = 0; i < n; i++) {
    const a1 = start + (i / n) * Math.PI * 2 + pad;
    const a2 = start + ((i + 1) / n) * Math.PI * 2 - pad;
    const am = (a1 + a2) / 2;
    const [x1, y1] = polar(cx, cy, R, a1);
    const [x2, y2] = polar(cx, cy, R, a2);
    const [qx, qy] = polar(cx, cy, R * 1.12, am);
    out.push(carr(x1, y1, qx, qy, x2, y2, color, { sw }));
  }
  return out;
}

export const nodePos = (cx, cy, R, n, i, start = -Math.PI / 2) => polar(cx, cy, R, start + (i / n) * Math.PI * 2);

// ---------------------------------------------------------------------------
// Icons (simple, flat)

export function iconFactory(x, y, s = 1, color = G.orange) {
  return path(`M${x - 12 * s},${y + 9 * s} L${x - 12 * s},${y - 3 * s} L${x - 5 * s},${y - 9 * s} L${x - 5 * s},${y - 3 * s} L${x + 2 * s},${y - 9 * s} L${x + 2 * s},${y - 3 * s} L${x + 9 * s},${y - 9 * s} L${x + 9 * s},${y - 16 * s} L${x + 12 * s},${y - 16 * s} L${x + 12 * s},${y + 9 * s} Z`, { fill: color, stroke: '#ffffff', sw: 1 });
}

export function iconPlane(x, y, s = 1, color = C.blue) {
  const P = (a, b) => `${fmt(x + a * s)},${fmt(y + b * s)}`;
  return path(`M${P(0, -9)} L${P(1.6, -2)} L${P(9, 2)} L${P(9, 4)} L${P(1.6, 2)} L${P(1.4, 6)} L${P(4, 8.5)} L${P(4, 10)} L${P(0, 9)} L${P(-4, 10)} L${P(-4, 8.5)} L${P(-1.4, 6)} L${P(-1.6, 2)} L${P(-9, 4)} L${P(-9, 2)} L${P(-1.6, -2)} Z`, { fill: color, stroke: color, sw: 0.6 });
}

export function iconAnchor(x, y, s = 1, color = C.blue) {
  return [
    circle(x, y - 7 * s, 2.6 * s, 'none', color, 1.8),
    line(x, y - 4.5 * s, x, y + 7 * s, { stroke: color, sw: 2 }),
    line(x - 5 * s, y - 1 * s, x + 5 * s, y - 1 * s, { stroke: color, sw: 2 }),
    path(`M${x - 7 * s},${y + 2 * s} Q${x - 6 * s},${y + 8 * s} ${x},${y + 8 * s} Q${x + 6 * s},${y + 8 * s} ${x + 7 * s},${y + 2 * s}`, { stroke: color, sw: 2 }),
  ];
}

export function iconTemple(x, y, s = 1, color = G.red) {
  return path(
    `M${x - 10 * s},${y + 8 * s} L${x - 10 * s},${y + 2 * s} L${x - 7 * s},${y + 2 * s} L${x - 7 * s},${y - 3 * s} L${x - 3 * s},${y - 3 * s} L${x - 2 * s},${y - 10 * s} L${x},${y - 14 * s} L${x + 2 * s},${y - 10 * s} L${x + 3 * s},${y - 3 * s} L${x + 7 * s},${y - 3 * s} L${x + 7 * s},${y + 2 * s} L${x + 10 * s},${y + 2 * s} L${x + 10 * s},${y + 8 * s} Z`,
    { fill: color, stroke: '#ffffff', sw: 1 },
  );
}

export function iconPerson(x, y, s = 1, color = C.ink) {
  return [
    circle(x, y - 13 * s, 4 * s, color, 'none', 0),
    path(`M${x - 6 * s},${y + 8 * s} L${x - 5 * s},${y - 6 * s} Q${x},${y - 9 * s} ${x + 5 * s},${y - 6 * s} L${x + 6 * s},${y + 8 * s} Z`, { fill: color, stroke: 'none' }),
  ];
}

export function iconHouse(x, y, s = 1, color = G.brown) {
  return path(`M${x - 10 * s},${y - 1 * s} L${x},${y - 11 * s} L${x + 10 * s},${y - 1 * s} L${x + 7 * s},${y - 1 * s} L${x + 7 * s},${y + 9 * s} L${x - 7 * s},${y + 9 * s} L${x - 7 * s},${y - 1 * s} Z`, { fill: color, stroke: '#ffffff', sw: 1 });
}

export function iconTree(x, y, s = 1, color = G.green) {
  return [
    rect(x - 1.5 * s, y, 3 * s, 8 * s, { fill: G.brown, stroke: 'none' }),
    path(`M${x},${y - 14 * s} L${x + 8 * s},${y + 1 * s} L${x - 8 * s},${y + 1 * s} Z`, { fill: color, stroke: 'none' }),
  ];
}

export function iconMountain(x, y, s = 1, color = '#a8a29e') {
  return path(`M${x - 11 * s},${y + 6 * s} L${x - 3 * s},${y - 7 * s} L${x + 1 * s},${y - 1 * s} L${x + 4 * s},${y - 5 * s} L${x + 11 * s},${y + 6 * s} Z`, { fill: color, stroke: '#78716c', sw: 0.8 });
}

export function iconStar(x, y, r = 8, color = G.gold) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]);
  }
  return poly(pts, { fill: color, stroke: '#ffffff', sw: 0.8 });
}

export function iconWave(x, y, w = 24, color = C.blue, sw = 1.8) {
  const q = w / 4;
  return path(`M${x - w / 2},${y} Q${x - w / 2 + q / 2},${y - 4} ${x - w / 2 + q},${y} T${x},${y} T${x + q},${y} T${x + w / 2},${y}`, { stroke: color, sw });
}

/** Skull-and-crossbones warning sign (red triangle) for mine maps/rules. */
export function iconSkull(x, y, s = 1) {
  return [
    path(`M${x},${y - 14 * s} L${x + 14 * s},${y + 10 * s} L${x - 14 * s},${y + 10 * s} Z`, { fill: G.red, stroke: '#ffffff', sw: 1.2 }),
    circle(x, y + 1 * s, 4.2 * s, '#ffffff', 'none', 0),
    rect(x - 2.4 * s, y + 3.5 * s, 4.8 * s, 3 * s, { fill: '#ffffff', stroke: 'none' }),
    circle(x - 1.6 * s, y + 0.6 * s, 1.1 * s, G.red, 'none', 0),
    circle(x + 1.6 * s, y + 0.6 * s, 1.1 * s, G.red, 'none', 0),
  ];
}

/** Red "X" mark. */
export function cross(x, y, r = 8, color = G.red, sw = 3) {
  return [line(x - r, y - r, x + r, y + r, { stroke: color, sw }), line(x - r, y + r, x + r, y - r, { stroke: color, sw })];
}

/** Green tick mark. */
export function tick(x, y, r = 8, color = G.green, sw = 3) {
  return path(`M${x - r},${y} L${x - r / 3},${y + r * 0.7} L${x + r},${y - r * 0.8}`, { stroke: color, sw });
}

// ---------------------------------------------------------------------------
// Maps: Cambodia

// Hand-traced Cambodia outline (about 70 points, approximate) — same as the History kit.
export const KH = [
  [102.91, 11.64], [102.85, 11.9], [102.76, 12.08], [102.7, 12.35], [102.53, 12.62], [102.47, 12.95], [102.4, 13.17],
  [102.35, 13.4], [102.48, 13.56], [102.56, 13.66], [102.72, 13.78], [102.88, 14.02], [103.15, 14.32], [103.55, 14.42],
  [104.05, 14.36], [104.55, 14.4], [104.95, 14.38], [105.2, 14.35], [105.45, 14.1], [105.65, 14.0], [105.9, 13.93],
  [106.15, 14.05], [106.45, 14.55], [106.75, 14.42], [107.05, 14.42], [107.38, 14.62], [107.55, 14.69], [107.48, 14.35],
  [107.6, 13.95], [107.62, 13.45], [107.48, 13.0], [107.55, 12.65], [107.55, 12.35], [107.3, 12.28], [107.0, 12.1],
  [106.75, 12.02], [106.45, 11.85], [106.42, 11.68], [106.15, 11.72], [105.95, 11.62], [105.85, 11.42], [106.15, 11.3],
  [106.22, 11.08], [106.05, 10.95], [105.85, 11.0], [105.6, 10.92], [105.3, 10.88], [105.05, 10.92], [104.95, 10.8],
  [104.75, 10.55], [104.55, 10.45], [104.45, 10.42], [104.3, 10.52], [104.15, 10.58], [103.95, 10.55], [103.75, 10.48],
  [103.55, 10.58], [103.48, 10.68], [103.62, 10.82], [103.7, 10.98], [103.45, 11.0], [103.22, 10.92], [103.1, 11.12],
  [103.08, 11.4], [102.96, 11.58], [102.91, 11.64],
];
export const TONLE_SAP = [[103.62, 13.13], [103.85, 13.2], [104.05, 13.08], [104.3, 12.85], [104.52, 12.55], [104.5, 12.42], [104.3, 12.52], [104.05, 12.75], [103.8, 12.92], [103.62, 13.0]];
export const TS_RIVER = [[104.5, 12.43], [104.62, 12.25], [104.72, 12.05], [104.85, 11.8], [104.93, 11.58]];
export const MEKONG = [[105.9, 13.95], [105.95, 13.6], [105.97, 13.3], [106.0, 12.9], [106.02, 12.5], [105.92, 12.25], [105.72, 12.08], [105.46, 11.98], [105.25, 11.85], [105.05, 11.7], [104.93, 11.57], [105.08, 11.4], [105.25, 11.25], [105.18, 11.05], [105.12, 10.92]];
export const BASSAC = [[104.93, 11.56], [104.98, 11.3], [105.02, 11.08], [105.05, 10.93]];

/** Province towns (capital → [lon, lat], Khmer name). */
export const PROV = {
  pp: [104.92, 11.56, 'ភ្នំពេញ'],
  kdl: [104.95, 11.48, 'កណ្ដាល'],
  kcm: [105.46, 11.99, 'កំពង់ចាម'],
  tbk: [105.65, 11.91, 'ត្បូងឃ្មុំ'],
  pvg: [105.32, 11.48, 'ព្រៃវែង'],
  svr: [105.8, 11.09, 'ស្វាយរៀង'],
  tak: [104.78, 10.99, 'តាកែវ'],
  ksp: [104.52, 11.45, 'កំពង់ស្ពឺ'],
  kch: [104.67, 12.25, 'កំពង់ឆ្នាំង'],
  kth: [104.89, 12.71, 'កំពង់ធំ'],
  pst: [103.92, 12.54, 'ពោធិ៍សាត់'],
  btb: [103.2, 13.1, 'បាត់ដំបង'],
  bmc: [102.97, 13.59, 'បន្ទាយមានជ័យ'],
  srp: [103.86, 13.36, 'សៀមរាប'],
  omc: [103.52, 14.18, 'ឧត្ដរមានជ័យ'],
  pvh: [104.98, 13.81, 'ព្រះវិហារ'],
  stt: [105.97, 13.52, 'ស្ទឹងត្រែង'],
  rtk: [106.98, 13.74, 'រតនគិរី'],
  mdk: [107.19, 12.45, 'មណ្ឌលគិរី'],
  kra: [106.02, 12.49, 'ក្រចេះ'],
  kk: [102.98, 11.62, 'កោះកុង'],
  shv: [103.52, 10.63, 'ព្រះសីហនុ'],
  kpt: [104.18, 10.61, 'កំពត'],
  kep: [104.32, 10.48, 'កែប'],
  pln: [102.61, 12.85, 'ប៉ៃលិន'],
};

export const khView = (w = 760, o = {}) => mapView({ lon: o.lon ?? [102.1, 107.9], lat: o.lat ?? [10.2, 14.9], x: o.x ?? 0, y: o.y ?? 0, w });

/** Neighbours, Cambodia (traced), lake and rivers. */
export function khBase(v, o = {}) {
  return [
    landExtras(v),
    countries(v, ALL, { fill: H.land }),
    countries(v, ['KHM'], { fill: H.land, stroke: 'none' }),
    geoLine(v, KH, { close: true, fill: o.fill ?? '#fdf6e3', stroke: o.stroke ?? C.amber, sw: 1.6 }),
    o.lake === false ? '' : geoLine(v, TONLE_SAP, { close: true, fill: H.sea, stroke: H.seaLine, sw: 1 }),
    o.rivers === false ? '' : geoLine(v, TS_RIVER, { stroke: H.seaLine, sw: 2 }),
    o.rivers === false ? '' : geoLine(v, MEKONG, { stroke: H.seaLine, sw: 2.6 }),
    o.rivers === false ? '' : geoLine(v, BASSAC, { stroke: H.seaLine, sw: 1.8 }),
    o.neighbours === false
      ? ''
      : [
          geoLbl(v, 101.2, 14.4, 'ថៃ', { size: 15, color: C.mute }),
          geoLbl(v, 106.0, 14.75, 'ឡាវ', { size: 15, color: C.mute }),
          geoLbl(v, 107.2, 11.2, 'វៀតណាម', { size: 15, color: C.mute }),
          geoLbl(v, 102.7, 10.55, 'ឈូងសមុទ្រថៃ', { size: 13, italic: true, color: C.blue }),
        ],
  ];
}

function geoLbl(v, lo, la, s, o) {
  const [x, y] = v.p(lo, la);
  return label(x, y, s, o);
}

/** Town dot + label from PROV key. */
export function town(v, key, o = {}) {
  const [lo, la, name] = PROV[key];
  const [x, y] = v.p(lo, la);
  const { r = 3.6, dot = C.ink, dx = 7, dy = 4, anchor = 'start', size = 12.5, name: nm = name, square = false, weight = 400, color = C.ink } = o;
  return [
    square
      ? `<rect x="${(x - 4.5).toFixed(1)}" y="${(y - 4.5).toFixed(1)}" width="9" height="9" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`
      : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`,
    nm ? label(x + dx, y + dy, nm, { size, anchor, weight, color }) : '',
  ];
}

// ---------------------------------------------------------------------------
// Maps: continents missing from the 110m extract (coarse, approximate)

const AFRICA = [[-17, 21], [-17, 15], [-12, 8], [-8, 4.5], [-2, 5], [5, 6], [9, 4], [9.5, 2], [9, -1], [12, -5], [13, -9], [12, -17], [15, -27], [18, -33], [20, -35], [25, -34], [28, -33], [32, -29], [35, -24], [35, -20], [40, -15], [40, -10], [39, -6], [41, -2], [43, 0], [48, 4], [51, 11], [44, 11], [43, 12], [39, 16], [37, 21], [35, 24], [34, 28], [32, 31], [25, 32], [20, 31], [15, 32], [10, 34], [10, 37], [3, 37], [-2, 35], [-6, 36], [-10, 30], [-13, 27], [-17, 21]];
const MADAGASCAR = [[44, -25], [47, -25], [50, -15], [49, -12], [44, -16], [43, -22]];
const SOUTH_AMERICA = [[-77, 8], [-72, 12], [-63, 11], [-60, 8], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -35], [-57, -38], [-62, -39], [-65, -42], [-65, -47], [-68, -51], [-69, -55], [-72, -53], [-75, -47], [-73, -40], [-72, -30], [-70, -18], [-75, -15], [-81, -6], [-80, -1], [-78, 2], [-79, 8]];
const GREENLAND = [[-73, 78], [-60, 82], [-35, 83], [-20, 81], [-18, 76], [-22, 70], [-30, 68], [-40, 65], [-43, 60], [-48, 61], [-53, 66], [-55, 70], [-60, 76], [-73, 78]];
const NZ_N = [[173, -35], [178, -37.5], [177, -39], [175, -41.5], [174, -39.5], [173, -35]];
const NZ_S = [[174, -41], [172, -41], [168, -44.5], [166.5, -46], [169, -46.7], [171, -44], [174, -41]];
const ICELAND_FIX = [];

/** Land underlay for the areas the 110m extract doesn't cover. */
export function landExtras(v, o = {}) {
  const st = { close: true, fill: o.fill ?? H.land, stroke: o.stroke ?? H.landLine, sw: 0.8 };
  return [AFRICA, MADAGASCAR, SOUTH_AMERICA, GREENLAND, NZ_N, NZ_S, ...ICELAND_FIX].map((ring) => geoLine(v, ring, st));
}

// ---------------------------------------------------------------------------
// Maps: United States extras

export const LAKES = [
  [[-92.1, 46.7], [-90, 47.5], [-88, 48.5], [-86, 48.8], [-84.8, 47.5], [-84.5, 46.5], [-86.5, 46.5], [-88, 46.9], [-90, 46.6]],
  [[-87.8, 41.7], [-87.2, 41.6], [-86.4, 42.5], [-86.2, 44], [-85.5, 45.2], [-85, 45.8], [-86.5, 45.8], [-87.5, 45], [-88, 44], [-87.8, 42.5]],
  [[-84.6, 45.9], [-83.5, 46.1], [-81.5, 46], [-80.5, 45.5], [-80.2, 44.8], [-81.4, 44.5], [-81.7, 43.3], [-82.4, 43], [-82.9, 44], [-83.4, 44], [-83.9, 45.3]],
  [[-83.4, 41.7], [-82.5, 41.4], [-81, 41.6], [-79, 42.7], [-79.2, 42.9], [-81, 42.6], [-82.5, 42.1]],
  [[-79.8, 43.3], [-79, 43.2], [-77, 43.3], [-76.3, 43.9], [-77.5, 44], [-79.2, 43.7]],
];
export const MISSISSIPPI = [[-95.2, 47.2], [-93.2, 45], [-91.2, 43.5], [-90.6, 41.5], [-91.4, 40.3], [-90.2, 38.6], [-89.2, 37], [-89.6, 35], [-90.9, 33.5], [-91.4, 31.5], [-90.1, 29.95], [-89.3, 29.1]];
export const MISSOURI = [[-111.5, 47.5], [-104, 48], [-100.8, 46.8], [-100.4, 44.4], [-97.4, 42.8], [-96, 41.3], [-94.6, 39.1], [-92, 38.6], [-90.2, 38.8]];
export const OHIO = [[-80, 40.4], [-82, 38.5], [-84.5, 39.1], [-85.8, 38.2], [-87.6, 37.9], [-89.2, 37]];
export const ST_LAWRENCE = [[-76.3, 44.1], [-75, 45], [-73.5, 45.5], [-71.2, 46.8], [-68, 48.6], [-64.5, 49.5]];

export const usView = (w = 760, o = {}) => mapView({ lon: o.lon ?? [-126, -65], lat: o.lat ?? [23.5, 50.5], x: o.x ?? 0, y: o.y ?? 0, w });

/** USA (lower 48) base: neighbours, USA, Great Lakes, main rivers. */
export function usBase(v, o = {}) {
  return [
    landExtras(v),
    countries(v, ALL, { fill: H.land }),
    countries(v, ['USA'], { fill: o.fill ?? '#fdf6e3', stroke: o.stroke ?? C.amber, sw: 1.4 }),
    LAKES.map((r) => geoLine(v, r, { close: true, fill: H.sea, stroke: H.seaLine, sw: 0.8 })),
    o.rivers === false
      ? ''
      : [
          geoLine(v, MISSISSIPPI, { stroke: H.seaLine, sw: 2.2 }),
          geoLine(v, MISSOURI, { stroke: H.seaLine, sw: 1.6 }),
          geoLine(v, OHIO, { stroke: H.seaLine, sw: 1.6 }),
        ],
    o.labels === false
      ? ''
      : [
          geoLbl(v, -100, 54, 'កាណាដា', { size: 14, color: C.mute }),
          geoLbl(v, -104, 26.5, 'ម៉ិកស៊ិក', { size: 14, color: C.mute }),
          geoLbl(v, -123, 33, 'មហាសមុទ្រ', { size: 13, italic: true, color: C.blue }),
          geoLbl(v, -123, 31.3, 'ប៉ាស៊ីហ្វិក', { size: 13, italic: true, color: C.blue }),
          geoLbl(v, -69, 35.5, 'មហាសមុទ្រ', { size: 13, italic: true, color: C.blue }),
          geoLbl(v, -69, 33.8, 'អាត្លង់ទិក', { size: 13, italic: true, color: C.blue }),
          geoLbl(v, -90, 25.3, 'ឈូងសមុទ្រម៉ិកស៊ិក', { size: 12.5, italic: true, color: C.blue }),
        ],
  ];
}

/** US cities [lon, lat, Khmer name]. */
export const USC = {
  ny: [-74.0, 40.7, 'ញូយ៉ក'],
  bos: [-71.06, 42.36, 'បូស្តុន'],
  phi: [-75.16, 39.95, 'ភីឡាដែលភី'],
  bal: [-76.6, 39.3, 'បាល់ទីម័រ'],
  was: [-77.04, 38.9, 'វ៉ាស៊ីនតោន'],
  chi: [-87.63, 41.88, 'ឈីកាហ្គោ'],
  det: [-83.05, 42.33, 'ដេត្រូយ'],
  pit: [-80.0, 40.44, 'ភីតស្បឺក'],
  cle: [-81.69, 41.5, 'ក្លីវឡែន'],
  atl: [-84.39, 33.75, 'អាត្លង់តា'],
  mia: [-80.19, 25.76, 'ម៉ៃអាមី'],
  hou: [-95.37, 29.76, 'ហ៊ូស្តុន'],
  dal: [-96.8, 32.78, 'ដាឡាស'],
  no: [-90.07, 29.95, 'នូវែលអ័រឡេអង់'],
  den: [-104.99, 39.74, 'ដង់វែរ'],
  phx: [-112.07, 33.45, 'ហ្វីនិច'],
  la: [-118.24, 34.05, 'ឡូសអង់សឺឡេស'],
  sd: [-117.16, 32.72, 'សាន់ឌីអេហ្គោ'],
  sf: [-122.42, 37.77, 'សាន់ហ្វ្រាន់ស៊ីស្កូ'],
  sea: [-122.33, 47.61, 'ស៊ីអាថល'],
  stl: [-90.2, 38.63, 'សាំងល្វី'],
  min: [-93.27, 44.98, 'មីនីយ៉ាប៉ូលីស'],
};

/** City from USC. */
export function ucity(v, key, o = {}) {
  const [lo, la, name] = USC[key];
  const [x, y] = v.p(lo, la);
  const { r = 3.6, dot = C.ink, dx = 7, dy = 4, anchor = 'start', size = 12, name: nm = name, weight = 400, color = C.ink } = o;
  return [
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`,
    nm ? label(x + dx, y + dy, nm, { size, anchor, weight, color }) : '',
  ];
}

// ---------------------------------------------------------------------------
// Maps: Europe

export const EU27 = ['AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE'];
export const euView = (w = 760, o = {}) => mapView({ lon: o.lon ?? [-11, 34], lat: o.lat ?? [34, 71], x: o.x ?? 0, y: o.y ?? 0, w });

/** European cities [lon, lat, Khmer name]. */
export const EUC = {
  lon: [-0.13, 51.5, 'ឡុងដ៍'],
  par: [2.35, 48.86, 'ប៉ារីស'],
  bru: [4.35, 50.85, 'ប្រ៊ុចសែល'],
  ams: [4.9, 52.37, 'អាំស្ទែដាម'],
  fra: [8.68, 50.11, 'ហ្វ្រង់ហ្វើត'],
  ber: [13.4, 52.52, 'ប៊ែកឡាំង'],
  ham: [10.0, 53.55, 'ហាំប៊ួ'],
  mun: [11.58, 48.14, 'មុយនិច'],
  mil: [9.19, 45.46, 'មីឡង់'],
  rom: [12.5, 41.9, 'រ៉ូម'],
  mad: [-3.7, 40.42, 'ម៉ាឌ្រីដ'],
  bcn: [2.17, 41.39, 'បាសេឡូណា'],
  lis: [-9.14, 38.72, 'លីសបោន'],
  dub: [-6.26, 53.35, 'ឌុយប្លាំង'],
  cph: [12.57, 55.68, 'កូប៉ិនហាក'],
  sto: [18.07, 59.33, 'ស្តុកខុម'],
  hel: [24.94, 60.17, 'ហែលស៊ីនគី'],
  war: [21.01, 52.23, 'វ៉ារស្សូវី'],
  pra: [14.42, 50.08, 'ប្រាក'],
  vie: [16.37, 48.21, 'វីយែន'],
  bud: [19.04, 47.5, 'ប៊ុយដាប៉ែស'],
  ath: [23.73, 37.98, 'អាថែន'],
  str: [7.75, 48.58, 'ស្ត្រាសបួ'],
  lux: [6.13, 49.61, 'លុចសំបួ'],
  rur: [7.0, 51.45, 'រួរ'],
  tur: [7.69, 45.07, 'តូរីន'],
  zur: [8.54, 47.37, 'ស៊ូរិច'],
  gen: [8.93, 44.41, 'ហ្សេណូវ'],
  buc: [26.1, 44.43, 'ប៊ុយការ៉េស'],
  sof: [23.32, 42.7, 'សូហ្វ៊ីយ៉ា'],
  rig: [24.1, 56.95, 'រីហ្គា'],
  nic: [33.36, 35.17, 'នីកូស៊ី'],
};

/** City from EUC. */
export function ecity(v, key, o = {}) {
  const [lo, la, name] = EUC[key];
  const [x, y] = v.p(lo, la);
  const { r = 3.4, dot = C.ink, dx = 6, dy = 4, anchor = 'start', size = 11.5, name: nm = name, weight = 400, color = C.ink, square = false } = o;
  return [
    square
      ? `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`
      : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`,
    nm ? label(x + dx, y + dy, nm, { size, anchor, weight, color }) : '',
  ];
}

/** Europe base: all countries pale, EU-27 (or a fills map) highlighted. */
export function euBase(v, o = {}) {
  const fills = o.fills ?? Object.fromEntries(EU27.map((c) => [c, o.euFill ?? '#fdf6e3']));
  return [landExtras(v), countries(v, ALL, { fill: H.land, fills, stroke: H.landLine, sw: 0.7 })];
}

/** Escape helper for raw SVG strings. */
export { esc };

/**
 * Nodes on an ellipse joined by straight arrows that stop just outside each box.
 * Returns { P: [[x, y]…], arrows } so the caller draws its own boxes on top.
 */
export function ringCycle(cx, cy, rx, ry, n, { hw = 92, hh = 28, color = C.mute, sw = 2.2, pad = 10, start = -Math.PI / 2 } = {}) {
  const P = Array.from({ length: n }, (_, i) => {
    const a = start + (i * 2 * Math.PI) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  const exit = (dx, dy) => Math.min(dx ? hw / Math.abs(dx) : 1e9, dy ? hh / Math.abs(dy) : 1e9);
  const arrows = P.map(([x1, y1], i) => {
    const [x2, y2] = P[(i + 1) % n];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const k = exit(dx, dy) + pad / Math.hypot(dx, dy);
    return arr(x1 + dx * k, y1 + dy * k, x2 - dx * k, y2 - dy * k, color, { sw });
  });
  return { P, arrows };
}

/** Swatch legend with right-aligned values: rows [[value, color, label]]. */
export function valueKey(x, y, w, rows, o = {}) {
  const { step = 38, size = 14, fmt = (v) => `${v}%` } = o;
  return rows.map(([v, c, l], i) => [
    rect(x, y + i * step - 15, 20, 20, { fill: c, stroke: 'none', rx: 3 }),
    t(x + 30, y + i * step, l, { size, anchor: 'start' }),
    t(x + w, y + i * step, fmt(v), { size, weight: 700, anchor: 'end' }),
  ]);
}
