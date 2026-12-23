import { useEffect, useMemo, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Globe, Laptop, Loader2, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"
import { isPublishing } from "./git-remote"
import type { IGitState, TFiles } from "./git-state"
import { renderSitePage, SITE_ADDRESS, type TPlace } from "./site-pages"

/** Long enough to notice that a push is not online at once. */
const PUBLISH_MS = 3000

interface IBrowserWindowProps {
  place: TPlace
  /** Null while there is nothing at this address. */
  files: TFiles | null
  page: string
  theme: "light" | "dark"
  badge?: React.ReactNode
}

function BrowserWindow({ place, files, page, theme, badge }: IBrowserWindowProps) {
  const t = useTranslations("learn")
  const site = useMemo(() => (files ? renderSitePage(files, page, place, theme) : null), [files, page, place, theme])
  const title = t(place === "computer" ? "gitSiteComputer" : "gitSiteOnline")
  const Icon = place === "computer" ? Laptop : Globe
  return (
    <div role="group" aria-label={title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="border-b bg-muted/60 px-3 py-2">
        <p className="flex flex-wrap items-center gap-x-2 text-xs leading-6 font-semibold text-foreground">
          <Icon className="size-4 shrink-0" aria-hidden />
          <span className="mr-auto">{title}</span>
          {badge}
        </p>
        <p className="mt-1 rounded-full border bg-background px-3 font-mono text-[11px] leading-6 [overflow-wrap:anywhere] text-muted-foreground">
          {SITE_ADDRESS[place]}{page === "index.html" ? "" : page}
        </p>
      </div>
      {site?.document ? (
        <iframe title={title} sandbox="" srcDoc={site.document} className="block min-h-72 w-full flex-1 border-0 bg-white dark:bg-[#121212]" />
      ) : (
        <p className="flex min-h-72 flex-1 items-center justify-center px-6 text-center text-xs leading-6 text-muted-foreground">
          {files ? t("gitSiteNotFound", { page }) : t("gitSiteOff")}
        </p>
      )}
      {site && site.missing.length > 0 && (
        <ul aria-label={t("gitSiteProblems")} className="border-t bg-rose-50 px-3 py-2 dark:bg-rose-500/10">
          {site.missing.map((address) => (
            <li key={address} className="flex items-start gap-1.5 font-mono text-[11px] leading-5 text-rose-800 dark:text-rose-200">
              <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              <span className="[overflow-wrap:anywhere]">404 {address}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

interface IGitSiteProps {
  git: IGitState
  theme: "light" | "dark"
  /** Called when GitHub has finished publishing the latest push. */
  onPublished: () => void
}

/** The same website twice: as the student sees it at home, and as visitors see it on GitHub Pages. */
export function GitSite({ git, theme, onPublished }: IGitSiteProps) {
  const t = useTranslations("learn")
  const [chosen, setChosen] = useState("index.html")
  const pages = git.github?.pages
  const online = pages?.commit ? git.github!.commits[pages.commit].files : null
  const isBusy = isPublishing(git)
  const latest = git.github?.branches.main

  const publishedRef = useRef(onPublished)
  useEffect(() => {
    publishedRef.current = onPublished
  })
  // Starts again with every push, as GitHub publishes only the newest one.
  useEffect(() => {
    if (!isBusy) return
    const timer = setTimeout(() => publishedRef.current(), PUBLISH_MS)
    return () => clearTimeout(timer)
  }, [isBusy, latest])

  const names = [...new Set(["index.html", ...Object.keys(git.files), ...Object.keys(online ?? {})])].filter((name) => name.endsWith(".html"))
  const page = names.includes(chosen) ? chosen : "index.html"

  return (
    <div className="border-t p-3 sm:p-4">
      {names.length > 1 && (
        <div role="group" aria-label={t("gitSitePages")} className="mb-3 flex flex-wrap gap-2">
          {names.map((name) => (
            <button key={name} type="button" aria-pressed={name === page} onClick={() => setChosen(name)} className={cn("rounded-full border px-3 py-1.5 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-indigo-500", name === page ? "border-indigo-600 bg-indigo-600 text-white" : "text-foreground hover:border-indigo-400")}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <BrowserWindow place="computer" files={git.files} page={page} theme={theme} />
        <BrowserWindow
          place="online"
          files={online}
          page={page}
          theme={theme}
          badge={
            pages && (
              <span role="status" className={cn("inline-flex items-center gap-1 rounded-full px-2 text-[11px] leading-5", isBusy ? "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200" : "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200")}>
                {isBusy && <Loader2 className="size-3 shrink-0 motion-safe:animate-spin" aria-hidden />}
                {t(isBusy ? "gitSitePublishing" : "gitSiteLive")}
              </span>
            )
          }
        />
      </div>
    </div>
  )
}
