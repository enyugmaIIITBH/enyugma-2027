import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import App from "./App"
import { routeFromPath } from "./lib/seo"
import "./index.css"

const root = document.getElementById("root")!
const route = routeFromPath(window.location.pathname)
const app = (
  <StrictMode>
    <App initialRoute={route} />
  </StrictMode>
)

// Built pages arrive with their markup in place; in development they do not
if (root.dataset.prerendered === route) hydrateRoot(root, app)
else createRoot(root).render(app)

const bootEl = document.getElementById("boot-preloader")
if (bootEl) {
  bootEl.style.pointerEvents = "none"
  bootEl.style.opacity = "0"
  window.setTimeout(() => bootEl.remove(), 280)
}
