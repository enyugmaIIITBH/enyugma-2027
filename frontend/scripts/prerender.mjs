// Runs after `vite build`. Writes each page's content and <head> into its HTML
// so search engines and link previews can read it without running the app.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const dist = resolve(root, process.env.PRERENDER_DIST ?? "dist")
const server = resolve(root, process.env.PRERENDER_SSR ?? "dist-ssr")

const { render, headFor, llmsTxt, sitemap, PAGES, ROUTES } = await import(
  pathToFileURL(resolve(server, "entry-server.js")).href
)

const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/
const BOOT = /<!--boot-->[\s\S]*?<!--\/boot-->/
const ROOT = '<div id="root"></div>'
// Without JavaScript nothing would ever clear the loading screen
const NO_JS =
  "<noscript><style>#boot-preloader{display:none!important}</style></noscript>"

const template = await readFile(resolve(dist, "index.html"), "utf8")
for (const [name, found] of [
  ["<!--seo--> markers", HEAD.test(template)],
  ["<!--boot--> markers", BOOT.test(template)],
  [ROOT, template.includes(ROOT)],
]) {
  if (!found) throw new Error(`prerender: ${name} missing from index.html`)
}

for (const route of ROUTES) {
  const isGate = route === "gate"
  // Function replacements, so a "$" in the content is left alone
  const head = isGate ? `${headFor(route)}\n    ${NO_JS}` : headFor(route)
  let page = template
    .replace(HEAD, () => head)
    .replace(ROOT, () =>
      isGate
        ? `<div id="root">${render(route)}</div>`
        : `<div id="root" data-prerendered="${route}">${render(route)}</div>`
    )
  // Only the gate has a scene to wait for
  if (!isGate) page = page.replace(BOOT, "")

  const file = resolve(dist, `.${PAGES[route].path}`, "index.html")
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
  console.log(`prerendered ${PAGES[route].path}`)
}

await writeFile(resolve(dist, "llms.txt"), llmsTxt())
await writeFile(
  resolve(dist, "sitemap.xml"),
  sitemap(new Date().toISOString().slice(0, 10))
)
