/**
 * The solar system as the home page uses it. Sizes and distances are squeezed so
 * everything fits on one screen; each planet stands for one slide (see SLIDES).
 * Surface maps: Solar System Scope, CC BY 4.0 (public/textures/CREDITS.txt).
 */
export type PlanetKey = "mercury" | "venus" | "earth" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune";

export type PlanetDef = {
  key: PlanetKey;
  /** Radius in scene units (Earth = 1). */
  r: number;
  /** Distance from the Sun. */
  d: number;
  /** Orbit speed multiplier. */
  speed: number;
  /** Axial tilt in radians. */
  tilt: number;
  /** The slide this planet opens. */
  slide: number;
  /** Atmosphere rim colour, when it has one. */
  air?: string;
  bump?: boolean;
  rings?: boolean;
};

export const PLANETS: PlanetDef[] = [
  { key: "mercury", r: 0.45, d: 11, speed: 1.6, tilt: 0.03, slide: 1 },
  { key: "venus", r: 0.9, d: 15, speed: 1.2, tilt: 0.05, slide: 2, air: "#ffd59a" },
  { key: "earth", r: 1, d: 20, speed: 1, tilt: 0.41, slide: 3, air: "#6fb3ff" },
  { key: "mars", r: 0.65, d: 25, speed: 0.8, tilt: 0.44, slide: 4, air: "#e8915a", bump: true },
  { key: "jupiter", r: 2.8, d: 35, speed: 0.44, tilt: 0.05, slide: 5 },
  { key: "saturn", r: 2.3, d: 47, speed: 0.32, tilt: 0.47, slide: 6, rings: true },
  { key: "uranus", r: 1.5, d: 57, speed: 0.22, tilt: 1.71, slide: 7, air: "#9fe3e8" },
  { key: "neptune", r: 1.45, d: 65, speed: 0.18, tilt: 0.49, slide: 8, air: "#6f8fff" },
];

export const SUN_RADIUS = 6;

export const texturePath = (name: string) => `/textures/${name}`;
