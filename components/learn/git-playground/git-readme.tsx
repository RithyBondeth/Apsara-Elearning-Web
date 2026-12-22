import { useTranslations } from "next-intl"
import { BookOpen, ImageIcon } from "lucide-react"
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"

/**
 * README.md as GitHub shows it. The student writes this text, so nothing in it
 * may load or open anything: links do not lead anywhere, and a picture is only
 * its description. React Markdown shows HTML as plain text.
 */
export function GitReadme({ text }: { text: string }) {
  const t = useTranslations("learn")
  const components: Components = {
    a: ({ children }) => <span className="text-sky-700 underline dark:text-sky-300">{children}</span>,
    img: ({ alt, src }) => (
      <span className="my-2 inline-flex items-center gap-2 rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
        <ImageIcon className="size-4 shrink-0" aria-hidden />
        {t("gitReadmePicture", { name: alt || String(src ?? "") })}
      </span>
    ),
  }
  return (
    <div className="border-t" data-testid="git-readme">
      <p className="flex items-center gap-2 bg-muted/60 px-4 py-2 text-xs font-semibold text-foreground">
        <BookOpen className="size-4" aria-hidden />
        {t("gitReadme")}
      </p>
      <div className="max-h-96 overflow-y-auto px-4 py-3 text-sm leading-7 text-foreground [&_h1]:border-b [&_h1]:pb-1 [&_h1]:text-2xl [&_h1]:leading-relaxed [&_h1]:font-semibold [&_h2]:mt-4 [&_h2]:border-b [&_h2]:text-lg [&_h2]:leading-relaxed [&_h2]:font-semibold [&_h3]:mt-3 [&_h3]:font-semibold [&_li]:my-0 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6">
        {text.trim() ? <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{text}</ReactMarkdown> : <p className="text-muted-foreground">{t("gitReadmeEmpty")}</p>}
      </div>
    </div>
  )
}
