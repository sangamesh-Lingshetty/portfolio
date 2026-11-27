import type { Project } from "./types";

const liveApp = "https://nextjoboffer.vercel.app/";
const repo = "https://github.com/sangamesh-Lingshetty/job-finding-agent";

export const nextoffer: Project = {
  slug: "nextoffer",
  name: "NextOffer",
  status: "live",
  paletteHint: "job-search agent",

  summary:
    "An autonomous job-search agent for remote and India roles. It reads about 33,000 company career pages every morning, ranks every open role against your resume with reasons you can read, and fills applications in a real browser.",
  tags: [{ label: "Live, free to use", tone: "mint" }, { label: "Solo build" }, { label: "2026" }],
  actions: [
    { label: "Open the live app", href: liveApp, external: true },
    { label: "Read the code", href: repo, external: true },
  ],
  stats: [
    { value: 33000, prefix: "~", label: "company boards crawled daily" },
    { value: 127000, prefix: "~", label: "open India and remote jobs indexed" },
    { value: 200, suffix: "+", label: "automated tests on every push" },
    { value: 0, prefix: "₹", label: "monthly infrastructure cost" },
  ],
  visual: { kind: "feed", height: 300 },

  blocks: [
    {
      id: "what-this-shows",
      title: "What this shows a hiring team",
      kind: "shows",
      text: "Distributed systems thinking, failure handling, honest measurement and written decisions, built and operated without a team.",
      tags: [
        "Queues and idempotency",
        "Rate limits and backoff",
        "Multi-tenant security",
        "Browser automation",
        "Measured results",
        "Decision records",
      ],
    },
    {
      id: "the-problem",
      title: "The problem",
      kind: "prose",
      paragraphs: [
        'Job boards show what\'s promoted, not what\'s open. Real openings sit on thousands of company career pages across a dozen applicant-tracking systems, and "remote" often means "remote in the US". Applying is the same 15-field form again and again.',
        "NextOffer finds every relevant opening at the source, says honestly whether you can take it, and does the repetitive part of applying, without ever making up an answer.",
      ],
    },
    {
      id: "how-a-run-works",
      title: "How a run works",
      kind: "steps",
      steps: [
        {
          title: "Wake at 06:30 IST",
          body: "An on-time trigger starts the run. Every step is idempotent, so a rerun never does double work.",
        },
        {
          title: "Crawl in lanes",
          body: "13 ATS platforms and 6 remote feeds, each in its own lane with adaptive backoff, so one throttled platform never stalls the rest.",
        },
        {
          title: "One job, one identity",
          body: "A canonical key of company, title and work mode merges duplicates. The employer's own listing always wins.",
        },
        {
          title: "Match with reasons",
          body: "Scores are built from title, skills, experience, location and freshness. Strict gates drop wrong seniority and foreign-only remote.",
        },
        {
          title: "Apply from a queue",
          body: "Postgres jobs claimed with FOR UPDATE SKIP LOCKED under a fenced lease, retried with jittered backoff, dead-lettered at the end.",
        },
      ],
    },
    {
      id: "measured",
      title: "Measured on real runs",
      kind: "measures",
      note: "Grey dot is before, white dot is after.",
      rows: [
        {
          kind: "range",
          label: "Remote matches open to India, one profile",
          before: 21,
          after: 105,
          note: "feeds plus dedupe",
        },
        {
          kind: "range",
          label: "Remote matches auto-apply could fill",
          before: 3,
          after: 11,
          note: "employer listing wins",
        },
        {
          kind: "range",
          label: "Matches in a week, after strict gates",
          before: 200,
          after: 68,
          note: "all 21 scoring 70+ kept",
        },
        {
          kind: "text",
          label: "Daily run start time",
          before: "13:00 to 15:30 IST",
          after: "06:44 IST",
        },
      ],
    },
    {
      id: "engineering-stories",
      title: "Engineering stories",
      kind: "cards",
      cards: [
        {
          title: '"41% of boards are failing"',
          body: "Per-site logs showed one platform throttling CI IP addresses. The fix was a scheduler, not a retry: lanes, backoff and a circuit breaker that defers instead of failing.",
        },
        {
          title: "A queue that can't apply twice",
          body: "Leases with fencing, jittered backoff, dead letters, and a one-application-per-company check at the moment of sending.",
        },
        {
          title: "Honest about the last step",
          body: "It never solves a CAPTCHA, never logs in to LinkedIn and never submits a guessed answer. AI answers come only from your resume.",
        },
      ],
    },
    {
      id: "stack",
      title: "Stack",
      kind: "tags",
      tags: [
        "Node.js",
        "Playwright",
        "PostgreSQL on Supabase",
        "SQLite",
        "Vercel serverless",
        "GitHub Actions",
        "Gemini, Groq, OpenRouter free tiers",
      ],
    },
    // TODO(sangamesh): extra NextOffer details. Add them here as new blocks; the template stays the same.
  ],

  card: {
    size: { cols: 2, rows: 2 },
    desc: "An autonomous job-search agent. It reads about 33,000 career pages every morning, ranks each role against your resume, and fills the forms for you.",
    tags: [
      { label: "Live, free", tone: "mint" },
      { label: "Node.js" },
      { label: "Playwright" },
      { label: "Postgres" },
      { label: "GitHub Actions" },
    ],
  },

  seo: {
    title: "NextOffer, an autonomous job-search agent",
    description:
      "An autonomous job-search agent for remote and India roles. It reads about 33,000 company career pages every morning and ranks every open role against your resume, with reasons you can read.",
  },

  schema: { type: "WebApplication", url: liveApp },

  todos: ["Extra details for the NextOffer page (added as new blocks)."],
};

/**
 * Illustrative job rows for the animated feed. Not real listings; the feed's
 * aria-label says so. Letter tiles and colours match the reference design.
 */
export const nextofferFeed = {
  ariaLabel: "Illustrative feed of ranked job matches",
  scoreSuffix: "match",
  rows: [
    { title: "Full Stack AI Engineer", location: "Remote, India", letter: "B", color: "#67e8f9", score: 94 },
    { title: "Platform Engineer", location: "Bengaluru, hybrid", letter: "P", color: "#a78bfa", score: 91 },
    { title: "Node.js Developer", location: "Remote, APAC", letter: "N", color: "#6ee7b7", score: 89 },
    { title: "AI Product Engineer", location: "Remote, India", letter: "B", color: "#fda4af", score: 87 },
    { title: "Integrations Engineer", location: "Remote, EU hours", letter: "I", color: "#fcd34d", score: 86 },
    { title: "Software Engineer, APIs", location: "Bengaluru", letter: "S", color: "#93c5fd", score: 84 },
  ],
} as const;

export type FeedRow = (typeof nextofferFeed.rows)[number];

/**
 * The self-typing terminal card on the home page. It links to NextOffer.
 * Line styling comes from the first character: "$" cyan, "✓" mint, "!" amber, anything else dim.
 */
export const nextofferTerminal = {
  title: "06:30 IST, nextoffer daily run (replay)",
  ariaLabel: "Replay of NextOffer's 06:30 run, open NextOffer",
  href: "/work/nextoffer",
  lines: [
    "$ node agent/run.js daily",
    "  dispatch ok, at most once per 12h",
    "  crawling 13 ATS lanes and 6 remote feeds",
    "✓ greenhouse lane finished",
    "! workday throttled, backing off",
    "✓ dedupe: employer listings win",
    "✓ match: strict gates applied",
    "✓ apply queue: SKIP LOCKED, lease taken",
    "✓ alerts sent, new jobs only",
    "$ deploy site with today's pool",
  ],
} as const;
