// Draws the figures of the React course.
// Run: node scripts/figures/react-for-beginners/build.mjs
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../../../public/content/react-for-beginners")
const FONT = "'Noto Sans Khmer','Khmer Sangam MN','Khmer MN','Khmer UI','Leelawadee UI','Khmer OS',sans-serif"
const INK = "#1f2937"

const text = (x, y, value, { size = 17, fill = INK, anchor = "start", weight = 400 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${value}</text>`

const rect = (x, y, w, h, { fill = "#fff", stroke = "none", width = 1, dash = "", r = 8 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash && ` stroke-dasharray="${dash}"`}/>`

/** A component: a dashed box with its name on a tag that sits on the top edge. */
const component = (x, y, w, h, name, color, tagWidth) =>
  rect(x, y, w, h, { fill: "none", stroke: color, width: 3, dash: "9 5" }) +
  rect(x + w - tagWidth - 14, y - 14, tagWidth, 28, { fill: color, r: 6 }) +
  text(x + w - tagWidth / 2 - 14, y + 6, name, { size: 16, fill: "#fff", anchor: "middle", weight: 700 })

const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}">
<title>${title}</title>
${rect(0, 0, w, h, { r: 0 })}
${body}
</svg>
`

const row = (y, title, state) =>
  rect(66, y, 508, 50, { fill: "#f8fafc" }) +
  text(84, y + 32, title) +
  text(556, y + 32, state, { anchor: "end" }) +
  component(66, y, 508, 50, "BookRow", "#c2410c", 96)

const boxes = svg(
  640,
  500,
  "ទំព័របណ្ណាល័យ ដែលគូសប្រអប់ component",
  component(20, 30, 600, 450, "App", "#1d4ed8", 62) +
    text(44, 78, "បណ្ណាល័យសាលា", { size: 24, weight: 700 }) +
    rect(62, 126, 280, 40, { stroke: "#94a3b8", width: 1.5 }) +
    text(76, 152, "ស្វែងរក…", { fill: "#64748b" }) +
    rect(372, 136, 20, 20, { stroke: "#475569", width: 2, r: 4 }) +
    text(402, 152, "តែសៀវភៅដែលមាន", { size: 15 }) +
    component(44, 108, 552, 76, "SearchBar", "#15803d", 110) +
    component(44, 220, 552, 236, "BookList", "#7c3aed", 100) +
    row(252, "ដំណើរទៅសមុទ្រ (រឿង)", "មាន") +
    row(322, "ព្រះអាទិត្យថ្មី (រឿង)", "គេខ្ចី") +
    row(392, "ពិភពសត្វល្អិត (វិទ្យាសាស្ត្រ)", "មាន"),
)

const card = (x, y, w, h, color, tint, name, lines) =>
  rect(x, y, w, h, { fill: tint, stroke: color, width: 3, r: 12 }) +
  text(x + w / 2, y + 34, name, { size: 21, fill: color, anchor: "middle", weight: 700 }) +
  lines.map((line, i) => text(x + w / 2, y + 64 + i * 26, line, { size: 16, anchor: "middle" })).join("")

const arrow = (x1, y1, x2, y2, id, color, dash = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="4"${dash && ` stroke-dasharray="${dash}"`} marker-end="url(#${id})"/>`

const marker = (id, color) =>
  `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`

const flow = svg(
  640,
  400,
  "ទិន្នន័យចុះពី App ទៅកូន ហើយដំណឹងឡើងពី Product ទៅ App",
  `<defs>${marker("down", "#1d4ed8")}${marker("up", "#c2410c")}</defs>` +
    card(200, 24, 240, 100, "#a16207", "#fef9c3", "App", ["ចាំ state៖ counts"]) +
    card(24, 270, 230, 100, "#1d4ed8", "#eff6ff", "Header", ["បង្ហាញសរុប"]) +
    card(386, 270, 230, 100, "#1d4ed8", "#eff6ff", "Product", ["បង្ហាញ និងមានប៊ូតុង"]) +
    arrow(240, 130, 150, 260, "down", "#1d4ed8") +
    arrow(370, 130, 452, 260, "down", "#1d4ed8") +
    arrow(512, 264, 430, 134, "up", "#c2410c", "10 6") +
    text(176, 190, "total", { size: 18, fill: "#1d4ed8", anchor: "end", weight: 700 }) +
    text(392, 214, "count", { size: 18, fill: "#1d4ed8", anchor: "end", weight: 700 }) +
    text(492, 190, "onBuy()", { size: 18, fill: "#c2410c", weight: 700 }),
)

const step = (x, title, setup, cleanup) =>
  text(x + 100, 44, title, { size: 17, anchor: "middle", weight: 700 }) +
  [cleanup && ["#c2410c", "#fff7ed", cleanup], setup && ["#15803d", "#f0fdf4", setup]]
    .filter(Boolean)
    .map(([color, tint, line], i) => rect(x, 74 + i * 66, 200, 52, { fill: tint, stroke: color, width: 3, r: 10 }) + text(x + 100, 106 + i * 66, line, { size: 17, fill: color, anchor: "middle", weight: 700 }))
    .join("")

const effectLife = svg(
  720,
  300,
  "Effect ចាប់ផ្ដើមពេល component បង្ហាញ សម្អាតហើយចាប់ផ្ដើមម្ដងទៀតពេលតម្លៃប្ដូរ ហើយសម្អាតពេល component ចេញ",
  `<defs>${marker("time", "#475569")}</defs>` +
    step(20, "បង្ហាញលើកដំបូង", "ចូល គណិត") +
    step(260, "room ប្ដូរ", "ចូល រូប", "ចេញ គណិត") +
    step(500, "ចេញពីទំព័រ", "", "ចេញ រូប") +
    arrow(20, 222, 700, 222, "time", "#475569") +
    text(360, 250, "ពេលវេលា", { size: 16, fill: "#475569", anchor: "middle" }) +
    rect(190, 270, 16, 16, { fill: "#15803d", r: 4 }) +
    text(214, 284, "effect ចាប់ផ្ដើម", { size: 15 }) +
    rect(390, 270, 16, 16, { fill: "#c2410c", r: 4 }) +
    text(414, 284, "សម្អាត", { size: 15 }),
)

const bar = (x, y, w, color, tint, label) => rect(x, y, w, 44, { fill: tint, stroke: color, width: 3, r: 10 }) + text(x + 16, y + 28, label, { size: 16, fill: color, weight: 700 })

const race = svg(
  720,
  290,
  "ចម្លើយរបស់សុខាមកដល់ក្រោយចម្លើយរបស់ម៉ាលី ទោះសួរមុន",
  `<defs>${marker("time", "#475569")}</defs>` +
    bar(30, 50, 540, "#c2410c", "#fff7ed", "សួរពិន្ទុ សុខា (យឺត)") +
    text(584, 78, "78 មកដល់ក្រោយ!", { size: 15, fill: "#c2410c", weight: 700 }) +
    bar(170, 124, 210, "#1d4ed8", "#eff6ff", "សួរពិន្ទុ ម៉ាលី (លឿន)") +
    text(394, 152, "92 មកដល់មុន", { size: 15, fill: "#1d4ed8", weight: 700 }) +
    text(30, 34, "1. ចុច សុខា", { size: 15 }) +
    text(170, 114, "2. ចុច ម៉ាលី", { size: 15 }) +
    arrow(20, 212, 700, 212, "time", "#475569") +
    text(360, 240, "ពេលវេលា", { size: 16, fill: "#475569", anchor: "middle" }) +
    text(360, 274, "ទំព័របង្ហាញ «ម៉ាលី» តែពិន្ទុ 78 ជារបស់ សុខា", { size: 17, anchor: "middle", weight: 700 }),
)

mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, "page-boxes.svg"), boxes)
writeFileSync(join(OUT, "state-flow.svg"), flow)
writeFileSync(join(OUT, "effect-life.svg"), effectLife)
writeFileSync(join(OUT, "fetch-race.svg"), race)
