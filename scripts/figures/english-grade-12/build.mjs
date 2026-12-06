// Regenerates the Grade 12 English lesson figures (public/content/english-grade-12/*.svg).
//
//   node scripts/figures/english-grade-12/build.mjs [name,name…]
//
// Each figure is a function in figs1–5.mjs (grouped by textbook chapter: 1–3, 4–6,
// 7–10, 11–14, 15–20) drawn with the helpers in lib.mjs, which extends the Geography
// kit with grammar timelines, do/don't panels, scales, hubs, flows and letter pages.
// Labels are mostly English with short Khmer glosses, in the system Khmer font stack,
// because an SVG loaded through <img> can't use the page's web fonts. The API lesson
// markdown links them as ![alt](/content/english-grade-12/<name>.svg).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../../public/content/english-grade-12');
const only = process.argv[2]?.split(',');

const figs = {};
for (let i = 1; i <= 5; i++) {
  const mod = await import(`./figs${i}.mjs`).catch((e) => {
    if (e.code === 'ERR_MODULE_NOT_FOUND' && String(e.message).includes(`figs${i}.mjs`)) return null;
    throw e;
  });
  if (mod) Object.assign(figs, mod[`FIGS${i}`]);
}

mkdirSync(out, { recursive: true });
let n = 0;
for (const [name, draw] of Object.entries(figs)) {
  if (only && !only.includes(name)) continue;
  writeFileSync(path.join(out, `${name}.svg`), draw());
  n++;
}
console.log(`Wrote ${n} figure(s) to ${path.relative(process.cwd(), out)}`);
