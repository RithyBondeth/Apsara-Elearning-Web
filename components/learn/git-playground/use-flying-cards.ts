import { useLayoutEffect, useRef, type RefObject } from "react"

/**
 * Shows where things go: a file that is added to the staging area flies there
 * from the folder, a commit flies out of the staging area, and later to GitHub. A card whose
 * content changed gives a short pulse.
 *
 * Cards name themselves with `data-card` and say which card they come from with
 * `data-from`; `data-version` tells whether their content is still the same.
 * A copy does the flying, so no scrolling list can cut it off.
 */
export function useFlyingCards(root: RefObject<HTMLElement | null>, moment: unknown) {
  const before = useRef<Map<string, { box: DOMRect; version: string | undefined }> | null>(null)

  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const cards = [...element.querySelectorAll<HTMLElement>("[data-card]")]
    const now = new Map(cards.map((card) => [card.dataset.card!, { box: card.getBoundingClientRect(), version: card.dataset.version }]))
    const last = before.current
    before.current = now
    const isStill = !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // `animate` is missing in some test environments and very old browsers.
    if (!last || isStill || !element.animate) return

    const base = element.getBoundingClientRect()
    for (const card of cards) {
      const { box, version } = now.get(card.dataset.card!)!
      const old = last.get(card.dataset.card!)
      if (old) {
        if (old.version !== version) card.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 350 })
        continue
      }
      const origin = card.dataset.from ? now.get(card.dataset.from) ?? last.get(card.dataset.from) : undefined
      if (!origin) {
        card.animate([{ opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "scale(1)" }], { duration: 250 })
        continue
      }
      const ghost = card.cloneNode(true) as HTMLElement
      ghost.removeAttribute("data-card")
      ghost.setAttribute("aria-hidden", "true")
      ghost.inert = true
      Object.assign(ghost.style, {
        position: "absolute", zIndex: "20", margin: "0", pointerEvents: "none",
        left: `${box.left - base.left}px`, top: `${box.top - base.top}px`, width: `${box.width}px`, height: `${box.height}px`,
      })
      element.append(ghost)
      const timing: KeyframeAnimationOptions = { duration: 550, easing: "cubic-bezier(0.3, 0.9, 0.3, 1)" }
      const flight = ghost.animate(
        [{ transform: `translate(${origin.box.left - box.left}px, ${origin.box.top - box.top}px)`, opacity: 0.7 }, { transform: "none", opacity: 1 }],
        timing
      )
      card.animate([{ opacity: 0 }, { opacity: 0, offset: 0.95 }, { opacity: 1 }], timing)
      const land = () => ghost.remove()
      flight.onfinish = land
      flight.oncancel = land
    }
  }, [root, moment])
}
