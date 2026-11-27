import { profile } from "./profile";

/**
 * Site-wide chrome: section anchors, nav, footer and page metadata.
 * Home links use "/#id" so they anchor-scroll on the home page and route
 * home, then scroll, from project pages.
 */

/** Home section anchors, in page order. */
export const sectionIds = {
  hire: "hire",
  work: "work",
  experience: "experience",
  how: "how",
  overlap: "overlap",
  process: "process",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export const sectionHref = (id: SectionId): string => `/#${id}`;

export const nav = {
  brand: profile.shortName,
  mark: profile.initials,
  links: [
    { label: "Work", href: sectionHref("work") },
    { label: "For you", href: sectionHref("hire") },
    { label: "Time zones", href: sectionHref("overlap") },
    { label: "Hiring me", href: sectionHref("process") },
  ],
  quickActions: { label: "Quick actions", macKeys: "⌘K", otherKeys: "Ctrl K" },
  cta: { label: "Let's talk", href: sectionHref("contact") },
  /** Moon-phase reading progress. The icon's title shows `${label} ${percent}%`. */
  progressLabel: "Read",
  skipLink: "Skip to content",
} as const;

export const footer = {
  left: `${profile.name}, ${profile.location.city}`,
  right: `${profile.education.degree}, ${profile.education.school}, ${profile.education.year}`,
} as const;

export const seo = {
  home: {
    title: `${profile.name}, ${profile.title} (Next.js, Node.js, AWS, AI) · Open to remote roles`,
    description: `${profile.name}, full stack AI engineer (Next.js, Node.js, TypeScript, AWS, LLM APIs) in ${profile.location.city}. Builder of NextOffer, DeepLock and AI Shortlist Recovery. ${profile.availability}.`,
  },
  /** Appended to project page titles. */
  titleSuffix: ` · ${profile.name}`,
  /** Text drawn on generated OG images. */
  og: { name: profile.name, title: profile.title },
} as const;

/**
 * Third-person summary for /llms.txt and /resume.md. Built only from facts
 * stated elsewhere in content/; edit those, not this.
 */
export const aiSummary = `${profile.name} is a ${profile.title} in ${profile.location.city}, ${profile.location.country}. He builds full stack products with Next.js, Node.js, TypeScript and AWS, and ships AI features to production. AI agents (${profile.aiTools.join(", ")}) draft ${profile.aiShare} of his daily code; he designs, reviews and owns what ships. He works as a Backend Software Engineer at AqueraLabs and built NextOffer, DeepLock and AI Shortlist Recovery solo. ${profile.availability}.`;

/** Plain-text summary a recruiter can paste into ATS notes (⌘K → "Copy candidate summary"). */
export const candidateSummary = [
  `${profile.name}, ${profile.title}`,
  aiSummary,
  `Email: ${profile.email}`,
  `LinkedIn: ${profile.links.linkedin}`,
  `GitHub: ${profile.links.github}`,
  `Portfolio: ${profile.site.url}`,
].join("\n");
