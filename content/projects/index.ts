import type { SectionIntro } from "../types";
import { aiShortlistRecovery } from "./ai-shortlist-recovery";
import { deeplock } from "./deeplock";
import { nextoffer } from "./nextoffer";
import type { Project } from "./types";

export { deeplockPhone } from "./deeplock";
export { nextofferFeed, nextofferTerminal } from "./nextoffer";
export { sideWork, sideWorkSection, threeDSite } from "./side-work";
export type { Block, MeasureRow, Project, ProjectVisual } from "./types";

/** Page order. Also the "Next project" cycle: NextOffer → DeepLock → AI Shortlist Recovery → NextOffer. */
export const projects: readonly Project[] = [nextoffer, deeplock, aiShortlistRecovery];

export const projectHref = (slug: string): string => `/work/${slug}`;

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const nextProject = (slug: string): Project => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const workSection: SectionIntro = {
  id: "work",
  kicker: "Selected work",
  heading: { lead: "Products I designed, built", accent: "and shipped", tail: "." },
  sub: "Each one is live or in progress, built solo from the first commit. Open a project for the full story.",
};

/** Bento order: NextOffer (2×2), DeepLock (1×2), the terminal (1×1, links to NextOffer), AI Shortlist Recovery (2×1). */
export const bentoOrder = ["nextoffer", "deeplock", "terminal", "ai-shortlist-recovery"] as const;

export { aiShortlistRecovery, deeplock, nextoffer };
