// Tiny SVG drawing kit for the chemistry lesson diagrams.
export const C = {
  ink: '#1f2937',
  mute: '#64748b',
  line: '#334155',
  glass: '#94a3b8',
  violet: '#7c3aed',
  violetL: '#ede9fe',
  cyan: '#0891b2',
  cyanL: '#cffafe',
  rose: '#e11d48',
  roseL: '#ffe4e6',
  amber: '#d97706',
  amberL: '#fef3c7',
  emerald: '#059669',
  emeraldL: '#d1fae5',
  blue: '#2563eb',
  blueL: '#dbeafe',
  water: '#bfdbfe',
  O: '#ef4444',
  H: '#f8fafc',
  N: '#3b82f6',
  Cl: '#22c55e',
  Na: '#a78bfa',
  Ccol: '#475569',
};

const FONT =
  "'Noto Sans Khmer','Khmer Sangam MN','Khmer MN','Khmer UI','Leelawadee UI','Khmer OS',sans-serif";

const MARKER_COLORS = ['ink', 'mute', 'violet', 'cyan', 'rose', 'amber', 'emerald', 'blue'];

export function svg(w, h, body) {
  const markers = MARKER_COLORS.map(
    (k) =>
      `<marker id="ah-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C[k]}"/></marker>`,
  ).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}">
<defs>${markers}</defs>
<rect width="${w}" height="${h}" fill="#fbfaf5"/>
${body.flat(Infinity).filter(Boolean).join('\n')}
</svg>
`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function text(x, y, s, o = {}) {
  const {
    size = 15,
    anchor = 'middle',
    color = C.ink,
    weight = 400,
    italic = false,
  } = o;
  return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`;
}

/** Multi-line centred text. */
export function lines(x, y, arr, o = {}) {
  const lh = o.lh ?? (o.size ?? 15) * 1.45;
  return arr.map((s, i) => text(x, y + i * lh, s, o));
}

export function circle(x, y, r, fill, stroke = C.line, sw = 1.2) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

export function atom(x, y, r, fill, label, o = {}) {
  return [
    circle(x, y, r, fill, o.stroke ?? C.line, o.sw ?? 1.2),
    label ? text(x, y + (o.size ?? Math.max(10, r * 0.85)) * 0.36, label, { size: o.size ?? Math.max(10, r * 0.85), color: o.color ?? C.ink, weight: 600 }) : '',
  ];
}

export function rect(x, y, w, h, o = {}) {
  const { fill = 'none', stroke = C.line, sw = 1.5, rx = 0, dash } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}

export function line(x1, y1, x2, y2, o = {}) {
  const { stroke = C.line, sw = 1.5, dash, cap = 'round' } = o;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}

export function path(d, o = {}) {
  const { fill = 'none', stroke = C.line, sw = 1.5, dash, join = 'round', opacity } = o;
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="${join}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${opacity != null ? ` opacity="${opacity}"` : ''}/>`;
}

export function poly(pts, o = {}) {
  const { fill = 'none', stroke = C.line, sw = 1.6, close = true, dash } = o;
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + (close ? ' Z' : '');
  return path(d, { fill, stroke, sw, dash });
}

/** Arrow from (x1,y1) to (x2,y2). color is a key of C. */
export function arrow(x1, y1, x2, y2, color = 'ink', o = {}) {
  const { sw = 2, dash, both = false } = o;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C[color]}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ah-${color})"${both ? ` marker-start="url(#ah-${color})"` : ''}/>`;
}

/** Curved arrow through a control point. */
export function curveArrow(x1, y1, cx, cy, x2, y2, color = 'ink', o = {}) {
  const { sw = 2, dash } = o;
  return `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke="${C[color]}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#ah-${color})"/>`;
}

/** Equilibrium half-arrows (⇌) centred at x,y with given length. */
export function eqArrows(x, y, len = 50, color = 'ink') {
  const c = C[color];
  return [
    path(`M${x - len / 2},${y - 3} L${x + len / 2},${y - 3} L${x + len / 2 - 8},${y - 9}`, { stroke: c, sw: 1.8 }),
    path(`M${x + len / 2},${y + 3} L${x - len / 2},${y + 3} L${x - len / 2 + 8},${y + 9}`, { stroke: c, sw: 1.8 }),
  ];
}

/** Regular polygon. rot in degrees (0 = first vertex at the right). */
export function regular(cx, cy, r, n, rot = -90) {
  return Array.from({ length: n }, (_, i) => {
    const a = ((rot + (360 / n) * i) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

/** n-gon built on edge p1→p2, lying to the left of the direction p1→p2 (sign=1) or right (sign=-1). */
export function onEdge(p1, p2, n, sign = 1) {
  const pts = [p1, p2];
  const ext = ((2 * Math.PI) / n) * sign;
  let [px, py] = p2;
  let dx = p2[0] - p1[0];
  let dy = p2[1] - p1[1];
  for (let i = 2; i < n; i++) {
    const ndx = dx * Math.cos(ext) - dy * Math.sin(ext);
    const ndy = dx * Math.sin(ext) + dy * Math.cos(ext);
    dx = ndx;
    dy = ndy;
    px += dx;
    py += dy;
    pts.push([px, py]);
  }
  return pts;
}

export const centroid = (pts) => [
  pts.reduce((s, p) => s + p[0], 0) / pts.length,
  pts.reduce((s, p) => s + p[1], 0) / pts.length,
];

/** Deterministic pseudo-random generator. */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** Scatter n points in a box without heavy overlap. */
export function scatter(n, x, y, w, h, minD, seed = 7) {
  const r = rng(seed);
  const pts = [];
  let guard = 0;
  while (pts.length < n && guard++ < 5000) {
    const p = [x + r() * w, y + r() * h];
    if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= minD)) pts.push(p);
  }
  return pts;
}

/** Beaker: open top, x,y = top-left, w,h. level 0..1 of liquid. */
export function beaker(x, y, w, h, liquid = C.water, level = 0.6) {
  const ly = y + h * (1 - level);
  return [
    liquid ? `<path d="M${x + 2},${ly} L${x + w - 2},${ly} L${x + w - 2},${y + h - 8} Q${x + w - 2},${y + h - 2} ${x + w - 8},${y + h - 2} L${x + 8},${y + h - 2} Q${x + 2},${y + h - 2} ${x + 2},${y + h - 8} Z" fill="${liquid}" opacity="0.85"/>` : '',
    path(`M${x - 6},${y} L${x},${y + 6} L${x},${y + h - 8} Q${x},${y + h} ${x + 8},${y + h} L${x + w - 8},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 8} L${x + w},${y}`, { stroke: C.glass, sw: 2.2 }),
  ];
}

/** Erlenmeyer flask centred at cx, top y, height h, base width bw. */
export function flask(cx, y, h, bw, liquid = C.water, level = 0.35, o = {}) {
  const nw = o.neck ?? 22;
  const nh = h * 0.32;
  const yb = y + h;
  const outline = `M${cx - nw / 2},${y} L${cx - nw / 2},${y + nh} L${cx - bw / 2},${yb - 6} Q${cx - bw / 2},${yb} ${cx - bw / 2 + 8},${yb} L${cx + bw / 2 - 8},${yb} Q${cx + bw / 2},${yb} ${cx + bw / 2},${yb - 6} L${cx + nw / 2},${y + nh} L${cx + nw / 2},${y}`;
  const out = [];
  if (liquid) {
    const lh = (h - nh) * level;
    const ly = yb - lh;
    const t = (ly - (y + nh)) / (yb - 6 - (y + nh));
    const half = nw / 2 + (bw / 2 - nw / 2) * t;
    out.push(`<path d="M${cx - half + 2},${ly} L${cx + half - 2},${ly} L${cx + bw / 2 - 2},${yb - 6} Q${cx + bw / 2 - 2},${yb - 2} ${cx + bw / 2 - 9},${yb - 2} L${cx - bw / 2 + 9},${yb - 2} Q${cx - bw / 2 + 2},${yb - 2} ${cx - bw / 2 + 2},${yb - 6} Z" fill="${liquid}" opacity="0.85"/>`);
  }
  out.push(path(outline, { stroke: C.glass, sw: 2.2 }));
  return out;
}

/** Test tube: x centre, y top, w, h; liquid level 0..1, sediment colour at the bottom. */
export function testTube(cx, y, w, h, liquid = C.water, level = 0.5, sediment) {
  const x = cx - w / 2;
  const r = w / 2;
  const out = [];
  if (liquid) {
    const ly = y + (h - r) * (1 - level);
    out.push(`<path d="M${x + 2},${ly} L${x + w - 2},${ly} L${x + w - 2},${y + h - r} A${r - 2},${r - 2} 0 0 1 ${x + 2},${y + h - r} Z" fill="${liquid}" opacity="0.85"/>`);
  }
  if (sediment) {
    out.push(`<path d="M${x + 2},${y + h - r - 6} L${x + w - 2},${y + h - r - 6} L${x + w - 2},${y + h - r} A${r - 2},${r - 2} 0 0 1 ${x + 2},${y + h - r} Z" fill="${sediment}" stroke="${C.mute}" stroke-width="0.6"/>`);
  }
  out.push(path(`M${x - 3},${y} L${x},${y + 3} L${x},${y + h - r} A${r},${r} 0 0 0 ${x + w},${y + h - r} L${x + w},${y + 3} L${x + w + 3},${y}`, { stroke: C.glass, sw: 2 }));
  return out;
}

export function bubbles(pts, r = 3) {
  return pts.map(([x, y], i) => circle(x, y, r * (0.7 + (i % 3) * 0.25), '#ffffff', C.glass, 1));
}

/** Water molecule: O at (x,y), H's at ±52° around angle `dir` (degrees, direction the H's point). */
export function water(x, y, dir = 90, s = 1) {
  const out = [];
  for (const da of [-52, 52]) {
    const a = ((dir + da) * Math.PI) / 180;
    out.push(circle(x + Math.cos(a) * 11 * s, y + Math.sin(a) * 11 * s, 5.5 * s, C.H, C.line, 1));
  }
  out.push(circle(x, y, 9 * s, C.O, C.line, 1));
  return out;
}

/** Diatomic molecule centred at x,y. */
export function diatomic(x, y, r1, c1, r2, c2, angle = 0, l1 = '', l2 = '') {
  const a = (angle * Math.PI) / 180;
  const d = (r1 + r2) * 0.7;
  const x1 = x - (Math.cos(a) * d) / 2;
  const y1 = y - (Math.sin(a) * d) / 2;
  const x2 = x + (Math.cos(a) * d) / 2;
  const y2 = y + (Math.sin(a) * d) / 2;
  return [atom(x1, y1, r1, c1, l1, { size: r1 * 0.9 }), atom(x2, y2, r2, c2, l2, { size: r2 * 0.9 })];
}

/** Zig-zag hydrocarbon tail from (x,y) heading in direction `dir` degrees, n segments. */
export function zigzag(x, y, n, seg = 14, dir = 0, amp = 6, o = {}) {
  const a = (dir * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const off = i % 2 ? amp : -amp;
    pts.push([x + ux * seg * i - uy * off, y + uy * seg * i + ux * off]);
  }
  return poly(pts, { close: false, stroke: o.stroke ?? C.line, sw: o.sw ?? 2 });
}

export function panelLabel(x, y, s) {
  return text(x, y, s, { size: 15, weight: 700, color: C.violet });
}

export function bulb(cx, cy, glow = 0) {
  const fill = glow === 0 ? '#e5e7eb' : glow === 1 ? '#fde68a' : '#facc15';
  const out = [];
  if (glow) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r1 = 17;
      const r2 = glow === 1 ? 22 : 30;
      out.push(line(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, { stroke: C.amber, sw: glow === 1 ? 1.2 : 2 }));
    }
  }
  out.push(circle(cx, cy, 13, fill, C.line, 1.3));
  out.push(rect(cx - 6, cy + 12, 12, 8, { fill: '#cbd5e1', sw: 1 }));
  return out;
}
