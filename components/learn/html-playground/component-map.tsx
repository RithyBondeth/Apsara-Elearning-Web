"use client"

import { useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import type { IMapNode, IMapValue } from "./react-preview"

interface IComponentMapProps {
  nodes: IMapNode[]
  isDark: boolean
  /** The editor's bar colours. */
  className: string
}

/**
 * The components that are on the page now, as boxes inside boxes, each with its
 * props and state. A box lights up when React runs that component again, so
 * students can see what one click changes.
 */
export function ComponentMap({ nodes, isDark, className }: IComponentMapProps) {
  const t = useTranslations("learn")
  return (
    <div className={cn("border-t px-4 py-3 text-xs", className)}>
      <p className={cn("mb-1 font-semibold", isDark ? "text-slate-300" : "text-slate-600")}>{t("playgroundMap")}</p>
      <p className={cn("mb-2 leading-relaxed", isDark ? "text-slate-400" : "text-slate-500")}>{t("playgroundMapHint")}</p>
      <div role="group" aria-label={t("playgroundMap")} tabIndex={0} className="max-h-80 overflow-auto rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
        <Boxes nodes={nodes} isDark={isDark} />
      </div>
    </div>
  )
}

function Boxes({ nodes, isDark }: Pick<IComponentMapProps, "nodes" | "isDark">) {
  return (
    <ul className="m-0! flex list-none! flex-col gap-2 p-0!">
      {nodes.map((node) => <Box key={node.id} node={node} isDark={isDark} />)}
    </ul>
  )
}

function Box({ node, isDark }: { node: IMapNode; isDark: boolean }) {
  const t = useTranslations("learn")
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (node.runs < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    boxRef.current?.animate?.([{ boxShadow: "0 0 0 3px #f59e0b" }, { boxShadow: "0 0 0 3px transparent" }], { duration: 900, easing: "ease-out" })
  }, [node.runs])

  return (
    <li className="m-0! p-0.5!">
      <div ref={boxRef} data-component={node.name} className={cn("rounded-lg border p-2", isDark ? "border-slate-700 bg-slate-950/60" : "border-slate-300 bg-white")}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={cn("font-mono text-[13px] font-bold", isDark ? "text-rose-300" : "text-rose-700")}>&lt;{node.name}&gt;</span>
          {node.key !== undefined && <Value label="key" value={{ name: "", value: node.key }} className={isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"} />}
          {node.props.map((prop) => <Value key={prop.name} label="prop" value={prop} className={isDark ? "bg-sky-500/15 text-sky-200" : "bg-sky-50 text-sky-900"} />)}
          {node.state.map((state, i) => <Value key={i} label="state" value={state} className={isDark ? "bg-amber-500/15 text-amber-200" : "bg-amber-50 text-amber-900"} />)}
          <span className={cn("ml-auto", isDark ? "text-slate-400" : "text-slate-500")}>{t("playgroundMapRuns", { count: node.runs })}</span>
        </div>
        {node.children.length > 0 && (
          <div className={cn("mt-2 border-l-2 pl-2", isDark ? "border-slate-700" : "border-slate-200")}>
            <Boxes nodes={node.children} isDark={isDark} />
          </div>
        )}
      </div>
    </li>
  )
}

function Value({ label, value: { name, value }, className }: { label: string; value: IMapValue; className: string }) {
  return (
    <span className={cn("rounded px-1.5 py-0.5 leading-relaxed [overflow-wrap:anywhere]", className)}>
      <span className="opacity-75">{label} </span>
      <span className="font-mono">{name && `${name}: `}{value}</span>
    </span>
  )
}
