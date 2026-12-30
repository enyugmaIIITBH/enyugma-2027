export interface GalleryPhoto {
  id: string
  /** Two or three words, shown on the photo */
  title: string
  year: string
  /** Full photo, shown when it is opened */
  src: string
  /** Lighter copy for the quilt, about 1100px wide */
  thumb: string
  /** CSS object-position, for when the crop cuts off the subject */
  focus?: string
}

/**
 * Photos in the Past Glimpses quilt, in order. The quilt closes up neatly
 * when the count is a multiple of three; otherwise fabric fills the gap.
 * Keep files under about 2000px wide.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "pro-nite",
    title: "Star Night",
    year: "2026",
    src: "/images/1.jpg",
    thumb: "/images/small/1.webp",
  },
  {
    id: "robo-arena",
    title: "Robo Arena",
    year: "2026",
    src: "/images/2.jpg",
    thumb: "/images/small/2.webp",
  },
  {
    id: "lab-hours",
    title: "CAD Contest",
    year: "2026",
    src: "/images/3.jpg",
    thumb: "/images/small/3.webp",
  },
  {
    id: "guitar-hero",
    title: "band Night",
    year: "2026",
    src: "/images/5.jpg",
    thumb: "/images/small/5.webp",
    focus: "48% 50%",
  },
  {
    id: "band-night",
    title: "Band Night",
    year: "2026",
    src: "/images/4.jpg",
    thumb: "/images/small/4.webp",
    focus: "45% 50%",
  },
  {
    id: "groove",
    title: "Groove 2.0",
    year: "2026",
    src: "/images/6.jpg",
    thumb: "/images/small/6.webp",
  },
]
