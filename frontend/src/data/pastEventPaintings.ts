export interface PastEventPainting {
  id: string
  slotLabel: string
  /** Hand-lettered on the poster under the photo. Two or three words read best. */
  title: string
  year: string
  /**
   * Drop an image path (e.g. "/assets/past-2025.jpg") or external URL here.
   * The photo is cropped to fit and painted into a film poster at load time.
   * Leave as null to show the poster with a plain panel.
   */
  imageUrl: string | null
  side: "left" | "right"
  /** Bay centres are -6.6, -11.4, -16.2, -21 and -25.8 */
  z: number
}

export const PAST_EVENT_PAINTINGS: PastEventPainting[] = [
  {
    id: "glimpse-01",
    slotLabel: "Frame 01",
    title: "Star Night",
    year: "2025",
    imageUrl: "/images/small/1.webp",
    side: "left",
    z: -6.6,
  },
  {
    id: "glimpse-02",
    slotLabel: "Frame 02",
    title: "Robo Arena",
    year: "2025",
    imageUrl: "/images/small/2.webp",
    side: "right",
    z: -6.6,
  },
  {
    id: "glimpse-03",
    slotLabel: "Frame 03",
    title: "CAD contest",
    year: "2024",
    imageUrl: "/images/small/3.webp",
    side: "right",
    z: -11.4,
  },
  {
    id: "glimpse-04",
    slotLabel: "Frame 04",
    title: "Band Night",
    year: "2024",
    imageUrl: "/images/small/4.webp",
    side: "left",
    z: -16.2,
  },
  {
    id: "glimpse-05",
    slotLabel: "Frame 05",
    title: "Star Night",
    year: "2023",
    imageUrl: "/images/small/5.webp",
    side: "left",
    z: -21.0,
  },
  {
    id: "glimpse-06",
    slotLabel: "Frame 06",
    title: "Groove 2.0",
    year: "2026",
    imageUrl: "/images/small/6.webp",
    side: "right",
    z: -25.8,
  },
]
