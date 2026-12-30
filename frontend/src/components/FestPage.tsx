import { useCallback, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import {
  EventPosterCarousel,
  type FramedEventPoster,
} from "@/components/eventpage"
import { EventIndex } from "@/components/EventIndex"
import { Footer } from "@/components/Footer"
import { PastGlimpses } from "@/components/PastGlimpses"
import { Sponsors } from "@/components/Sponsors"
import { TopBar } from "@/components/TopBar"
import { FEST_EVENTS } from "@/data/exhibition"
import { GALLERY_PHOTOS } from "@/data/gallery"
import { PAST_SPONSORS, SPONSOR_CONTACTS } from "@/data/sponsors"

export type FestSection = "events" | "glimpses" | "sponsors"

export const festPath = (section: FestSection) =>
  section === "events" ? "/events" : `/events#${section}`

export function sectionFromHash(hash: string): FestSection {
  return hash === "#glimpses" || hash === "#sponsors"
    ? (hash.slice(1) as FestSection)
    : "events"
}

interface FestPageProps {
  events: FramedEventPoster[]
  initialSection?: FestSection
  /** Came in by scrolling through the burning poster */
  walkedIn?: boolean
  onReturnToGate: () => void
  onOpenTeam: () => void
}

/** Events first, then what past years looked like, then who to back it with. */
export function FestPage({
  events,
  initialSection = "events",
  walkedIn = false,
  onReturnToGate,
  onOpenTeam,
}: FestPageProps) {
  const goTo = useCallback((section: FestSection, smooth = true) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    document.getElementById(section)?.scrollIntoView({
      behavior: smooth && !reduced ? "smooth" : "instant",
    })
    // Keep the address shareable without filling up the Back button
    window.history.replaceState(null, "", festPath(section))
  }, [])

  // A frame later, once the app has put the new page at its top
  useEffect(() => {
    if (initialSection === "events") return
    const id = window.requestAnimationFrame(() => goTo(initialSection, false))
    return () => window.cancelAnimationFrame(id)
  }, [initialSection, goTo])

  // The scroll that burned the poster is often still running. Let it die down
  // here, or it carries the visitor straight past the events.
  useEffect(() => {
    if (!walkedIn) return
    const latest = performance.now() + 1500
    let timer = 0
    const pin = () => {
      if (window.scrollY > 0) window.scrollTo(0, 0)
    }
    const release = () => {
      window.clearTimeout(timer)
      window.removeEventListener("wheel", hold)
      window.removeEventListener("touchmove", hold)
      window.removeEventListener("scroll", pin)
    }
    const hold = (e: Event) => {
      if (performance.now() > latest) return release()
      if (e.cancelable) e.preventDefault()
      window.clearTimeout(timer)
      timer = window.setTimeout(release, 180)
    }
    window.addEventListener("wheel", hold, { passive: false })
    window.addEventListener("touchmove", hold, { passive: false })
    window.addEventListener("scroll", pin)
    timer = window.setTimeout(release, 500)
    return release
  }, [walkedIn])

  return (
    <div className="w-full bg-katha">
      <TopBar
        navLabel="Main"
        register
        className="sticky top-0 z-30"
        items={[
          {
            label: "Glimpses",
            href: festPath("glimpses"),
            onClick: () => goTo("glimpses"),
          },
          {
            label: "Sponsors",
            href: festPath("sponsors"),
            onClick: () => goTo("sponsors"),
          },
          { label: "Team", href: "/team", onClick: onOpenTeam },
          { label: "Gate", href: "/", onClick: onReturnToGate },
        ]}
      />

      <div id="events" className="fest-events fest-section flex flex-col">
        <EventPosterCarousel events={events} onReturnToGate={onReturnToGate} />
        <button
          type="button"
          onClick={() => goTo("glimpses")}
          className="fest-more flex shrink-0 items-center justify-center gap-2 bg-katha-deep pt-2 pb-1 font-heading text-base text-malai hover:text-haldi sm:text-lg"
        >
          Scroll for past glimpses
          <ChevronDown aria-hidden="true" className="mb-1 size-5 text-haldi" />
        </button>
      </div>

      <EventIndex events={FEST_EVENTS} />
      <PastGlimpses photos={GALLERY_PHOTOS} />
      <Sponsors sponsors={PAST_SPONSORS} contacts={SPONSOR_CONTACTS} />

      <Footer
        onReturnToGate={onReturnToGate}
        onOpenEvents={() => goTo("events")}
        onOpenGlimpses={() => goTo("glimpses")}
        onOpenTeam={onOpenTeam}
        onOpenSponsors={() => goTo("sponsors")}
      />
    </div>
  )
}
