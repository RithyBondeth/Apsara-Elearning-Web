// Chapter 3 «តារា កាឡាក់ស៊ី និងសកល» — concepts the textbook explains in words but does not draw.
import { C, svg, title, arr, t, rect, line, circle } from './lib.mjs';

const SKY = '#0f172a';

/** Star colour from surface temperature (°C), blue-white to red. */
function starColor(T) {
  if (T >= 20000) return '#93c5fd';
  if (T >= 9000) return '#dbeafe';
  if (T >= 6500) return '#fefce8';
  if (T >= 5000) return '#fde047';
  if (T >= 3800) return '#fb923c';
  return '#ef4444';
}

/** Hertzsprung–Russell diagram: temperature (hot on the left) against absolute brightness. */
function hrDiagram() {
  const W = 780, H = 560, x0 = 120, x1 = 700, y0 = 70, y1 = 460;
  const lt = (T) => x0 + ((Math.log10(30000) - Math.log10(T)) / (Math.log10(30000) - Math.log10(2500))) * (x1 - x0);
  const ll = (L) => y0 + ((6 - Math.log10(L)) / 10) * (y1 - y0);
  const out = [title(W, 'ដ្យាក្រាម H-R (ហឺតស្ព្រុង–រ៉ាសែល)', { y: 36 }), rect(x0, y0, x1 - x0, y1 - y0, { fill: SKY, stroke: C.ink, sw: 1.2 })];
  // Main-sequence band and its stars.
  const ms = [[28000, 2e5], [20000, 2e4], [12000, 500], [9000, 40], [7000, 5], [5800, 1], [4800, 0.3], [3900, 0.05], [3200, 0.005], [2800, 0.0008]];
  for (let i = 0; i < ms.length - 1; i++) {
    out.push(line(lt(ms[i][0]), ll(ms[i][1]), lt(ms[i + 1][0]), ll(ms[i + 1][1]), { stroke: '#334155', sw: 34 }));
  }
  ms.forEach(([T, L], i) => out.push(circle(lt(T), ll(L), 9 - i * 0.5, starColor(T), 'none', 0)));
  // Giants, supergiants, white dwarfs.
  [[4500, 100], [4000, 300], [3600, 800], [5000, 60], [4200, 150]].forEach(([T, L]) => out.push(circle(lt(T), ll(L), 11, starColor(T), 'none', 0)));
  [[3300, 2e5], [4500, 3e5], [9000, 1.5e5], [20000, 5e5]].forEach(([T, L]) => out.push(circle(lt(T), ll(L), 15, starColor(T), 'none', 0)));
  [[20000, 0.01], [14000, 0.004], [10000, 0.001], [8000, 0.0004]].forEach(([T, L]) => out.push(circle(lt(T), ll(L), 4, '#f8fafc', 'none', 0)));
  // Region labels.
  out.push(t(lt(15000), ll(0.3) - 6, 'លំដាប់មេ', { size: 15, weight: 700, color: '#e2e8f0' }));
  out.push(t(lt(15000), ll(0.3) + 14, '(≈ 90% នៃតារា)', { size: 12, color: '#cbd5e1' }));
  out.push(t(lt(4000) + 20, ll(30), 'យក្សក្រហម', { size: 14, weight: 700, color: '#fecaca' }));
  out.push(t(lt(6000), ll(1e6) + 14, 'ស្ដេចយក្ស', { size: 14, weight: 700, color: '#fde68a' }));
  out.push(t(lt(13000), ll(0.0001) - 10, 'តារាក្រិសពណ៌ស', { size: 14, weight: 700, color: '#f1f5f9' }));
  // The Sun.
  out.push(circle(lt(5800), ll(1), 13, 'none', '#facc15', 2.2));
  out.push(line(lt(5800) + 13, ll(1) - 4, lt(5800) + 60, ll(1) - 30, { stroke: '#facc15', sw: 1.4 }));
  out.push(t(lt(5800) + 64, ll(1) - 32, 'ព្រះអាទិត្យ', { size: 13, weight: 700, color: '#fde047', anchor: 'start' }));
  // Axes.
  [[25000, '25 000'], [10000, '10 000'], [6000, '6 000'], [4000, '4 000'], [3000, '3 000']].forEach(([T, s]) => {
    out.push(line(lt(T), y1, lt(T), y1 + 6, { stroke: C.ink, sw: 1.2 }));
    out.push(t(lt(T), y1 + 22, s, { size: 12 }));
  });
  out.push(t((x0 + x1) / 2, y1 + 46, 'សីតុណ្ហភាពផ្ទៃ (°C) — ក្ដៅ ← → ត្រជាក់', { size: 13.5, weight: 600 }));
  [[1e6, '1 000 000'], [1e4, '10 000'], [100, '100'], [1, '1'], [0.01, '0.01'], [0.0001, '0.0001']].forEach(([L, s]) => {
    out.push(line(x0 - 6, ll(L), x0, ll(L), { stroke: C.ink, sw: 1.2 }));
    out.push(t(x0 - 10, ll(L) + 4, s, { size: 12, anchor: 'end' }));
  });
  out.push(`<text x="30" y="${(y0 + y1) / 2}" font-size="13.5" font-weight="600" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 30 ${(y0 + y1) / 2})">ពន្លឺដាច់ស្ដែង (ព្រះអាទិត្យ = 1)</text>`);
  out.push(t(W / 2, H - 12, 'គំនូសបែបគំរូ៖ ចំណុចនីមួយៗតំណាងតារាមួយ ពណ៌តាមសីតុណ្ហភាព', { size: 12, color: C.mute }));
  return svg(W, H, out);
}

/** Life cycle of stars: one nebula, two paths decided by mass. */
function starLifeCycle() {
  const W = 800, H = 500;
  const out = [title(W, 'វដ្តជីវិតតារានិង', { y: 34 })];
  const node = (x, y, r, fill, label, sub, o = {}) => {
    out.push(circle(x, y, r, fill, o.stroke ?? '#475569', o.sw ?? 1));
    out.push(t(x, y + r + 20, label, { size: 13.5, weight: 700 }));
    if (sub) out.push(t(x, y + r + 37, sub, { size: 11.5, color: C.mute }));
  };
  const top = 175, bot = 365;
  // Shared start.
  out.push(rect(20, 60, 150, 400, { fill: '#f1f5f9', stroke: 'none', rx: 10 }));
  node(95, 160, 42, '#c4b5fd', 'ណេប៊ុយឡា', 'ពពកឧស្ម័ន និងធូលី', { stroke: '#7c3aed' });
  node(95, 330, 22, '#fdba74', 'តារាថ្មី', '(protostar)', { stroke: '#ea580c' });
  out.push(arr(95, 248, 95, 302, C.ink));
  out.push(arr(118, 320, 200, top + 6, C.ink));
  out.push(arr(118, 340, 200, bot - 4, C.ink));
  // Low / medium mass row.
  out.push(t(470, top - 70, 'តារាម៉ាសតូច ឬមធ្យម (ដូចព្រះអាទិត្យ)', { size: 14, weight: 700, color: '#b45309' }));
  node(240, top, 24, '#fde047', 'តារាលំដាប់មេ', 'រស់រាប់ពាន់លានឆ្នាំ');
  out.push(arr(268, top, 340, top));
  node(400, top, 46, '#f87171', 'យក្សក្រហម', '', { stroke: '#b91c1c' });
  out.push(arr(450, top, 528, top));
  node(575, top, 34, '#e0e7ff', 'ណេប៊ុយឡាភព', '+ តារាក្រិសពណ៌ស', { stroke: '#6366f1' });
  out.push(circle(575, top, 7, '#ffffff', '#64748b', 1));
  out.push(arr(613, top, 690, top));
  node(725, top, 8, '#1f2937', 'តារាក្រិសខ្មៅ', 'ត្រជាក់អស់');
  // High mass row.
  out.push(t(470, bot - 80, 'តារាម៉ាសធំ (ច្រើនជាងព្រះអាទិត្យរាប់ដង)', { size: 14, weight: 700, color: '#1d4ed8' }));
  node(240, bot, 32, '#bfdbfe', 'តារាលំដាប់មេ', 'រស់ត្រឹមរាប់លានឆ្នាំ', { stroke: '#2563eb' });
  out.push(arr(276, bot, 334, bot));
  node(400, bot, 58, '#fca5a5', 'ស្ដេចយក្សក្រហម', '', { stroke: '#b91c1c' });
  out.push(arr(462, bot, 520, bot));
  node(560, bot, 36, '#fef08a', 'ស៊ុបពែណូវ៉ា', 'ការផ្ទុះ', { stroke: '#ca8a04', sw: 2 });
  out.push(arr(598, bot - 10, 680, bot - 52));
  out.push(arr(598, bot + 10, 680, bot + 30));
  out.push(circle(705, bot - 62, 9, '#a5b4fc', '#4338ca', 1));
  out.push(t(722, bot - 58, 'តារាណឺត្រុង', { size: 13.5, weight: 700, anchor: 'start' }));
  out.push(circle(705, bot + 40, 13, '#000000', '#f59e0b', 2));
  out.push(t(724, bot + 45, 'ប្រហោងខ្មៅ', { size: 13.5, weight: 700, anchor: 'start' }));
  out.push(t(W / 2, H - 10, 'ម៉ាសរបស់តារាកំណត់ថាវារស់យូរប៉ុណ្ណា និងបញ្ចប់ជីវិតតាមផ្លូវណា', { size: 12.5, color: C.mute }));
  return svg(W, H, out);
}

export const FIGS3 = {
  'es-c3-hr-diagram': hrDiagram,
  'es-c3-star-life-cycle': starLifeCycle,
};
