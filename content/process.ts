import type { SectionIntro, Tone } from "./types";

export const processSection: SectionIntro = {
  id: "process",
  kicker: "Hiring me",
  heading: { lead: "Simple, fast,", accent: "and low risk", tail: "." },
  sub: "Four steps, run async-friendly from India, whether you're hiring full-time or starting a project.",
};

export const steps = [
  { n: "01", title: "Intro call", body: "20 minutes on video to see if the role or project fits." },
  {
    n: "02",
    title: "Your technical step",
    body: "A technical round, a take-home, or a short paid trial on a real task.",
  },
  { n: "03", title: "Meet the team", body: "Live or async, whatever matches how you already work." },
  { n: "04", title: "Start", body: "Onboard, ship something small in week one, and write it up." },
] as const;

// TODO(sangamesh): confirm the hiring setups: Employer of Record, long-term contractor, one-week paid trial.
export const engagements: readonly {
  readonly tag: { readonly label: string; readonly tone: Tone };
  readonly title: string;
  readonly body: string;
}[] = [
  {
    tag: { label: "Full-time", tone: "mint" },
    title: "Remote employee",
    body: "Through your Employer of Record in India, or as a long-term contractor. Both are fine.",
  },
  {
    tag: { label: "Startups", tone: "cyan" },
    title: "Paid trial first",
    body: "One week on a real task from your backlog, so we both know before committing.",
  },
  {
    tag: { label: "Freelance", tone: "violet" },
    title: "Fixed-scope project",
    body: "Clear scope and quote, weekly demos and written updates, and a handover with docs.",
  },
];
