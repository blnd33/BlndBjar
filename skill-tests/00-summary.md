# Skill test run on the portfolio — summary

**Repo:** `blnd33/BlndBjar` at `438143a`, cloned to `E:\BlndBjar`, branch `skill-tests`
**Date:** 2026-12-08 · **Mode:** every skill ran in review mode. **No site code was changed.**

## Results by skill

| Skill | Ran? | Result | Report |
|---|---|---|---|
| **Superpowers** (verification-before-completion) | ✅ | `npm run lint` clean; `npm run build` passes, 55 static pages | this file |
| **Impeccable** `/impeccable audit` | ✅ partly | **14/20 (Good)**: 0 P0, 2 P1, 4 P2, 2 P3. Its checker program failed a checksum check and was not run | [01](01-impeccable-audit.md) |
| **unslop-anything** `review` | ✅ | **16/24 (Outpatient)**. Detector: 44 files, 56 hits, verified by hand | [02](02-unslop-anything-review.md) |
| **taste-skill** checker | ✅ | 238 FAIL / 62 WARN, mostly its own house-style rules; 3 real problems | [03](03-taste-skill-review.md) |
| **Archify** | ✅ | Architecture diagram, all 4 gates passed first try, 20 source links verified | [04](04-archify-architecture.md) |
| **codebase-design** | ✅ | 4 deepening opportunities, 2 strong | [05](05-codebase-design-review.md) |
| **Context7** | ❌ | Not signed in; its tools don't load until you run `/mcp` | — |
| **Firecrawl** (e.g. `seo-audit`) | ❌ | Not signed in; same as above. It also needs the site live at a public URL | — |
| **HyperFrames** | ⚠️ checked only | CLI works (0.10.21); **ffmpeg is not installed**, which MP4 export needs | — |
| **Remotion** | ⚠️ not run | Needs a separate video project, ffmpeg and a few hundred MB of installs | — |
| **improve-codebase-architecture** | ⏭ | Runs only when you type `/improve-codebase-architecture` yourself | — |
| **Creator Buddy** | ➖ n/a | For WeChat, Xiaohongshu, Bilibili and Douyin content, not a website | — |
| **react-admin** | ➖ n/a | The portfolio isn't a react-admin app | — |

## What to fix first (agreed by several skills)

1. **Placeholder text is live** — `/projects/mayi-oil` and `/projects/sella` show
   "TODO: describe the main challenge…" (`src/data/site.ts:392`, `:507`). Found by
   unslop-anything and confirmed in the served HTML. The Arabic pages are fine.
2. **Reduced motion isn't respected by Framer Motion** — sections still slide in and
   some text stays invisible when "reduce motion" is on. Found by **all three** design
   skills; taste-skill measured it in Chrome. Fix: `<MotionConfig reducedMotion="user">`
   in `RootShell.tsx`, plus a check in the hero's typing and floating badges.
3. **Content depends on JavaScript to appear** — below the hero, text starts at
   `opacity: 0` and only shows when scroll scripts run (taste-skill).
4. **About paragraph unreadable mid-reveal** — the word-by-word reveal leaves words at
   1.4:1 to 2.0:1 contrast until scrolled past (taste-skill).
5. **Stats marked as placeholders** — "20+ projects · 15+ clients · 4+ years" carry
   `// TODO: real numbers` (`site.ts:49`). Confirm or remove.
6. **Gallery lightbox focus**, **no skip link**, **default-only focus ring** (Impeccable, unslop-anything).
7. **Journey timeline overflows** a 375 px phone by 16 px before it animates in (Impeccable, unslop-anything).
8. **Preloader** delays first visit by about 2.2 s (Impeccable).

## Where the skills disagreed

- **Effects.** taste-skill fails particles, scroll reveals, Lenis and violet outright;
  Impeccable and unslop-anything call the stacked effects (gradient text, glows, grain,
  particles, fake macOS window dots, custom cursor) a *template look* but not bugs. Whether
  to keep them is a design decision, not a fix.
- **Scores aren't comparable.** Impeccable scores technical quality (/20), unslop-anything
  scores task and truth (/24), taste-skill counts rule failures against its own house style.

## What worked well everywhere

Clean lint and build; real content (real clients, screenshots, employers); careful Arabic
RTL support; good alt text and labelled icon buttons; honest contact form (opens the
email app, claims nothing); measured text contrast passes outside the About reveal.

## Files added on this branch

- `skill-tests/` — these reports, the Archify diagram, and four taste-skill crops
- `.unslop-anything/visits/` — unslop-anything's saved visit, so `/unslop-anything follow-up` can compare scores after fixes

## Follow-ups not done

- Apply the fixes above (pick one design skill to lead, so they don't fight over the same files).
- Sign in to **Context7** and **Firecrawl** with `/mcp`, then run Firecrawl's `seo-audit` on the deployed site.
- Install **ffmpeg** to make a promo video with HyperFrames or Remotion.
- Re-run `/impeccable audit` once its checker download is fixed upstream (checksum mismatch on engine 0.1.35).
