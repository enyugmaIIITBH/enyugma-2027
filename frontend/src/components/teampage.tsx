import { useState } from "react"
import { ArchFrame } from "@/components/ArchFrame"
import { Footer } from "@/components/Footer"
import { TopBar } from "@/components/TopBar"

export type TeamGroup = "Our Patron" | "Faculty" | "Students"

export interface TeamMember {
  id: string
  name: string
  role: string
  group: TeamGroup
  /** Portrait, ideally 3:4. Without one the arch shows initials. */
  photoUrl?: string
  frameTone?: "gold" | "walnut" | "bronze"
  bio?: string
  socials?: {
    email?: string
    linkedin?: string
    github?: string
  }
}

interface TeamPageProps {
  members?: TeamMember[]
  onReturnToGate?: () => void
  onOpenEvents?: () => void
  onOpenGlimpses?: () => void
  onOpenSponsors?: () => void
}

const WALLS = {
  gold: "#c8321f",
  walnut: "#5a1420",
  bronze: "#0f7365",
} satisfies Record<NonNullable<TeamMember["frameTone"]>, string>

const FILTERS = ["All", "Faculty", "Students"] as const

/** What each filter shows, top to bottom. The Director comes with the faculty. */
const SHOWS: Record<(typeof FILTERS)[number], TeamGroup[]> = {
  All: ["Our Patron", "Faculty", "Students"],
  Faculty: ["Our Patron", "Faculty"],
  Students: ["Students"],
}

function initials(name: string): string {
  const words = name
    .replace(/^(Dr|Prof)\.\s+/, "")
    .trim()
    .split(/\s+/)
  return [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((w) => w.charAt(0).toUpperCase())
    .join("")
}

function optimizePhotoUrl(url: string): string {
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url
  }
  const isHeic = /\.heic(\?|$)/i.test(url)
  const transform = isHeic ? "f_jpg,q_auto,w_800,c_limit" : "f_auto,q_auto,w_800,c_limit"
  const normalized = url.replace(/\/upload\/(?:[^/]*q_auto[^/]*\/)+/, "/upload/")
  return normalized.replace("/upload/", `/upload/${transform}/`)
}

const DEFAULT_MEMBERS: TeamMember[] = [
  {
    id: "d1",
    name: "Prof. Madhusudan Singh",
    role: "Director, IIIT Bhagalpur",
    photoUrl:"/images/team/director.jpeg",
    group: "Our Patron",
    frameTone: "bronze",
  },
  {
    id: "f3",
    name: "Dr. Dheeraj K. Sinha",
    role: "Associate Dean, Student Welfare",
    group: "Faculty",
    photoUrl: "/images/team/dheeraj-kumar-sinha.webp",
    frameTone: "gold",
  },  
  {
    id: "f1",
    name: "Dr. Chetan Barde",
    role: "Fest Coordinator",
    group: "Faculty",
    photoUrl: "/images/team/chetan-barde.webp",
    frameTone: "gold",
  },
  {
    id: "f2",
    name: "Dr. Om Prakash Singh",
    role: "Faculty Coordinator of Technical Board",
    group: "Faculty",
    photoUrl: "/images/team/om-prakash-singh.webp",
    frameTone: "gold",
  },
  {
    id: "f4",
    name: "Dr. Sanjay Kumar",
    role: "Faculty Coordinator of Cultural Board",
    group: "Faculty",
    photoUrl: "/images/team/sanjay-kumar.webp",
    frameTone: "gold",    
  },
  {
    id: "1",
    name: "Param Preet Singh",
    role: "Fest Coordinator",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1797883376/parampreet_singh.jpg",
    frameTone: "gold",
    socials: {
      email: "mailto:param.230102042@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/parampreet-singh-252782298",
      github: "#",
    },
  },
  {
    id: "21",
    name: "Aditya Anand",
    role: "VP Gymkhana",
    group: "Students",
    photoUrl:
      "/images/team/Aditya-anand.jpeg",
    frameTone: "bronze",
    socials: {
      email: "mailto:vp.gymkhana@iiitbh.ac.in",
      // linkedin: "https://www.linkedin.com/in/parampreet-singh-252782298",
      github: "#",
    },
  },
  {
    id: "2",
    name: "Yug Sharma",
    role: "General Secretary of Technical Board",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1797883375/yug.jpg",
    frameTone: "bronze",
    socials: {
      email: "mailto:gs.technical@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/yug-s-538a8a321/",
    },
  },
  {
    id: "3",
    name: "Suyash Shukla",
    role: "General Secretary of Cultural Board",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1797883376/suyash.jpg",

    frameTone: "bronze",
    socials: {
      email: "mailto:suyash.240103112@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/thesuyashist",
      github: "#",
    },
  },
  {
    id: "4",
    name: "Devansh Choudhary",
    role: "Hospitality/Accommodation Lead",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1798015731/HABAlmirah.jpg",

    frameTone: "walnut",
    socials: {
      email: "mailto:gs.hab@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/21devansh02",
      github: "#",
    },    
  },
    {
    id: "5",
    name: "Naman Singh",
    role: "Content Team Lead",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1798015736/naman.jpg",

    frameTone: "walnut",
    socials: {
      email: "mailto:naman.240101219@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/naman-kumar-a068972b2",
      github: "#",
    },    
  },
    {
    id: "6",
    name: "Aditya Kumar singh Dora",
    role: "Social Media Lead",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/dgvb5dthj/image/upload/v1798015742/dora.jpg",

    frameTone: "walnut",
    socials: {
      email: "mailto:k.240101230@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/aditya-raj-kumar-dora-44145b322",
      github: "#",
    },    
  },
  {
    id: "7",
    name: "Yash Kumar",
    role: "Development Team",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/crvfuoej/image/upload/v1798121478/yash-kumar.jpg",
    frameTone: "bronze",
    socials: {
      email: "mailto:yash.240101170@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/yash-kumar-1236a3395/",
    },
  },
  {
    id: "8",
    name: "Divyansh Mishra",
    role: "PR and Marketing Lead",
    group: "Students",
    photoUrl:
      "https://res.cloudinary.com/crvfuoej/image/upload/v1798122207/SomeManInKurta.jpg",
    frameTone: "walnut",
    socials: {
      email: "mailto:divyansh.240103025@iiitbh.ac.in",
      linkedin:
        "https://www.linkedin.com/in/divyansh9917?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
  },
  {
    id: "14",
    name: "Abhinav Kishan",
    role: "Sponsorship Team Lead",
    group: "Students",
    // photoUrl: "/images/team/abhinav-kishan.webp",
    frameTone: "walnut",
    socials: {
      email: "mailto:abhinav.240101164@iiitbh.ac.in",
    },
  },
  {
    id: "15",
    name: "Shreyansh Diwakar",
    role: "Registration Lead",
    group: "Students",
    photoUrl: "/images/team/shreyansh-diwakar.webp",
    frameTone: "walnut",
    socials: {
      email: "mailto:shreyansh.240101011@iiitbh.ac.in",
    },
  },
  {
    id: "16",
    name: "Sarwagya Dwivedi",
    role: "Campus Ambassador Team",
    group: "Students",
    photoUrl: "/images/team/sarwagya-dwivedi.webp",
    frameTone: "bronze",
    socials: {
      email: "mailto:sarvagya.240103103@iiitbh.ac.in",
    },
  },
  {
    id: "17",
    name: "Sahil Kumar",
    role: "Design Team Lead",
    group: "Students",
    photoUrl: "/images/team/sahil.jpeg",
    frameTone: "bronze",
    socials: {
      email: "mailto:sarvagya.240103103@iiitbh.ac.in",
      linkedin: "https://www.linkedin.com/in/kumar-sahil-sonal-0061bh",
    },
  },
  {
    id: "18",
    name: "Krish Shukla",
    role: "Visuals Lead",
    group: "Students",
    photoUrl: "/images/team/krish-shukla.jpeg",
    frameTone: "bronze",
    socials: {
      email: "mailto:sarvagya.240103103@iiitbh.ac.in",
    },
  },
  {
    id: "19",
    name: "Atyadik Anand",
    role: "Ground Team Lead",
    group: "Students",
    photoUrl: "/images/team/adtyadik.jpeg",
    frameTone: "bronze",
    socials: {
      email: "mailto:sarvagya.240103103@iiitbh.ac.in",
    },
  },
    // It needs to be discussed with Enyugma Head if 2nd yr has to be added on Team Page,
    // currently the scope of team page is till Team Leads Only.


  // {
  //   id: "9",
  //   name: "Lokesh Jha",
  //   role: "Design Team",
  //   group: "Students",
  //   photoUrl:
  //     "https://res.cloudinary.com/crvfuoej/image/upload/v1798123352/lokesh-jha.jpg",
  //   frameTone: "bronze",
  //   socials: {
  //     email: "mailto:lokesh.250101087@iiitbh.ac.in",
  //     linkedin: "https://www.linkedin.com/in/lokesh-kumar-jha-9a5768376/",
  //   },
  // },
  // {
  //   id: "10",
  //   name: "Lokesh Rajput",
  //   role: "Design Team",
  //   group: "Students",
  //   photoUrl:
  //     "https://res.cloudinary.com/crvfuoej/image/upload/v1798124844/Lokesh-raju.png",
  //   frameTone: "bronze",
  //   socials: {
  //     email: "mailto:lokesh.250101088@iiitbh.ac.in",
  //     linkedin: "https://www.linkedin.com/in/lokesh-rajput-ba1938381",
  //   },
  // },
  // {
  //   id: "11",
  //   name: "Himanshu Vikal",
  //   role: "Design Team",
  //   group: "Students",
  //   photoUrl:
  //     "https://res.cloudinary.com/crvfuoej/image/upload/v1798123779/himanshu.heic",
  //   frameTone: "bronze",
  //   socials: {
  //     email: "mailto:himanshu.250101070@iiitbh.ac.in",
  //     linkedin: "https://www.linkedin.com/in/himanshu-vikal-771950389/",
  //   },
  // },
  // {
  //   id: "12",
  //   name: "Anurag Srivastav",
  //   role: "Design Team",
  //   group: "Students",
  //   photoUrl:
  //     "https://res.cloudinary.com/crvfuoej/image/upload/v1798122328/anurag.heic",
  //   frameTone: "bronze",
  //   socials: {
  //     email: "mailto:anurag.250103008@iiitbh.ac.in",
  //     linkedin: "https://www.linkedin.com/in/anurag-srivastav-82832b340/",
  //   },
  // },
  // {
  //   id: "13",
  //   name: "Bhavna Bansal",
  //   role: "Design Team",
  //   group: "Students",
  //   photoUrl:
  //     "https://res.cloudinary.com/crvfuoej/image/upload/v1798123015/bhavna.heic",
  //   frameTone: "bronze",
  //   socials: {
  //     email: "mailto:bhavna.250101048@iiitbh.ac.in",
  //     linkedin: "https://www.linkedin.com/in/bhavna-bansal-029326389",
  //   },
  // },
]

const COLUMNS: Record<TeamGroup, string> = {
  'Our Patron': "",
  Faculty: "gap-x-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6",
  Students: "gap-x-10 sm:grid-cols-2 lg:grid-cols-3",
}

const VARIANTS: Partial<Record<TeamGroup, MemberCardProps["variant"]>> = {
  'Our Patron': "feature",
  Faculty: "compact",
}

interface MemberCardProps {
  member: TeamMember
  /** compact: four to a row. feature: name beside the portrait. */
  variant?: "compact" | "feature"
}

function MemberCard({ member, variant }: MemberCardProps) {
  const links = (
    [
      ["Email", member.socials?.email],
      ["LinkedIn", member.socials?.linkedin],
      ["GitHub", member.socials?.github],
    ] as const
  ).filter(([, href]) => href && href !== "#")

  const feature = variant === "feature"
  const nameSize = feature
    ? "mt-4 text-3xl sm:mt-0 sm:text-5xl"
    : variant === "compact"
      ? "mt-4 text-3xl lg:text-2xl"
      : "mt-4 text-3xl"

  return (
    <article
      className={
        feature
          ? "sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-10 lg:grid-cols-[calc((100%-4.5rem)/4)_1fr]"
          : ""
      }
    >
      <ArchFrame
        wall={WALLS[member.frameTone ?? "gold"]}
        className="border-4 border-haldi"
      >
        {member.photoUrl ? (
          <img
            src={optimizePhotoUrl(member.photoUrl)}
            alt={member.name}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span
            aria-hidden="true"
            className="signpaint flex h-full w-full items-center justify-center pt-[12%] text-7xl"
            style={
              {
                "--sign-ink": "#f9e9c0",
                "--sign-shade": "#5a1420",
              } as React.CSSProperties
            }
          >
            {initials(member.name)}
          </span>
        )}
      </ArchFrame>

      <div>
        <h3 className={`font-heading leading-tight text-haldi ${nameSize}`}>
          {member.name}
        </h3>
        <p
          className={`text-lg leading-snug ${feature ? "sm:mt-2 sm:text-2xl" : ""}`}
        >
          {member.role}
        </p>

        {links.length > 0 && (
          <ul className="mt-2 flex gap-5 font-bold">
            {links.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href?.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  aria-label={`${member.name} on ${label}`}
                  className="underline decoration-haldi decoration-2 underline-offset-4 hover:text-haldi"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export function TeamPage({
  members = DEFAULT_MEMBERS,
  onReturnToGate,
  onOpenEvents,
  onOpenGlimpses,
  onOpenSponsors,
}: TeamPageProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All")

  const sections = SHOWS[filter]
    .map((group) => ({
      group,
      people: members.filter((m) => m.group === group),
    }))
    .filter(({ people }) => people.length > 0)

  return (
    <div className="flex min-h-[100svh] w-full flex-col bg-neel-deep bg-[url(/textures/retro/indigo-jaal.webp)] bg-[length:240px] text-malai">
      <TopBar
        navLabel="Main"
        register
        className="sticky top-0 z-30"
        items={[
          ...(onOpenEvents ? [{ label: "Events", href: "/events", onClick: onOpenEvents }] : []),
          ...(onReturnToGate
            ? [{ label: "Gate", href: "/", onClick: onReturnToGate }]
            : []),
        ]}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="signpaint text-6xl leading-[1.05] sm:text-7xl">
              Meet the team
            </h1>
            <p className="mt-3 max-w-xl text-lg leading-snug">
              The faculty who guide the fest, and the students who build it.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter the team"
            className="flex shrink-0 flex-wrap gap-3 lg:justify-end"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
                className={`plate ${f === filter ? "" : "plate-malai"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {sections.map(({ group, people }, i) => (
          <section
            key={group}
            aria-labelledby={`team-${group}`}
            className={i === 0 ? "mt-12" : "mt-16 sm:mt-20"}
          >
            {i > 0 && (
              <div aria-hidden="true" className="manjusha-strip mb-10" />
            )}
            <h2
              id={`team-${group}`}
              className="font-heading text-4xl leading-tight sm:text-5xl"
            >
              {group}
            </h2>
            <div className={`mt-6 grid grid-cols-1 gap-y-14 ${COLUMNS[group]}`}>
              {people.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  variant={VARIANTS[group]}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer
        onReturnToGate={onReturnToGate}
        onOpenEvents={onOpenEvents}
        onOpenGlimpses={onOpenGlimpses}
        onOpenSponsors={onOpenSponsors}
        onOpenTeam={() => {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
        }}
      />
    </div>
  )
}
