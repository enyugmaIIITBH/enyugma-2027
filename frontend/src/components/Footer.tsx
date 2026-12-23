import { Calendar, ExternalLink, MapPin, Volume2, VolumeX } from "lucide-react"
import { FEST_DETAILS, REGISTER_URL } from "@/data/exhibition"

interface FooterProps {
  onReturnToGate?: () => void
  onOpenEvents?: () => void
  onOpenTeam?: () => void
  isMuted?: boolean
  onToggleSound?: () => void
}

/**
 * Painted signboard footer matching the Manjusha-bordered TopBar aesthetic.
 */
export function Footer({
  onReturnToGate,
  onOpenEvents,
  onOpenTeam,
  isMuted,
  onToggleSound,
}: FooterProps) {
  return (
    <footer className="relative w-full bg-katha text-malai">
      <div aria-hidden="true" className="manjusha-strip" />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-14">
        {/* Brand & Venue */}
        <div className="md:col-span-5">
          <img
            src="/assets/enyugma-title.svg"
            alt="Enyugma 2027"
            className="h-10 w-auto sm:h-12"
          />
          <p className="mt-4 max-w-sm text-base leading-relaxed text-malai/90">
            {FEST_DETAILS.tagline} — {FEST_DETAILS.edition}.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-haldi">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {FEST_DETAILS.institution}, Sabour
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="size-4 shrink-0" />
              November 2027
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="md:col-span-4">
          <h2 className="font-heading text-xl tracking-wide text-haldi">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col items-start gap-2.5 text-base font-bold">
            {onReturnToGate && (
              <li>
                <button
                  type="button"
                  onClick={onReturnToGate}
                  className="underline decoration-haldi/60 decoration-2 underline-offset-4 transition-colors hover:text-haldi"
                >
                  Haveli Gate (3D Alley)
                </button>
              </li>
            )}
            {onOpenEvents && (
              <li>
                <button
                  type="button"
                  onClick={onOpenEvents}
                  className="underline decoration-haldi/60 decoration-2 underline-offset-4 transition-colors hover:text-haldi"
                >
                  Events &amp; Competitions
                </button>
              </li>
            )}
            {onOpenTeam && (
              <li>
                <button
                  type="button"
                  onClick={onOpenTeam}
                  className="underline decoration-haldi/60 decoration-2 underline-offset-4 transition-colors hover:text-haldi"
                >
                  Meet the Team
                </button>
              </li>
            )}
            <li>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-haldi/60 decoration-2 underline-offset-4 transition-colors hover:text-haldi"
              >
                Register on Unstop
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Action & Sound */}
        <div className="flex flex-col items-start justify-between gap-5 md:col-span-3 md:items-end md:text-right">
          <div>
            <h2 className="font-heading text-xl tracking-wide text-haldi">
              Join the Fest
            </h2>
            <p className="mt-2 text-sm leading-snug text-malai/85">
              26+ technical, cultural, and design events across 4 arenas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            {onToggleSound && typeof isMuted === "boolean" && (
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={!isMuted}
                aria-label={isMuted ? "Turn background music on" : "Turn background music off"}
                className="plate plate-malai"
              >
                {isMuted ? (
                  <VolumeX aria-hidden="true" className="size-4" />
                ) : (
                  <Volume2 aria-hidden="true" className="size-4" />
                )}
                <span>{isMuted ? "Music Off" : "Music On"}</span>
              </button>
            )}
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="plate"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-haldi/25 bg-katha-deep px-5 py-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-xs tracking-wide text-malai/75 sm:flex-row">
          <p>
            &copy; 2027 {FEST_DETAILS.name} &mdash; {FEST_DETAILS.institution}.
          </p>
          <p className="font-heading text-sm text-haldi/90">
            Crafted in Bhagalpur
          </p>
        </div>
      </div>
    </footer>
  )
}
