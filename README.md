# Sangamesh Lingshetty · portfolio

The personal site of Sangamesh Lingshetty, Full Stack AI Engineer. It's a calm, moonlit, dark product site built with Next.js (App Router), TypeScript, Tailwind CSS v4 and pnpm, and deployed on Vercel.

- The design source is `reference/design-reference.html`.
- The build spec is [PORTFOLIO_BUILD_PROMPT.md](PORTFOLIO_BUILD_PROMPT.md).
- The design system and every deliberate deviation from the reference are in [DESIGN_NOTES.md](DESIGN_NOTES.md).

## Run it

Use **PowerShell** (or any shell where `node` is on PATH for child processes).

```bash
pnpm install
pnpm dev                # http://localhost:3000, with hot reload
pnpm build && pnpm start  # production build on http://localhost:3000
```

## Checks

| Command | What it does |
|---|---|
| `pnpm lint` | ESLint (Next core-web-vitals and TypeScript rules) |
| `pnpm typecheck` | TypeScript in strict mode |
| `pnpm build` | Production build; every route is statically generated |
| `pnpm check:no-js` | Starts the built site and checks, with no JavaScript, that every route's key facts and headings are in the raw HTML |
| `pnpm test:install` | One-time step that downloads Playwright's Chromium |
| `pnpm test` | Playwright smoke, interaction, time-zone and reduced-motion tests (run `pnpm build` first) |

## Edit the content

All copy lives in `content/`, as typed data. You can edit text without touching components.

| File | Holds |
|---|---|
| `content/profile.ts` | Name, positioning title, links, email, working hours, education, site URL. This is the single source of truth. |
| `content/hero.ts` | Badge, headline, rotating phrases, lead, proof stats, "What I build" diagram |
| `content/audiences.ts` | The four "Who's visiting?" tabs |
| `content/projects/*.ts` | NextOffer, DeepLock, AI Shortlist Recovery, plus client and side work |
| `content/experience.ts` | AqueraLabs (the official title stays "Backend Software Engineer") |
| `content/how-i-work.ts`, `process.ts`, `timezones.ts`, `contact.ts`, `stack.ts` | The rest of the home page |
| `content/commands.ts` | ⌘K palette entries |
| `content/site.ts` | Nav, footer, SEO titles, and the summary used by `/llms.txt` and `/resume.md` |

**Unknown facts:** these are written as `todo("…")` and render nothing until you replace them. Search the repo for `TODO(sangamesh)` to find every open item.

**Adding a project block:** add a block object to that project's `blocks` array. The page template never changes.

## Routes

```
/                              home
/work/nextoffer                project page
/work/deeplock                 project page
/work/ai-shortlist-recovery    project page (in progress)
/resume.md  /llms.txt          built from content/ for recruiters and LLMs
/sitemap.xml  /robots.txt      robots.txt allows every crawler, AI crawlers included
/opengraph-image               moonlit social card, one per route
/resume.pdf                    add public/resume.pdf and the "Download resume" button appears
```

## Hidden extras

- **⌘K / Ctrl+K:** quick actions. The palette can jump to any section or project, copy the email address, copy a recruiter-ready candidate summary, and toggle calm mode.
- **Blueprint mode (⌘K):** labels each section with the content file behind it.
- **Make a wish (⌘K, or click the moon):** sends a meteor shower and shows tonight's real moon phase.
- **Time zones:** visitors outside the listed cities get their own highlighted overlap row.
- **Constellations:** stars near the cursor join up.
- **Ctrl+P:** prints a clean copy of the page.
