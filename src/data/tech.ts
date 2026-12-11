import {
  siAlpinedotjs,
  siBootstrap,
  siCloudflare,
  siCss,
  siDocker,
  siDotnet,
  siElectron,
  siExpo,
  siExpress,
  siFilament,
  siFlask,
  siFlutter,
  siGsap,
  siGunicorn,
  siHtml5,
  siJavascript,
  siJinja,
  siLaravel,
  siLivewire,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPwa,
  siPython,
  siReact,
  siRedis,
  siSqlalchemy,
  siShopify,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTurborepo,
  siTypescript,
  siUbuntu,
  siVite,
  type SimpleIcon,
} from "simple-icons";

export type TechCategory = "Frontend" | "Backend" | "Database" | "Mobile & Desktop" | "Infrastructure" | "Other";

export const techCategoryOrder: TechCategory[] = [
  "Frontend",
  "Backend",
  "Database",
  "Mobile & Desktop",
  "Infrastructure",
  "Other",
];

type TechInfo = { icon?: SimpleIcon; category: TechCategory };

/**
 * Logo + group for each technology used in projects.
 * Keys are lower-case names without version numbers ("Laravel 13" → "laravel").
 * Anything not listed here still shows, with a generic icon, under "Other".
 */
const catalog: Record<string, TechInfo> = {
  // Frontend
  "next.js": { icon: siNextdotjs, category: "Frontend" },
  react: { icon: siReact, category: "Frontend" },
  typescript: { icon: siTypescript, category: "Frontend" },
  javascript: { icon: siJavascript, category: "Frontend" },
  "tailwind css": { icon: siTailwindcss, category: "Frontend" },
  vite: { icon: siVite, category: "Frontend" },
  bootstrap: { icon: siBootstrap, category: "Frontend" },
  html: { icon: siHtml5, category: "Frontend" },
  css: { icon: siCss, category: "Frontend" },
  "three.js": { icon: siThreedotjs, category: "Frontend" },
  "alpine.js": { icon: siAlpinedotjs, category: "Frontend" },
  livewire: { icon: siLivewire, category: "Frontend" },
  blade: { icon: siLaravel, category: "Frontend" },
  jinja: { icon: siJinja, category: "Frontend" },
  motion: { category: "Frontend" },
  gsap: { icon: siGsap, category: "Frontend" },
  lenis: { category: "Frontend" },
  "arabic rtl": { category: "Frontend" },
  "design tokens": { category: "Frontend" },
  liquid: { category: "Frontend" },
  // Backend
  laravel: { icon: siLaravel, category: "Backend" },
  php: { icon: siPhp, category: "Backend" },
  filament: { icon: siFilament, category: "Backend" },
  "node.js": { icon: siNodedotjs, category: "Backend" },
  express: { icon: siExpress, category: "Backend" },
  python: { icon: siPython, category: "Backend" },
  flask: { icon: siFlask, category: "Backend" },
  sqlalchemy: { icon: siSqlalchemy, category: "Backend" },
  gunicorn: { icon: siGunicorn, category: "Backend" },
  ".net": { icon: siDotnet, category: "Backend" },
  "rest api": { category: "Backend" },
  shopify: { icon: siShopify, category: "Backend" },
  "pos integration": { category: "Backend" },
  "web push": { category: "Backend" },
  "live video": { category: "Backend" },
  // Database
  postgresql: { icon: siPostgresql, category: "Database" },
  mysql: { icon: siMysql, category: "Database" },
  sqlite: { icon: siSqlite, category: "Database" },
  redis: { icon: siRedis, category: "Database" },
  indexeddb: { category: "Database" },
  // Mobile & desktop
  flutter: { icon: siFlutter, category: "Mobile & Desktop" },
  expo: { icon: siExpo, category: "Mobile & Desktop" },
  "react native": { icon: siReact, category: "Mobile & Desktop" },
  electron: { icon: siElectron, category: "Mobile & Desktop" },
  pwa: { icon: siPwa, category: "Mobile & Desktop" },
  // Infrastructure
  nginx: { icon: siNginx, category: "Infrastructure" },
  ubuntu: { icon: siUbuntu, category: "Infrastructure" },
  cloudflare: { icon: siCloudflare, category: "Infrastructure" },
  docker: { icon: siDocker, category: "Infrastructure" },
  turborepo: { icon: siTurborepo, category: "Infrastructure" },
};

/** "Laravel 13" → "laravel", "Bootstrap 5" → "bootstrap", ".NET 10" → ".net" */
function key(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*$/, "")
    .trim();
}

export function getTech(name: string): TechInfo {
  return catalog[key(name)] ?? { category: "Other" };
}

/** Brand color, swapped for asphalt when it is too light to see on a white board. */
export function techColor(icon?: SimpleIcon) {
  if (!icon) return "var(--blue)";
  const hex = icon.hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.62 ? "#17181a" : `#${hex}`;
}

export function groupStack(stack: string[]) {
  const groups = new Map<TechCategory, { name: string; icon?: SimpleIcon }[]>();
  for (const name of stack) {
    const { icon, category } = getTech(name);
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category)!.push({ name, icon });
  }
  return techCategoryOrder.filter((c) => groups.has(c)).map((c) => ({ category: c, items: groups.get(c)! }));
}
