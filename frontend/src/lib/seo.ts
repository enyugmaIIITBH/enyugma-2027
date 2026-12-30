import {
  FEST_DETAILS,
  FEST_EVENTS,
  FOOTER_LINKS,
  REGISTER_URL,
} from "@/data/exhibition"

/** The one official address. Search engines are told to ignore any other. */
export const SITE_URL = "https://enyugma.iiitbh.ac.in"

export type Route = "gate" | "events" | "team"

interface PageMeta {
  path: string
  title: string
  description: string
}

/** What search results and shared links show for each page. */
export const PAGES: Record<Route, PageMeta> = {
  gate: {
    path: "/",
    title: "Enyugma 2027 | Techno-Cultural Fest of IIIT Bhagalpur",
    description: `Enyugma 2027 is the annual techno-cultural fest of IIIT Bhagalpur, ${FEST_DETAILS.dates}. Hackathons, robotics, music, dance, drama and film. Register now.`,
  },
  events: {
    path: "/events",
    title: "Events and Prizes | Enyugma 2027, IIIT Bhagalpur",
    description: `All ${FEST_EVENTS.length} events at Enyugma 2027, ${FEST_DETAILS.dates}: CodeStorm, Bit By Bit, Game Jam, Robothon, Nukkad Natak, Band Battle and more, with formats and prizes.`,
  },
  team: {
    path: "/team",
    title: "Team | Enyugma 2027, IIIT Bhagalpur",
    description:
      "Meet the faculty and students of IIIT Bhagalpur who organise Enyugma 2027, the institute's annual techno-cultural fest.",
  },
}

export const ROUTES = Object.keys(PAGES) as Route[]

export function routeFromPath(pathname: string): Route {
  const clean = pathname.replace(/\/(index\.html)?$/, "") || "/"
  return ROUTES.find((r) => PAGES[r].path === clean) ?? "gate"
}

const absolute = (path: string) => `${SITE_URL}${path}`

/** Keeps the tab title and page details right as visitors move around. */
export function applyPageMeta(route: Route) {
  const { title, description, path } = PAGES[route]
  document.title = title
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description)
  document
    .querySelector('link[rel="canonical"]')
    ?.setAttribute("href", absolute(path))
}

/** Facts for search engines, in schema.org's vocabulary. */
function structuredData(route: Route) {
  const organizer = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Enyugma",
    alternateName: "Enyugma IIIT Bhagalpur",
    url: absolute("/"),
    logo: absolute("/icon-512.png"),
    email: "enyugma@iiitbh.ac.in",
    sameAs: [
      FOOTER_LINKS.instagram,
      FOOTER_LINKS.youtube,
      FOOTER_LINKS.linkedin,
    ],
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Information Technology Bhagalpur",
      alternateName: "IIIT Bhagalpur",
      url: "https://www.iiitbh.ac.in/",
    },
  }

  if (route === "gate") {
    return [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Enyugma",
        alternateName: ["Enyugma 2027", "Enyugma IIIT Bhagalpur"],
        url: absolute("/"),
        inLanguage: "en-IN",
        publisher: { "@id": organizer["@id"] },
      },
      organizer,
      {
        "@type": "Festival",
        "@id": `${SITE_URL}/#fest`,
        name: "Enyugma 2027",
        description: PAGES.gate.description,
        startDate: FEST_DETAILS.startDate,
        endDate: FEST_DETAILS.endDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        url: absolute("/"),
        image: [absolute("/og.jpg")],
        location: {
          "@type": "Place",
          name: "IIIT Bhagalpur",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sabour",
            addressLocality: "Bhagalpur",
            addressRegion: "Bihar",
            postalCode: "813210",
            addressCountry: "IN",
          },
        },
        organizer: { "@id": organizer["@id"] },
      },
    ]
  }

  return [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Enyugma 2027",
          item: absolute("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: route === "events" ? "Events" : "Team",
          item: absolute(PAGES[route].path),
        },
      ],
    },
  ]
}

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")

/** The page's <head> tags, written into the HTML by scripts/prerender.mjs. */
export function headFor(route: Route): string {
  const { title, description, path } = PAGES[route]
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  const url = absolute(path)
  const image = absolute("/og.jpg")
  const graph = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": structuredData(route),
  }).replace(/</g, "\\u003c")

  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Enyugma" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Enyugma 2027, IIIT Bhagalpur, ${FEST_DETAILS.dates}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${graph}</script>`,
  ].join("\n    ")
}

/** A plain summary of the site for AI assistants: https://llmstxt.org */
export function llmsTxt(): string {
  const events = FEST_EVENTS.map((e) => {
    const facts = [e.category, e.format, `prizes: ${e.prizePool}`]
      .filter((v) => !v.toUpperCase().includes("TBD"))
      .join("; ")
    return `- ${e.title} (${facts}): ${e.description}`
  })
  return `# Enyugma 2027

> ${PAGES.gate.description}

- Dates: ${FEST_DETAILS.dates}
- Venue: IIIT Bhagalpur, Sabour, Bhagalpur, Bihar 813210, India
- Contact: enyugma@iiitbh.ac.in

## Pages

${ROUTES.map((r) => `- [${PAGES[r].title}](${absolute(PAGES[r].path)}): ${PAGES[r].description}`).join("\n")}
- [Register on Unstop](${REGISTER_URL}): Registration for the fest and its events.

## Events

${events.join("\n")}
`
}

export function sitemap(lastmod: string): string {
  const urls = ROUTES.map(
    (r) =>
      `  <url><loc>${absolute(PAGES[r].path)}</loc><lastmod>${lastmod}</lastmod></url>`
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
}
