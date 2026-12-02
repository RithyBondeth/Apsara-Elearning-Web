// Chapter 6 (organic) diagrams.
import {
  C, svg, text, circle, rect, line, poly, arrow, regular, onEdge, centroid,
  zigzag, panelLabel,
} from './lib.mjs';

/** Formula fragment squeezed to an exact width, so boxes can sit behind parts of a formula. */
const piece = (x, y, s, w, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 17}" font-weight="${o.weight ?? 600}" fill="${o.color ?? C.ink}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${s}</text>`;

function benzene(cx, cy, r = 30) {
  const v = regular(cx, cy, r, 6, -90);
  return { v, el: [poly(v, { sw: 2 }), circle(cx, cy, r * 0.58, 'none', C.line, 1.6)] };
}

function subst(v, cx, cy, label, len = 20, color = C.ink) {
  const dx = v[0] - cx;
  const dy = v[1] - cy;
  const d = Math.hypot(dx, dy);
  const ex = v[0] + (dx / d) * len;
  const ey = v[1] + (dy / d) * len;
  const tx = v[0] + (dx / d) * (len + 18);
  const ty = v[1] + (dy / d) * (len + 18) + 5;
  return [line(v[0], v[1], ex, ey, { sw: 2 }), text(tx, ty, label, { size: 14, weight: 700, color })];
}

export const FIGS3 = {
  triglyceride: () => {
    const b = [];
    b.push(rect(40, 50, 100, 240, { fill: C.roseL, stroke: C.rose, rx: 10, dash: '4 3' }));
    b.push(text(90, 40, 'គ្លីសេរ៉ុល', { size: 14, weight: 700, color: C.rose }));
    const ys = [90, 170, 250];
    ys.forEach((y, i) => {
      b.push(text(95, y + 6, i === 1 ? 'HC' : 'H₂C', { size: 17, weight: 600, anchor: 'end' }));
      b.push(line(100, y, 140, y, { sw: 2 }));
      b.push(text(152, y + 6, 'O', { size: 17, weight: 700, color: C.O }));
      b.push(line(164, y, 192, y, { sw: 2 }));
      b.push(text(202, y + 6, 'C', { size: 17, weight: 700 }));
      b.push(line(198, y - 10, 198, y - 30, { sw: 1.8 }), line(206, y - 10, 206, y - 30, { sw: 1.8 }));
      b.push(text(202, y - 36, 'O', { size: 17, weight: 700, color: C.O }));
      if (i < 2) b.push(line(85, y + 12, 85, ys[i + 1] - 16, { sw: 2 }));
    });
    b.push(rect(140, 40, 80, 262, { fill: 'none', stroke: C.amber, rx: 8, dash: '4 3' }));
    b.push(text(180, 322, 'សម្ព័ន្ធអេស្ទែ', { size: 13, weight: 700, color: C.amber }));
    b.push(zigzag(214, ys[0], 18, 22, 0, 7));
    b.push(zigzag(214, ys[1], 18, 22, 0, 7));
    // third chain with a cis kink after 9 segments
    const y3 = ys[2];
    b.push(zigzag(214, y3, 8, 22, 0, 7));
    const kx = 214 + 8 * 22;
    const ky = y3 - 7;
    b.push(line(kx, ky, kx + 22, ky + 9, { sw: 2 }), line(kx + 2, ky + 6, kx + 20, ky + 14, { sw: 1.4, stroke: C.violet }));
    b.push(zigzag(kx + 22, ky + 9, 8, 22, 20, 7));
    b.push(text(kx + 10, ky - 18, 'C=C (cis)', { size: 13, weight: 700, color: C.violet }));
    b.push(text(520, 40, 'ខ្សែអាស៊ីតខ្លាញ់ (ស្អប់ទឹក)', { size: 14, weight: 700, color: C.cyan }));
    b.push(text(560, 214, 'ឆ្អែត៖ ត្រង់', { size: 13, color: C.mute }));
    b.push(text(640, 280, 'មិនឆ្អែត៖ កោង', { size: 13, color: C.violet }));
    return svg(720, 360, b);
  },

  'soap-micelle': () => {
    const b = [];
    // (a) one soap ion
    b.push(panelLabel(40, 30, '(ក)'));
    b.push(circle(70, 80, 14, C.roseL, C.rose, 1.6), text(70, 86, '−', { size: 18, weight: 700, color: C.rose }));
    b.push(zigzag(84, 80, 10, 18, 0, 6));
    b.push(text(70, 125, 'ក្បាល −COO⁻', { size: 13, weight: 700, color: C.rose }), text(70, 143, '(ចូលចិត្តទឹក)', { size: 12, color: C.mute }));
    b.push(text(180, 125, 'កន្ទុយ C₁₅–C₁₇', { size: 13, weight: 700, color: C.amber }), text(180, 143, '(ចូលចិត្តប្រេង)', { size: 12, color: C.mute }));
    // (b) micelle
    b.push(panelLabel(330, 30, '(ខ)'));
    const mc = [420, 110];
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      const hx = mc[0] + Math.cos(a) * 62;
      const hy = mc[1] + Math.sin(a) * 62;
      b.push(zigzag(hx - Math.cos(a) * 10, hy - Math.sin(a) * 10, 4, 11, (a * 180) / Math.PI + 180, 4, { sw: 1.6 }));
      b.push(circle(hx, hy, 9, C.roseL, C.rose, 1.3));
    }
    b.push(text(420, 205, 'មីសែល៖ ក្បាលនៅក្រៅ កន្ទុយនៅក្នុង', { size: 13 }));
    // (c) around an oil drop on fabric
    b.push(panelLabel(40, 245, '(គ)'));
    b.push(rect(40, 380, 640, 26, { fill: '#e0e7ff', stroke: '#a5b4fc' }));
    b.push(text(600, 398, 'សាច់ក្រណាត់', { size: 13, color: '#4338ca' }));
    const oil = [360, 330];
    b.push(`<ellipse cx="${oil[0]}" cy="${oil[1]}" rx="80" ry="44" fill="#fde68a" stroke="${C.amber}" stroke-width="1.6"/>`);
    b.push(text(oil[0], oil[1] + 6, 'ប្រេង / ក្អែល', { size: 14, weight: 700, color: '#92400e' }));
    for (let k = 0; k < 12; k++) {
      const a = Math.PI + (k / 11) * Math.PI;
      const hx = oil[0] + Math.cos(a) * 112;
      const hy = oil[1] + Math.sin(a) * 66;
      const dir = (Math.atan2(oil[1] - hy, oil[0] - hx) * 180) / Math.PI;
      b.push(zigzag(hx + Math.cos((dir * Math.PI) / 180) * 9, hy + Math.sin((dir * Math.PI) / 180) * 9, 3, 11, dir, 4, { sw: 1.6 }));
      b.push(circle(hx, hy, 9, C.roseL, C.rose, 1.3));
    }
    b.push(arrow(500, 300, 560, 260, 'emerald'));
    b.push(text(600, 250, 'ទឹកនាំចេញ', { size: 13, color: C.emerald, weight: 700 }));
    return svg(720, 420, b);
  },

  'peptide-bond': () => {
    const b = [];
    const y1 = 90;
    // Gly
    b.push(piece(40, y1, 'H₂N–CH₂–CO', 130));
    b.push(rect(170, y1 - 22, 38, 30, { fill: C.roseL, stroke: C.rose, rx: 6 }));
    b.push(piece(173, y1, 'OH', 32, { color: C.rose }));
    b.push(text(240, y1, '+', { size: 20 }));
    b.push(rect(262, y1 - 22, 24, 30, { fill: C.roseL, stroke: C.rose, rx: 6 }));
    b.push(piece(266, y1, 'H', 16, { color: C.rose }));
    b.push(piece(288, y1, '–NH–CH(CH₃)–COOH', 210));
    b.push(text(120, y1 + 34, 'គ្លីស៊ីន (Gly)', { size: 13, color: C.mute }), text(390, y1 + 34, 'អាឡានីន (Ala)', { size: 13, color: C.mute }));
    b.push(arrow(300, 140, 300, 190, 'ink'));
    b.push(text(330, 172, '− H₂O', { size: 15, weight: 700, color: C.rose, anchor: 'start' }));
    const y2 = 240;
    b.push(piece(40, y2, 'H₂N–CH₂–', 100));
    b.push(rect(140, y2 - 24, 82, 34, { fill: C.violetL, stroke: C.violet, rx: 6 }));
    b.push(piece(146, y2, 'CO–NH', 70, { color: C.violet }));
    b.push(piece(224, y2, '–CH(CH₃)–COOH', 170));
    b.push(text(420, y2, '+  H₂O', { size: 18, weight: 600, anchor: 'start' }));
    b.push(text(181, y2 + 40, 'សម្ព័ន្ធប៉ិបទីត', { size: 14, weight: 700, color: C.violet }));
    b.push(text(300, y2 + 72, 'ឌីប៉ិបទីត Gly-Ala', { size: 14, color: C.mute }));
    return svg(620, 330, b);
  },

  'nitrobenzene-meta': () => {
    const b = [];
    const start = benzene(80, 130);
    b.push(start.el, subst(start.v[0], 80, 130, 'NO₂'));
    b.push(text(170, 136, '+ HNO₃', { size: 15, weight: 600 }));
    b.push(arrow(220, 130, 280, 130, 'ink'), text(250, 116, 'H₂SO₄', { size: 12, color: C.mute }));
    const prods = [
      [350, 1, 'អរតូ (1,2)', '≈ 6%', C.mute],
      [490, 2, 'មេតា (1,3)', '≈ 93%', C.emerald],
      [630, 3, 'ប៉ារ៉ា (1,4)', '≈ 1%', C.mute],
    ];
    prods.forEach(([cx, vi, name, pct, col]) => {
      const bz = benzene(cx, 130);
      b.push(bz.el, subst(bz.v[0], cx, 130, 'NO₂'), subst(bz.v[vi], cx, 130, 'NO₂', 18, C.rose));
      if (col === C.emerald) b.push(rect(cx - 66, 50, 132, 200, { fill: 'none', stroke: C.emerald, rx: 10, sw: 2 }));
      b.push(text(cx, 222, name, { size: 14, weight: 700, color: col === C.emerald ? C.emerald : C.ink }));
      b.push(text(cx, 242, pct, { size: 14, weight: 700, color: col }));
    });
    b.push(text(400, 290, '−NO₂ ទាញអេឡិចត្រុង → ដឹកនាំក្រុមថ្មីទៅទីតាំងមេតា', { size: 14, color: C.violet, weight: 600 }));
    return svg(720, 310, b);
  },

  'glucose-forms': () => {
    const b = [];
    // (I) open chain
    b.push(panelLabel(110, 26, '(I) ខ្សែត្រង់'));
    const x = 110;
    const rows = [
      ['', 'CHO', ''],
      ['H', 'C', 'OH'],
      ['HO', 'C', 'H'],
      ['H', 'C', 'OH'],
      ['H', 'C', 'OH'],
      ['', 'CH₂OH', ''],
    ];
    rows.forEach(([l, c, r], i) => {
      const y = 60 + i * 44;
      b.push(text(x, y + 6, c, { size: 16, weight: 700, color: i === 0 ? C.rose : C.ink }));
      if (l) b.push(line(x - 30, y, x - 10, y, { sw: 1.6 }), text(x - 34, y + 6, l, { size: 15, anchor: 'end' }));
      if (r) b.push(line(x + 10, y, x + 30, y, { sw: 1.6 }), text(x + 34, y + 6, r, { size: 15, anchor: 'start' }));
      if (i < 5) b.push(line(x, y + 10, x, y + 30, { sw: 1.6 }));
      b.push(text(x - 82, y + 5, String(i + 1), { size: 12, color: C.violet, weight: 700 }));
    });
    // Haworth rings
    const haworth = (cx, cy, label, c1Up) => {
      const P = {
        c1: [cx + 70, cy],
        o: [cx + 38, cy - 28],
        c5: [cx - 38, cy - 28],
        c4: [cx - 70, cy],
        c3: [cx - 38, cy + 28],
        c2: [cx + 38, cy + 28],
      };
      b.push(panelLabel(cx, 26, label));
      b.push(line(...P.c1, ...P.o, { sw: 2 }), line(...P.o, ...P.c5, { sw: 2 }), line(...P.c5, ...P.c4, { sw: 2 }));
      b.push(line(...P.c4, ...P.c3, { sw: 3.5 }), line(...P.c3, ...P.c2, { sw: 6 }), line(...P.c2, ...P.c1, { sw: 3.5 }));
      b.push(circle(...P.o, 10, '#fbfaf5', 'none'), text(P.o[0], P.o[1] + 6, 'O', { size: 16, weight: 700, color: C.O }));
      const sub = (p, up, label, color = C.ink) => {
        const ey = p[1] + (up ? -32 : 32);
        b.push(line(p[0], p[1], p[0], ey, { sw: 1.6 }));
        b.push(text(p[0], up ? ey - 6 : ey + 16, label, { size: 14, weight: 600, color }));
      };
      sub(P.c1, c1Up, 'OH', C.rose);
      sub(P.c1, !c1Up, 'H');
      sub(P.c2, false, 'OH');
      sub(P.c3, true, 'OH');
      sub(P.c4, false, 'OH');
      sub(P.c5, true, 'CH₂OH');
      b.push(circle(P.c1[0], P.c1[1] + (c1Up ? -50 : 50), 18, 'none', C.rose, 1.4));
      [['1', P.c1, 14, 4], ['2', P.c2, 12, 14], ['3', P.c3, -12, 14], ['4', P.c4, -16, 4], ['5', P.c5, -12, -6]].forEach(([n, p, dx, dy]) =>
        b.push(text(p[0] + dx, p[1] + dy, n, { size: 11, color: C.violet, weight: 700 })),
      );
      b.push(text(cx, cy + 100, c1Up ? '−OH នៃ C1 នៅខាងលើ' : '−OH នៃ C1 នៅខាងក្រោម', { size: 13, color: C.rose }));
    };
    haworth(370, 160, '(II) α-D-គ្លុយកូស', false);
    haworth(600, 160, '(III) β-D-គ្លុយកូស', true);
    b.push(text(485, 320, 'ទម្រង់ទាំងបី ប្ដូរគ្នាទៅវិញទៅមកក្នុងទឹក (លំនឹង)', { size: 13, color: C.mute }));
    return svg(720, 340, b);
  },

  'starch-cellulose': () => {
    const b = [];
    const hex = (x, y, r = 9, fill = C.amberL, stroke = C.amber) => poly(regular(x, y, r, 6, 0), { fill, stroke, sw: 1.3 });
    // amylose helix
    b.push(text(20, 30, 'អាមីឡូស — ខ្សែ α-គ្លុយកូស គ្មានមែក រុំជាស្ពៀរ', { size: 14, weight: 700, anchor: 'start', color: C.amber }));
    const helix = Array.from({ length: 26 }, (_, i) => [60 + i * 22, 85 + 30 * Math.sin(i * 0.7)]);
    for (let i = 0; i < helix.length - 1; i++) {
      const back = Math.cos(i * 0.7) < 0;
      b.push(line(...helix[i], ...helix[i + 1], { stroke: back ? '#d6d3d1' : C.amber, sw: 2 }));
    }
    helix.forEach(([x, y], i) => b.push(Math.cos(i * 0.7) < 0 ? hex(x, y, 8, '#fafaf9', '#d6d3d1') : hex(x, y)));
    // amylopectin
    b.push(text(20, 160, 'អាមីឡូប៉ិកទីន / គ្លីកូសែន — ខ្សែ α មានមែក', { size: 14, weight: 700, anchor: 'start', color: C.amber }));
    const main = Array.from({ length: 24 }, (_, i) => [60 + i * 24, 230]);
    const branches = [5, 14].map((k) => Array.from({ length: 6 }, (_, j) => [60 + k * 24 + (j + 1) * 20, 230 - (j + 1) * 12]));
    [main, ...branches].forEach((chain, ci) => {
      if (ci) b.push(line(...main[[5, 14][ci - 1]], ...chain[0], { stroke: C.amber, sw: 2 }));
      for (let i = 0; i < chain.length - 1; i++) b.push(line(...chain[i], ...chain[i + 1], { stroke: C.amber, sw: 2 }));
      chain.forEach(([x, y]) => b.push(hex(x, y)));
    });
    b.push(text(60 + 5 * 24, 256, 'ចំណុចមែក', { size: 12, color: C.mute }));
    // cellulose
    b.push(text(20, 300, 'សែលុយឡូស — ខ្សែ β-គ្លុយកូស ត្រង់ ភ្ជាប់គ្នាដោយសម្ព័ន្ធ H', { size: 14, weight: 700, anchor: 'start', color: C.emerald }));
    [335, 375, 415].forEach((y) => {
      const chain = Array.from({ length: 24 }, (_, i) => [60 + i * 24, y + (i % 2 ? 4 : -4)]);
      for (let i = 0; i < chain.length - 1; i++) b.push(line(...chain[i], ...chain[i + 1], { stroke: C.emerald, sw: 2 }));
      chain.forEach(([x, yy]) => b.push(hex(x, yy, 9, C.emeraldL, C.emerald)));
    });
    for (let i = 1; i < 24; i += 3) {
      const x = 60 + i * 24;
      b.push(line(x, 345, x, 365, { stroke: C.violet, dash: '2 3', sw: 1.4 }), line(x + 12, 385, x + 12, 405, { stroke: C.violet, dash: '2 3', sw: 1.4 }));
    }
    b.push(rect(560, 20, 140, 46, { fill: '#fff', stroke: '#e2e8f0', rx: 6 }));
    b.push(hex(580, 36), text(596, 41, 'ឯកតាគ្លុយកូស', { size: 12, anchor: 'start' }));
    b.push(line(572, 56, 588, 56, { stroke: C.violet, dash: '2 3', sw: 1.4 }), text(596, 60, 'សម្ព័ន្ធ H', { size: 12, anchor: 'start' }));
    return svg(720, 440, b);
  },

  'phospholipid-bilayer': () => {
    const b = [];
    // (a) one phospholipid
    b.push(panelLabel(40, 30, '(ក)'));
    b.push(circle(110, 80, 20, C.roseL, C.rose, 1.6), text(110, 86, 'P', { size: 15, weight: 700, color: C.rose }));
    b.push(rect(94, 104, 32, 16, { fill: '#e2e8f0', stroke: C.line, rx: 3 }));
    b.push(zigzag(98, 120, 8, 18, 90, 5));
    b.push(zigzag(124, 120, 4, 18, 90, 5));
    b.push(zigzag(124 + 5, 120 + 72, 4, 18, 68, 5));
    b.push(text(150, 72, 'ក្បាលប៉ូលែ', { size: 13, weight: 700, color: C.rose, anchor: 'start' }), text(150, 90, '(ផូស្វាត + កូលីន…)', { size: 12, color: C.mute, anchor: 'start' }));
    b.push(text(150, 116, 'គ្លីសេរ៉ុល', { size: 12, color: C.mute, anchor: 'start' }));
    b.push(text(150, 200, 'កន្ទុយពីរ', { size: 13, weight: 700, color: C.amber, anchor: 'start' }), text(150, 218, '(អាស៊ីតខ្លាញ់ ស្អប់ទឹក)', { size: 12, color: C.mute, anchor: 'start' }));
    // (b) bilayer
    b.push(panelLabel(300, 30, '(ខ)'));
    b.push(rect(300, 46, 400, 46, { fill: '#dbeafe', stroke: 'none' }), rect(300, 288, 400, 46, { fill: '#dbeafe', stroke: 'none' }));
    b.push(text(500, 74, 'ទឹក (ក្រៅកោសិកា)', { size: 13, weight: 700, color: C.blue }), text(500, 318, 'ទឹក (ក្នុងកោសិកា)', { size: 13, weight: 700, color: C.blue }));
    for (let i = 0; i < 12; i++) {
      const x = 320 + i * 33;
      b.push(zigzag(x - 4, 112, 5, 13, 90, 3, { sw: 1.5 }), zigzag(x + 4, 112, 5, 13, 90, 3, { sw: 1.5 }));
      b.push(circle(x, 104, 11, C.roseL, C.rose, 1.3));
      b.push(zigzag(x - 4, 268, 5, 13, -90, 3, { sw: 1.5 }), zigzag(x + 4, 268, 5, 13, -90, 3, { sw: 1.5 }));
      b.push(circle(x, 276, 11, C.roseL, C.rose, 1.3));
    }
    b.push(text(500, 196, 'ស្នូលស្អប់ទឹក', { size: 13, weight: 700, color: C.amber }));
    b.push(line(712, 104, 712, 276, { stroke: C.violet, sw: 1.6 }), line(706, 104, 712, 104, { stroke: C.violet }), line(706, 276, 712, 276, { stroke: C.violet }));
    b.push(text(500, 360, 'ស្រទាប់ទ្វេផូស្វូលីពីត = គ្រោងនៃភ្នាសកោសិកា', { size: 14, weight: 700, color: C.violet }));
    return svg(730, 380, b);
  },

  'steroid-skeleton': () => {
    const b = [];
    const s = 40;
    const h = (s * Math.sqrt(3)) / 2;
    const A = regular(170, 220, s, 6, -90);
    const Bc = [170 + 2 * h, 220];
    const B = regular(Bc[0], Bc[1], s, 6, -90);
    const Cc = [Bc[0] + h, 220 - 1.5 * s];
    const Cr = regular(Cc[0], Cc[1], s, 6, -90);
    // pentagon on C's right edge (v1 upper-right → v2 lower-right), on the outside
    let D = onEdge(Cr[1], Cr[2], 5, 1);
    if (centroid(D)[0] < Cr[1][0]) D = onEdge(Cr[1], Cr[2], 5, -1);
    [A, B, Cr, D].forEach((ring) => b.push(poly(ring, { sw: 2.2 })));
    const lab = (pts, l) => {
      const [x, y] = centroid(pts);
      return text(x, y + 7, l, { size: 20, weight: 700, color: C.violet });
    };
    b.push(lab(A, 'A'), lab(B, 'B'), lab(Cr, 'C'), lab(D, 'D'));
    // C5=C6 double bond in ring B (shared bottom vertex A/B → B bottom)
    const p1 = B[4];
    const p2 = B[3];
    b.push(line(p1[0] + 4, p1[1] - 7, p2[0] - 2, p2[1] - 8, { sw: 1.8 }));
    // HO on ring A (left-bottom vertex)
    const a4 = A[4];
    b.push(line(a4[0], a4[1], a4[0] - 26, a4[1] + 15, { sw: 2 }), text(a4[0] - 34, a4[1] + 26, 'HO', { size: 16, weight: 700, color: C.rose, anchor: 'end' }));
    // methyls at C10 (A/B shared top vertex) and C13 (C/D shared upper vertex)
    const c10 = A[1];
    const c13 = Cr[1];
    b.push(line(c10[0], c10[1], c10[0], c10[1] - 26, { sw: 2 }), text(c10[0], c10[1] - 32, 'CH₃', { size: 13 }));
    b.push(line(c13[0], c13[1], c13[0], c13[1] - 26, { sw: 2 }), text(c13[0], c13[1] - 32, 'CH₃', { size: 13 }));
    // side chain from D's top vertex
    const top = D.reduce((m, p) => (p[1] < m[1] ? p : m), D[0]);
    const tip = D.reduce((m, p) => (p[0] > m[0] ? p : m), D[0]);
    const start = Math.abs(top[0] - tip[0]) < 1 ? tip : [...top];
    b.push(zigzag(start[0], start[1], 6, 24, -20, 8));
    b.push(text(start[0] + 100, start[1] - 64, 'ខ្សែអ៊ីដ្រូកាបួ (C₈H₁₇)', { size: 13, color: C.mute }));
    b.push(text(360, 345, 'កូឡេស្តេរ៉ុល C₂₇H₄₆O — វង់ប្រាំមួយជ្រុង ៣ (A, B, C) + វង់ប្រាំជ្រុង ១ (D)', { size: 14, weight: 700, color: C.violet }));
    b.push(text(a4[0] - 34, a4[1] + 48, '−OH (ក្បាលប៉ូលែតូច)', { size: 12, color: C.rose, anchor: 'start' }));
    return svg(720, 370, b);
  },
};
