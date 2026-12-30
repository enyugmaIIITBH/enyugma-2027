import { ChevronDown } from "lucide-react"
import type { FestEvent } from "@/data/exhibition"

const known = (v: string) => v !== "" && !v.toUpperCase().includes("TBD")

/** "Technical · PyC" files under Technical, run by PyC */
const splitCategory = (category: string) => {
  const [group, club] = category.split(" · ")
  return { group, club }
}

/** Every event in one list, for anyone who would rather scan than swipe. */
export function EventIndex({ events }: { events: FestEvent[] }) {
  const groups = [
    ...new Set(events.map((e) => splitCategory(e.category).group)),
  ]

  return (
    <details className="group bg-katha text-malai">
      <summary className="mx-auto flex w-full max-w-6xl cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 hover:text-haldi sm:px-8 [&::-webkit-details-marker]:hidden">
        <h2 className="pt-1 font-heading text-2xl leading-tight sm:text-3xl">
          See all {events.length} events in one list
        </h2>
        <ChevronDown
          aria-hidden="true"
          className="size-7 shrink-0 text-haldi transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="mx-auto w-full max-w-6xl px-5 pt-2 pb-12 sm:px-8">
        {groups.map((group) => (
          <section key={group} className="mt-6 first:mt-0">
            <h3 className="font-heading text-2xl text-haldi">{group}</h3>
            <ul className="mt-3 grid gap-x-10 md:grid-cols-2">
              {events
                .filter((e) => splitCategory(e.category).group === group)
                .map((e) => (
                  <li key={e.id} className="border-t-2 border-malai/25 py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-heading text-xl leading-tight">
                        {e.title}
                      </h4>
                      <p className="shrink-0 font-bold text-haldi">
                        {e.prizePool}
                      </p>
                    </div>
                    <p className="mt-1 leading-snug">{e.description}</p>
                    <p className="mt-1 text-sm font-bold">
                      {[
                        splitCategory(e.category).club,
                        e.format,
                        e.duration,
                        e.venue,
                      ]
                        .filter(known)
                        .join(", ")}
                    </p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
  )
}
