import localFont from "next/font/local"
import "./certificate-extra.css"

/**
 * Faces used only by the certificate document.
 *
 * The app runs on Ubuntu + Kantumruy Pro, which are right for product UI and
 * wrong for a keepsake someone prints and hands to an employer — a certificate
 * needs the weight of a serif. Loaded on the certificate routes rather than the
 * root layout so the rest of the app doesn't pay for them.
 *
 * Fraunces over the usual display serif: its optical-size axis holds up at both
 * the learner's name and 9px caption text, and it has enough character to not
 * read as a word-processor template.
 */
export const certificateDisplay = localFont({
  src: [
    { path: "./files/fraunces-latin.woff2", weight: "400", style: "normal" },
    { path: "./files/fraunces-latin.woff2", weight: "600", style: "normal" },
    { path: "./files/fraunces-latin.woff2", weight: "700", style: "normal" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--font-certificate",
  display: "swap",
})

/** Khmer serif, so both scripts on the document share one voice. */
export const certificateKhmer = localFont({
  src: [
    { path: "./files/noto-serif-khmer-khmer.woff2", weight: "400", style: "normal" },
    { path: "./files/noto-serif-khmer-khmer.woff2", weight: "600", style: "normal" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--font-certificate-khmer",
  display: "swap",
})

/** Applied to any subtree that renders a certificate. */
export const certificateFontClass = `${certificateDisplay.variable} ${certificateKhmer.variable}`
