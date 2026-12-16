// Drawing kit for the Grade 12 Biology lesson figures: the Geography kit (chemistry
// primitives, arrows in any colour, cards, ring cycles) plus a few biology shapes.
//
// Figures are schematic teaching drawings, not to scale; the lesson captions say what
// each one shows.
import { C, G, t, arr, ringCycle, rect, line, svg as baseSvg, title } from '../geography-grade-12/lib.mjs';

export * from '../geography-grade-12/lib.mjs';

/** Biology palette: plant greens, the 2n / n colours used in every life cycle. */
export const B = {
  leaf: '#15803d',
  leafL: '#dcfce7',
  leafM: '#86efac',
  stem: '#a16207',
  stemL: '#fef3c7',
  petal: '#db2777',
  petalL: '#fce7f3',
  pollen: '#ca8a04',
  pollenL: '#fef9c3',
  water: '#2563eb',
  waterL: '#dbeafe',
  sugar: '#ea580c',
  sugarL: '#ffedd5',
  diploid: '#15803d',
  diploidL: '#dcfce7',
  haploid: '#b45309',
  haploidL: '#fef3c7',
  cell: '#f8fafc',
  wall: '#64748b',
  nucleus: '#7c3aed',
  nucleusL: '#ede9fe',
};

export const svg = baseSvg;

const f = (n) => +Number(n).toFixed(2);

/** Ellipse, optionally rotated (degrees) about its centre. */
export function ell(cx, cy, rx, ry, o = {}) {
  const { fill = 'none', stroke = C.line, sw = 1.4, rot = 0, dash, opacity } = o;
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rot ? ` transform="rotate(${rot} ${f(cx)} ${f(cy)})"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${opacity != null ? ` opacity="${opacity}"` : ''}/>`;
}

/**
 * Leader-line label: a dot on the structure at (px, py), an elbow line to (lx, ly)
 * and the text just beyond it (on the side the line points to).
 */
export function callout(px, py, lx, ly, s, o = {}) {
  const { color = C.ink, size = 14, weight = 400, lineColor = C.mute } = o;
  const right = lx >= px;
  return [
    `<circle cx="${f(px)}" cy="${f(py)}" r="2.6" fill="${lineColor}"/>`,
    `<polyline points="${f(px)},${f(py)} ${f(lx - (right ? 14 : -14))},${f(ly)} ${f(lx)},${f(ly)}" fill="none" stroke="${lineColor}" stroke-width="1.2"/>`,
    t(lx + (right ? 6 : -6), ly + size * 0.36, s, { size, color, weight, anchor: right ? 'start' : 'end' }),
  ];
}

/**
 * Life cycle drawn as a ring of two-line boxes. nodes: [[line1, line2, ploidy]] where
 * ploidy 'n' gets the haploid colour and anything else the diploid colour.
 * edges: { i: label } puts a label beside the arrow from node i to node i+1.
 */
export function lifeRing(W, H, heading, nodes, edges = {}, o = {}) {
  const { hw = 108, hh = 30, cy = H / 2 + 14, rx = W / 2 - 150, ry = H / 2 - 92 } = o;
  const cx = W / 2;
  const { P, arrows } = ringCycle(cx, cy, rx, ry, nodes.length, { hw, hh, color: C.mute, sw: 2.2 });
  const out = [title(W, heading), arrows];
  nodes.forEach(([a, b, ploidy], i) => {
    const [x, y] = P[i];
    const hap = ploidy === 'n';
    out.push(
      rect(f(x - hw), f(y - hh), hw * 2, hh * 2, { fill: hap ? B.haploidL : B.diploidL, stroke: hap ? B.haploid : B.diploid, sw: 1.6, rx: 12 }),
      t(x, y - 4, a, { size: 14, weight: 700 }),
      t(x, y + 17, b, { size: 13, color: hap ? B.haploid : B.diploid, weight: 600 }),
    );
  });
  for (const [k, s] of Object.entries(edges)) {
    const i = Number(k);
    const [x1, y1] = P[i];
    const [x2, y2] = P[(i + 1) % nodes.length];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const d = Math.hypot(mx - cx, my - cy) || 1;
    const push = o.labelPush ?? 34;
    const lx = mx + ((cx - mx) / d) * push;
    const ly = my + ((cy - my) / d) * push;
    out.push(t(lx, ly + 5, s, { size: 13, weight: 700, color: G.red }));
  }
  out.push(
    rect(24, H - 40, 18, 18, { fill: B.diploidL, stroke: B.diploid, rx: 4 }),
    t(50, H - 26, 'ជំនាន់ 2n (ស្ព័រភីត)', { size: 13, anchor: 'start' }),
    rect(214, H - 40, 18, 18, { fill: B.haploidL, stroke: B.haploid, rx: 4 }),
    t(240, H - 26, 'ជំនាន់ n (កាម៉េតូភីត)', { size: 13, anchor: 'start' }),
  );
  return out;
}

/** Thin vertical separator + panel heading used by multi-panel figures. */
export function panelHead(x, y, w, s, o = {}) {
  return [t(x + w / 2, y, s, { size: o.size ?? 15, weight: 700, color: o.color ?? C.ink })];
}

