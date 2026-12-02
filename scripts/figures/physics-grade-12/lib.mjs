// Drawing kit for the Grade 12 Physics lesson diagrams: the shared chemistry kit
// (colours, svg wrapper, text, shapes, arrows) plus physics parts — circuits,
// magnets, coils, cylinders and waves.
import { C, arrow, circle, line, path, poly, rect, text } from '../chemistry-grade-12/lib.mjs';

export * from '../chemistry-grade-12/lib.mjs';

export const P = {
  red: '#dc2626',
  redL: '#fee2e2',
  steel: '#cbd5e1',
  steelD: '#64748b',
  copper: '#b45309',
  copperL: '#fde68a',
  gas: '#e0f2fe',
  hot: '#fecaca',
  cold: '#bfdbfe',
  dark: '#0f172a',
};

/** Sine-shaped polyline from x0 to x1 around baseline y. */
export function wave(x0, x1, y, amp, wavelength, o = {}) {
  const { phase = 0, color = C.violet, sw = 2, dash, steps = 160 } = o;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    pts.push([x, y - amp * Math.sin((2 * Math.PI * (x - x0)) / wavelength + phase)]);
  }
  return poly(pts, { close: false, stroke: color, sw, dash });
}

/** Polyline of y = f(x) between x0 and x1 (screen coordinates). */
export function plot(fn, x0, x1, o = {}) {
  const { color = C.violet, sw = 2, dash, steps = 120 } = o;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    pts.push([x, fn(x)]);
  }
  return poly(pts, { close: false, stroke: color, sw, dash });
}

/** Bar magnet: N (red) and S (blue) halves; horizontal unless vertical. */
export function magnet(x, y, w, h, o = {}) {
  const { left = 'S', vertical = false, size = 16 } = o;
  const colOf = (p) => (p === 'N' ? P.red : C.blue);
  const right = left === 'N' ? 'S' : 'N';
  if (vertical) {
    return [
      rect(x, y, w, h / 2, { fill: colOf(left), stroke: C.line, sw: 1.5 }),
      rect(x, y + h / 2, w, h / 2, { fill: colOf(right), stroke: C.line, sw: 1.5 }),
      text(x + w / 2, y + h / 4 + size * 0.35, left, { size, weight: 700, color: '#fff' }),
      text(x + w / 2, y + (3 * h) / 4 + size * 0.35, right, { size, weight: 700, color: '#fff' }),
    ];
  }
  return [
    rect(x, y, w / 2, h, { fill: colOf(left), stroke: C.line, sw: 1.5 }),
    rect(x + w / 2, y, w / 2, h, { fill: colOf(right), stroke: C.line, sw: 1.5 }),
    text(x + w / 4, y + h / 2 + size * 0.35, left, { size, weight: 700, color: '#fff' }),
    text(x + (3 * w) / 4, y + h / 2 + size * 0.35, right, { size, weight: 700, color: '#fff' }),
  ];
}

/** Coil drawn as loops along a horizontal axis from x0 to x1. */
export function coil(x0, x1, y, r, n, o = {}) {
  const { color = P.copper, sw = 2.2 } = o;
  const step = (x1 - x0) / n;
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step;
    out.push(path(`M${x},${y + r} C${x - step * 0.4},${y - r * 0.2} ${x + step * 0.2},${y - r * 1.1} ${x + step * 0.5},${y - r} C${x + step * 0.9},${y - r * 0.9} ${x + step * 1.1},${y + r * 0.6} ${x + step},${y + r}`, { stroke: color, sw }));
  }
  return out;
}

/** Inductor symbol (bumps) along a horizontal wire. */
export function inductor(x0, x1, y, n = 4, o = {}) {
  const { color = C.line, sw = 2 } = o;
  const step = (x1 - x0) / n;
  let d = `M${x0},${y}`;
  for (let i = 0; i < n; i++) d += ` a${step / 2},${step / 2} 0 0 1 ${step},0`;
  return path(d, { stroke: color, sw });
}

/** Resistor (zig-zag) between x0 and x1 on a horizontal wire. */
export function resistor(x0, x1, y, o = {}) {
  const { color = C.line, sw = 2, h = 8 } = o;
  const n = 6;
  const step = (x1 - x0) / n;
  const pts = [[x0, y]];
  for (let i = 0; i < n; i++) pts.push([x0 + step * (i + 0.5), y + (i % 2 ? h : -h)]);
  pts.push([x1, y]);
  return poly(pts, { close: false, stroke: color, sw });
}

/** Battery/cell symbol centred at x on a horizontal wire (long plate = +). */
export function cell(x, y, o = {}) {
  const { label = true } = o;
  return [
    line(x - 5, y - 16, x - 5, y + 16, { stroke: C.line, sw: 2.5 }),
    line(x + 5, y - 9, x + 5, y + 9, { stroke: C.line, sw: 4.5 }),
    label ? text(x - 5, y - 22, '+', { size: 14 }) : '',
    label ? text(x + 7, y - 22, '−', { size: 14 }) : '',
  ];
}

/** Capacitor symbol (two plates) centred at x on a horizontal wire. */
export function capacitor(x, y, o = {}) {
  const { gap = 6, h = 16 } = o;
  return [
    line(x - gap, y - h, x - gap, y + h, { stroke: C.line, sw: 3 }),
    line(x + gap, y - h, x + gap, y + h, { stroke: C.line, sw: 3 }),
  ];
}

/** Meter (A, V, G, mA) as a labelled circle. */
export function meter(x, y, label, o = {}) {
  const { r = 15 } = o;
  return [circle(x, y, r, '#fff', C.line, 2), text(x, y + 5, label, { size: 14, weight: 700 })];
}

/** Open switch from (x0,y) to (x1,y). */
export function switchOpen(x0, x1, y) {
  return [
    circle(x0, y, 3, C.line, C.line, 1),
    circle(x1, y, 3, C.line, C.line, 1),
    line(x0, y, x1 - 4, y - 14, { stroke: C.line, sw: 2 }),
  ];
}

/** Lamp: circle with a cross. */
export function lamp(x, y, r = 12, glow = false) {
  const d = r * 0.7;
  return [
    glow ? circle(x, y, r + 7, '#fef3c7', 'none', 0) : '',
    circle(x, y, r, glow ? '#fde68a' : '#fff', C.line, 2),
    line(x - d, y - d, x + d, y + d, { stroke: C.line, sw: 1.5 }),
    line(x - d, y + d, x + d, y - d, { stroke: C.line, sw: 1.5 }),
  ];
}

/** Diode symbol pointing right, centred at x. */
export function diode(x, y, o = {}) {
  const { s = 12, color = C.line } = o;
  return [
    poly([[x - s, y - s], [x - s, y + s], [x + s * 0.8, y]], { fill: color, stroke: color, sw: 1.5 }),
    line(x + s * 0.8, y - s, x + s * 0.8, y + s, { stroke: color, sw: 2.5 }),
  ];
}

/** AC source symbol. */
export function acSource(x, y, r = 16) {
  return [
    circle(x, y, r, '#fff', C.line, 2),
    path(`M${x - r * 0.6},${y} q${r * 0.3},${-r * 0.6} ${r * 0.6},0 t${r * 0.6},0`, { stroke: C.line, sw: 1.8 }),
  ];
}

/** Cylinder with piston: gas region filled; returns shapes. x,y top-left, w,h. */
export function cylinder(x, y, w, h, pistonY, o = {}) {
  const { gas = P.gas, open = true } = o;
  return [
    rect(x, pistonY, w, y + h - pistonY, { fill: gas, stroke: 'none' }),
    path(`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`, { stroke: C.line, sw: 3 }),
    rect(x + 2, pistonY - 12, w - 4, 12, { fill: P.steelD, stroke: C.line, sw: 1.5 }),
    open ? '' : line(x, y, x + w, y, { stroke: C.line, sw: 3 }),
  ];
}

/** Dashed field line arrow helper. */
export function fieldArrow(x1, y1, x2, y2, color = 'blue') {
  return arrow(x1, y1, x2, y2, color, { sw: 1.6 });
}

/** Dot-in-circle (out of page) or cross (into page) marker. */
export function outOfPage(x, y, r = 7, color = C.blue) {
  return [circle(x, y, r, 'none', color, 1.5), circle(x, y, 1.8, color, color, 1)];
}
export function intoPage(x, y, r = 6, color = C.blue) {
  return [
    line(x - r, y - r, x + r, y + r, { stroke: color, sw: 1.6 }),
    line(x - r, y + r, x + r, y - r, { stroke: color, sw: 1.6 }),
  ];
}

/** Small particle with optional label. */
export function particle(x, y, r, fill, label = '', o = {}) {
  return [
    circle(x, y, r, fill, o.stroke ?? C.line, 1.2),
    label ? text(x, y + Math.max(9, r * 0.8) * 0.36, label, { size: o.size ?? Math.max(9, r * 0.8), weight: 700, color: o.color ?? '#fff' }) : '',
  ];
}

/** Rounded label box. */
export function box(x, y, w, h, label, o = {}) {
  const { fill = '#fff', stroke = C.line, size = 15, color = C.ink, sub } = o;
  return [
    rect(x, y, w, h, { fill, stroke, sw: 2, rx: 8 }),
    text(x + w / 2, y + h / 2 + (sub ? -4 : size * 0.35), label, { size, weight: 600, color }),
    sub ? text(x + w / 2, y + h / 2 + 16, sub, { size: size - 2, color: C.mute }) : '',
  ];
}
