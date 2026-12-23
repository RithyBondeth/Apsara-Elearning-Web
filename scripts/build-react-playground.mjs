// Bundles React into one plain script for the practice editor. The editor's
// preview may not load anything from the network, so our page fetches this file
// and puts it in the preview's document (see react-preview.ts).
// It is React's development build, because that one warns about mistakes.
// Run in the project folder after updating react: node scripts/build-react-playground.mjs
import { readFileSync, writeFileSync } from "node:fs"

const TARGET = "public/playground/react.js"

export const reactVersion = () => JSON.parse(readFileSync("node_modules/react-dom/package.json", "utf8")).version

export async function buildReact() {
  const { build } = await import("esbuild")
  const { outputFiles } = await build({
    stdin: {
      contents: 'import * as React from "react"; import { createRoot } from "react-dom/client"; window.React = React; window.__createRoot = createRoot',
      resolveDir: ".",
    },
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    target: "es2020",
    legalComments: "none",
    define: { "process.env.NODE_ENV": '"development"' },
  })
  // This text goes inside a <script> element, which these would end or confuse.
  const code = outputFiles[0].text.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--")
  return `/*! React ${reactVersion()} (MIT License, Copyright (c) Meta Platforms, Inc. and affiliates). Made by scripts/build-react-playground.mjs. */\n${code}`
}

if (process.argv[1]?.endsWith("build-react-playground.mjs")) writeFileSync(TARGET, await buildReact())
