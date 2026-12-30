import { FEST_DETAILS, FEST_EVENTS, REGISTER_URL } from "@/data/exhibition"

const LINK = "underline decoration-haldi decoration-2 underline-offset-4"

/**
 * The gate in words. It is in the home page's HTML for crawlers and for anyone
 * without JavaScript; the 3D gate replaces it as soon as the app starts.
 */
export function HomeSummary() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-lg leading-snug">
      <h1 className="signpaint text-6xl">Enyugma 2027</h1>
      <p className="mt-6">
        Enyugma is the annual techno-cultural fest of the Indian Institute of
        Information Technology Bhagalpur (IIIT Bhagalpur). Enyugma 2027 runs{" "}
        {FEST_DETAILS.dates} on the institute&apos;s campus at Sabour,
        Bhagalpur, Bihar.
      </p>
      <p className="mt-4">
        <a className={LINK} href={REGISTER_URL}>
          Register for Enyugma 2027 on Unstop
        </a>
      </p>
      <h2 className="mt-8 font-heading text-3xl text-haldi">
        <a href="/events">Events</a>
      </h2>
      <p className="mt-2">{FEST_EVENTS.map((e) => e.title).join(", ")}.</p>
      <ul className="mt-8 space-y-2">
        <li>
          <a className={LINK} href="/events">
            Events and prizes
          </a>
        </li>
        <li>
          <a className={LINK} href="/events#glimpses">
            Photos from past editions
          </a>
        </li>
        <li>
          <a className={LINK} href="/events#sponsors">
            Past sponsors and sponsorship contacts
          </a>
        </li>
        <li>
          <a className={LINK} href="/team">
            Team
          </a>
        </li>
      </ul>
    </main>
  )
}
