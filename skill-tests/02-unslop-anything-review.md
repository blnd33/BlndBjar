# unslop-anything — `/unslop-anything review` on the portfolio

**Skill:** `unslop-anything` (Dr. Unslopovich) · **Command:** `review` (report only, no code changed)
**Detector:** `node scripts/detect.js src --json`, 44 files scanned, none unreadable or skipped, exit code 2 (findings), 56 hits

```text
Dr. Unslopovich's diagnosis
Verdict: Two project pages tell visitors "TODO: describe the main challenge", and the rest wears the stock dev-portfolio costume over genuinely specific work.
Stack: Next.js 16 (App Router, static), React 19, Tailwind 4, Framer Motion, GSAP, Lenis. Web site, English at / and Arabic (RTL) at /ar.
Reviewed: home page and project pages (/projects/mayi-oil, /projects/sella checked), running dev server at 1280 and 375 wide. Top tasks: see the work, then get in touch.
Score: 16/24 Outpatient  Task path 3 · Truth 2 · Native fit 3 · States 3 · Access 3 · Specificity 2
Performance: Not profiled. Static leads: a 1.8 s + 0.35 s preloader on first visit; a full-screen animated grain layer, a particle canvas, a spinning conic border and two marquees all running at once; Preloader.tsx:73 animates width.
```

## Critical

- `src/data/site.ts:392` and `src/data/site.ts:507` — **placeholder text is live.** `/projects/mayi-oil` and `/projects/sella` render "TODO: describe the main challenge (e.g. shift handovers, fuel stock, cash)." and "TODO: describe the main challenge of this project." under the Challenge heading (confirmed in the served HTML). A client or recruiter opening those projects reads a note to yourself. -> Write the real challenge for both, or hide the Challenge block when the field is empty or starts with `TODO` (`ProjectView.tsx:70-74`). The Arabic pages don't have this problem.

## Noticeable

- `src/data/site.ts:49-51` — **stats marked as placeholders.** "20+ Projects shipped · 15+ Happy clients · 4+ Years coding" carry the comment `// TODO: real numbers`. The site lists 23 projects, so "20+" may be right, but numbers you haven't checked shouldn't sit in the first section a visitor reads. -> Confirm each number or remove the card. (I did not change any numbers.)
- `src/components/Gallery.tsx:83-85`, `ProjectCover.tsx:55-57`, `sections/Contact.tsx:114-116` — **fake macOS window chrome, 3 places.** Red, yellow and green dots on every screenshot frame, every project cover and the contact form (`new-message.ts`). On a portfolio full of real screenshots, a hand-drawn browser frame is the most recognisable generated tell. -> Drop the dots and let the real screenshots stand on their own, or use one real frame (URL bar with the actual domain) on project covers only.
- `src/app/globals.css:93-97` (`.text-gradient`), `sections/Hero.tsx:175`, `sections/Contact.tsx:135`, `sections/Journey.tsx:38` — **gradient text and glow shadows.** The cyan→violet gradient on "Ismail" and accent glows on buttons and dots are the default AI palette. -> Keep one accent and use it flat; save glow for one hover state at most.
- `src/components/sections/Journey.tsx:38-43` — **horizontal overflow at 375 wide.** `scrollWidth` is 391 px before the timeline animates in (items start 40 px offset). Hidden by `body { overflow-x: hidden }` in Chrome; iOS Safari may let the page wobble sideways. -> `overflow-x: clip` on the section, or slide vertically on mobile.
- Framer Motion, no `MotionConfig` anywhere — **reduced motion only half-handled.** CSS animations stop under `prefers-reduced-motion` (`globals.css:132`), but every Framer `Reveal` and `SplitText` still slides and springs. -> `<MotionConfig reducedMotion="user">` in `RootShell.tsx`.
- `src/components/Gallery.tsx:123-180` — **lightbox doesn't take focus.** Escape and arrows work, but focus stays behind the dialog and Tab leaves it. -> Focus the close button on open, trap Tab, return focus on close.

## Minor

- 12 × `tracked-caps-label` (`ui.tsx:157` section eyebrows, `Journey.tsx:60`, `ProjectView.tsx:127,131,184`, `Contact.tsx:50,68,91`, …) — uppercase letter-spaced labels above nearly every block. -> Keep them for the numbered section eyebrows only.
- 9 × `hover-scale` (`ProjectCover.tsx:26,38,53`, `Gallery.tsx:95,109`, `Agency.tsx:47`, `TechStack.tsx:49`, `Contact.tsx:138`, `Hero.tsx:55`) — everything grows on hover. -> Reserve it for project cards.
- `sections/Hero.tsx:131` and `sections/Projects.tsx:33` — pinging and pulsing green "Available" dots that never stop. -> A static dot says the same thing.
- No `:focus-visible` style anywhere in `src/`; focus shows only as the thin browser default, which is faint on near-black. -> One global ring in `--accent`.
- `src/components/Preloader.tsx:73` — the progress bar animates `width`. -> `transform: scaleX()`.

## Waived (verified false positives)

- `reduced-motion` at `Hero.tsx:131`, `Projects.tsx:33`, `TechMarquee.tsx:9`, `ProjectView.tsx:41`: these are CSS animations, already stopped by the global `prefers-reduced-motion` rule in `globals.css:132`.
- `decorative-pulse` at `ProjectView.tsx:41`: it's the loading skeleton, which the rule allows.
- `buzzword-copy` at `site.ts:324`: the sentence describes a real client constraint in plain words.
- `icon-tile` at `Gallery.tsx:150,161,171`: these are the lightbox close, previous and next buttons, round icon buttons by design, not feature-card tiles.

## Worth keeping

- The **content is genuinely specific**: real client projects with real screenshots and logos (Lattafa, Harekar, Hergav, Dubai Skin, Z Padel…), real employers (KRG DIT, RAND Institute), Coda Tech, Nawroz University, Kurdistan. That's the part a template can't fake.
- A **full Arabic RTL version** with logical properties, mirrored chevrons, Arabic fonts and letter-spacing reset.
- **Honest contact form**: it opens the visitor's email app with the message filled in and claims nothing it didn't do. Copy-email and WhatsApp links are good fallbacks.
- Real `<button>`s and `<a href>`s throughout, alt text on every image, labelled icon buttons, zoom not disabled, project pages on real URLs (`/projects/<slug>`), so Back and sharing work.
- The particle canvas pauses off-screen; the cursor, preloader and smooth scroll respect reduced motion.

## Not checked

- **Performance: not profiled** (no Lighthouse or trace run).
- 768 and 1920 widths, 200% zoom, and a light theme (the site is dark-only by design).
- Screen reader walkthrough (only the accessibility tree was read).
- No `.unslop-anything/chart.md` exists; scope and brand were inferred from code. Run `/unslop-anything chart` to record brand decisions (e.g. if the cyan/violet gradient is the Coda Tech brand, it becomes an accepted exception).
