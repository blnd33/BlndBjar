/** The intro lasts at least this long, even when the planet maps arrive sooner. */
export const LOADER_MS = 4000;

/** What the loader shows: the real progress, but never faster than an even count over LOADER_MS. */
export const shownProgress = (real: number, elapsedMs: number) => Math.min(real, elapsedMs / LOADER_MS, 1);
