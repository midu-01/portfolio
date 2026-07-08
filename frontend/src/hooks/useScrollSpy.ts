import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view for nav highlighting. Observes the
 * given element ids with an IntersectionObserver and returns the id of the
 * topmost section intersecting the upper band of the viewport. Ids that don't
 * exist in the DOM (a section that self-hid because its data was empty) are
 * simply never reported.
 */
export function useScrollSpy(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio)
          } else {
            visible.delete(entry.target.id)
          }
        }
        // Pick the first (topmost, by `ids` order) currently-visible section.
        const current = ids.find((id) => visible.has(id))
        if (current) setActiveId(current)
      },
      // Bias the active band toward the top of the viewport, under the nav.
      { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.1] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
