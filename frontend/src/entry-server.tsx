import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import App from "./App"
import { HomeSummary } from "./components/HomeSummary"
import type { Route } from "./lib/seo"

export { headFor, llmsTxt, PAGES, ROUTES, sitemap } from "./lib/seo"

/** Run once per page at build time by scripts/prerender.mjs. */
export function render(route: Route): string {
  // The gate is a 3D scene, so its HTML carries the facts in words instead
  if (route === "gate") return renderToString(<HomeSummary />)
  return renderToString(
    <StrictMode>
      <App initialRoute={route} />
    </StrictMode>
  )
}
