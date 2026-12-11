/** The website's domain for a link label: "https://www.x.com/a" → "x.com". */
export function siteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const luminance = (hex: string) => {
  const v = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [v >> 16, (v >> 8) & 255, v & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const DARK = "#03071e";

/** The text color that reads best on a brand color: the page's dark ink or white. */
export function inkFor(hex: string): string {
  const L = luminance(hex);
  const onWhite = 1.05 / (L + 0.05);
  const onDark = (L + 0.05) / (luminance(DARK) + 0.05);
  return onDark >= onWhite ? DARK : "#ffffff";
}

/** The brighter of a project's two colors, used for buttons and glows on the dark stage. */
export function brandAccent([a, b]: [string, string]): string {
  return luminance(a) >= luminance(b) ? a : b;
}

/** Where the background-free copy of a logo lives (made by scripts/clear-logos.mjs). */
export function clearLogo(src: string): string {
  return src.replace("/images/logos/", "/images/logos/clear/").replace(/\.\w+$/, ".png");
}
