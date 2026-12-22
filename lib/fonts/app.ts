import localFont from "next/font/local"
import "./extra.css"

/**
 * The app's fonts, stored in this repo rather than fetched with
 * `next/font/google`: that asks Google during every build, and builds failed
 * at random when a request did. Files are Google's woff2 files, unchanged;
 * licences are in `./licenses`.
 */
export const ubuntu = localFont({
  src: [
    { path: "./files/ubuntu-latin-300.woff2", weight: "300", style: "normal" },
    { path: "./files/ubuntu-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./files/ubuntu-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./files/ubuntu-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ubuntu",
  display: "swap",
})

export const kantumruyPro = localFont({
  src: [
    { path: "./files/kantumruy-pro-khmer.woff2", weight: "300", style: "normal" },
    { path: "./files/kantumruy-pro-khmer.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-khmer",
  display: "swap",
})

export const jetbrainsMono = localFont({
  src: "./files/jetbrains-mono-latin.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
})
