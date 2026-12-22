import type { Metadata } from "next"
import { cookies } from "next/headers"
import "./globals.css"
import { ThemeProvider } from "@/components/utils/themes/theme-provider"
import { LanguageProviderClient } from "@/components/utils/languages/language-provider-client"
import { jetbrainsMono, kantumruyPro, ubuntu } from "@/lib/fonts/app"
import { cn } from "@/lib/utils"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { siteUrl } from "@/lib/site-url"

export const metadata: Metadata = {
  /* Resolves relative metadata URLs (Open Graph, canonical) to the real site. */
  metadataBase: new URL(siteUrl()),
  title: "Apsara Elearning — Learn Every Subject in Khmer",
  description:
    "The AI-powered learning platform for Cambodian students — BacII prep, English and coding, with a personal AI tutor that speaks Khmer.",
  keywords: [
    "e-learning",
    "Cambodia",
    "Khmer",
    "AI",
    "K-12",
    "university",
    "learn",
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const initialLang =
    (cookieStore.get("apsara-elearning-lang")?.value as "en" | "km") || "en"

  return (
    <html
      lang={initialLang}
      suppressHydrationWarning
      className={cn(
        "antialiased",
        ubuntu.variable,
        kantumruyPro.variable,
        jetbrainsMono.variable,
        "font-sans"
      )}
    >
      <body>
        <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
            <LanguageProviderClient initialLang={initialLang}>
              {children}
            </LanguageProviderClient>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
