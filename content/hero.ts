import { profile } from "./profile";
import { sectionHref } from "./site";
import type { AccentHeading, Link, RichText, Stat } from "./types";

type DiagramNode = { readonly code: string; readonly label: string };

export const hero: {
  badge: string;
  /** The accent slot holds the first rotating phrase; the rest rotate in after it. */
  headline: AccentHeading;
  rotatingPhrases: readonly string[];
  lead: RichText;
  actions: { primary: Link; secondary: Link };
  proof: readonly Stat[];
  diagram: {
    inputs: readonly DiagramNode[];
    core: { mark: string; label: string };
    outputs: readonly DiagramNode[];
    caption: string;
    ariaLabel: string;
  };
} = {
  badge: profile.availability,

  headline: {
    lead: "Full stack AI engineer building systems that",
    accent: "run themselves",
    tail: ".",
  },
  rotatingPhrases: ["run themselves", "scale quietly", "never sleep", "ship on time"],

  lead: [
    "I'm ",
    { strong: profile.name },
    ". I build full stack products with Next.js, Node.js, TypeScript and AWS, and ship AI features to production. AI agents like ",
    { strong: "Claude Code, Codex and Devin" },
    " draft 40 to 60% of my daily code. I design, review and own what ships.",
  ],

  actions: {
    primary: { label: "View my work", href: sectionHref("work") },
    secondary: { label: "Get in touch", href: sectionHref("contact") },
  },

  proof: [
    { value: 1.5, decimals: 1, suffix: "+", label: "years in production" },
    { value: 33000, prefix: "~", label: "career pages read daily" },
    { value: 1000, suffix: "+", label: "app downloads" },
    { rangeFrom: 40, value: 60, suffix: "%", label: "of daily code drafted by AI agents" },
  ],

  diagram: {
    inputs: [
      { code: "web", label: "Web app" },
      { code: "app", label: "Mobile app" },
      { code: "06:30", label: "Scheduler" },
    ],
    core: { mark: profile.initials, label: "Full stack and AI" },
    outputs: [
      { code: "pg", label: "Postgres" },
      { code: "sqs", label: "SQS and SNS" },
      { code: "redis", label: "Redis" },
      { code: "llm", label: "LLM APIs" },
    ],
    caption:
      "What I build: full stack products and the AI-powered services behind them, that keep working when nobody is watching.",
    ariaLabel:
      "Diagram: web and mobile apps and a 06:30 scheduler connect to a Node.js and TypeScript service, which connects to Postgres, SQS and SNS, Redis and LLM APIs.",
  },
};
