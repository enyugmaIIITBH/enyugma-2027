import { useEffect, useRef } from "react"
import { ArrowRight, Volume2, VolumeX } from "lucide-react"
// import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { GatePhase } from "@/components/SanctuaryCanvas"

interface GateOverlayProps {
  gatePhase: GatePhase
  isVideoReady: boolean
  isMuted: boolean
  onEnter: (withSound: boolean) => void
  onToggleSound: () => void
  onOpenEvents: () => void
  onOpenTeam: () => void
}

export function GateOverlay({
  gatePhase,
  // isVideoReady,
  isMuted,
  onEnter,
  onToggleSound,
  onOpenEvents,
  onOpenTeam,
}: GateOverlayProps) {
  const leftFoliageRef = useRef<HTMLDivElement | null>(null)
  const rightFoliageRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (gatePhase !== "closed") return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault()
        onEnter(true)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gatePhase, onEnter])

  useEffect(() => {
    if (gatePhase === "entered") return
    if (
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
        .matches
    ) {
      return
    }

    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0, vx: 0, vy: 0 }
    let rafId = 0

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const step = () => {
      const prevX = pointer.smoothX
      const prevY = pointer.smoothY
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05
      pointer.vx = pointer.smoothX - prevX
      pointer.vy = pointer.smoothY - prevY

      const shiftX = -pointer.smoothX * 14
      const shiftY = -pointer.smoothY * 10
      const bendY = pointer.smoothX * 1.4 + pointer.vx * 18
      const bendX = pointer.smoothY * 0.9 + pointer.vy * 12

      if (leftFoliageRef.current) {
        leftFoliageRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) skew(${bendY.toFixed(2)}deg, ${bendX.toFixed(2)}deg) scale(1.06)`
      }
      if (rightFoliageRef.current) {
        rightFoliageRef.current.style.transform = `translate3d(${(shiftX * 0.92).toFixed(2)}px, ${(shiftY * 0.92).toFixed(2)}px, 0) skew(${(-bendY).toFixed(2)}deg, ${(bendX * 0.9).toFixed(2)}deg) scale(1.06)`
      }

      rafId = window.requestAnimationFrame(step)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    rafId = window.requestAnimationFrame(step)
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [gatePhase])

  if (gatePhase === "entered") return null

  const isOpening = gatePhase === "opening"

  return (
    <div
      className={`fixed inset-0 z-20 flex h-[100svh] flex-col justify-between ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Split Side Foliage Arch — holds until doors finish swinging open (1930ms), then parts */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex overflow-hidden"
      >
        <div
          className={`h-full w-1/2 overflow-hidden transition-transform delay-[80ms] duration-[1850ms] ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform ${
            isOpening ? "-translate-x-full" : "-translate-x-[28%] sm:translate-x-0"
          }`}
        >
          <div
            ref={leftFoliageRef}
            className="h-full w-full origin-left will-change-transform"
          >
            <img
              src="/assets/arch-left.webp"
              alt=""
              draggable={false}
              className="h-full w-full object-cover object-right select-none sm:object-left"
            />
          </div>
        </div>

        <div
          className={`h-full w-1/2 overflow-hidden transition-transform delay-[80ms] duration-[1850ms] ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform ${
            isOpening ? "translate-x-full" : "translate-x-[28%] sm:translate-x-0"
          }`}
        >
          <div
            ref={rightFoliageRef}
            className="h-full w-full origin-right will-change-transform"
          >
            <img
              src="/assets/arch-right.webp"
              alt=""
              draggable={false}
              className="h-full w-full object-cover object-left select-none sm:object-right"
            />
          </div>
        </div>
      </div>

      {/* Warm edge vignette keeping the carved Indian doors unobstructed */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_28%,rgba(14,9,6,0.78)_92%)] transition-opacity delay-[80ms] duration-[1850ms] ${
          isOpening ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Small Top Navbar */}
      <header
        className={`relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pt-5 pb-1 transition-opacity duration-700 sm:px-6 ${
          isOpening ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-block truncate font-heading text-xs leading-normal font-semibold tracking-[0.22em] text-amber-300 uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] sm:text-[13px]">
            <img className="h-10" src="/assets/enyugma-title.svg"/>
          </span>
          <span className="hidden h-3 w-px bg-amber-200/30 sm:inline-block" />
          <span className="hidden text-[10px] leading-none tracking-[0.22em] text-stone-200/80 uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] md:inline">
            IIIT Bhagalpur · 2027
          </span>
        </div>

        <nav
          aria-label="Gate navigation"
          className="flex shrink-0 items-center gap-6 sm:gap-8"
        >
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={isMuted ? "Turn audio on" : "Turn audio off"}
            aria-pressed={!isMuted}
            className="group relative flex cursor-pointer items-center gap-2 rounded-full border border-amber-200/20 bg-black/25 px-4 py-2 text-sm leading-none font-bold tracking-[0.18em] text-amber-200 uppercase shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-amber-950/40 hover:text-amber-100 hover:shadow-[0_0_16px_rgba(251,191,36,0.25)] active:scale-95"
          >
            {isMuted ? (
              <>
                <VolumeX className="size-4 text-amber-200/90 transition-colors duration-300 group-hover:text-amber-300" />
                <span className="hidden sm:inline">Audio Off</span>
              </>
            ) : (
              <>
                <Volume2 className="size-4 text-amber-300 transition-colors duration-300 group-hover:text-amber-200" />
                <span className="hidden sm:inline">Audio On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTeam}
            className="group relative flex cursor-pointer items-center rounded-full border border-amber-200/20 bg-black/25 px-5 py-2 text-sm leading-none font-bold tracking-[0.18em] text-amber-200 uppercase shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-amber-950/40 hover:text-amber-100 hover:shadow-[0_0_16px_rgba(251,191,36,0.25)] active:scale-95"
          >
            Team
          </button>

          <button
            type="button"
            onClick={onOpenEvents}
            className="group relative flex cursor-pointer items-center rounded-full border border-amber-200/20 bg-black/25 px-5 py-2 text-sm leading-none font-bold tracking-[0.18em] text-amber-200 uppercase shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-amber-950/40 hover:text-amber-100 hover:shadow-[0_0_16px_rgba(251,191,36,0.25)] active:scale-95"
          >
            Events
          </button>
        </nav>
      </header>

      {/* Center Door CTA — title above knobs, buttons below knobs */}
      <main
        className={`pointer-events-none fixed inset-0 z-10 transition-all duration-700 ${
          isOpening ? "scale-[1.03] opacity-0" : "opacity-100"
        }`}
      >
        <div className="pointer-events-auto absolute inset-x-0 top-[42%] mx-auto flex w-full max-w-xl -translate-y-1/2 justify-center px-2 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-[0.14em] uppercase sm:text-5xl">
            <span className="flex justify-center bg-linear-to-b from-amber-400 via-amber-600 to-amber-900 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(245,158,11,0.3)]">
              <img className="h-24 sm:h-32" src="/assets/enyugma-title.svg" alt="Enyugma" />
            </span>
          </h1>
        </div>

        <div className="pointer-events-auto absolute inset-x-0 top-[56%] mx-auto flex w-full max-w-xl flex-col items-center px-4 text-center sm:top-[57%]">
          <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              type="button"
              size="lg"
              disabled={isOpening}
              onClick={() => onEnter(true)}
              className="group relative h-11 w-full cursor-pointer rounded-[2px] border-2 border-[#3b2110] bg-[#dfa135] bg-[radial-gradient(rgba(59,33,16,0.08)_1px,transparent_0)] bg-[length:6px_6px] px-7 text-xs font-bold tracking-[0.2em] text-[#2a160a] uppercase ring-1 ring-inset ring-[#f6d98c]/70 shadow-[4px_4px_0_#24130a,0_10px_22px_rgba(0,0,0,0.45)] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#e8b048] hover:shadow-[5px_5px_0_#24130a,0_12px_26px_rgba(0,0,0,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#24130a] sm:w-auto"
            >
              Open the Doors
              <ArrowRight className="ml-2 size-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Button>

            <Button
              type="button"
              size="lg"
              variant="outline"
              disabled={isOpening}
              onClick={() => onEnter(false)}
              className="h-11 w-full cursor-pointer rounded-[2px] border-2 border-[#c8963e] bg-[#1f311b]/95 bg-[radial-gradient(rgba(244,226,188,0.06)_1px,transparent_0)] bg-[length:6px_6px] px-6 text-xs font-semibold tracking-[0.18em] text-[#f4e2bc] uppercase ring-1 ring-inset ring-[#f2d089]/25 shadow-[4px_4px_0_#10190d,0_10px_22px_rgba(0,0,0,0.45)] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:border-[#e0b254] hover:bg-[#273d22] hover:text-[#fff1cf] hover:shadow-[5px_5px_0_#10190d,0_12px_26px_rgba(0,0,0,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#10190d] sm:w-auto"
            >
              Enter Muted
            </Button>
          </div>

          <div className="mt-3.5 hidden items-center justify-center sm:flex">
            <span className="rounded-[2px] border border-[#c8963e]/45 bg-[#1a2617]/85 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.24em] text-[#ecd299] uppercase shadow-[2px_2px_0_rgba(16,25,13,0.8)]">
              Press Enter
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}
