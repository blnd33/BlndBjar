# Archify — architecture diagram of the portfolio

**Skill:** `archify` 3.3 · **Type:** architecture, showcase quality
**Diagram:** [`archify/portfolio-architecture.html`](archify/portfolio-architecture.html). Open it in a browser; it's a single offline HTML file with dark and light themes, click-to-focus details and SVG/PNG export.
**Source:** [`archify/candidate.json`](archify/candidate.json)

**Result:** `finalize` passed all four gates (validate, deliver, strict check, real-browser check)
on the first run, in 5 s. All **20 source citations** were verified against commit
`438143a` on GitHub, so every box links to the exact lines that back it.

## What the diagram shows

Visitor → **Route groups** (`(en)` at `/`, `(ar)` at `/ar`) → **RootShell** (sets `lang` and
`dir`, metadata, navbar, footer) → **HomeView** or **ProjectView**. Both views read text
through **I18nProvider** → **getContent(lang)**, which takes `site.ts` and lays the Arabic
text from `site.ar.ts` over it; interface labels come from `dictionary.ts`. Images come
from `public/`. The motion layer (Lenis, preloader, cursor) is mounted by RootShell.

**Key takeaway:** the site has one content seam, `getContent(lang)`. Both languages, every
section and every project page go through it, which makes it the right place to block
placeholder text (see the codebase-design review, candidate #1).

## Verification

Automated checks passed, and I looked at the rendered diagram in the browser: the main
path reads top to bottom with no crossing lines.

## Not run

Archify also offered its **Architecture Diagnosis** (module coupling, dependency cycles,
a radial star map and a 3D view of the repo). It only starts when you say yes:

```
node E:/claude-skills/archify/bin/archify.mjs start E:/BlndBjar --ir skill-tests/archify/candidate.json --quality showcase
```
