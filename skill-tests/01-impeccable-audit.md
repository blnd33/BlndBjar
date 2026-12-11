# Impeccable — `/impeccable audit` on the portfolio

**Skill:** `impeccable` 4.13.1 · **Command:** `audit` (report only, no code changed)
**Target:** `src/` (home page, desktop and 375 px mobile), run against `npm run dev`

> **Tool note:** Impeccable's launcher could not run. It downloaded its checker
> program (`impeccable-windows-x64.exe`, engine 0.1.35) from GitHub, the file did not
> match the checksum shipped with the plugin, and the launcher refused to run it.
> That is the safety check working, so it was not bypassed. Everything below comes
> from reading the code and measuring the running page in the browser. The
> automated design detector, and saving this report to Impeccable, did not run.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Framer Motion animations ignore "reduce motion"; gallery lightbox doesn't move focus |
| 2 | Performance | 3 | First visit waits ~2.2 s behind a counting preloader |
| 3 | Theming | 3 | Clean token set in `globals.css`; only 9 hard-coded colors in components |
| 4 | Responsive Design | 3 | Journey timeline is 16 px wider than a 375 px screen before it animates in |
| 5 | Implementation Integrity | 2 | Several stock "dev portfolio" effects stacked together (see verdict) |
| **Total** | | **14/20** | **Good — address weak dimensions** |

## Implementation Integrity Verdict

**Pass, with reservations.** The code is coherent: one token set (`--bg`, `--fg`,
`--muted`, `--accent`, `--accent-2`), one type system (Geist, Geist Mono, Space Grotesk,
plus Arabic fonts), shared `Reveal` / `SplitText` / `Magnetic` / `TiltCard` helpers, and
content kept in `src/data/site.ts`. The Arabic version handles direction and
letter-spacing carefully.

The reservation is how many familiar effects are layered at once: cyan→violet
**gradient text** (`.text-gradient`), **glow shadows** (`0_0_20px_var(--accent)`), a
fading **grid background**, a full-screen animated **film-grain** layer, a
**particle field** canvas, a **spinning conic border** on the photo, a **custom
cursor**, **magnetic buttons**, a `const developer =` code motif and a **0–100
preloader**. Each one is well built, but together they read as the standard
"developer portfolio" template. The detector flags gradient text and glow shadows as
rules; it couldn't run to confirm this, so this is visual judgment.

## Executive Summary

- Audit Health Score: **14/20 (Good)**
- Issues: **P0: 0 · P1: 2 · P2: 4 · P3: 2**
- Top issues:
  1. Framer Motion animations don't respect "reduce motion" (P1)
  2. Gallery lightbox doesn't manage keyboard focus (P1)
  3. Journey timeline overflows on mobile before reveal (P2)
  4. Preloader delays the first view by ~2.2 s (P2)
- `npm run lint` and `npm run build` both pass (55 static pages).

## Detailed Findings by Severity

### [P1] Framer Motion animations ignore "reduce motion"
- **Location:** `src/components/ui.tsx` (`Reveal`, `SplitText`), `sections/Journey.tsx`, `sections/Projects.tsx`, `Gallery.tsx`; no `MotionConfig` anywhere
- **Category:** Accessibility
- **Impact:** The CSS rule in `globals.css:132` and the canvas, cursor, preloader and Lenis code all check `prefers-reduced-motion`, but Framer Motion animations run in JavaScript and ignore it. People who turn motion off still get every slide-in, scale and spring.
- **Standard:** WCAG 2.3.3 Animation from Interactions (AAA); good practice at AA
- **Recommendation:** Wrap the app in `<MotionConfig reducedMotion="user">` in `RootShell.tsx`, and keep a quick opacity fade so state changes stay visible.
- **Suggested command:** `/impeccable animate`

### [P1] Gallery lightbox doesn't manage keyboard focus
- **Location:** `src/components/Gallery.tsx:123-180`
- **Category:** Accessibility
- **Impact:** The dialog has `role="dialog"`, `aria-modal`, Escape and arrow keys (good), but focus stays on the thumbnail behind it, Tab walks out into the page underneath, and focus isn't returned when it closes. Keyboard and screen-reader users lose their place.
- **Standard:** WCAG 2.4.3 Focus Order, 2.1.2 No Keyboard Trap (inverse case)
- **Recommendation:** Focus the close button on open, keep Tab inside the dialog, and return focus to the opening thumbnail on close.
- **Suggested command:** `/impeccable harden`

### [P2] Journey timeline overflows on mobile before it animates in
- **Location:** `src/components/sections/Journey.tsx:38-43` (`initial={{ x: ±40 }}`) inside `ol.ms-3`
- **Category:** Responsive
- **Impact:** At 375 px, `scrollWidth` is 391 px. Items waiting to slide in sit 16 px past the edge. `body { overflow-x: hidden }` hides it on desktop Chrome, but iOS Safari often ignores overflow on `body`, so the page can wobble sideways.
- **Recommendation:** Add `overflow-x: clip` to the Journey `<section>` (or to `html`), or slide in vertically on small screens.
- **Suggested command:** `/impeccable adapt`

### [P2] Preloader delays the first view by ~2.2 s
- **Location:** `src/components/Preloader.tsx` (1800 ms count + 350 ms hold)
- **Category:** Performance
- **Impact:** The page is static and already loaded, but first-time visitors (including recruiters following a link) wait over two seconds behind a fake 0–100 counter, and scrolling is locked while it runs. It's skipped on repeat visits and for reduced motion (good).
- **Recommendation:** Remove it, or cut it to under 600 ms and let any key or click skip it.
- **Suggested command:** `/impeccable distill`

### [P2] No skip link
- **Location:** `src/components/RootShell.tsx`, `Navbar.tsx`
- **Category:** Accessibility
- **Impact:** Keyboard users tab through 8 navbar links on every page before reaching content.
- **Standard:** WCAG 2.4.1 Bypass Blocks
- **Recommendation:** Add a "Skip to content" link that becomes visible on focus and targets `<main id="main">`.
- **Suggested command:** `/impeccable harden`

### [P2] Focus ring is the browser default only
- **Location:** global; no `focus-visible:` styles anywhere in `src/`
- **Category:** Accessibility
- **Impact:** Focus shows as the thin default ring (`auto 0.8px`), which is faint on the near-black background and invisible on the cyan "Let's talk" button. The contact inputs use `outline-none` with a border and shadow instead (acceptable).
- **Recommendation:** Add one global `:focus-visible` style using `--accent` with a 2 px offset.
- **Suggested command:** `/impeccable polish`

### [P3] Filter "tabs" aren't full tabs
- **Location:** `src/components/sections/Projects.tsx:79-95`
- **Category:** Accessibility
- **Impact:** `role="tab"` without a `tabpanel` or arrow-key movement makes screen readers announce a tab widget that doesn't behave like one.
- **Recommendation:** Use plain toggle buttons with `aria-pressed`, or implement the full tabs pattern.
- **Suggested command:** `/impeccable harden`

### [P3] One 1 MB source image
- **Location:** `public/projects/dlovan-curtains/cover.png` (1,056 KB; every other image is under 100 KB)
- **Category:** Performance
- **Impact:** `next/image` resizes it for visitors, so the effect is small, but it bloats the repo and slows the first optimization.
- **Recommendation:** Convert it to WebP like the others.
- **Suggested command:** `/impeccable optimize`

## Patterns & Systemic Issues

- **Motion is handled in two places.** CSS and hand-written effects respect reduced motion; Framer Motion does not. One `MotionConfig` fixes the whole category.
- **Focus styling was never designed.** There are no `focus-visible` styles in the project; one global rule fixes it.
- **Effects stack up.** Grain, grid, particles, glow, gradient text, conic border, custom cursor and magnetic buttons all run on the first screen.

## Positive Findings

- `npm run lint` and `npm run build` are clean; all 55 pages are prerendered.
- Good alt text on every `next/image`, including descriptive gallery captions.
- `aria-label`s on icon buttons (menu, gallery prev, next and close); `aria-hidden` on decorative layers.
- The particle canvas pauses when off-screen (`IntersectionObserver`) and caps pixel ratio and point count.
- The custom cursor only turns on for fine pointers without reduced motion.
- **Measured text contrast passes everywhere** on the home page; the only flags were false positives (black on cyan buttons, and the intentionally faint "BLND" watermark).
- Arabic support is careful: logical properties (`ps-`, `start-`, `end-`), mirrored chevrons, letter-spacing reset and taller line-height for Arabic headings.

## Recommended Actions

1. **[P1] `/impeccable animate`**: add `MotionConfig reducedMotion="user"` so Framer Motion respects reduced motion
2. **[P1] `/impeccable harden`**: focus management for the gallery lightbox, a skip link, and proper filter buttons
3. **[P2] `/impeccable adapt`**: clip the Journey timeline's pre-animation overflow on mobile
4. **[P2] `/impeccable distill`**: remove or shorten the preloader, and consider trimming the stacked effects
5. **[P3] `/impeccable optimize`**: convert `dlovan-curtains/cover.png` to WebP
6. **`/impeccable polish`**: global focus-visible style and a final pass
