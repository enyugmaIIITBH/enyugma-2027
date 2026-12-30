import type { MouseEvent } from "react"

/**
 * For links inside the site: an ordinary click stays in the app, while
 * ctrl-click, middle-click and the like still open a new tab.
 */
export const onPlainClick =
  (go: () => void) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }
    e.preventDefault()
    go()
  }

/** Put the address in the bar without loading anything. */
export function pushPath(path: string) {
  const { pathname, hash } = window.location
  if (pathname + hash !== path) window.history.pushState(null, "", path)
}
