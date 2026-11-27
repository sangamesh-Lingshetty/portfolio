#!/usr/bin/env node
/**
 * check-no-js: fetch every built route WITHOUT running JavaScript and assert
 * that the facts recruiters, crawlers and LLMs need are in the raw HTML.
 *
 *   pnpm build && pnpm check:no-js            # starts `next start` itself
 *   BASE_URL=https://example.com pnpm check:no-js   # checks a deployed site
 */
import { spawn } from "node:child_process";

const PORT = Number(process.env.PORT || 4317);
const BASE = process.env.BASE_URL || `http://localhost:${PORT}`;

const GLOBAL = ["Sangamesh Lingshetty", "Full Stack AI Engineer", "sangameshlingshetty@gmail.com"];
const PROJECTS = ["NextOffer", "DeepLock", "AI Shortlist Recovery"];

/** Route → strings that must appear in the HTML (tags stripped, entities decoded). */
const ROUTES = {
  "/": [
    ...GLOBAL,
    ...PROJECTS,
    // Hero and every section heading.
    "Full stack AI engineer building systems that run themselves.",
    "Open to remote roles and freelance work",
    "The proof you need, without digging.",
    "Products I designed, built and shipped.",
    "Production systems, every day.",
    "Built for remote teams.",
    "Your hours, my hours.",
    "Simple, fast, and low risk.",
    "Hiring a remote full stack AI engineer, or need something built?",
    // Content that only appears after interaction must still be server-rendered.
    "Remote full stack AI role",
    "Founding or early engineer",
    "A project with a clear outcome",
    "Building something of your own",
    "Writes things down",
    "Infrastructure that costs nothing",
    "apply queue: SKIP LOCKED, lease taken",
    "Full Stack AI Engineer",
    "San Francisco",
    "My working day, 11:00 to 21:00 IST",
    "Backend Software Engineer, Bengaluru",
    "Special Appreciation Award, 2025",
    "Sangamesh Lingshetty, Bengaluru",
    "B.Sc. Computer Science, Dayananda Sagar University, 2025",
  ],
  "/work/nextoffer": [
    ...GLOBAL,
    "NextOffer",
    "All projects",
    "What this shows a hiring team",
    "The problem",
    "How a run works",
    "Measured on real runs",
    "Engineering stories",
    "Stack",
    "Next project",
    "DeepLock",
    "~33,000",
  ],
  "/work/deeplock": [
    ...GLOBAL,
    "DeepLock",
    "What this shows a hiring team",
    "Why it exists",
    "What it does",
    "The engineering trade-off",
    "From the Play Store",
    "Next project",
    "AI Shortlist Recovery",
    "1,000+",
  ],
  "/work/ai-shortlist-recovery": [...GLOBAL, "AI Shortlist Recovery", "Status", "Next project", "NextOffer"],
  "/llms.txt": [...GLOBAL, ...PROJECTS, "/resume.md"],
  "/resume.md": [...GLOBAL, ...PROJECTS, "Backend Software Engineer, AqueraLabs"],
  "/robots.txt": ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot", "Sitemap:"],
  "/sitemap.xml": ["/work/nextoffer", "/work/deeplock", "/work/ai-shortlist-recovery"],
};

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

/** Visible-ish text: drop comments and tags (script/JSON-LD content is kept, as crawlers read it). */
const textOf = (html) =>
  decode(html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ");

async function waitForServer(timeoutMs = 60_000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const r = await fetch(BASE, { redirect: "manual" });
      if (r.status < 500) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server at ${BASE} did not start within ${timeoutMs / 1000}s`);
}

let server;
if (!process.env.BASE_URL) {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    stdio: "ignore",
  });
}

let failures = 0;
try {
  await waitForServer();
  for (const [route, expected] of Object.entries(ROUTES)) {
    const res = await fetch(BASE + route);
    const raw = await res.text();
    const text = route.endsWith(".xml") || route.endsWith(".txt") || route.endsWith(".md") ? raw : textOf(raw);
    const missing = expected.filter((s) => !text.includes(s));
    const leaks = raw.includes("TODO(sangamesh)") ? ["TODO(sangamesh) text leaked into the output"] : [];
    if (res.status !== 200 || missing.length || leaks.length) {
      failures++;
      console.log(`✗ ${route} (HTTP ${res.status})`);
      for (const m of missing) console.log(`    missing: ${m}`);
      for (const l of leaks) console.log(`    ${l}`);
    } else {
      console.log(`✓ ${route}  (${expected.length} checks)`);
    }
  }
} finally {
  server?.kill();
}

if (failures) {
  console.log(`\ncheck-no-js: ${failures} route(s) failed`);
  process.exit(1);
}
console.log("\ncheck-no-js: every route serves its content as static HTML");
