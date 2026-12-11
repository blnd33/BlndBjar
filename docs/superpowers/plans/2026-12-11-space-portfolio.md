# Space Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the long scrolling home page with a one-slide-at-a-time portfolio set in a realistic 3D solar system, every slide carrying real pictures, in English and Arabic, on desktop and phones.

**Architecture:** A plain three.js scene (`src/space/scene.ts`) is loaded on demand by a client component and told which slide is active. A client `SpaceDeck` owns the slide state, navigation and the HTML slides, which read the existing localized content through `useI18n()`. Pure slide and journey logic lives in small modules with Node tests. Project pages keep their layout and pick up the new palette through the theme tokens.

**Tech Stack:** Next.js 16.5 App Router, React 19, TypeScript, Tailwind 4, three.js (new), simple-icons (installed), Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-11-space-portfolio-design.md`. Visual reference: `.superpowers/brainstorm/5816-1796946399/content/space-system-v2.html`.

## Global Constraints
- Slides in order, with hash ids: `home, about, skills, journey, agency, projects, featured, clients, contact`.
- Planets: Mercury→about, Venus→skills, Earth→journey, Mars→agency, Jupiter→projects, Saturn→featured, Uranus→clients, Neptune→contact; the Sun is home.
- Palette: Fiery Red Sunset. Accent `#ffba08`, second accent `#e85d04`, background `#03071e`.
- Textures are served from `public/textures/`, credited "Planet and star maps: Solar System Scope, CC BY 4.0".
- No text-only slide. Pictures come from `public/images` and `public/projects`; there are no workplace photos, so workplaces use their logos.
- `prefers-reduced-motion`: camera cuts instead of flying, no twinkle or shooting stars, slides only fade.
- All slide text is in the server HTML; hidden slides are `inert` and `aria-hidden`.
- C: is full: run tools with `TMP=E:/.tmp TEMP=E:/.tmp npm_config_cache=E:/.npm-cache`, and call `node node_modules/...` binaries directly.

## Review Focus
- A visitor lands on `/#projects` or `/ar#contact` (from a project page or a shared link) → the deck opens on that slide.
- Scrolling inside the project reel or a tall slide on a phone → it scrolls that panel, it doesn't jump slides.
- WebGL unavailable or a texture fails to load → the slides still work and the loader still finishes.
- Arabic → text on the right, planet on the left, nothing overlaps.
- A small phone (375×667) → every slide's content fits or scrolls, nothing cut off.

---

### Task 1: Slide and journey logic (tested)

**Files:**
- Create: `src/space/slides.ts`, `src/space/journey.ts`
- Test: `tests/slides.test.mjs`, `tests/journey.test.mjs`
- Modify: `package.json` (add `"test": "node --test tests/"`)

**Interfaces — Produces:**
- `SLIDES: readonly ["home","about","skills","journey","agency","projects","featured","clients","contact"]`, `type SlideId`
- `slideFromHash(hash: string): number` — `""`, `"#"` and unknown ids → `0`; `"#projects"` → `5`
- `clampSlide(i: number): number` — into `0..8`
- `hashFor(i: number): string` — `0` → `""`, else `"#" + id`
- `groupJourney(items: {year,title,place,logo?,logoBg?,text,href?}[]): JourneyCard[]` with `JourneyCard = {place, title, text, years, logo?, logoBg?, href?, current: boolean}` — groups by `place` in first-seen order; `years` = start of the first year range + " – " + end of the last (single value when equal); title and text come from the last entry; `current` when the end is "Now" or "الآن".

- [ ] Write tests: `slideFromHash("#projects") === 5`, `slideFromHash("#nope") === 0`, `clampSlide(-1) === 0`, `clampSlide(99) === 8`, `hashFor(0) === ""`, `hashFor(8) === "#contact"`; journey on the English timeline gives 5 cards in order Nawroz (`2021 – 2025`), Freelance (`2022`), Coda Tech (`2024 – Now`, current), RAND (`2025 – 2026`), KRG DIT (`2026 – Now`, current); Arabic years end in `الآن`.
- [ ] Run `node --test tests/` → FAIL (modules missing). Implement. Run → PASS. Commit.

### Task 2: Textures, palette and page chrome

**Files:**
- Create: `public/textures/*.jpg|png` (13 maps + a 2k Milky Way), `src/components/PageChrome.tsx`
- Modify: `src/app/globals.css` (tokens), `src/components/RootShell.tsx`, `src/components/views/ProjectView.tsx`, `src/components/views/NotFoundView.tsx`, `src/app/global-not-found.tsx` if it renders chrome, `src/fonts/latin.ts` (add Unbounded as `--font-display`)

- `RootShell` keeps `<html>`, `<body>`, `I18nProvider`, `Cursor`. `PageChrome({children})` renders `SmoothScroll`, `Navbar`, `<main>`, `Footer` and is used by project and not-found views. The home page renders `SpaceDeck` without it.
- [ ] Download the maps; check each is a real image (`file` / size > 50 KB). Build the site; project page renders in the new colours. Commit.

### Task 3: The 3D scene

**Files:** Create `src/space/planets.ts`, `src/space/scene.ts`; add `three` and `@types/three`.

**Interfaces — Produces:**
- `createSpaceScene(canvas: HTMLCanvasElement, opts: { dir: "ltr"|"rtl"; reducedMotion: boolean; mobile: boolean; onProgress(p: number): void; onReady(): void; onPlanetHover(label: {name: string; slide: number} | null, x: number, y: number): void; onPlanetClick(slide: number): void }): SpaceScene`
- `SpaceScene = { setSlide(i: number, layout: "side" | "deck"): void; dispose(): void }`
- Ported from the mockup: sky sphere, 3000 twinkling stars (1200 on phones), Sun + two glow sprites + point light, atmospheres, Earth clouds and Moon, Saturn rings, orbit lines, hover raycast (home slide only), shooting stars drawn in the same canvas pass, camera shot per slide (`side`: look offset 2.9r, Saturn 1.75r; `deck`: 2.4r and raised by 1.0r; phones: planet top centre), side offset mirrored for `rtl`. Intro: the camera starts far out and sweeps in once the textures arrive.
- Pixel ratio capped at 2 (1.5 on phones); rendering pauses while the tab is hidden; `dispose()` frees geometries, materials, textures and listeners.
- [ ] Verify in the browser at 1440×860: every planet framed as in the mockup. Commit.

### Task 4: The deck and nine slides

**Files:** Create `src/components/space/SpaceDeck.tsx`, `SpaceCanvas.tsx`, `SpaceLoader.tsx`, `CaseModal.tsx`, `slides/*.tsx`, `src/components/space/space.css`; modify `src/components/views/HomeView.tsx`, `src/i18n/dictionary.ts` (a `space` block, en + ar).

- `SpaceDeck` state: current slide from `slideFromHash` on mount and on `hashchange`; writes `history.replaceState` with `hashFor`. Wheel (1.2 s lock), arrow/Page keys, swipe (> 60 px, vertical), menu, dots and planet clicks change slides. Wheel and swipe are ignored when the event starts inside a `[data-scroll]` element that can still scroll that way.
- Slides follow the spec table, reading `profile`, `about`, `agency`, `skills`, `timeline` (via `groupJourney`), `projects` from `useI18n().content`. Clients = every project `logo` plus every `usedBy` logo, de-duplicated, tile colour from `logoBg` (default dark). Skills icons from `simple-icons` through `getTech`. Featured = the first project with `featured: true`.
- `CaseModal`: `role="dialog"`, `aria-modal`, Escape and the close button close it, focus goes to close on open and back on close; links to `/projects/[slug]` and the live site.
- Hover glow and dim on card groups; curtain reveal on pictures; staggered entrances.
- [ ] Verify all nine slides, the reel scroll, the modal and deep links in the browser. Commit.

### Task 5: Loader, Arabic, phones, reduced motion, no WebGL

- `SpaceLoader`: "Aligning the planets", real texture progress from `onProgress`, an orbiting-planet animation, finishes on `onReady` or after 8 s, whichever comes first.
- Arabic slides mirrored with logical classes; dictionary text in Arabic.
- Phones (< 768 px): planet top, content panel below and scrollable (`data-scroll`), card rows swipe sideways, menu button opens a full-screen slide list.
- No WebGL: a CSS Sun and starfield stand in; the loader ends at once.
- [ ] Verify at 375×812 and in `/ar`. Commit.

### Task 6: Checks and update

- [ ] `node --test tests/`, `tsc --noEmit`, `eslint src`, `next build` all clean.
- [ ] Browser pass: desktop, phone, Arabic, a project page, the 404 page.
