// Regenerates the Grade 12 Geography lesson figures (public/content/geography-grade-12/*.svg).
//
//   node scripts/figures/geography-grade-12/build.mjs [name,name…]
//
// Each figure is a function in figs1–8.mjs (one file per textbook chapter) drawn with
// the helpers in lib.mjs, which extends the History map kit with data charts, Cambodia
// province towns, and coarse outlines for areas the 1:110m extract leaves out. Labels
// are Khmer and use the system Khmer font stack, because an SVG loaded through <img>
// can't use the page's web fonts. The API lesson markdown links them as
// ![alt](/content/geography-grade-12/<name>.svg).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../../public/content/geography-grade-12');
const only = process.argv[2]?.split(',');

const figs = {};
for (let i = 1; i <= 8; i++) {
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
