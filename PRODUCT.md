# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: business owners and managers in Kurdistan and the wider region (retail, perfume, furniture,
padel and sports venues, clinics, finance, food) who need a website, web app, POS or mobile app built,
and are deciding whether to bring the project to Coda Tech. They usually arrive from a link on
WhatsApp, Instagram or a shared project, often on a phone. Secondary: employers and individual
clients looking at Blnd personally.

## Product Purpose
A bilingual (English and Arabic, RTL) personal portfolio for Blnd Bjar Ismail, full stack developer
and founder of Coda Tech. Success: a business visitor sees shipped, real client work, believes Coda
Tech can build their product, and starts a conversation (email, WhatsApp or the contact form).

## Positioning
One developer-founder who builds the whole thing, from database to animated front end, and has
shipped real systems for named local businesses: POS and wholesale systems (Lattafa, MTX Group),
venue booking (Padel House, Verda Padel, Z Padel, Alpago), e-commerce (Dubai Skin, Jango Furniture),
finance (Hergav), medical (OrthoTrack). The proof is the client list and live sites, not adjectives.

## Operating Context
Next.js 16 static site (App Router, cacheComponents), React 19, Tailwind 4, Framer Motion, GSAP,
Lenis. English at `/`, Arabic at `/ar`, each with `/projects/[slug]` pages. All content lives in
`src/data/site.ts` with Arabic overlays in `src/data/site.ar.ts`; interface strings in
`src/i18n/dictionary.ts`. No back end: the contact form opens the visitor's email app.

## Capabilities and Constraints
- 23 projects; 11 have real screenshots in `public/projects/<slug>/` (desktop and phone sizes).
- Must keep both languages working, including full RTL layout for Arabic.
- Must respect reduced-motion preferences and keep content visible without JavaScript.
- No new heavy dependencies; image converters and ffmpeg are not installed.
- The owner asked for more animation and GIF-like moving visuals; these are built in code
  (CSS, Framer Motion, GSAP), not as GIF files.

## Brand Commitments
- Name: Blnd Bjar Ismail; agency: Coda Tech (logo at `public/images/logos/coda.webp`).
- Real portrait at `public/images/blnd.jpg`.
- Owner wants a distinctive design that does not look like a template.

## Evidence on Hand
- Stats confirmed accurate by the owner: 20+ projects shipped, 15+ happy clients, 4+ years coding.
- Client logos and screenshots in `public/projects/` and `public/images/logos/`.
- Career timeline: Nawroz University (graduated 2025), Coda Tech (founded 2024), RAND Institute,
  KRG Department of Information Technology.
- No testimonials, quotes or press exist; do not invent any.
- mayi-oil and sella have no written challenge yet: hide that section on those pages (owner's choice).

## Product Principles
1. Show the work, not the claims: real screenshots and live links carry the page.
2. Lead with what a business gets from Coda Tech, then the person behind it.
3. Both languages are first-class; Arabic is never an afterthought.
4. Motion is generous but never hides content or ignores the visitor's settings.

## Accessibility & Inclusion
WCAG 2.2 AA. Honour `prefers-reduced-motion`; keyboard and focus support for the gallery lightbox
and navigation; Arabic RTL with correct `lang` and `dir`.
