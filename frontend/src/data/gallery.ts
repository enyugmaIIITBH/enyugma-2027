export interface GalleryPhoto {
  id: string
  /** Two or three words, shown on the photo */
  title: string
  year: string
  src: string
  /** CSS object-position, for when the crop cuts off the subject */
  focus?: string
}

/**
 * Photos in the Past Glimpses quilt, in order. The quilt closes up neatly
 * when the count is a multiple of three; otherwise fabric fills the gap.
 * Keep files under about 2000px wide.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: "pro-nite", title: "Star Night", year: "2026", src: "/images/1.jpg" },
  { id: "robo-arena", title: "Robo Arena", year: "2026", src: "/images/2.jpg" },
  { id: "lab-hours", title: "CAD Contest", year: "2026", src: "/images/3.jpg" },
  {
    id: "guitar-hero",
    title: "band Night",
    year: "2026",
    src: "/images/5.jpg",
    focus: "48% 50%",
  },
  {
    id: "band-night",
    title: "Band Night",
    year: "2026",
    src: "/images/4.jpg",
    focus: "45% 50%",
  },
  { id: "groove", title: "Groove 2.0", year: "2026", src: "/images/6.jpg" },
]
