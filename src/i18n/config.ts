export const locales = ["en", "ar"] as const;
export type Lang = (typeof locales)[number];

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

/**
 * Builds a link for the given language. English lives at the root, Arabic under /ar.
 *   localePath("ar", "/projects/x") → "/ar/projects/x"
 *   localePath("ar", "/#about")     → "/ar#about"
 */
export function localePath(lang: Lang, path: string) {
  if (lang === "en") return path;
  if (path === "/" || path === "") return "/ar";
  if (path.startsWith("/#")) return `/ar${path.slice(1)}`;
  return `/ar${path}`;
}

/** The same page in the other language: "/projects/x" ↔ "/ar/projects/x". */
export function switchPath(pathname: string, to: Lang) {
  const base = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  return localePath(to, base);
}
