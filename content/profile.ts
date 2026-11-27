import { todo, type Maybe } from "./types";

/**
 * Single source of truth for identity, positioning title, links and availability.
 * The hero, meta tags, JSON-LD, /resume.md and /llms.txt all read from here.
 *
 * The employment record (AqueraLabs, "Backend Software Engineer") lives in
 * experience.ts and must not be replaced by `title`.
 */
export const profile = {
  name: "Sangamesh Lingshetty",
  shortName: "Sangamesh",
  initials: "SL",

  /** Positioning title: hero, meta tags, JSON-LD, /resume.md and llms.txt. */
  title: "Full Stack AI Engineer",

  location: { city: "Bengaluru", region: "Karnataka", country: "India", countryCode: "IN" },
  timezone: { iana: "Asia/Kolkata", abbr: "IST", offset: "UTC+5:30" },

  /**
   * Working day in IST as [start, end) hours. Drives the time-zone overlap tool,
   * its legend and the "10h day" label.
   * TODO(sangamesh): confirm your real working hours. 11:00–21:00 is a placeholder.
   */
  workHours: [11, 21] as readonly [number, number],

  email: "sangameshlingshetty@gmail.com",

  links: {
    // TODO(sangamesh): confirm the LinkedIn URL. It comes from NextOffer's README;
    // the old site (src/new.js, src/Port.js) uses the same profile id.
    linkedin: "https://www.linkedin.com/in/sangamesh-lingshetty-5a6647279/",
    github: "https://github.com/sangamesh-Lingshetty",
    playDeveloper: todo(
      "Google Play developer page URL, for JSON-LD sameAs",
    ) as Maybe<string>,
  },

  site: {
    // TODO(sangamesh): buy a domain (for example sangamesh.dev) and set it here.
    // Every canonical URL, the sitemap, OG tags and JSON-LD read this value.
    url: "https://sangamesh.vercel.app",
  },

  aiTools: ["Claude Code", "Codex", "Devin"],
  aiShare: "40–60%",
  availability: "Open to remote roles and freelance work",

  education: {
    // CHECK(sangamesh): the old repo (public/resume.html and both old resume PDFs)
    // says "B.Tech in Computer Science and Engineering", 2022–2025. The build
    // prompt says B.Sc. Kept as the prompt says until you confirm.
    degree: "B.Sc. Computer Science",
    school: "Dayananda Sagar University",
    year: 2025,
  },

  /**
   * Served from /public. The "Download resume" button and resume links render
   * only if this file exists at build time.
   * TODO(sangamesh): add your current resume as public/resume.pdf.
   */
  resumePath: "/resume.pdf",

  /** JSON-LD Person.knowsAbout, exactly as specified. */
  knowsAbout: [
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "AWS Lambda",
    "SQS",
    "SNS",
    "PostgreSQL",
    "Redis",
    "LLM APIs",
    "AI agents",
    "Claude Code",
    "Codex",
    "Devin",
    "Event-driven architecture",
    "Playwright",
  ],
} as const;

/** Email subjects used by mailto links across the site. */
export const subjects = {
  remoteRole: "Intro call about a remote role",
  paidTrial: "Paid trial proposal",
  project: "Project enquiry",
  hello: "Hello from a fellow builder",
  earlyAccess: "Early access to AI Shortlist Recovery",
} as const;

export const mailto = (subject?: string): string =>
  `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
