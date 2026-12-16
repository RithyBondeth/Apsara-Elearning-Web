// Chapter 4 «បញ្ហាបរិស្ថានលើពិភពលោក» — concepts the textbook explains in words but does not draw.
import { C, svg, title, arr, t, rect, line, circle, path } from './lib.mjs';

/** Greenhouse effect: sunlight in, infrared out, part of it sent back by greenhouse gases. */
function greenhouseEffect() {
  const W = 800, H = 520;
  const SUN = '#f59e0b', IR = '#dc2626';
  const out = [title(W, 'ផលផ្ទះកញ្ចក់', { y: 34 })];
  // Space, atmosphere band, ground.
  out.push(rect(0, 50, W, 110, { fill: '#0f172a', stroke: 'none' }));
  out.push(t(W - 40, 82, 'លំហ', { size: 14, weight: 700, color: '#e2e8f0', anchor: 'end' }));
  out.push(rect(0, 160, W, 250, { fill: '#dbeafe', stroke: 'none' }));
  out.push(t(W - 40, 188, 'បរិយាកាស', { size: 14, weight: 700, color: '#1e3a8a', anchor: 'end' }));
  out.push(path(`M0,400 Q200,370 400,392 T800,385 L800,${H} L0,${H} Z`, { fill: '#86efac', stroke: '#16a34a', sw: 2 }));
  out.push(rect(0, 440, W, H - 440, { fill: '#4ade80', stroke: 'none' }));
  out.push(t(400, 470, 'ផ្ទៃផែនដីស្រូបពន្លឺ ហើយក្ដៅឡើង', { size: 14, weight: 700, color: '#14532d' }));
  // Sun.
  out.push(circle(80, 100, 34, '#fde047', SUN, 3));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    out.push(line(80 + Math.cos(a) * 42, 100 + Math.sin(a) * 42, 80 + Math.cos(a) * 54, 100 + Math.sin(a) * 54, { stroke: SUN, sw: 3 }));
  }
  // Incoming sunlight (passes through).
  out.push(arr(125, 120, 300, 385, SUN, { sw: 5 }));
  out.push(arr(150, 100, 360, 388, SUN, { sw: 5 }));
  out.push(t(205, 250, '① ពន្លឺព្រះអាទិត្យ', { size: 14, weight: 700, color: '#b45309', anchor: 'end' }));
  out.push(t(205, 270, 'ឆ្លងកាត់បានងាយ', { size: 13, color: '#b45309', anchor: 'end' }));
  // Greenhouse gas molecules.
  const gases = [[430, 230, 'CO₂'], [520, 280, 'CH₄'], [610, 220, 'CO₂'], [700, 290, 'N₂O'], [560, 190, 'H₂O']];
  gases.forEach(([x, y, s]) => {
    out.push(circle(x, y, 17, '#ffffff', '#475569', 1.5));
    out.push(t(x, y + 5, s, { size: 12, weight: 700, color: '#334155' }));
  });
  // Outgoing infrared: one escapes, others absorbed and re-emitted downward.
  out.push(arr(450, 390, 450, 75, IR, { sw: 3, dash: '7 5' }));
  out.push(t(462, 92, '② អ៊ីនហ្វ្រារ៉េដខ្លះរត់ចេញទៅលំហ', { size: 13, weight: 700, color: '#fecaca', anchor: 'start' }));
  out.push(arr(520, 392, 520, 300, IR, { sw: 3, dash: '7 5' }));
  out.push(arr(610, 388, 610, 240, IR, { sw: 3, dash: '7 5' }));
  out.push(arr(700, 386, 700, 310, IR, { sw: 3, dash: '7 5' }));
  out.push(arr(545, 292, 585, 382, IR, { sw: 3 }));
  out.push(arr(632, 232, 660, 380, IR, { sw: 3 }));
  out.push(arr(722, 300, 760, 378, IR, { sw: 3 }));
  // Legend.
  out.push(rect(250, 322, 250, 50, { fill: '#ffffff', stroke: '#94a3b8', rx: 8, sw: 1 }));
  out.push(line(262, 338, 300, 338, { stroke: IR, sw: 3, dash: '7 5' }));
  out.push(t(308, 342, 'កម្ដៅអ៊ីនហ្វ្រារ៉េដពីផែនដី', { size: 12, anchor: 'start' }));
  out.push(line(262, 358, 300, 358, { stroke: IR, sw: 3 }));
  out.push(t(308, 362, '③ ឧស្ម័នបញ្ចេញត្រឡប់មកដី', { size: 12, anchor: 'start' }));
  out.push(t(W / 2, H - 14, 'ឧស្ម័នផ្ទះកញ្ចក់កាន់តែច្រើន ⇒ កម្ដៅត្រឡប់មកដីកាន់តែច្រើន ⇒ ផែនដីក្ដៅឡើង', { size: 13, weight: 700, color: '#14532d' }));
  return svg(W, H, out);
}

/** Sustainable development: environment, society and economy overlap. */
function sustainability() {
  const W = 760, H = 520;
  const out = [title(W, 'ការអភិវឌ្ឍប្រកបដោយនិរន្តរភាព', { y: 34 })];
  const r = 140;
  const c = [
    [300, 210, '#16a34a', '#bbf7d0', 'បរិស្ថាន', ['ខ្យល់ ទឹក ដី ស្អាត', 'ព្រៃ និងជីវចម្រុះ']],
    [460, 210, '#2563eb', '#bfdbfe', 'សង្គម', ['សុខភាព អប់រំ', 'យុត្តិធម៌']],
    [380, 345, '#d97706', '#fde68a', 'សេដ្ឋកិច្ច', ['ការងារ ចំណូល', 'ការអភិវឌ្ឍ']],
  ];
  c.forEach(([x, y, s, f]) => out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" fill-opacity="0.55" stroke="${s}" stroke-width="2.5"/>`));
  const lab = [[230, 160], [530, 160], [380, 430]];
  c.forEach(([, , s, , name, sub], i) => {
    const [x, y] = lab[i];
    out.push(t(x, y, name, { size: 18, weight: 700, color: s }));
    sub.forEach((ln, j) => out.push(t(x, y + 22 + j * 18, ln, { size: 12.5, color: '#334155' })));
  });
  out.push(circle(380, 258, 36, '#ffffff', '#0f172a', 2));
  out.push(t(380, 254, 'និរន្តរ', { size: 13, weight: 700 }));
  out.push(t(380, 272, 'ភាព', { size: 13, weight: 700 }));
  out.push(t(W / 2, H - 14, 'ការអភិវឌ្ឍមាននិរន្តរភាព ពេលបំពេញលក្ខខណ្ឌទាំងបីក្នុងពេលតែមួយ', { size: 13, color: C.mute }));
  return svg(W, H, out);
}

export const FIGS4 = {
  'es-c4-greenhouse-effect': greenhouseEffect,
  'es-c4-sustainability': sustainability,
};
