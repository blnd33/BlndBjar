/** The home page's slides, in order. Each id is also the slide's URL hash (#projects). */
export const SLIDES = ["home", "about", "skills", "journey", "agency", "projects", "featured", "clients", "contact"] as const;
export type SlideId = (typeof SLIDES)[number];

export const clampSlide = (i: number) => Math.max(0, Math.min(SLIDES.length - 1, i));

/** "#projects" → 5. An empty or unknown hash opens home. */
export function slideFromHash(hash: string) {
  const i = (SLIDES as readonly string[]).indexOf(hash.replace(/^#/, ""));
  return i < 0 ? 0 : i;
}

/** The hash a slide puts in the URL. Home keeps a clean URL. */
export const hashFor = (i: number) => (i <= 0 ? "" : `#${SLIDES[clampSlide(i)]}`);
