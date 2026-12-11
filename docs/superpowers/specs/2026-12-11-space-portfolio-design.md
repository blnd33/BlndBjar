# Space portfolio redesign

## Intent
Blnd wants the portfolio to stop feeling like a long scrolling page and start feeling like an experience: a realistic solar system under a starry night sky, where every planet is a part of his story. Visitors move one slide at a time. Inspiration: hayhatdesign.com (hover glow, everything else dims, one idea per screen) and greiagency.com (big pictures, image-led slides). The pictures matter as much as the planets: text-only slides were rejected as boring.

The working mockup is `.superpowers/brainstorm/5816-1796946399/content/space-system-v2.html`.

## Goals
- A realistic 3D solar system: a textured Sun with a glow, eight planets with real surface maps, Earth's clouds and Moon, Saturn's rings, atmospheres lit from the Sun's side, a Milky Way sky, twinkling stars and the odd shooting star.
- One slide per screen, no long scroll. Wheel, arrow keys, the menu, the dots or clicking a planet all move between slides, and the camera flies to that slide's planet.
- Every slide carries pictures: Blnd's photo, workplace logos, project screenshots, client logos.
- Fully working in the real Next.js site, in English and Arabic, on desktop and phones. Project detail pages keep working.
- Palette: Fiery Red Sunset (ink black #03071e through amber flame #ffba08). Amber is the accent; the Sun supplies the warm light.

## Non-goals
- No change to the content itself (`src/data/site.ts`, `src/data/site.ar.ts`) beyond what the slides need.
- The CV is paused and resumes after this.

## Anti-goals
- Cartoon or flat planets. It must look real.
- Slides that are only text.
- A heavy site that stalls phones or takes ages to show anything.
- Losing the Arabic version, the project pages or search-engine visibility.

## Planets and slides

| Slide | Planet | Pictures on the slide |
|---|---|---|
| Home | The whole system, the Sun at the centre ("that's me") | Round photo of Blnd; a "Latest launches" strip of three project screenshots |
| About | Mercury, closest to the core | Large portrait; logo tiles for Nawroz University, RAND, KRG DIT and Coda Tech |
| Skills | Venus, the brightest | A grid of technology icons; skill groups as short lines |
| Journey | Earth, where he works | Four workplace cards, each led by the place's logo (or photo, if Blnd provides them), with years and role |
| Coda Tech | Mars, the red planet | Coda logo panel; six service tiles, each with a real project screenshot behind it |
| Projects | Jupiter, the biggest | A sideways reel of project cards (screenshot, logo, category). Hover glows the card and dims the rest; click opens the project |
| Featured | Saturn, the jewel | Lattafa case study: catalogue, admin and phone screenshots as a collage, key facts, stack |
| Clients | Uranus | A wall of client logos on light or dark tiles, following each logo's `logoBg` |
| Contact | Neptune, the edge | Photo; email, phone, GitHub, LinkedIn cards; email and WhatsApp buttons |

On the home slide, hovering a planet shows its name and section; clicking flies there. Slides with a bottom picture strip put the planet top right; the others put it right of the pictures.

## Approaches
1. **Plain three.js inside one client component, ported from the mockup.** Chosen (Claude's call; Blnd talked about the result, not the tools). The mockup already proves the look, it adds one small dependency, and it keeps full control over performance.
2. React Three Fiber. Nicer to write in React, but it adds two more libraries and rewrites working code for no visible gain.
3. Pre-rendered video or images of the planets. Lightest, but no hover, no camera flights and no interaction, which is the point.

## Design

### Structure
- `SpaceScene` (client component): the canvas, the Sun, planets, sky, stars, camera shots and planet hover. It is told which slide is active and reports planet clicks. Loaded with `next/dynamic`, no server rendering.
- `SlideDeck` (client component): owns the current slide, wheel/keys/swipe/menu/dots navigation, and the URL hash (`/#projects`) so slides can be linked and the back button works.
- One component per slide in `src/components/slides/`, reading from `useI18n()` content, so English and Arabic share the same slides.
- The project case pop-up opens over the scene; "Full case study" goes to the existing `/projects/[slug]` page, which keeps its current long layout restyled in the new palette.
- Existing pieces that stay: i18n, route groups, fonts, project pages, preloader (restyled as "Aligning the planets"). Pieces that go from the home page: the long sections, Lenis smooth scroll on the home page, the particle field.

### Textures
- The 13 maps from Solar System Scope (CC BY 4.0), downloaded once into `public/textures/` and served from the site, not hot-linked. Credit stays in the footer.
- Sizes: 2k planet maps (about 0.3–1 MB each); the 8k Milky Way only on large screens, a 2k version on phones. Textures load after the first paint; the preloader waits for the Sun and the home view only.

### Motion
- Camera flies between planets with easing (about 1.5 s). Slide parts enter one after another; pictures reveal like a lifting curtain.
- `prefers-reduced-motion`: no camera flights (cut instead), no shooting stars, no twinkle; slides fade.

### Phones
- The scene renders at a lower pixel ratio and fewer stars. The planet sits at the top, the slide's text and pictures below it, and the bottom strips become sideways swipe rows. Swipe up and down moves between slides.
- If WebGL is not available, a still image of the system is shown instead and everything else still works.

### Arabic
- Slides mirror: text on the right, planet on the left, reel scrolls the other way. The camera's side offset flips with `dir`.

### Search engines and sharing
- All slide text is in the HTML from the server (hidden slides are visually hidden, not missing), so search engines and link previews still read the whole page.

## Left to the builder
- Exact camera numbers per screen size, card sizes and spacing, within the mockup's look.
- Whether to keep GSAP or use Framer Motion for slide entrances (both are installed).
- The fallback image for no-WebGL.

## Open: only Blnd can answer
- **Workplace photos.** Real photos of KRG DIT, RAND Institute, Nawroz University and the Coda office would replace the logos at the top of the Journey cards. Without them, logos stay.
- **Downloading the textures** into `public/textures/` (about 10 MB, from Wikimedia Commons).
- **The planet mapping** in the table above.
