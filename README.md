# Blnd Bjar Ismail — Portfolio

Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion · GSAP · Lenis

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

> The C: drive was full, so npm's cache lives on E:. If an install fails with `ENOSPC`, run
> `npm install --cache E:/.npm-cache`.

## Edit your content

All text, links and projects are in **`src/data/site.ts`**. Lines marked `TODO` are placeholders.

| What | Where |
| --- | --- |
| Your photo | Put it at `public/images/blnd.jpg`, then set `photo: "/images/blnd.jpg"` in `site.ts` |
| Email & socials | `profile.email`, `profile.socials` |
| Coda Tech link | `agency.url` |
| Stats / timeline | `about.stats`, `timeline` |
| Brand colors | `--accent` and `--accent-2` at the top of `src/app/globals.css` |

### Adding a project

1. Create `public/projects/<slug>/` and add screenshots (e.g. `cover.jpg`, `2.jpg`, …).
2. Add an entry to the `projects` array in `site.ts`:
   - `images: ["/projects/<slug>/cover.jpg", "/projects/<slug>/2.jpg"]`. The first image is the cover.
   - Fill in `liveUrl` / `repoUrl` if you have them.
3. The project's card and its page at `/projects/<slug>` are created automatically.

## Structure

```
src/
  app/                    pages (home, /projects/[slug], 404)
  components/
    sections/             Hero, About, Agency, Projects, Journey, Contact
    ui.tsx                Reveal, SplitText, Magnetic, TiltCard helpers
    ParticleField.tsx     animated hero background
    Preloader / Cursor / Navbar / Footer / SmoothScroll
  data/site.ts            ← all content
```

## Deploy

Push to GitHub and import the repo on [vercel.com](https://vercel.com). It's free, and you can connect your own domain.
