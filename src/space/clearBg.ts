/**
 * Removes the solid box around a logo: floods in from the image edges over the
 * background color and makes it transparent. Colors inside the logo that only
 * match the background, but aren't connected to the edge, are kept.
 * Each extra pass peels one more layer (a tile the logo sits on).
 * A logo whose edges are already transparent is returned unchanged.
 */
export function clearBackground(
  src: Uint8Array,
  w: number,
  h: number,
  { passes = 1, tolerance = 48 }: { passes?: number; tolerance?: number } = {},
): Uint8Array {
  const px = Uint8Array.from(src);
  const n = w * h;
  const gone = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (px[i * 4 + 3] < 16) gone[i] = 1;

  const onEdge = (i: number) => {
    const x = i % w, y = (i / w) | 0;
    return x === 0 || y === 0 || x === w - 1 || y === h - 1;
  };
  const edge: number[] = [];
  for (let i = 0; i < n; i++) if (onEdge(i)) edge.push(i);
  if (edge.filter((i) => gone[i]).length > edge.length / 2) return px;

  const near = (i: number) => {
    const x = i % w, y = (i / w) | 0, out: number[] = [];
    if (x > 0) out.push(i - 1);
    if (x < w - 1) out.push(i + 1);
    if (y > 0) out.push(i - w);
    if (y < h - 1) out.push(i + w);
    return out;
  };
  const dist = (i: number, c: number[]) => Math.hypot(px[i * 4] - c[0], px[i * 4 + 1] - c[1], px[i * 4 + 2] - c[2]);

  for (let pass = 0; pass < passes; pass++) {
    const frontier = pass === 0 ? edge.filter((i) => !gone[i]) : [...Array(n).keys()].filter((i) => !gone[i] && near(i).some((j) => gone[j]));
    if (!frontier.length) break;
    const bg = commonColor(px, frontier);
    const flooded = new Uint8Array(n);
    const queue = frontier.filter((i) => dist(i, bg) <= tolerance);
    queue.forEach((i) => (flooded[i] = 1));
    for (let q = 0; q < queue.length; q++)
      for (const j of near(queue[q]))
        if (!gone[j] && !flooded[j] && dist(j, bg) <= tolerance) {
          flooded[j] = 1;
          queue.push(j);
        }
    for (const i of queue) {
      gone[i] = 1;
      px[i * 4 + 3] = 0;
    }
    // soften the rim: pixels that are half background fade out in step
    for (const i of queue)
      for (const j of near(i)) {
        if (gone[j]) continue;
        const d = dist(j, bg);
        if (d < tolerance * 2.5) px[j * 4 + 3] = Math.round(px[j * 4 + 3] * Math.min(1, Math.max(0, (d - tolerance) / (tolerance * 1.5))));
      }
  }
  if (n >= 64 * 64) dropCrumbs(px, w, h, near);
  return px;
}

/** Clears what the old box leaves behind in a real-size logo: specks under 16 pixels and pieces at most 2 pixels thin. */
function dropCrumbs(px: Uint8Array, w: number, h: number, near: (i: number) => number[]) {
  const seen = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || px[i * 4 + 3] < 16) continue;
    const piece = [i];
    seen[i] = 1;
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let k = 0; k < piece.length; k++) {
      const p = piece[k], x = p % w, y = (p / w) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const j of near(p))
        if (!seen[j] && px[j * 4 + 3] >= 16) {
          seen[j] = 1;
          piece.push(j);
        }
    }
    if (piece.length < 16 || Math.min(x1 - x0, y1 - y0) < 2) for (const p of piece) px[p * 4 + 3] = 0;
  }
}

/** The average of the most common color (in 16-step buckets) among the given pixels. */
function commonColor(px: Uint8Array, idx: number[]): number[] {
  const buckets = new Map<number, number[]>();
  for (const i of idx) {
    const key = ((px[i * 4] >> 4) << 8) | ((px[i * 4 + 1] >> 4) << 4) | (px[i * 4 + 2] >> 4);
    const b = buckets.get(key) ?? [];
    b.push(i);
    buckets.set(key, b);
  }
  const top = [...buckets.values()].sort((a, b) => b.length - a.length)[0];
  return [0, 1, 2].map((c) => top.reduce((s, i) => s + px[i * 4 + c], 0) / top.length);
}
