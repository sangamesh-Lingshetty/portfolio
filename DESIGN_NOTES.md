# Design notes

This file is for anyone changing how the site looks or moves. It explains the system behind the visuals and lists every place where the build deliberately differs from `reference/design-reference.html`.

## The idea

The site is a product launch page where the product is the engineer:
- A moonlit night sky, with glass cards and light that reads as moonlight.
- Systems drawn as live beams.
- Projects shown as product cards, each with a working miniature inside: a job feed, a phone, a terminal and a resume scanner.

The motion is calm and continuous, and never loud.

## Tokens (`app/globals.css`, `:root`)

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#060913` | Page |
| `--surface-card` | 180° gradient, `rgba(17,22,40,.82)` → `rgba(9,12,23,.86)` | Every card |
| `--border` / `--border-strong` | `rgba(190,205,255,.09)` / `rgba(255,255,255,.16)` | Hairlines |
| `--ink` / `--mute` / `--dim` | `#eceef3` / `#8b91a1` / `#80869a` | Text tiers |
| `--c1` / `--c2` | `#67e8f9` ice cyan / `#a78bfa` soft violet | The light |
| `--ok` | `#6ee7b7` | Live status (mint) |
| `--grad` | cyan → violet | Accent phrase, beams, SL mark, email, progress rails only |
| `--moon` | Radial silver | The moon |

- **Page background:** a fixed silver moon-glow at the top right, a faint cyan glow at the top left, and a deep vertical gradient behind both.
- **Type:**
  - Geist for everything.
  - Geist Mono for data, kbd and the terminal.
  - Instrument Serif italic for the single accent phrase in each heading.
  - Headings use silver gradient text, `#fff → #9aa0b4`.
- **Radii:** cards 22px, the contact card 32px, pills 999px, nodes 12–16px.
- **Easing:** `cubic-bezier(.2,.8,.2,1)` throughout. Entrances run 0.4–0.9s.

## How it is built

- **Pages:** fully static. Every page is prerendered, every word is in the server HTML, and `scripts/check-no-js.mjs` enforces it.
- **Content:** `content/*.ts` is typed data. Components never contain copy.
- **Components:** `components/ui/` holds the motion primitives. They carry the spec's names (border-beam, word-rotate, number-ticker, animated-beam, marquee, animated-list, terminal, meteors, tracing-beam, flickering-grid, spotlight, shimmer-button). Their markup and CSS are ported from the reference rather than pulled from the Magic UI or Aceternity registries, because the registry versions render differently and the goal was a match to the reference.
- **Loops:** each animation pauses off screen (via `[data-anim]` and an IntersectionObserver that adds `.paused`), when the tab is hidden, and in calm mode. Loops check `isCalm()` on every tick.
- **Reduced motion:** there is no animation at all, and every final state shows. Text and stats are visible, the terminal is fully printed, every step is lit, and the stars are one static frame. There is no cursor glow and no word rotation.
- **Lazy chrome:** the starfield, cursor glow, ⌘K palette, toast and page effects load lazily after hydration. The hero text stays the LCP element.
- **Route changes:** handled by `TransitionLink`. It uses the View Transitions API where it exists (fade out, then fade in and lift 10px over 0.6s). Elsewhere, the `.view` CSS entrance is the fallback.

## Deliberate differences from the reference

1. **`--dim` is `#80869a`, not `#5b6070`.** The reference value fails WCAG AA contrast for text (3.2:1). This is the lightest value that passes on every surface, including the palette.
2. **Card titles are `h3`, not `h4`.** This keeps the heading order valid (h1 → h2 → h3) for accessibility and Lighthouse. The sizes are unchanged.
3. **The core "SL" node uses gradient text.** In the reference, the `gt2` class on the core tile is cancelled by a more specific background rule, so it rendered plain. The gradient was clearly intended.
4. **The rotating phrase really blurs out and back in.** In the reference, the entrance animation's fill mode overrode the `.out` state, so the phrase swapped instantly. It now has its own wrapper.
5. **Project pages are real routes** (`/work/[slug]`) instead of hash views, as the spec requires.
6. **The project page footer** shows the spec's footer (name and education) instead of the reference's "Get in touch" link.
7. **The process runner rests on step 04 with reduced motion**, next to the lit steps, instead of at the start.
8. **Giant gradient titles have a small bottom padding**, so descenders such as the "p" in "DeepLock" are never clipped by `background-clip: text`.
9. **Calm mode also disables the blur-fade reveal transitions**, so the page is completely still.
10. **No page fade on first load.** The reference fades the whole page in from opacity 0. That hides every word from the first paint and pushed LCP from first paint to about 7s. The fade now plays only on client-side route changes, and only where the View Transitions API isn't available.
11. **Cheaper versions of the same effects.** These are visually identical:
    - The badge's border beam rotates a conic-gradient layer with `transform` instead of animating an `@property` angle.
    - The mint dot pulses with a scaling ring instead of an animated `box-shadow`.
    - The beam pulses get their glow from a wide translucent stroke instead of a `drop-shadow` filter.
    - The starfield loop and beam pulses start once the browser is idle, after one static frame.
12. **Font loading:**
    - Geist and Instrument Serif (the hero's accent) are preloaded with `font-display: optional`. On a normal connection they arrive before the first paint and render exactly as designed. On a slow first visit the page keeps the metric-matched fallback for that load. With `swap`, the late fonts re-wrapped the hero text after the first paint, a layout shift of up to 0.16.
    - Geist Mono is not preloaded and uses `swap`, because it only appears in fixed-size spots.

## Performance (measured 2026-11-27 on the development machine)

**Measured directly in Chromium** with Moto G4 emulation, a 2× CPU slowdown and slow 4G (150ms latency, 1.6 Mbps):

| Page | First paint | LCP | CLS | Blocking time |
|---|---|---|---|---|
| Home | 1.1–1.8s | 1.1–1.8s (hero text) | 0.004–0.009 | 120–530ms |
| NextOffer | 1.4–1.7s | 1.4–1.7s | 0 | 60–290ms |

**Lighthouse, mobile:**
- Accessibility, Best Practices and SEO: **100** on every page tested.
- Performance on this machine: 29–50 on the home page and 75–80 on project pages.

Treat the Performance numbers with caution:
- Lighthouse warns that this machine (benchmark index 455) is slower than it assumes.
- Its trace captures a screenshot of every frame. That overhead is significant on a slow CPU with a hero that animates continuously, and it shows up as late first paints (6–7s) that untraced measurement doesn't reproduce.

Re-check with PageSpeed Insights once the site is deployed, since it runs on calibrated hardware. If the home page still scores below target there, the cheapest lever is pausing the hero's decorative loops (flickering squares, mist, halo) until the browser is idle.

## Extras beyond the reference

All of these are facts the site computes. None are invented.

| Extra | Where | Notes |
|---|---|---|
| Your time zone, detected | Time-zone card | Uses the visitor's IANA zone from `Intl`. If it isn't one of the listed cities, they get a highlighted "You, City" row with their real overlap. |
| Constellations | Starfield | The 7 stars nearest the cursor join into a faint tree. Fine pointers only. Off in calm mode and with reduced motion. |
| Make a wish | ⌘K, or click the moon | A meteor shower, plus a toast with tonight's moon phase from a synodic-month calculation in `lib/moon.ts`. |
| Blueprint mode | ⌘K | Dashed outlines, with each section labelled by its `data-src` content file. |
| Copy candidate summary | ⌘K | Plain text for ATS notes, built from `content/site.ts`. |
| Magnetic buttons | Primary pills | Up to 6px of pull, applied with `translate` so `:active` scaling still works. |
| Print stylesheet | Ctrl+P | Dark-on-white and decoration-free. Every audience panel is shown. |

## Checking against the reference

The reference and the new site were screenshotted section by section, side by side, at 1440px and 390px with reduced motion. The two match except for the differences listed above.
