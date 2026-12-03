// Regenerates the Grade 12 History lesson figures (public/content/history-grade-12/*.svg).
//
//   node scripts/figures/history-grade-12/build.mjs [name,name…]
//
// Each figure is a function in figs1–3.mjs (one file per chapter) drawn with the
// helpers in lib.mjs, which extends the chemistry drawing kit with maps (Natural
// Earth outlines in countries-110m.json) and diagram parts. Labels are Khmer and
// use the system Khmer font stack, because an SVG loaded through <img> can't use the
// page's web fonts. The API lesson markdown links them as
// ![alt](/content/history-grade-12/<name>.svg).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGS1 } from './figs1.mjs';
import { FIGS2 } from './figs2.mjs';
import { FIGS3 } from './figs3.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../../public/content/history-grade-12');
const only = process.argv[2]?.split(',');

mkdirSync(out, { recursive: true });
let n = 0;
for (const [name, draw] of Object.entries({ ...FIGS1, ...FIGS2, ...FIGS3 })) {
  if (only && !only.includes(name)) continue;
  writeFileSync(path.join(out, `${name}.svg`), draw());
  n++;
}
console.log(`Wrote ${n} figure(s) to ${path.relative(process.cwd(), out)}`);
