// Chapter 1 «ភពផែនដី» — concepts the textbook explains in words but does not draw.
import { C, E, svg, title, card, carr, arr, t, rect, line, path, circle } from './lib.mjs';

/** A rock-family box: coloured header, one example line. */
const box = (cx, cy, head, body, col, colL) =>
  card(cx - 95, cy - 34, 190, 68, head, [body], { headFill: colL, headColor: col, stroke: col, size: 16, bodySize: 13, headH: 32 });

/** Arrow label on a white pill so it stays readable over lines. */
const tag = (x, y, s, color = C.ink) => {
  const w = s.length * 7.4 + 18;
  return [rect(x - w / 2, y - 15, w, 22, { fill: '#fbfaf5', stroke: 'none', rx: 8 }), t(x, y, s, { size: 13, color, weight: 600 })];
};

function rockCycle() {
  const W = 780, H = 560;
  // Box centres.
  const SED = [390, 110], IGN = [140, 290], SDR = [640, 290], MET = [560, 470], MAG = [220, 470];
  const main = C.ink, short = C.mute;
  return svg(W, H, [
    title(W, 'វដ្តសិលា', { y: 34 }),
    // Main loop.
    carr(MAG[0] - 60, MAG[1] - 34, 80, 400, IGN[0] - 20, IGN[1] + 36, main),
    tag(86, 405, 'ត្រជាក់ និងកករឹង'),
    carr(IGN[0] + 10, IGN[1] - 36, 150, 120, SED[0] - 97, SED[1], main),
    tag(170, 168, 'ពុកផុយ ដឹកនាំ ចាក់បង្គរ'),
    carr(SED[0] + 97, SED[1], 640, 120, SDR[0] + 10, SDR[1] - 36, main),
    tag(620, 168, 'បង្ហាប់ និងស្អិតជាប់'),
    carr(SDR[0] + 40, SDR[1] + 36, 690, 420, MET[0] + 97, MET[1], main),
    tag(700, 400, 'កម្ដៅ និងសម្ពាធ'),
    arr(MET[0] - 97, MET[1], MAG[0] + 99, MAG[1], main),
    tag(390, 462, 'រលាយ'),
    // Shortcuts (dashed).
    arr(IGN[0] + 97, IGN[1] + 18, MET[0] - 60, MET[1] - 36, short, { dash: '6 5' }),
    tag(330, 372, 'កម្ដៅ និងសម្ពាធ', short),
    arr(MET[0] - 30, MET[1] - 36, SED[0] + 20, SED[1] + 36, short, { dash: '6 5' }),
    tag(470, 250, 'ពុកផុយ និងសំណឹក', short),
    // Boxes on top of the arrows.
    box(...SED, 'កម្ទេចកំណក', 'ខ្សាច់ ដីល្បាប់ ដីឥដ្ឋ', E.sediment, E.sedimentL),
    box(...IGN, 'សិលាម៉ាក់ម៉ា', 'ក្រានីត បាសាល់', E.igneous, E.igneousL),
    box(...SDR, 'សិលាកម្ទេចកំណក', 'ថ្មភក់ ថ្មកំបោរ', E.sedimentary, E.sedimentaryL),
    box(...MET, 'សិលាប្រែកំណើត', 'ថ្មម៉ាប ណាយស៍', E.metamorphic, E.metamorphicL),
    box(...MAG, 'ម៉ាក់ម៉ា', 'សិលារលាយ', E.magma, E.magmaL),
    t(W / 2, H - 14, 'ព្រួញដិត៖ ផ្លូវសំខាន់ · ព្រួញដាច់ៗ៖ ផ្លូវកាត់', { size: 12, color: C.mute }),
  ]);
}

/** Soil horizons O-A-B-C over bedrock, with what each layer holds. */
function soilProfile() {
  const W = 760, H = 520, x0 = 70, w = 260, top = 90;
  const layers = [
    ['O', 46, '#3f2a14', '#f8fafc', 'ស្រទាប់ O៖ ស្លឹកឈើ និងសារធាតុសរីរាង្គរលួយ (ហ៊ូមុស)'],
    ['A', 86, '#5b3a1e', '#f8fafc', 'ស្រទាប់ A៖ ដីលើ — ហ៊ូមុស + រ៉ែ ពណ៌ងងឹត ឫសច្រើន'],
    ['B', 96, '#a16207', '#ffffff', 'ស្រទាប់ B៖ ដីក្រោម — ដីឥដ្ឋ និងអុកស៊ីតដែកដែលទឹកនាំចុះមក'],
    ['C', 90, '#d6b98c', C.ink, 'ស្រទាប់ C៖ សិលាមេដែលពុកផុយបានខ្លះ ជាដុំៗ'],
    ['', 70, '#94a3b8', C.ink, 'សិលាមេ (bedrock)៖ សិលារឹងមិនទាន់ពុកផុយ'],
  ];
  const out = [title(W, 'ផ្ទាំងកាត់ដី (ស្រទាប់ដី)', { y: 36 })];
  let y = top;
  for (const [k, h, fill, ink, desc] of layers) {
    out.push(rect(x0, y, w, h, { fill, stroke: '#1f2937', sw: 1 }));
    if (k) out.push(t(x0 + 26, y + h / 2 + 8, k, { size: 22, weight: 700, color: ink }));
    out.push(line(x0 + w + 6, y + h / 2, x0 + w + 30, y + h / 2, { stroke: C.mute, sw: 1.2 }));
    out.push(t(x0 + w + 38, y + h / 2 + 5, desc, { size: 13.5, anchor: 'start' }));
    y += h;
  }
  // Grass, roots and rock chunks.
  for (let i = 0; i < 8; i++) {
    const gx = x0 + 62 + i * 26;
    out.push(path(`M${gx},${top} q-2,-12 -12,-20 M${gx},${top} q1,-14 2,-26 M${gx},${top} q4,-12 13,-18`, { stroke: '#15803d', sw: 2 }));
    out.push(path(`M${gx},${top + 4} q-6,40 4,${70 + (i % 3) * 25}`, { stroke: '#e7d3b0', sw: 1.4 }));
  }
  const cY = top + 46 + 86 + 96;
  [[80, 28, 14], [130, 58, 18], [200, 25, 12], [232, 62, 16], [72, 68, 11], [168, 40, 10]].forEach(([dx, dy, r]) =>
    out.push(circle(x0 + dx, cY + dy, r, '#b8a07a', '#6b5b45', 1)));
  // Leaching arrow.
  out.push(arr(x0 - 26, top + 60, x0 - 26, top + 210, C.blue, { sw: 2.4 }));
  out.push(`<text x="${x0 - 36}" y="${top + 140}" font-size="13" fill="${C.blue}" text-anchor="middle" transform="rotate(-90 ${x0 - 36} ${top + 140})">ការលាងសម្អាត</text>`);
  out.push(t(W / 2, H - 16, 'ទឹកជ្រាបចុះនាំសារធាតុរ៉ែពីស្រទាប់ A ទៅកកនៅស្រទាប់ B (ការលាងសម្អាត)', { size: 12.5, color: C.mute }));
  return svg(W, H, out);
}

export const FIGS1 = {
  'es-c1-rock-cycle': rockCycle,
  'es-c1-soil-profile': soilProfile,
};
