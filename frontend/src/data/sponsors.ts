export interface PastSponsor {
  name: string
  /**
   * The 319 x 148 cards exported from Figma, in public/sponsors. Their brown
   * frame is cropped off and the site draws its own.
   */
  logoUrl: string
  url?: string
}

export interface SponsorContact {
  name: string
  position: string
  email?: string
  /** With country code, e.g. "+91 98765 43210" */
  phone?: string
}

/** Five to a row on a computer, two on a phone. */
export const PAST_SPONSORS: PastSponsor[] = [
  { name: "Hack Tour India", logoUrl: "/sponsors/Frame%2057.svg" },
  { name: "InterviewBuddy", logoUrl: "/sponsors/Frame%2058(1).svg" },
  { name: "Unstop", logoUrl: "/sponsors/Frame%2058.svg" },
  { name: "JioSaavn", logoUrl: "/sponsors/Frame%2060.svg" },
  { name: "Hack2skill", logoUrl: "/sponsors/Frame%2059.svg" },
  { name: "Utho", logoUrl: "/sponsors/Frame%2061.svg" },
  { name: "Haki", logoUrl: "/sponsors/Frame%2063.svg" },
  { name: "Certify X", logoUrl: "/sponsors/Frame%2062.svg" },
  { name: "Pepero", logoUrl: "/sponsors/Frame%2066.svg" },
  { name: "CallerDesk", logoUrl: "/sponsors/Frame%2065.svg" },
]

/** Who a new sponsor should talk to. Up to three fit side by side. */
export const SPONSOR_CONTACTS: SponsorContact[] = [
  {
    name: "Param Preet Singh",
    position: "Fest Coordinator",
    phone: "+91 82994 24445",
    email: "param.230102042@iiitbh.ac.in",
  },
  {
    name: "Abhinav Kishan",
    position: "Sponsorship Team Lead",
    phone: "+91 62046 53027",
    email: "abhinav.240101164@iiitbh.ac.in",
  },
]
