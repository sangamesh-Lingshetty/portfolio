import type { SectionIntro } from "./types";

export const howSection: SectionIntro = {
  id: "how",
  kicker: "How I work",
  heading: { lead: "Built for", accent: "remote teams", tail: "." },
};

/** `icon` picks the outline icon tile; the component maps it to an SVG. */
export const howCards = [
  {
    icon: "async",
    title: "Async by default",
    body: "Written updates and recorded decisions anyone can read later.",
  },
  {
    icon: "ai",
    title: "AI-native workflow",
    body: "Claude Code, Codex and Devin draft 40 to 60% of my daily code. I design, review and test it all.",
  },
  {
    icon: "own",
    title: "Own it end to end",
    body: "Design, build, deploy and the fix at 2 a.m. Both products are mine start to finish.",
  },
  {
    icon: "tested",
    title: "Tested before it ships",
    body: "Every production failure becomes a test. NextOffer runs 200+ on every push.",
  },
] as const;
