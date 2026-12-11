# taste-skill — design review of the portfolio

**Skill:** `taste-skill` 2.5.1 (`design-taste-frontend`) · **Mode:** review only, no code changed
**Checker:** `scripts/consistency.mjs http://localhost:3000/ --widths 1440,390 --page service --category "Web and app development" --primary "Contact me"`, headless Chrome
**Result:** `238 FAIL · 62 WARN` (1440×900: 135 FAIL / 24 WARN; 390×844: 95 FAIL / 26 WARN). Full output: [`taste-skill-crops/consistency-full-output.txt`](taste-skill-crops/consistency-full-output.txt)

> **How to read this.** taste-skill is a *builder*: it makes new company sites to a strict
> house style (no scroll reveals, one section per screen, no effects outside tech pages, no
> violet). Run on an existing animated portfolio it fails a lot of things that are style
> choices, not bugs. The finish gate (`gate.mjs`) was **not** armed, because that adds a
> check at the end of every turn; this is a one-off review. Below, the real problems are
> separated from house-style disagreements.
>
> The page "kind" was set to **service** (a developer people hire). If you call it
> **software** instead, the effect-kind FAILs for the particle canvas and Lenis go away.

## Real problems (verified)

### 1. Content stays hidden or moving when "reduce motion" is on — 16 FAIL `reduced-motion`, 18 FAIL `hidden-content`
With `prefers-reduced-motion: reduce`, the checker found sections still animating in (About,
Agency, Projects, Journey and Contact headings; every Journey item), the hero's typing line
(`Founder of Coda Tech▍`) and floating badges (`<fullstack />`, `Coda Tech founder`) still
moving 1.5 s later, and some text stuck at `opacity: 0` (Journey's "Founded Coda Tech" lines,
a project photo). Crop: [`1440-rm-01-reduced-motion.jpg`](taste-skill-crops/1440-rm-01-reduced-motion.jpg).
**Same root cause as Impeccable's and unslop-anything's P1:** Framer Motion has no `MotionConfig reducedMotion="user"`, and the typing and float loops in `Hero.tsx` don't check the setting.

### 2. Content depends on scripts to appear — `hidden-content` (no IntersectionObserver)
With scroll-reveal scripts not firing, 22 lines on screen 2 (About card, stats), 12 on
screen 3 (tech stack), 4 on screen 4 (Coda Tech intro), and Journey and Contact text stay at
`opacity: 0`. If the JavaScript loads slowly or fails, a visitor sees an empty dark page below
the hero. Crop: [`1440-io-01-hidden-content.jpg`](taste-skill-crops/1440-io-01-hidden-content.jpg).
**Fix:** start revealed elements visible and animate only when JS is ready (or use CSS `@starting-style`).

### 3. The About paragraph is unreadable while it reveals — `text-contrast`, 38 words
The word-by-word scroll reveal in About (`p.font-display.text-2xl`) leaves words in `#272a2d` to
`#404347` on `#05070a`, **1.39:1 to 2.03:1**. Until you've scrolled past, most of the paragraph
is too dark to read, and it changes back if you scroll up (`scroll-linked`). Crop:
[`1440-18-text-contrast.jpg`](taste-skill-crops/1440-18-text-contrast.jpg).
**Fix:** raise the unrevealed state to at least `--muted` (`#8b98a8`, about 6.9:1), or reveal once and stay revealed.

### 4. The first screen says your name, not what you do — `copy-headline`, `copy-fact`
The h1 is "Blnd Bjar Ismail"; "Full stack developer" and the rotating role sit in smaller
lines below, and the first screen has no hard fact (years, number of shipped projects, a
client name). A visitor skimming for "what does this person do?" has to read the third line.
**Suggestion:** keep your name, but let the main line say the offer, e.g. "Full stack developer in Kurdistan, founder of Coda Tech", and put one real fact on the first screen.

### 5. Small things worth fixing
- **Decorative agency card numbers** ("01" to "06") read at 2.5:1 over the card effect (`contrast`).
- **Body text in Agency and Journey** is 6.87:1 against a 7:1 target. That passes WCAG AA (4.5:1); taste-skill aims higher.
- **Tap targets at 390:** 25 WARN `tap-size`, mostly inline links in Journey and the footer (15–16 px tall). They pass WCAG's 24 px rule as inline text, but are fiddly on a phone.
- **Skip link** missing (WARN `skip-link`), as Impeccable found.
- **Share tags** incomplete (WARN `share-meta`): check `og:image` and `twitter:card` in the layout metadata.

## House-style disagreements (not bugs — your call)

| Checker says | Count | Why it's a style rule here |
|---|---|---|
| `scroll-reveal` — sections fade or rise in on scroll | 42 + 42 | taste-skill bans scroll reveals outright. Your site's look is built on them; fixing #1 and #2 above keeps them while removing the harm. |
| `effect-kind` — particles and Lenis on a "service" page | 2 | Effects are allowed on tech/software pages. A developer portfolio can reasonably count as tech. |
| `section-height`, `one-section`, `section-tile`, `hero-screen` | ~25 | "Exactly one or two screens per section" is taste-skill's layout system, not a usability rule. |
| `container-edges`, `row-lines`, `split-pair`, `stagger` | ~35 | Its strict equal-edge grid; your alternating Journey layout breaks it on purpose. |
| `phone-number` — "+964 750 730 8005" shown | 1 | Its rule protects invented phone numbers on demo sites. On your real portfolio the number is intentional. |
| `loop-pause` — marquees without a pause button | 2 | Worth noting: WCAG 2.2.2 does ask for a pause control on motion longer than 5 s. |
| Violet (`--accent-2: #8b5cf6`) | — | taste-skill never uses violet. Its rule, not a defect. |

## Verified false positives

- `overlap-text` "Python" / "Bootstrap 5" / "Node.js" over the description: the crop shows the tags below the clamped text, no overlap. [`1440-51-overlap-text.jpg`](taste-skill-crops/1440-51-overlap-text.jpg)
- `collide` at 390: the fixed navbar's bottom border, nothing covered.

## Passed

`a11y-name`, `img-alt`, `field-label`, `heading-order`, `tabindex`, `focus-ring`,
`focus-visible`, `focus-hidden`, `menu-toggle`, `lang`, `page-meta`, `motion-layer`,
`loop-cycle`, `action-repeat`, `form-send`, `postcode`, `coordinates`, `company-number`.

## Not checked

- `check.mjs` (layout stress at 5 sizes), `perf.mjs` and `shoot.mjs` were not run; widths 1024, 820 and 768 not checked.
- `copy-lint.mjs` needs an HTML file, so the copy wasn't linted.
- The Arabic version (`/ar`).
