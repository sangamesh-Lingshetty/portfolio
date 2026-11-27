import { mailto, profile, subjects } from "../profile";
import { todo } from "../types";
import type { Project } from "./types";

export const aiShortlistRecovery: Project = {
  slug: "ai-shortlist-recovery",
  name: "AI Shortlist Recovery",
  status: "in-progress",
  paletteHint: "in progress",

  summary:
    "A new AI product, in development now and being built in public. The full write-up, screens and numbers will be published here when it ships.",
  tags: [{ label: "In progress", tone: "violet" }, { label: "AI" }, { label: "Built in public" }],
  actions: [
    { label: "Ask for early access", href: mailto(subjects.earlyAccess) },
    { label: "Follow on LinkedIn", href: profile.links.linkedin, external: true },
  ],
  stats: [],
  visual: { kind: "scan", cards: 4 },

  blocks: [
    {
      // Renders nothing until filled. Don't write this until Sangamesh provides it.
      id: "what-this-shows",
      title: "What this shows a hiring team",
      kind: "shows",
      text: todo("AI Shortlist Recovery: what this shows a hiring team"),
      tags: todo("AI Shortlist Recovery: skill tags"),
    },
    {
      id: "status",
      title: "Status",
      kind: "status",
      paragraphs: [
        "This one is still being built. I share progress as it happens. If you want a walkthrough of where it is now, email me.",
      ],
      showEmail: true,
    },
    // TODO(sangamesh): problem, approach, stack, screens and link. Don't write any of these until you provide them.
  ],

  card: {
    size: { cols: 2, rows: 1 },
    desc: "A new AI product, in development now and built in public. Open it to follow along or ask for early access.",
    tags: [{ label: "In progress", tone: "violet" }, { label: "AI" }, { label: "Built in public" }],
  },

  seo: {
    title: "AI Shortlist Recovery, in progress",
    description: `A new AI product by ${profile.name}, in development now and being built in public.`,
  },

  schema: null,

  todos: [
    "What this shows a hiring team (sentence and tags)",
    "Problem",
    "Approach",
    "Stack",
    "Screens",
    "Link",
  ],
};
