import { FEST_DETAILS } from "@/data/exhibition"
import type { PastSponsor, SponsorContact } from "@/data/sponsors"

interface SponsorsProps {
  sponsors: PastSponsor[]
  contacts: SponsorContact[]
}

const PLATE =
  "relative block aspect-[301/130] w-full overflow-hidden rounded-[3px] shadow-[0_0_0_2px_#35090f,4px_4px_0_2px_#35090f]"

function Logo({ sponsor }: { sponsor: PastSponsor }) {
  // Oversized by just the width of the frame drawn into the artwork
  const img = (
    <img
      src={sponsor.logoUrl}
      alt={sponsor.name}
      loading="lazy"
      decoding="async"
      className="absolute top-1/2 left-1/2 h-[113.85%] w-[105.98%] max-w-none -translate-x-1/2 -translate-y-1/2"
    />
  )
  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className={PLATE}
    >
      {img}
    </a>
  ) : (
    <div className={PLATE}>{img}</div>
  )
}

export function Sponsors({ sponsors, contacts }: SponsorsProps) {
  const hasLogos = sponsors.length > 0
  const reach = FEST_DETAILS.stats
    .map((s) => `${s.value} ${s.label.toLowerCase()}`)
    .join(", ")

  const pitch = (
    <p className="mt-3 max-w-xl text-lg leading-snug">
      Put your name in front of the crowd: {reach}. Talk to our sponsorship
      team.
    </p>
  )

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-title"
      className="fest-section bg-mor text-malai"
    >
      <div aria-hidden="true" className="manjusha-strip" />
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <h2
          id="sponsors-title"
          className="signpaint text-5xl leading-[1.05] sm:text-6xl"
          style={{ "--sign-shade": "#35090f" } as React.CSSProperties}
        >
          {hasLogos ? "Past sponsors" : "Sponsor Enyugma 2027"}
        </h2>

        {hasLogos ? (
          <>
            <p className="mt-3 max-w-md text-lg leading-snug">
              The names behind earlier editions of Enyugma.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-5 lg:gap-5">
              {sponsors.map((s) => (
                <li key={s.name}>
                  <Logo sponsor={s} />
                </li>
              ))}
            </ul>
            <h3 className="mt-12 font-heading text-3xl leading-tight text-haldi sm:text-4xl">
              Sponsor Enyugma 2027
            </h3>
            {pitch}
          </>
        ) : (
          pitch
        )}

        <ul className="mt-7 flex flex-col gap-5 md:flex-row">
          {contacts.map((c) => (
            <li
              key={c.name}
              className="w-full drop-shadow-[3px_3px_0_#35090f] md:max-w-[22rem]"
            >
              <div className="contact-ticket h-full bg-malai px-6 pt-5 pb-4 text-katha-deep">
                <p className="font-heading text-2xl leading-tight text-sindoor">
                  {c.name}
                </p>
                <p className="text-lg leading-snug">{c.position}</p>
                <p className="mt-2 flex flex-col items-start border-t-2 border-dashed border-katha/45 pt-2 font-bold">
                  {c.phone && (
                    <a
                      href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
                      className="underline decoration-sindoor decoration-2 underline-offset-4 hover:text-sindoor"
                    >
                      {c.phone}
                    </a>
                  )}
                  {c.email && (
                    <a
                      href={`mailto:${c.email}?subject=${encodeURIComponent("Enyugma 2027 sponsorship")}`}
                      className="max-w-full underline decoration-sindoor decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:text-sindoor"
                    >
                      {c.email}
                    </a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
