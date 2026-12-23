// Writes the stylesheets that Tailwind compiles from into a module, because the
// practice editor compiles in the browser and cannot read node_modules.
// Run in the project folder after updating tailwindcss: node scripts/build-tailwind-sheets.mjs
import { readFileSync, writeFileSync } from "node:fs"

const TARGET = "components/learn/html-playground/tailwind-sheets.ts"

const sheet = (name) =>
  readFileSync(`node_modules/tailwindcss/${name}.css`, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s*\n\s*/g, "\n")
    .trim()

export function buildSheets() {
  const sheets = Object.fromEntries(["theme", "preflight", "utilities"].map((name) => [name, sheet(name)]))
  return `// Made by scripts/build-tailwind-sheets.mjs. Do not edit.\nexport const TAILWIND_SHEETS = ${JSON.stringify(sheets, null, 2)}\n`
}

if (process.argv[1]?.endsWith("build-tailwind-sheets.mjs")) writeFileSync(TARGET, buildSheets())
