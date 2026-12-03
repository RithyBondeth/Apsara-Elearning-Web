// Drawing kit for the Grade 12 History lesson figures: the shared chemistry kit
// (colours, svg wrapper, text, shapes, arrows) plus maps and diagram parts.
//
// Maps are drawn from Natural Earth 1:110m country outlines (public domain), kept
// in countries-110m.json for just the countries these figures use. Outlines are
// today's borders at a coarse scale, so every historical map is labelled
// approximate in its lesson caption; historical lines that no longer exist
// (zones, old borders, the 17th parallel) are drawn by hand from coordinates.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, arrow, line, path as svgPath, rect, text } from '../chemistry-grade-12/lib.mjs';

export * from '../chemistry-grade-12/lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const GEO = JSON.parse(readFileSync(path.join(here, 'countries-110m.json'), 'utf8')).countries;

/** Extra colours for maps and party/side coding. */
export const H = {
  sea: '#dbeafe',
  seaLine: '#93c5fd',
  land: '#efece3',
  landLine: '#a8a29e',
  red: '#dc2626',
  redL: '#fee2e2',
  green: '#16a34a',
  greenL: '#dcfce7',
  orange: '#ea580c',
  orangeL: '#ffedd5',
  slate: '#475569',
  slateL: '#e2e8f0',
  paper: '#fbfaf5',
  gold: '#ca8a04',
  goldL: '#fef9c3',
  pink: '#db2777',
  pinkL: '#fce7f3',
  teal: '#0d9488',
  tealL: '#ccfbf1',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Text with a paper-coloured halo so it stays readable on top of a map. */
export function label(x, y, s, o = {}) {
  const { size = 14, anchor = 'middle', color = C.ink, weight = 400, halo = H.paper, italic = false } = o;
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''} stroke="${halo}" stroke-width="${Math.max(2.5, size / 4.5)}" stroke-linejoin="round" paint-order="stroke">${esc(s)}</text>`;
}

/**
 * Equirectangular map view. lon/lat are [min, max] in degrees; the map fills
 * width w at (x, y), and its height follows from the cos(latitude) aspect.
 * Longitudes below `wrapBelow` get +360 (for Russia across the 180° meridian).
 */
export function mapView({ lon, lat, x = 0, y = 0, w, wrapBelow = -999 }) {
  const mid = ((lat[0] + lat[1]) / 2) * (Math.PI / 180);
  const k = w / ((lon[1] - lon[0]) * Math.cos(mid));
  const h = (lat[1] - lat[0]) * k;
  const fix = (lo) => (lo < wrapBelow ? lo + 360 : lo);
  const p = (lo, la) => [x + (fix(lo) - lon[0]) * Math.cos(mid) * k, y + (lat[1] - la) * k];
  return { x, y, w, h, p, k: k * Math.cos(mid), fix };
}

const ringPath = (v, ring) =>
  ring.map(([lo, la], i) => {
    const [px, py] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`;
  }).join('') + 'Z';

/** SVG path data for one country (ADM0_A3 code), or '' if it isn't in the data. */
export function countryD(v, code) {
  const polys = GEO[code];
  if (!polys) throw new Error(`No outline for ${code}`);
  return polys.map((poly) => poly.map((ring) => ringPath(v, ring)).join('')).join('');
}

/** Draw countries. fills: { CODE: fill } (or a string for all). */
export function countries(v, codes, o = {}) {
  const { fill = H.land, stroke = H.landLine, sw = 0.8, fills = {}, opacity } = o;
  return codes.map(
    (c) =>
      `<path d="${countryD(v, c)}" fill="${fills[c] ?? fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${opacity != null ? ` opacity="${opacity}"` : ''}/>`,
  );
}

/** Every country in the data set, as a pale background. */
export const ALL = Object.keys(GEO);

/** Polyline through [lon, lat] points (hand-drawn historical lines). */
export function geoLine(v, pts, o = {}) {
  const d = pts.map(([lo, la], i) => {
    const [px, py] = v.p(lo, la);
    return `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');
  return svgPath(d + (o.close ? ' Z' : ''), { stroke: o.stroke ?? C.ink, sw: o.sw ?? 2, dash: o.dash, fill: o.fill ?? 'none', opacity: o.opacity });
}

/** Map frame: sea background, clipped content and border. One map per SVG. */
export function mapFrame(v, body, o = {}) {
  const id = o.id ?? 'map';
  return [
    `<clipPath id="${id}"><rect x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h.toFixed(1)}"/></clipPath>`,
    rect(v.x, v.y, v.w, +v.h.toFixed(1), { fill: H.sea, stroke: 'none' }),
    `<g clip-path="url(#${id})">`,
    body,
    '</g>',
    rect(v.x, v.y, v.w, +v.h.toFixed(1), { stroke: C.mute, sw: 1 }),
  ];
}

/** City dot (capital = square) with a label offset (dx, dy) from it. */
export function city(v, lo, la, name, o = {}) {
  const { capital = false, dx = 7, dy = 4, anchor = 'start', size = 13, color = C.ink, weight = 400, dot = C.ink } = o;
  const [x, y] = v.p(lo, la);
  const mark = capital
    ? `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`
    : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${dot}" stroke="${H.paper}" stroke-width="1.2"/>`;
  return [mark, name ? label(x + dx, y + dy, name, { size, anchor, color, weight }) : ''];
}

/** Label at a geographic point. */
export function geoLabel(v, lo, la, s, o = {}) {
  const [x, y] = v.p(lo, la);
  return label(x, y, s, o);
}

/** Legend: rows of [fill, text] swatches starting at (x, y). */
export function legend(x, y, rows, o = {}) {
  const { size = 13, gap = 22, box = 14, w } = o;
  const out = [];
  if (w) out.push(rect(x - 8, y - 14, w, rows.length * gap + 10, { fill: H.paper, stroke: C.mute, sw: 0.8, rx: 6 }));
  rows.forEach(([fill, s, stroke], i) => {
    const yy = y + i * gap;
    if (fill === 'line') out.push(line(x, yy - 4, x + box, yy - 4, { stroke: stroke ?? C.ink, sw: 2.5, dash: o.dash?.[i] }));
    else out.push(rect(x, yy - box + 2, box, box, { fill, stroke: stroke ?? C.mute, sw: 0.8, rx: 2 }));
    out.push(text(x + box + 7, yy, s, { size, anchor: 'start' }));
  });
  return out;
}

/** Rounded box with a bold title and optional body lines (all centred). */
export function node(x, y, w, h, title, body = [], o = {}) {
  const { fill = C.violetL, stroke = C.violet, size = 15, bodySize = 13, titleColor = C.ink, rx = 10, sw = 1.6, lh } = o;
  const lines = Array.isArray(body) ? body : [body];
  const step = lh ?? bodySize * 1.5;
  const total = (title ? size * 1.35 : 0) + lines.length * step;
  let ty = y + (h - total) / 2 + size;
  const out = [rect(x, y, w, h, { fill, stroke, sw, rx })];
  if (title) {
    out.push(text(x + w / 2, ty, title, { size, weight: 700, color: titleColor }));
    ty += size * 0.35 + step;
  } else {
    ty = y + (h - total) / 2 + bodySize;
  }
  lines.forEach((s, i) => out.push(text(x + w / 2, ty + i * step - (title ? 0 : 0), s, { size: bodySize, color: C.ink })));
  return out;
}

/** Figure title across the top. */
export function title(w, s, o = {}) {
  return text(w / 2, o.y ?? 30, s, { size: o.size ?? 18, weight: 700, color: o.color ?? C.ink });
}

/** Arrow between the facing edges of two boxes given as [x, y, w, h]. */
export function link(a, b, color = 'ink', o = {}) {
  const ca = [a[0] + a[2] / 2, a[1] + a[3] / 2];
  const cb = [b[0] + b[2] / 2, b[1] + b[3] / 2];
  const edge = (box, from, to) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const tx = dx ? box[2] / 2 / Math.abs(dx) : Infinity;
    const ty = dy ? box[3] / 2 / Math.abs(dy) : Infinity;
    const t = Math.min(tx, ty);
    return [from[0] + dx * t, from[1] + dy * t];
  };
  const pad = o.pad ?? 4;
  const [x1, y1] = edge(a, ca, cb);
  const [x2, y2] = edge(b, cb, ca);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return arrow(x1 + ux * pad, y1 + uy * pad, x2 - ux * pad, y2 - uy * pad, color, { sw: o.sw ?? 2, dash: o.dash, both: o.both });
}

/**
 * Horizontal timeline from year y0 to y1 across [x0, x1] at baseline y.
 * ticks: years to label on the axis.
 */
export function axis(x0, x1, y, y0, y1, ticks, o = {}) {
  const X = (yr) => x0 + ((yr - y0) / (y1 - y0)) * (x1 - x0);
  const out = [line(x0, y, x1, y, { stroke: C.line, sw: 2 })];
  for (const t of ticks) {
    out.push(line(X(t), y - 5, X(t), y + 5, { stroke: C.line, sw: 1.5 }));
    out.push(text(X(t), y + 21, String(t), { size: o.size ?? 12, color: C.mute }));
  }
  return { X, body: out };
}
