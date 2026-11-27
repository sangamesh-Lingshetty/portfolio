import { subjects } from "./profile";
import { projectHref, threeDSite } from "./projects";
import { sectionHref } from "./site";
import type { Link, Maybe, SectionIntro } from "./types";

/**
 * A link whose target may still be a TODO. While `href` is a TODO the
 * evidence card renders `fallback` instead (e.g. "Ask for the link" → #contact).
 */
export type EvidenceLink = {
  readonly label: string;
  readonly href: Maybe<string>;
  readonly external?: boolean;
  readonly fallback?: Link;
};

export type Evidence = { readonly title: string; readonly proof: string; readonly link: EvidenceLink };

export type Audience = {
  readonly id: string;
  readonly tab: string;
  /** Small label above the summary title. */
  readonly small: string;
  readonly title: string;
  readonly paragraph: string;
  readonly evidence: readonly [Evidence, Evidence, Evidence, Evidence];
  readonly facts: readonly { readonly label: string; readonly value: string }[];
  readonly cta: { readonly label: string; readonly subject: string };
};

export const audiencesSection: SectionIntro = {
  id: "hire",
  kicker: "Who's visiting?",
  heading: { lead: "The proof you need,", accent: "without digging", tail: "." },
  sub: "Hiring managers, founders and clients check different things. Pick yours and go straight to the evidence.",
};

const nextofferHow = `${projectHref("nextoffer")}#how-a-run-works`;

export const audiences: readonly Audience[] = [
  {
    id: "hiring-manager",
    tab: "Hiring manager",
    small: "Full-time, remote",
    title: "Remote full stack AI role",
    paragraph:
      "A remote role can draw hundreds of applicants. These are the signals remote teams screen for, with the proof one click away.",
    evidence: [
      {
        title: "Writes things down",
        proof:
          "NextOffer's design decisions and measurements are written up in its repo, readable without a meeting.",
        link: {
          label: "Read the repo",
          href: "https://github.com/sangamesh-Lingshetty/job-finding-agent",
          external: true,
        },
      },
      {
        title: "Owns outcomes without check-ins",
        proof:
          "Two products shipped solo alongside a full-time job, from first commit to store listing.",
        link: { label: "See the products", href: sectionHref("work") },
      },
      {
        title: "Production experience",
        proof: "Event-driven AWS services in production at AqueraLabs since February 2025.",
        link: { label: "See experience", href: sectionHref("experience") },
      },
      {
        title: "AI-native, human-reviewed",
        proof:
          "Claude Code, Codex and Devin draft 40 to 60% of my daily code. I design, review, test and own what ships.",
        link: { label: "See how I work", href: sectionHref("how") },
      },
    ],
    // TODO(sangamesh): confirm the hiring setups (Employer of Record, contractor) and the notice period.
    facts: [
      { label: "Looking for", value: "Full stack AI engineer, full-time" },
      { label: "Setup", value: "Employer of Record or contractor" },
      { label: "Notice period", value: "Shared on the first call" },
    ],
    cta: { label: "Book a 20-minute intro", subject: subjects.remoteRole },
  },
  {
    id: "startup-founder",
    tab: "Startup founder",
    small: "Early team",
    title: "Founding or early engineer",
    paragraph:
      "Early hires own a whole area, not a ticket. You want proof of shipping, product sense, and a low-risk way to try working together.",
    evidence: [
      {
        title: "Ships end to end alone",
        proof:
          "NextOffer: crawler, ranking, job queue, browser automation and a multi-user app, built and run solo.",
        link: { label: "Open NextOffer", href: projectHref("nextoffer") },
      },
      {
        title: "Product sense",
        proof:
          "DeepLock found a real gap, blockers people simply switch off, and reached 1,000+ downloads.",
        link: { label: "Open DeepLock", href: projectHref("deeplock") },
      },
      {
        title: "Frugal by design",
        proof: "NextOffer crawls about 33,000 career pages a day on ₹0 of monthly infrastructure.",
        link: { label: "See how", href: nextofferHow },
      },
      {
        title: "Low-risk start",
        proof: "A short paid trial on a real task from your backlog, before any long commitment.",
        link: { label: "How it works", href: sectionHref("process") },
      },
    ],
    // TODO(sangamesh): confirm the one-week paid trial.
    facts: [
      { label: "Best fit", value: "Founding or early full stack AI engineer" },
      { label: "Strengths", value: "Full stack products, AI features, APIs, pipelines" },
      { label: "First step", value: "A one-week paid trial" },
    ],
    cta: { label: "Propose a paid trial", subject: subjects.paidTrial },
  },
  {
    id: "freelance-client",
    tab: "Freelance client",
    small: "Project",
    title: "A project with a clear outcome",
    paragraph:
      "You're asking one question: can he solve my problem, on time, without me chasing him? Here is what I build and how I work.",
    evidence: [
      {
        title: "Full stack builds",
        proof:
          "Next.js front ends with Node.js and TypeScript APIs, auth, queues and integrations on AWS or serverless.",
        link: { label: "See experience", href: sectionHref("experience") },
      },
      {
        title: "AI features that stay honest",
        proof:
          "LLM features grounded in your data, with personal facts kept away from the model, as in NextOffer.",
        link: { label: "Open NextOffer", href: projectHref("nextoffer") },
      },
      {
        title: "Interactive 3D websites",
        proof:
          "I built a 3D shape art website with interactive shapes and motion, for brands that want to stand out.",
        link: {
          label: "See it live",
          href: threeDSite.url,
          external: true,
          fallback: { label: "Ask for the link", href: sectionHref("contact") },
        },
      },
      {
        title: "No chasing needed",
        proof:
          "Fixed scope and quote, weekly demos, written updates, and a clean handover with docs.",
        link: { label: "See the process", href: sectionHref("process") },
      },
    ],
    facts: [
      { label: "Engagement", value: "Fixed-scope project or monthly retainer" },
      { label: "Updates", value: "Weekly, written, with a demo" },
      { label: "Handover", value: "Code, docs and a walkthrough" },
    ],
    cta: { label: "Describe your project", subject: subjects.project },
  },
  {
    id: "solo-founder",
    tab: "Solo founder",
    small: "Builder to builder",
    title: "Building something of your own",
    paragraph:
      "You know what building alone takes. Here is what shipping two products alongside a full-time job has taught me.",
    evidence: [
      {
        title: "Infrastructure that costs nothing",
        proof:
          "Serverless reads plus scheduled batch jobs on free CI runners keep NextOffer at ₹0 a month.",
        link: { label: "See the architecture", href: nextofferHow },
      },
      {
        title: "A narrow, clear promise",
        proof: "DeepLock does one thing people wanted, and grew to 1,000+ downloads from it.",
        link: { label: "Open DeepLock", href: projectHref("deeplock") },
      },
      {
        title: "Building in public",
        proof: "AI Shortlist Recovery is being built in the open right now.",
        link: { label: "Follow along", href: projectHref("ai-shortlist-recovery") },
      },
      {
        title: "Compare notes",
        proof: "Happy to review an architecture, trade launch lessons, or pair on a hard bug.",
        link: { label: "Say hello", href: sectionHref("contact") },
      },
    ],
    facts: [
      { label: "Open to", value: "Collaborations and swapping notes" },
      { label: "Ask me about", value: "Free-tier architecture, Play Store launch" },
      { label: "Reach me", value: "Email or LinkedIn" },
    ],
    cta: { label: "Say hello", subject: subjects.hello },
  },
];
