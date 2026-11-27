# Portfolio build: complete end-to-end prompt for Claude Code

## How to use this

1. Put `design-reference.html` (sent with this prompt) in your portfolio repo at `reference/design-reference.html`. It's the approved design as one working HTML file, so open it in a browser to see exactly what to build.
2. Put this file in the repo root as `PORTFOLIO_BUILD_PROMPT.md`.
3. In Claude Code, from the repo root, say: **"Read PORTFOLIO_BUILD_PROMPT.md and reference/design-reference.html, then build the portfolio end to end, following the phases. Stop after each phase and show me."**

---

## 1. Your role and the mission

You're a senior design engineer. Rebuild the personal site of **Sangamesh Lingshetty, Full Stack AI Engineer** (Bengaluru, India, UTC+5:30). The site currently lives at `sangamesh.vercel.app`. Rebuild it as a production Next.js site that looks and moves **exactly like `reference/design-reference.html`**: a calm, moonlit, premium dark product site.

The site serves four visitors. Each one must find the proof they need in seconds:

| Visitor | What they're deciding | Where the site answers |
|---|---|---|
| Remote hiring manager (US, UK, EU) | Can this person work async, own outcomes, ship production code, and overlap with my team? | "Who's visiting?" tab, time-zone overlap, experience, project pages |
| Startup founder | Can he own a whole area alone, with product sense, and can we try a low-risk paid trial? | Founder tab, projects, "Hiring me" flow |
| Freelance client | Can he solve my problem on time without me chasing him? | Freelance tab, the 3D website, process, contact |
| Solo founder / builder | Is he worth swapping notes or collaborating with? | Solo founder tab, NextOffer architecture |

There's also a fifth, hidden reader: **AI recruiting tools and LLM crawlers.** Every word must be in server-rendered HTML (see section 12).

---

## 2. Hard rules

1. **The design comes from `reference/design-reference.html`. The content comes from this prompt.** Match the reference's layout, spacing, colours, type, motion and interactions closely. Where the reference and this prompt disagree on content, this prompt wins.
2. **Read the old repo for links and assets only** (resume PDF, images, favicon, socials). Reuse none of the old UI, components or styles. Delete them once the new site works.
3. **His positioning title is "Full Stack AI Engineer".** Use it in the hero, meta tags, JSON-LD, `/resume.md` and `llms.txt`.
   - **Exception:** his employment record at AqueraLabs stays "Backend Software Engineer", because that is his official title there and background checks verify it.
4. **Never invent facts, numbers, clients, logos or testimonials.** Anything unknown goes in the content files as `TODO(sangamesh): …` and renders nothing (or a neutral fallback) until he fills it in. Section 15 lists every open TODO.
5. **Content is data.** All copy lives in `content/*.ts`, typed, so he can edit text without touching components.
6. **Work in phases (section 14).** After each phase: run `pnpm build`, run the checks, show screenshots at 1440px and 390px, then wait for approval.

---

## 3. Tech stack

- **Next.js** (latest, App Router), **TypeScript** strict, **Tailwind CSS v4**, **pnpm**. Deploy on **Vercel**.
- **Rendering:** every page is statically generated (`generateStaticParams` for project pages). No client-only content.
- **Animation:** **Motion** (`motion/react`) for component motion. Plain CSS keyframes for loops: marquee, border beam, shine, float, twinkle.
- **Components:** install with the shadcn CLI from **Magic UI** and **Aceternity UI**. Restyle them to the tokens in section 4, and keep them in `components/ui/`.

| Section in the reference | Use |
|---|---|
| Hero light cones | Aceternity `spotlight-new` (restyled to moonlight tints) |
| "Open to remote roles" badge | Magic UI `border-beam` |
| Hero headline word-by-word blur-in | Magic UI `blur-fade` (stagger per word) |
| Rotating italic phrase | Magic UI `word-rotate` (blur in and out) |
| Flickering squares on the dot grid | Magic UI `flickering-grid` or `animated-grid-pattern`, sparse and low opacity |
| Primary buttons with a light sweep | Magic UI `shimmer-button` (white pill style) |
| Count-up stats | Magic UI `number-ticker` |
| "What I build" diagram | Magic UI `animated-beam` (7 beams into one core node) |
| Two opposite-scrolling stack rows | Magic UI `marquee` (pause on hover, edge fade masks) |
| Project grid | Magic UI `bento-grid` + `magic-card` (cursor spotlight) |
| NextOffer live job feed | Magic UI `animated-list` |
| Self-typing run log | Magic UI `terminal` (typing animation, loops) |
| Contact card meteors | Aceternity `meteors` |
| Project page progress rail | Aceternity `tracing-beam` |
| ⌘K palette | shadcn `command` (cmdk) inside a dialog |
| Starfield background | Custom `<canvas>` component (section 5.2) |

- **Fonts** via `next/font/google`: **Geist** (UI and body), **Geist Mono** (data, kbd, terminal), **Instrument Serif** italic (the one accent phrase per heading).
- **Quality tooling:** ESLint, Prettier, Playwright (smoke and interaction tests), `@vercel/analytics`.

---

## 4. Design system tokens (copy exactly)

```css
--bg: #060913;                          /* page */
--surface-card: linear-gradient(180deg, rgba(17,22,40,.82), rgba(9,12,23,.86));
--border: rgba(190,205,255,.09);  --border-strong: rgba(255,255,255,.16);
--s1: rgba(255,255,255,.03);      --s2: rgba(255,255,255,.06);
--ink: #eceef3;  --mute: #8b91a1;  --dim: #5b6070;
--c1: #67e8f9;   /* ice cyan */      --c2: #a78bfa;   /* soft violet */
--ok: #6ee7b7;   /* live/status mint */
--grad: linear-gradient(90deg, #67e8f9, #a78bfa);
--moon: radial-gradient(circle at 34% 32%, #fff 0, #eef1fb 22%, #d3daf0 48%, #a9b3d3 74%, #7d88ad 100%);
```

- **Page background (on `html`, fixed):** a silver moon-glow ellipse top-right, `rgba(150,165,235,.20)`. Add a faint cyan ellipse top-left, `rgba(70,190,210,.07)`. Under both, a vertical gradient `#080c1a → #060913 → #04060d`.
- **Radii:** cards 22px, the contact card 32px, buttons and pills 999px, nodes and icons 12–16px.
- **Type scale:**
  - H1: clamp(44px, 7.4vw, 96px), weight 600, letter-spacing -0.05em, line-height 1.
  - Section H2: clamp(32px, 4.4vw, 52px), -0.035em.
  - Card H3: 26px.
  - Body: 16–17px, line-height 1.65.
  - Small text: 13–14px, and nothing below 12px.
- **Headings:** silver gradient text (`#fff → #9aa0b4`). The accent phrase is Instrument Serif italic. Sentence case everywhere.
- **Restraint:** the cyan-to-violet gradient appears only on the accent phrase, the beams, the SL mark, the email address and progress rails.

---

## 5. Global chrome (every page)

### 5.1 Floating nav (glass pill)

- **Position and look:** fixed at top: 16px, centred, width min(940px, 100% - 24px), 1px border, blur(16px) background.
- **On scroll:** past 40px it shrinks to 880px and darkens.
- **Left:** a gradient "SL" square and "Sangamesh".
- **Middle links:** Work · For you · Time zones · Hiring me. These anchor-scroll on the home page and route home then scroll from project pages. Hidden below 900px.
- **Moon-phase reading progress:** a 20px moon icon whose shadow slides from new moon to full moon as the page scrolls. Its `title` shows the percentage. Hidden below 560px.
- **"Quick actions ⌘K" button:** shows "Ctrl K" on non-Mac. Below 1100px only the kbd shows.
- **"Let's talk":** a white pill linking to `#contact`.

### 5.2 Starfield canvas

- **Setup:** a fixed full-viewport `<canvas>` behind everything (`z-index:-1`, `pointer-events:none`), DPR capped at 2. About one star per 3,800px², radius 0.25–1.4.
- **Twinkle:** sine-wave twinkling at about 30fps.
- **Depth:** each star has a depth value. Stars drift slightly with scroll and with pointer position (parallax).
- **Shooting star:** one every ~5s, with a 55% chance per tick.
- **When to pause:** when the tab is hidden, in calm mode, and with reduced motion. With reduced motion, draw one static frame instead.

### 5.3 Cursor moonlight

A 560px radial glow (`rgba(170,185,255,.075)`) follows the pointer with lerp 0.12. It shows on fine pointers only and never with reduced motion.

### 5.4 Command palette (⌘K / Ctrl+K)

- **Opening:** ⌘K / Ctrl+K or the nav button. It renders as a centred modal: 620px wide, 14vh from the top, a dark overlay, and a pop-in animation.
- **Layout:** a search input, grouped results, and footer hints ("↑ ↓ to move · Enter to open · Esc to close").
- **Groups and commands:**
  - **Go to:** Work, Who's visiting, Time zone overlap, Hiring me, Contact.
  - **Projects:** NextOffer (job-search agent), DeepLock (focus app), AI Shortlist Recovery (in progress).
  - **Actions:**
    - Copy email address (toast: "Email copied").
    - Email me about a role (mailto with subject "Intro call about a remote role").
    - Open LinkedIn.
    - Open GitHub.
    - Toggle calm mode (toast: "Calm mode on: everything is still" or "Calm mode off").
- **Filtering:** fuzzy-filter on the label, hint and group. Empty state: "No match. Try "NextOffer" or "email"."
- **Accessibility:** focus trap, return focus on close, and `aria-modal`.
- **First-visit hint:** on fine-pointer devices, a toast appears at 2.6s, "Press ⌘ K for quick actions", for 4.2s.

### 5.5 Calm mode

Calm mode adds `html.calm`. It pauses every CSS animation (`animation-play-state: paused`) and every JS loop: starfield, terminal, feed, tab autoplay, runner and word rotate. It's persisted in `localStorage`, wrapped in try/catch.

### 5.6 Footer

"Sangamesh Lingshetty, Bengaluru" on the left, and "B.Sc. Computer Science, Dayananda Sagar University, 2025" on the right.

---

## 6. Routes

```
/                                  Home (sections 7.1–7.10 in order)
/work/nextoffer                    Project page
/work/deeplock                     Project page
/work/ai-shortlist-recovery        Project page (in progress)
/resume.pdf                        From the old repo (TODO if missing)
/resume.md   /llms.txt   /sitemap.xml   /robots.txt   /opengraph-image (generated per route)
```

Project pages are real routes. Don't use the reference's hash routing. Between home and project pages, use Next.js `<Link>` with a view transition (the reference fades and lifts the view by 10px over 0.6s). Use the View Transitions API where supported, with a CSS fade fallback.

---

## 7. Home page, section by section (exact copy)

### 7.1 Hero (min-height min(100svh, 940px))

**Background layers, back to front:**
- Dot grid (26px) with a radial mask.
- About 22 flickering squares on the grid.
- Two moonlight spotlight cones.
- A soft diagonal moonbeam from the moon.
- **The moon:**
  - Position and size: top-right (right 3%, top 88px, width clamp(110px, 13vw, 190px)).
  - Surface: the `--moon` gradient, with 4 faint craters from layered radial gradients, layered outer glow shadows, and an inner shade.
  - Motion: it floats ±12px over 9s, its halo breathes over 7s, and it parallaxes against the pointer by up to 18px.
  - Smaller screens: 96px at ≤900px, and 62px at top-right on ≤560px (the hero gets more top padding there).
- Two blurred mist layers drifting at the bottom (26s and 34s alternate).

**Content (centred):**
- Badge with a travelling border beam and a pulsing mint dot: **"Open to remote roles and freelance work"**
- **H1:** "Full stack AI engineer building systems that *run themselves*."
  - Max width 16ch, three lines on desktop.
  - The words blur in one by one with an 0.08s stagger.
  - The italic gradient phrase rotates every 3.2s, after an initial 2.2s delay: **run themselves → scale quietly → never sleep → ship on time**.
- **Lead (max 58ch):** "I'm **Sangamesh Lingshetty**. I build full stack products with Next.js, Node.js, TypeScript and AWS, and ship AI features to production. AI agents like **Claude Code, Codex and Devin** draft 40 to 60% of my daily code. I design, review and own what ships."
- **Buttons:** "View my work" (white shimmer pill, goes to #work) and "Get in touch" (ghost pill, goes to #contact).
- **Proof row** (number tickers on enter): **1.5+** years in production · **~33,000** career pages read daily · **1,000+** app downloads · **40–60%** of daily code drafted by AI agents.
- **"What I build" beam diagram** (900px card, 380px tall; 460px at ≤900px; 520px at ≤560px):
  - Left nodes: `web` Web app · `app` Mobile app · `06:30` Scheduler.
  - Core node: a large glowing "SL" tile labelled **Full stack and AI**.
  - Right nodes: `pg` Postgres · `sqs` SQS and SNS · `redis` Redis · `llm` LLM APIs.
  - Curved paths with gradient light pulses travelling from left to core and from core to right, staggered 2.6–3.6s.
  - On ≤560px it becomes vertical: inputs on top, core in the middle, outputs at the bottom, with beams routed around labels.
  - Caption: "What I build: full stack products and the AI-powered services behind them, that keep working when nobody is watching."

### 7.2 Stack marquee (two rows, opposite directions, 38s and 44s, pause on hover)

- **Row 1:** Node.js, TypeScript, NestJS, Express.js, REST APIs, Event-driven architecture, Microservices, Authentication, PostgreSQL, Redis, DynamoDB, MongoDB, Supabase
- **Row 2:** Claude Code, Codex, Devin, AWS Lambda, API Gateway, SQS, SNS, S3, CloudWatch, CloudFormation, GitHub Actions, Playwright, Next.js, React Native, LLM APIs, Jest

### 7.3 "Who's visiting?" (`#hire`)

- **Kicker:** "Who's visiting?"
- **H2:** "The proof you need, *without digging*."
- **Sub:** "Hiring managers, founders and clients check different things. Pick yours and go straight to the evidence."
- **Tab bar:** a pill with tabs Hiring manager · Startup founder · Freelance client · Solo founder. It becomes a 2×2 grid on ≤560px.
- **Autoplay:** tabs advance every 7s, with a progress line under the active tab, but only while the section is ≥35% visible. Autoplay stops for good on any click, focus or pointerdown inside the panel. Arrow keys move between tabs. Use `role=tablist` / `tab` / `tabpanel`.
- **Panel:** 4 evidence cards in a 2×2 grid, with a sticky-feel summary card on the right.
  - Each evidence card has a check icon that draws itself (stroke-dashoffset, staggered 0.12s), a title, one line of proof, and a link.
  - The summary card has a small label, a gradient title, a paragraph, a 3-row facts list, a full-width shimmer CTA, and the email address in small text below.

**Hiring manager**: small "Full-time, remote", title "Remote full stack AI role"
- Paragraph: "A remote role can draw hundreds of applicants. These are the signals remote teams screen for, with the proof one click away."
- Evidence cards:
  1. **Writes things down**: "NextOffer's design decisions and measurements are written up in its repo, readable without a meeting." Link: "Read the repo" (https://github.com/sangamesh-Lingshetty/job-finding-agent).
  2. **Owns outcomes without check-ins**: "Two products shipped solo alongside a full-time job, from first commit to store listing." Link: "See the products" (#work).
  3. **Production experience**: "Event-driven AWS services in production at AqueraLabs since February 2025." Link: "See experience" (#experience).
  4. **AI-native, human-reviewed**: "Claude Code, Codex and Devin draft 40 to 60% of my daily code. I design, review, test and own what ships." Link: "See how I work" (#how).
- Facts: Looking for / Full stack AI engineer, full-time · Setup / Employer of Record or contractor · Notice period / Shared on the first call.
- CTA: **Book a 20-minute intro** (mailto, subject "Intro call about a remote role").

**Startup founder**: small "Early team", title "Founding or early engineer"
- Paragraph: "Early hires own a whole area, not a ticket. You want proof of shipping, product sense, and a low-risk way to try working together."
- Evidence cards:
  1. **Ships end to end alone**: "NextOffer: crawler, ranking, job queue, browser automation and a multi-user app, built and run solo." Link: "Open NextOffer".
  2. **Product sense**: "DeepLock found a real gap, blockers people simply switch off, and reached 1,000+ downloads." Link: "Open DeepLock".
  3. **Frugal by design**: "NextOffer crawls about 33,000 career pages a day on ₹0 of monthly infrastructure." Link: "See how".
  4. **Low-risk start**: "A short paid trial on a real task from your backlog, before any long commitment." Link: "How it works" (#process).
- Facts: Best fit / Founding or early full stack AI engineer · Strengths / Full stack products, AI features, APIs, pipelines · First step / A one-week paid trial.
- CTA: **Propose a paid trial** (subject "Paid trial proposal").

**Freelance client**: small "Project", title "A project with a clear outcome"
- Paragraph: "You're asking one question: can he solve my problem, on time, without me chasing him? Here is what I build and how I work."
- Evidence cards:
  1. **Full stack builds**: "Next.js front ends with Node.js and TypeScript APIs, auth, queues and integrations on AWS or serverless." Link: "See experience".
  2. **AI features that stay honest**: "LLM features grounded in your data, with personal facts kept away from the model, as in NextOffer." Link: "Open NextOffer".
  3. **Interactive 3D websites**: "I built a 3D shape art website with interactive shapes and motion, for brands that want to stand out."
     - Link: "See it live", going to `TODO(sangamesh): 3D site URL`.
     - Until the URL exists, the link reads "Ask for the link" and goes to #contact.
     - Also add this site as a small "Client and side work" entry: name `TODO(sangamesh)`, a screenshot `TODO(sangamesh)`, and stack `TODO(sangamesh)`. Render it only when the URL is filled in.
  4. **No chasing needed**: "Fixed scope and quote, weekly demos, written updates, and a clean handover with docs." Link: "See the process".
- Facts: Engagement / Fixed-scope project or monthly retainer · Updates / Weekly, written, with a demo · Handover / Code, docs and a walkthrough.
- CTA: **Describe your project** (subject "Project enquiry").

**Solo founder**: small "Builder to builder", title "Building something of your own"
- Paragraph: "You know what building alone takes. Here is what shipping two products alongside a full-time job has taught me."
- Evidence cards:
  1. **Infrastructure that costs nothing**: "Serverless reads plus scheduled batch jobs on free CI runners keep NextOffer at ₹0 a month." Link: "See the architecture".
  2. **A narrow, clear promise**: "DeepLock does one thing people wanted, and grew to 1,000+ downloads from it." Link: "Open DeepLock".
  3. **Building in public**: "AI Shortlist Recovery is being built in the open right now." Link: "Follow along".
  4. **Compare notes**: "Happy to review an architecture, trade launch lessons, or pair on a hard bug." Link: "Say hello" (#contact).
- Facts: Open to / Collaborations and swapping notes · Ask me about / Free-tier architecture, Play Store launch · Reach me / Email or LinkedIn.
- CTA: **Say hello** (subject "Hello from a fellow builder").

### 7.4 Selected work (`#work`), bento grid

- **Kicker:** "Selected work"
- **H2:** "Products I designed, built *and shipped*."
- **Sub:** "Each one is live or in progress, built solo from the first commit. Open a project for the full story."
- **Grid:** 3 columns, rows minmax(250px, auto), 16px gap. It becomes 1 column at ≤900px.
- **Every card:** cursor spotlight (magic card), border lift on hover, and a round ↗ button in the top-right that rotates −45° and turns white on hover. The whole card is a link to the project page.

| Card | Size | Contents |
|---|---|---|
| **NextOffer** | 2 cols × 2 rows | Desc: "An autonomous job-search agent. It reads about 33,000 career pages every morning, ranks each role against your resume, and fills the forms for you." Animated list of job rows: a new row drops in every 1.9s, max 5, with a fade mask at the bottom. Rows have a coloured letter tile, title, location and a mint "NN match" score. Mark the rows as illustrative in an `aria-label`. Sample rows: Full Stack AI Engineer, Remote India, 94 · Platform Engineer, Bengaluru hybrid, 91 · Node.js Developer, Remote APAC, 89 · AI Product Engineer, Remote India, 87 · Integrations Engineer, Remote EU hours, 86 · Software Engineer APIs, Bengaluru, 84. Tags: Live, free (mint) · Node.js · Playwright · Postgres · GitHub Actions. |
| **DeepLock** | 1 col × 2 rows | Desc: "Blocks Reels and Shorts on Android while messages keep working. You set the limit, it enforces it." A 190×300 phone mock with a dynamic island and three toggle rows: Reels (animates off → on on a 4s loop), Shorts (on), Messages (off). A mint notice fades in: "Feed closed. DMs still work." Tags: 1,000+ downloads (mint) · Android · Chrome. |
| **Terminal** | 1 col | Title bar: three dots and "06:30 IST, nextoffer daily run (replay)". Links to NextOffer. It types the lines below at about 14ms per char (45ms for `$` commands), pauses 3.2s, then loops. Typing starts when the card is on screen. |
| **AI Shortlist Recovery** | 2 cols | Text: "A new AI product, in development now and built in public. Open it to follow along or ask for early access." Tags: In progress (violet) · AI · Built in public. Visual: three resume cards with the middle one glowing violet, and a cyan scan line sweeping top to bottom every 3.4s. |

Terminal lines (✓ in mint, ! in amber, `$` in cyan, the rest dim):

```
$ node agent/run.js daily
  dispatch ok, at most once per 12h
  crawling 13 ATS lanes and 6 remote feeds
✓ greenhouse lane finished
! workday throttled, backing off
✓ dedupe: employer listings win
✓ match: strict gates applied
✓ apply queue: SKIP LOCKED, lease taken
✓ alerts sent, new jobs only
$ deploy site with today's pool
```

### 7.5 Experience (`#experience`)

- **Kicker:** "Experience"
- **H2:** "Production systems, *every day*."
- **Left card:**
  - Header: **AqueraLabs**, with "Feb 2025 to now" in mono on the right.
  - Role line: "Backend Software Engineer, Bengaluru".
  - Pipeline: four mini tiles, API GW (requests) → Lambda (process) → SQS/SNS (queue) → Dynamo (sync). Gradient connectors, and a glowing pulse that runs across them every 2.6s.
  - A mint pill: "Special Appreciation Award, 2025".
- **Right list** (cyan check boxes):
  - "Build and maintain REST APIs in Node.js and TypeScript that keep enterprise systems' data in sync."
  - "Designed event-driven workflows on AWS Lambda, SQS, SNS, S3 and API Gateway for asynchronous processing."
  - "Added Redis caching, validation, retries, structured errors and logging, so failures are easy to trace and recover from."
  - "Implemented authentication and authorization for secure API access across services."
  - "Take part in code reviews and production incidents, and ship fixes for customer-facing integration issues."

### 7.6 How I work (`#how`)

- **Kicker:** "How I work"
- **H2:** "Built for *remote teams*."
- **Cards:** 4 cards (2 columns at ≤900px, 1 at ≤560px), each with an outline icon tile:
  - **Async by default**: "Written updates and recorded decisions anyone can read later."
  - **AI-native workflow**: "Claude Code, Codex and Devin draft 40 to 60% of my daily code. I design, review and test it all."
  - **Own it end to end**: "Design, build, deploy and the fix at 2 a.m. Both products are mine start to finish."
  - **Tested before it ships**: "Every production failure becomes a test. NextOffer runs 200+ on every push."

### 7.7 Time zones (`#overlap`)

- **Kicker:** "Time zones"
- **H2:** "Your hours, *my hours*."
- **Sub:** "Live, for today's date. Your team's 9 to 6 against my working day in Bengaluru, and the hours we share."
- **Card header:** "Times shown on a Bengaluru (IST) day, 00:00 to 24:00" on the left, and "Now in Bengaluru: HH:MM" on the right.
- **Rows** (176px name column, a track, and a 120px result column): Bengaluru (me) · London · Berlin · New York · San Francisco · Singapore.
  - Name cell: the city and its live local time in mono.
  - Track: a 24-hour bar on IST. My block is 11:00–21:00 IST (`TODO(sangamesh)`: confirm the hours), drawn as a cyan-to-violet glass bar. Each city's 09:00–18:00 local block is converted to IST, with wrap-around across midnight split into two segments. Shared hours appear as a glowing gradient strip inside.
  - Result: "Xh shared", rounded to 0.5h. Mint if ≥4, amber if ≥2, muted otherwise. Show "async" when the overlap is 0. Bengaluru shows "10h day".
- **Calculation:** compute every offset with `Intl.DateTimeFormat` for the current date, so daylight saving is always right. A white "now" line runs through all tracks. Recompute every 60s.
- **Animation:** bars grow in (scaleX) with an 0.08s stagger per row, and the shared strips grow 0.5s later.
- **Legend:** My working day, 11:00 to 21:00 IST · Your team, 09:00 to 18:00 local · Shared hours · Now.
- **Note:** "For US teams I can shift later in the evening. Everything else runs async: written updates, recorded decisions, and pull requests that explain themselves."
- **Small screens:** on ≤560px the track moves to its own row under the city name.

### 7.8 Hiring me (`#process`)

- **Kicker:** "Hiring me"
- **H2:** "Simple, fast, *and low risk*."
- **Sub:** "Four steps, run async-friendly from India, whether you're hiring full-time or starting a project."
- **Four steps** with numbered tiles (01–04) on a connecting line. While the section is visible, a glowing runner travels the line and lights each step in turn every 1.5s, then resets and loops:
  - **Intro call**: "20 minutes on video to see if the role or project fits."
  - **Your technical step**: "A technical round, a take-home, or a short paid trial on a real task."
  - **Meet the team**: "Live or async, whatever matches how you already work."
  - **Start**: "Onboard, ship something small in week one, and write it up."
- **Three engagement cards:**
  - Full-time (mint tag), **Remote employee**: "Through your Employer of Record in India, or as a long-term contractor. Both are fine."
  - Startups (cyan tag), **Paid trial first**: "One week on a real task from your backlog, so we both know before committing."
  - Freelance (violet tag), **Fixed-scope project**: "Clear scope and quote, weekly demos and written updates, and a handover with docs."

### 7.9 Contact (`#contact`)

- **Card:** a large rounded card with two moonlight radial glows and about 14 meteors falling diagonally.
- **Kicker:** "Contact"
- **H2:** "Hiring a remote full stack AI engineer, *or need something built?*"
- **Email:** sangameshlingshetty@gmail.com as a large gradient mailto link.
- **Buttons:** "Copy email address" (shimmer; live text "Copied to clipboard", with the fallback "Select the address above to copy it") · LinkedIn (https://www.linkedin.com/in/sangamesh-lingshetty-5a6647279/) · GitHub (https://github.com/sangamesh-Lingshetty).
- **Resume:** add a "Download resume" ghost button pointing to `/resume.pdf`, rendered only if the file exists.

### 7.10 Footer (see 5.6)

---

## 8. Project pages (`/work/[slug]`)

**Template, in order:**
1. A "All projects" pill with a left chevron, linking to `/#work`.
2. A huge gradient title (clamp(52px, 9vw, 120px)).
3. The one-line summary.
4. Tag pills.
5. Action buttons.
6. Stat cards with number tickers.
7. A large visual card.
8. A two-column body: on the left, a tracing-beam rail whose gradient fill grows with scroll progress, with a sticky glowing knob; on the right, the content blocks. Each block has an H2 and blur-fades in.
9. A large "Next project" card that cycles NextOffer → DeepLock → AI Shortlist Recovery.
10. The footer.

**Every project page starts with the block "What this shows a hiring team"**: one sentence plus a row of skill tags.

### NextOffer (`/work/nextoffer`)

- **Summary:** "An autonomous job-search agent for remote and India roles. It reads about 33,000 company career pages every morning, ranks every open role against your resume with reasons you can read, and fills applications in a real browser."
- **Tags:** Live, free to use · Solo build · 2026
- **Actions:** Open the live app (https://nextjoboffer.vercel.app/) · Read the code (https://github.com/sangamesh-Lingshetty/job-finding-agent)
- **Stats:** ~33,000 company boards crawled daily · ~127,000 open India and remote jobs indexed · 200+ automated tests on every push · ₹0 monthly infrastructure cost
- **Visual:** the animated job feed, 300px tall.
- **What this shows a hiring team:** "Distributed systems thinking, failure handling, honest measurement and written decisions, built and operated without a team." Tags: Queues and idempotency · Rate limits and backoff · Multi-tenant security · Browser automation · Measured results · Decision records
- **The problem:** "Job boards show what's promoted, not what's open. Real openings sit on thousands of company career pages across a dozen applicant-tracking systems, and "remote" often means "remote in the US". Applying is the same 15-field form again and again." / "NextOffer finds every relevant opening at the source, says honestly whether you can take it, and does the repetitive part of applying, without ever making up an answer."
- **How a run works:** five step cards numbered 01–05.
  1. **Wake at 06:30 IST**: "An on-time trigger starts the run. Every step is idempotent, so a rerun never does double work."
  2. **Crawl in lanes**: "13 ATS platforms and 6 remote feeds, each in its own lane with adaptive backoff, so one throttled platform never stalls the rest."
  3. **One job, one identity**: "A canonical key of company, title and work mode merges duplicates. The employer's own listing always wins."
  4. **Match with reasons**: "Scores are built from title, skills, experience, location and freshness. Strict gates drop wrong seniority and foreign-only remote."
  5. **Apply from a queue**: "Postgres jobs claimed with FOR UPDATE SKIP LOCKED under a fenced lease, retried with jittered backoff, dead-lettered at the end."
- **Measured on real runs:** "Grey dot is before, white dot is after." Show dumbbell bars with a gradient fill:
  - Remote matches open to India, one profile: 21 → 105, feeds plus dedupe.
  - Remote matches auto-apply could fill: 3 → 11, employer listing wins.
  - Matches in a week, after strict gates: 200 → 68, all 21 scoring 70+ kept.
  - A text row, Daily run start time: 13:00 to 15:30 IST before → 06:44 IST after.
- **Engineering stories** (3 cards):
  - **"41% of boards are failing"**: "Per-site logs showed one platform throttling CI IP addresses. The fix was a scheduler, not a retry: lanes, backoff and a circuit breaker that defers instead of failing."
  - **A queue that can't apply twice**: "Leases with fencing, jittered backoff, dead letters, and a one-application-per-company check at the moment of sending."
  - **Honest about the last step**: "It never solves a CAPTCHA, never logs in to LinkedIn and never submits a guessed answer. AI answers come only from your resume."
- **Stack tags:** Node.js · Playwright · PostgreSQL on Supabase · SQLite · Vercel serverless · GitHub Actions · Gemini, Groq, OpenRouter free tiers
- `TODO(sangamesh)`: extra details he will send. Add them as new blocks without changing the template.

### DeepLock (`/work/deeplock`)

- **Summary:** "A focus app for Android and Chrome. It closes only the Reels and Shorts feeds, so messages and normal videos keep working, and adds app limits, focus sessions and a nightly bedtime lock."
- **Tags:** Live on Google Play · Chrome extension · Solo build
- **Actions:** Get it on Google Play (https://play.google.com/store/apps/details?id=com.deeplock.app) · Add to Chrome (https://chromewebstore.google.com/detail/deeplock/hmpcpccdkjjcpccgcjhodnjaaefaeldm) · deeplock.tech (https://www.deeplock.tech/)
- **Stats:** 1,000+ downloads · 2 platforms, Android and Chrome · 0 accounts needed, data stays on device
- **Visual:** the toggle phone mock.
- **What this shows a hiring team:** "Taking a product from idea to app stores, finding real users, and making privacy trade-offs openly." Tags: Shipped to Google Play · Chrome extension · 1,000+ downloads · Local-first privacy · Freemium pricing · Solo support
- **Why it exists:** "Earlier blockers were easy to beat: hit the limit, switch the blocker off, reopen Instagram. DeepLock was built to enforce, not remind."
- **What it does** (6 cards):
  - Feed Lock: "Closes only Reels and Shorts. DMs, search and stories still work."
  - Auto Guard: "Set a daily limit once. The app closes when you cross it."
  - Sleep Guard: "Choose a bedtime window. Apps close every night."
  - Focus sessions: "25, 60 or 90 minutes with the apps you choose."
  - Screen Time Mirror: "Home-screen widgets for daily usage and streaks."
  - Strict Mode: "Pro: no easy way out once a limit is set."
- **The engineering trade-off:** "An Android accessibility service recognises the screen layout of a short-video feed and navigates back, without reading messages or storing screen content. The cost is stated openly: some banking and UPI apps won't open while an accessibility service runs, so the app tells you to pause Feed Lock first." Muted line: "Free tier, plus Pro at ₹200 a month in India or $1.99 in the US."
- **From the Play Store:** three quote cards in Instrument Serif italic: "It saves my time." · "I am sleeping better." · "No more just five minutes." Each is labelled "Google Play review".
- `TODO(sangamesh)`: the Android tech stack, Play rating and Chrome user count.

### AI Shortlist Recovery (`/work/ai-shortlist-recovery`)

- **Summary:** "A new AI product, in development now and being built in public. The full write-up, screens and numbers will be published here when it ships."
- **Tags:** In progress (violet) · AI · Built in public
- **Actions:** Ask for early access (mailto) · Follow on LinkedIn
- **Stats:** none.
- **Visual:** the resume scan animation, with 4 cards.
- **Status block:** "This one is still being built. I share progress as it happens. If you want a walkthrough of where it is now, email me." Followed by the email address.
- `TODO(sangamesh)`: problem, approach, stack and screens. **Don't write any of this until he provides it.**

---

## 9. Content files

```
content/
  profile.ts       name, title ("Full Stack AI Engineer"), location, timezone, email, links, workHours [11, 21], aiTools ["Claude Code","Codex","Devin"], aiShare "40–60%", availability, education
  hero.ts          badge, rotating phrases, lead, proof stats
  audiences.ts     the 4 tabs exactly as in section 7.3
  projects/*.ts    nextoffer.ts, deeplock.ts, ai-shortlist-recovery.ts, side-work.ts (3D site, hidden until url is set)
  experience.ts    AqueraLabs block
  process.ts       steps and engagement modes
  stack.ts         marquee rows plus grouped skills (used by /resume.md and JSON-LD)
  timezones.ts     cities and IANA zones
  commands.ts      palette entries
```

`profile.ts` is the single source of truth for the title, skills and links. The hero, JSON-LD, `/resume.md`, `llms.txt` and meta tags all read from it.

---

## 10. Motion, performance and quality

**Motion style:**
- Calm and smooth. Main easing `cubic-bezier(.2,.8,.2,1)`. Durations 0.4–0.9s for entrances.
- Section entrances use blur-fade: opacity 0, blur 8px and y 16px → resting state.

**Performance:**
- **Pause when off screen:** the starfield, beams, feed, terminal, tab autoplay, process runner and pipeline pulse all pause when off screen (IntersectionObserver) or when the tab is hidden.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, there's no animation at all. Show final states: all text visible, beams static, terminal fully printed, steps all lit, stars as a static frame. There's no cursor glow and no word rotation.
- **Animate cheaply:** only animate transform, opacity, filter (on small elements only), clip-path and stroke-dashoffset. Never animate a blurred or backdrop-filtered element.
- **Targets on mobile Lighthouse:** Performance ≥ 90, Accessibility 100, Best Practices 100, SEO 100. LCP < 2.0s, CLS < 0.05, INP < 200ms.
- **Load order:** load the canvas and animation components lazily after first paint. The hero text must be the LCP element.

**Responsive:** test 360, 390, 768, 1024, 1366 and 1920px, with no horizontal scroll at any width.

**Accessibility:**
- Visible focus rings (cyan, 2px).
- Skip link.
- All decorative layers `aria-hidden`.
- Tabs and palette keyboard-complete.
- Contrast AA for all text.
- `lang="en"`.

---

## 11. Hosting and domain

- Deploy on Vercel.
- `TODO(sangamesh)`: buy a domain (for example `sangamesh.dev`) and set it as the canonical URL. Until then, use `sangamesh.vercel.app`.

---

## 12. AI shortlisting and SEO layer (must ship)

1. **Static HTML for everything.** Add `scripts/check-no-js.mjs`. It fetches every built route without running JS and asserts that the name, "Full Stack AI Engineer", "NextOffer", "DeepLock", "AI Shortlist Recovery", the email address and all section headings are in the raw HTML. Run it in CI.
2. **JSON-LD in the root layout:**
   - `Person`:
     - Name, jobTitle "Full Stack AI Engineer", and `worksFor` AqueraLabs (role: Backend Software Engineer).
     - alumniOf Dayananda Sagar University, address Bengaluru IN, email, url.
     - `sameAs`: LinkedIn, GitHub, the Play developer page.
     - `knowsAbout`: Next.js, React, Node.js, TypeScript, AWS Lambda, SQS, SNS, PostgreSQL, Redis, LLM APIs, AI agents, Claude Code, Codex, Devin, Event-driven architecture, Playwright.
   - `ProfilePage`.
   - Per project: `WebApplication` (NextOffer) and `MobileApplication` (DeepLock), with the author as the Person.
3. **Metadata:**
   - Home title: "Sangamesh Lingshetty, Full Stack AI Engineer (Next.js, Node.js, AWS, AI) · Open to remote roles".
   - Each project page gets its own title and description.
   - Set canonical URLs.
   - Generate OG images with `next/og` in the moonlit style: dark sky, small moon, name, title.
4. **`/resume.md` and `/llms.txt`,** generated at build time from `content/`. llms.txt holds a one-paragraph summary, key facts (title, location, timezone and working hours, availability, AI tools), page links and the resume link.
5. **`robots.txt`** allows everything, including GPTBot, ClaudeBot, PerplexityBot, Google-Extended and CCBot, and links the sitemap. Generate `sitemap.xml`.
6. **Semantic HTML:** one H1 per page, logical H2/H3, `<article>` for projects, `<nav>`, `<main>`, `<footer>`, and real links.

---

## 13. Tests

**Playwright smoke test:** every route renders with no console errors and no horizontal scroll at 390px and 1366px.

**Interaction tests:**
- ⌘K / Ctrl+K opens the palette. Typing "next" and pressing Enter navigates to `/work/nextoffer`.
- Esc closes the palette and returns focus.
- Tab clicks change the panel and stop autoplay. Arrow keys move between tabs.
- Calm mode toggles `html.calm` and survives a reload.
- Time-zone overlap is calculated correctly for a fixed mocked date in winter and in summer (DST).
- Reduced-motion emulation shows all content with no running loops.

---

## 14. Phases (stop and show after each)

1. **Audit and content:** read the old repo, extract assets and links, create `content/*.ts` from this prompt, and list every TODO and anything contradictory. No UI.
2. **Foundation:** create the Next.js app, tokens, fonts, global background, starfield, cursor glow, nav (with moon phase), command palette, calm mode, footer, routes, and the SEO/AI layer. `check-no-js` must pass.
3. **Home, part 1:** hero (moon, beams diagram, proof stats), marquee, "Who's visiting?".
4. **Home, part 2:** bento work grid (feed, phone, terminal, scan), experience, how I work, time zones, hiring me, contact.
5. **Project pages:** the template plus all three projects, tracing beam, next-project card, and view transitions.
6. **Polish and QA:** Lighthouse, reduced-motion pass, calm-mode pass, mobile pass at 360/390px, Playwright tests, side-by-side screenshots against `reference/design-reference.html`, and a `DESIGN_NOTES.md` explaining the system.

**Definition of done:**
- All routes pass `check-no-js` and the Lighthouse targets.
- The site matches the reference design.
- No invented facts.
- Every TODO is listed in the final summary.

---

## 15. Open TODOs (render nothing or a neutral fallback until filled)

- `TODO(sangamesh)`: the 3D shape art website. Name, live URL, screenshot, stack, and whether it was client or personal work.
- `TODO(sangamesh)`: real working hours in IST. 11:00–21:00 is a placeholder that drives the overlap tool.
- `TODO(sangamesh)`: confirm hiring setups (Employer of Record, contractor, one-week paid trial) and the notice period.
- `TODO(sangamesh)`: AI Shortlist Recovery. Problem, approach, stack, screens, link.
- `TODO(sangamesh)`: more details for NextOffer and DeepLock (DeepLock's Android stack, Play rating, Chrome users).
- `TODO(sangamesh)`: resume PDF in `/public/resume.pdf`, and the final domain.
- `TODO(sangamesh)`: confirm the LinkedIn URL. The one used is from NextOffer's README.
