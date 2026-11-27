import type { Project } from "./types";

const playStore = "https://play.google.com/store/apps/details?id=com.deeplock.app";
const chromeStore =
  "https://chromewebstore.google.com/detail/deeplock/hmpcpccdkjjcpccgcjhodnjaaefaeldm";
const site = "https://www.deeplock.tech/";

export const deeplock: Project = {
  slug: "deeplock",
  name: "DeepLock",
  status: "live",
  paletteHint: "focus app",

  summary:
    "A focus app for Android and Chrome. It closes only the Reels and Shorts feeds, so messages and normal videos keep working, and adds app limits, focus sessions and a nightly bedtime lock.",
  tags: [
    { label: "Live on Google Play", tone: "mint" },
    { label: "Chrome extension" },
    { label: "Solo build" },
  ],
  actions: [
    { label: "Get it on Google Play", href: playStore, external: true },
    { label: "Add to Chrome", href: chromeStore, external: true },
    { label: "deeplock.tech", href: site, external: true },
  ],
  stats: [
    { value: 1000, suffix: "+", label: "downloads" },
    { value: 2, label: "platforms, Android and Chrome" },
    { value: 0, label: "accounts needed, data stays on device" },
  ],
  visual: { kind: "phone" },

  blocks: [
    {
      id: "what-this-shows",
      title: "What this shows a hiring team",
      kind: "shows",
      text: "Taking a product from idea to app stores, finding real users, and making privacy trade-offs openly.",
      tags: [
        "Shipped to Google Play",
        "Chrome extension",
        "1,000+ downloads",
        "Local-first privacy",
        "Freemium pricing",
        "Solo support",
      ],
    },
    {
      id: "why-it-exists",
      title: "Why it exists",
      kind: "prose",
      paragraphs: [
        "Earlier blockers were easy to beat: hit the limit, switch the blocker off, reopen Instagram. DeepLock was built to enforce, not remind.",
      ],
    },
    {
      id: "what-it-does",
      title: "What it does",
      kind: "cards",
      cards: [
        { title: "Feed Lock", body: "Closes only Reels and Shorts. DMs, search and stories still work." },
        { title: "Auto Guard", body: "Set a daily limit once. The app closes when you cross it." },
        { title: "Sleep Guard", body: "Choose a bedtime window. Apps close every night." },
        { title: "Focus sessions", body: "25, 60 or 90 minutes with the apps you choose." },
        { title: "Screen Time Mirror", body: "Home-screen widgets for daily usage and streaks." },
        { title: "Strict Mode", body: "Pro: no easy way out once a limit is set." },
      ],
    },
    {
      id: "engineering-trade-off",
      title: "The engineering trade-off",
      kind: "prose",
      paragraphs: [
        "An Android accessibility service recognises the screen layout of a short-video feed and navigates back, without reading messages or storing screen content. The cost is stated openly: some banking and UPI apps won't open while an accessibility service runs, so the app tells you to pause Feed Lock first.",
      ],
      muted: "Free tier, plus Pro at ₹200 a month in India or $1.99 in the US.",
    },
    {
      id: "from-the-play-store",
      title: "From the Play Store",
      kind: "quotes",
      quotes: [
        { text: "It saves my time.", source: "Google Play review" },
        { text: "I am sleeping better.", source: "Google Play review" },
        { text: "No more just five minutes.", source: "Google Play review" },
      ],
    },
    // TODO(sangamesh): DeepLock's Android tech stack, Play rating and Chrome user count.
    // Add them as new blocks or stats once you send them.
  ],

  card: {
    size: { cols: 1, rows: 2 },
    desc: "Blocks Reels and Shorts on Android while messages keep working. You set the limit, it enforces it.",
    tags: [{ label: "1,000+ downloads", tone: "mint" }, { label: "Android" }, { label: "Chrome" }],
  },

  seo: {
    title: "DeepLock, a focus app for Android and Chrome",
    description:
      "A focus app for Android and Chrome that closes only the Reels and Shorts feeds, so messages keep working. App limits, focus sessions and a nightly bedtime lock. 1,000+ downloads.",
  },

  schema: { type: "MobileApplication", url: playStore, operatingSystem: "Android" },

  todos: ["Android tech stack", "Google Play rating", "Chrome extension user count"],
};

/** The toggle phone mock (home bento card and project page visual). */
export const deeplockPhone = {
  toggles: [
    { label: "Reels", state: "animated" },
    { label: "Shorts", state: "on" },
    { label: "Messages", state: "off" },
  ],
  notice: "Feed closed. DMs still work.",
} as const;
