# codebase-design — deepening opportunities in the portfolio

**Skill:** `codebase-design` (from LibreChat's repo, by Matt Pocock) · **Mode:** review only, no code changed
**Revision:** `438143a` · No test script or test files exist in the project today.

The skill's vocabulary: a **module** is deep when a lot of behaviour sits behind a small
**interface**; a **seam** is where that interface lives; **locality** means a change or a
bug lives in one place. Overall the codebase is small and tidy (about 2,300 lines in
`src/components`), with a clear content seam in `getContent(lang)`. The four candidates
below are where a deeper module would remove a real class of bug, ordered by payoff.

## 1. Content module: make "complete content" part of its interface — **Strong**

**Files:** `src/i18n/content.ts`, `src/data/site.ts`, `src/data/site.ar.ts`

**Problem.** `getContent(lang)` is already the right seam: every section reads through it.
But its interface says nothing about *completeness*, so two kinds of bad content pass
straight through to visitors:
- **Placeholder text.** `site.ts:392` and `site.ts:507` hold `"TODO: describe the main challenge…"`, which renders on `/projects/mayi-oil` and `/projects/sella` (found by unslop-anything). Nothing at the seam rejects it.
- **Order-coupled translations.** The Arabic overlay is matched **by array position** for stats (`aboutAr.statLabels[i]`), services (`agencyAr.services[i]`), skill groups (`skillGroupsAr[i]`) and the timeline (`timelineAr[i]`, `content.ts:11-22`). Inserting a timeline entry in `site.ts` silently shifts every Arabic entry after it onto the wrong item. Today the counts match (7 and 7 timeline items, 23 and 23 projects), but only by discipline. Projects, by contrast, are keyed by slug: the safe pattern is already in the codebase.

**Solution.** Keep the interface exactly as small (`getContent(lang)`, `getLocalizedProject(lang, slug)`),
and deepen the implementation:
- key every Arabic overlay by a stable id (timeline item id, service id, stat id) instead of index, as `projectsAr` already does;
- validate once when the module loads: no string starting with `TODO`, and every English id has its Arabic text. Fail the build in development, and fall back to hiding the field in production.

**Benefits.** *Locality*: content mistakes are caught in one module instead of on 46 rendered pages.
*Leverage*: every section and view gets the guarantee without changing a call site. *Tests*:
one test through the existing interface (`getContent("en")` and `getContent("ar")` contain no
`TODO` and no missing translations) replaces checking pages by hand. This is the
**deletion test** passing in reverse: the guarantee would otherwise have to be repeated in every view.

## 2. Motion preference: one module instead of five checks — **Strong**

**Files:** `Cursor.tsx:24`, `ParticleField.tsx:18`, `Preloader.tsx:16`, `SmoothScroll.tsx:19`, `globals.css:132`; Framer Motion in `ui.tsx`, `Journey.tsx`, `Projects.tsx`, `Gallery.tsx`, `Hero.tsx`

**Problem.** "Does the visitor want reduced motion?" is answered in five separate places with
`window.matchMedia(...)`, and **not at all** for Framer Motion. That's why Impeccable,
unslop-anything and taste-skill all found the same P1: sections still slide in, and some
text stays at `opacity: 0`, under reduced motion. The knowledge is spread across callers;
the one caller that forgot is the one with the most animations.

**Solution.** One motion module at the shell: `RootShell` wraps the app in
`<MotionConfig reducedMotion="user">` and exposes a single `useMotionAllowed()` for the
hand-written effects (cursor, particles, preloader, Lenis, hero typing and floating badges).

**Benefits.** *Locality*: the preference is read in one place, so a new animation can't
forget it. *Tests*: one test toggles the media query and checks the hook, instead of five.

## 3. Smooth-scroll control: replace `window.__lenis` with a small interface — **Worth exploring**

**Files:** `SmoothScroll.tsx`, `Gallery.tsx:39-50`, `Preloader.tsx:23,33`, `sections/Projects.tsx:123` (8 uses)

**Problem.** Lenis is published as a global, `window.__lenis`, and three modules reach into
it with `?.stop()`, `?.start()` and `?.scrollTo()`. The real interface includes facts no
caller can see: it may be `undefined` (reduced motion, or before mount), and `stop`/`start`
aren't counted, so the gallery closing can restart scrolling while the preloader still
wants it stopped.

**Solution.** A `scroll` module with `lock()` returning an `unlock()` (counted), and
`scrollTo(target)` that falls back to native `scrollIntoView` when Lenis isn't running.

**Benefits.** Callers stop caring whether Lenis exists; the lock ordering bug becomes
impossible. Only one adapter (Lenis) exists today, so keep this an **internal seam**: don't
add an abstraction layer for a second scroll library that doesn't exist.

## 4. Dead code — **Speculative / tidy-up**

- `src/data/site.ts:659` `getProject(slug)` has **no callers**; `getLocalizedProject` in `content.ts:34` replaced it. Deletion test: nothing breaks, so delete it.
- `Gallery.tsx:15-20` `captionFor` derives captions from file names (`mobile-home.webp` → "Home"). That works and is shallow on purpose; leave it.

## Top recommendation

Start with **#1 (content module)**. It's the only candidate that fixes a bug visitors can
see today (the two `TODO` pages), and its test is the cheapest one to write: it needs no
browser and runs against the existing `getContent` interface. **#2** comes next, because it
closes the reduced-motion finding that three separate skills reported.

> The companion skill **`/improve-codebase-architecture`** (installed from the same repo)
> turns a review like this into a visual HTML report. It only runs when you type the
> command yourself, so it wasn't run here.
