import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { GalleryPhoto } from "@/data/gallery"

interface PastGlimpsesProps {
  photos: GalleryPhoto[]
}

const SHEET = { w: 1920, h: 1280 }

/** Squares cut out of patchwork.webp: x, y, width, height */
const FABRICS = [
  [463, 0, 283, 325],
  [745, 0, 300, 312],
  [1045, 360, 310, 225],
  [0, 840, 275, 290],
  [745, 1005, 300, 275],
  [1355, 957, 272, 322],
  [0, 0, 282, 295],
  [1045, 585, 310, 245],
] as const

function Fabric({ index }: { index: number }) {
  const [x, y, w, h] = FABRICS[index % FABRICS.length]
  return (
    <span
      className="block min-h-0 flex-1 bg-[url(/textures/retro/patchwork.webp)]"
      style={{
        backgroundSize: `${(SHEET.w / w) * 100}% ${(SHEET.h / h) * 100}%`,
        backgroundPosition: `${(x / (SHEET.w - w)) * 100}% ${(y / (SHEET.h - h)) * 100}%`,
      }}
    />
  )
}

const WIDE = "col-span-3 row-span-2"
const SQUARE = "col-span-2 row-span-2"

/**
 * Each band of the quilt is three photos and a strip of fabric. One wide, two
 * square and the strip fill 8 columns by 2 rows, or 4 by 4 on a phone.
 */
function layOut(photos: GalleryPhoto[]) {
  const bands: GalleryPhoto[][] = []
  for (let i = 0; i < photos.length; i += 3) bands.push(photos.slice(i, i + 3))
  return bands.map((band, b) => {
    const shapes = b % 2 === 0 ? [WIDE, SQUARE, SQUARE] : [SQUARE, SQUARE, WIDE]
    return { band, shapes, fabricAt: b % 2 === 0 ? 1 : 2 }
  })
}

/** Photos of earlier editions, sewn into the same patchwork as the walls. */
export function PastGlimpses({ photos }: PastGlimpsesProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const [openAt, setOpenAt] = useState<number | null>(null)
  const isOpen = openAt !== null

  useEffect(() => {
    if (!isOpen) return
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = "hidden"
    return () => {
      root.style.overflow = before
    }
  }, [isOpen])

  if (photos.length === 0) return null

  const current = openAt === null ? null : photos[openAt]
  const step = (by: number) =>
    setOpenAt((at) =>
      at === null ? at : (at + by + photos.length) % photos.length
    )

  return (
    <section
      id="glimpses"
      aria-labelledby="glimpses-title"
      className="fest-section bg-neel-deep bg-[url(/textures/retro/indigo-jaal.webp)] bg-[length:240px] text-malai"
    >
      <div aria-hidden="true" className="manjusha-strip" />
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
        <h2
          id="glimpses-title"
          className="signpaint text-5xl leading-[1.05] sm:text-6xl"
        >
          Past glimpses
        </h2>
        <p className="mt-3 max-w-md text-lg leading-snug">
          Moments from earlier editions. Pick a photo to see all of it.
        </p>

        <div className="mt-7 border-[5px] border-haldi bg-katha-deep p-1.5 md:p-2">
          <div className="quilt">
            <div className="quilt-grid">
              {layOut(photos).map(({ band, shapes, fabricAt }, b) =>
                shapes.flatMap((shape, i) => {
                  const photo = band[i]
                  const at = b * 3 + i
                  const tiles = [
                    photo ? (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setOpenAt(at)}
                        aria-label={`${photo.title}, ${photo.year}. View photo`}
                        className={`quilt-photo group relative overflow-hidden ${shape}`}
                      >
                        <img
                          src={photo.thumb}
                          alt={`${photo.title} at Enyugma ${photo.year}, IIIT Bhagalpur`}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: photo.focus }}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                        />
                        <span className="absolute bottom-0 left-0 z-10 bg-katha-deep px-2.5 pt-1.5 pb-0.5 font-heading text-sm leading-tight text-malai sm:text-base">
                          {photo.title}
                        </span>
                      </button>
                    ) : (
                      <span
                        key={`gap-${at}`}
                        aria-hidden="true"
                        className={`flex gap-1.5 md:gap-2 ${shape}`}
                      >
                        <Fabric index={at} />
                        <Fabric index={at + 3} />
                      </span>
                    ),
                  ]
                  if (i === fabricAt) {
                    tiles.push(
                      <span
                        key={`fabric-${b}`}
                        aria-hidden="true"
                        className="row-span-2 flex flex-col gap-1.5 md:gap-2"
                      >
                        <Fabric index={b * 2} />
                        <Fabric index={b * 2 + 1} />
                      </span>
                    )
                  }
                  return tiles
                })
              )}
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Photo"}
        onClose={() => setOpenAt(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1)
          if (e.key === "ArrowLeft") step(-1)
        }}
        className="photo-dialog"
      >
        {current && (
          <figure className="border-[5px] border-haldi bg-katha text-malai">
            <img
              key={current.id}
              src={current.src}
              alt={`${current.title}, ${current.year}`}
              className="mx-auto block max-h-[calc(100svh-9rem)] w-auto max-w-full"
            />
            <figcaption className="flex items-center justify-between gap-4 px-3 py-3 sm:px-4">
              <span className="min-w-0 pt-1 font-heading text-xl leading-tight sm:text-2xl">
                {current.title}{" "}
                <span className="whitespace-nowrap text-haldi">
                  {current.year}
                </span>
              </span>
              <span className="flex shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="plate plate-malai px-2.5"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="plate plate-malai px-2.5"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close photo"
                  className="plate px-2.5"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
