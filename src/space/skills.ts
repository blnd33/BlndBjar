/** "Laravel 13" → "Laravel", "Tailwind CSS 4" → "Tailwind CSS" */
const bare = (name: string) => name.replace(/\s+\d+(\.\d+)*$/, "").trim();

/**
 * Technologies ranked by how many projects use them (most first; ties keep first-seen order).
 * Versions are ignored, and a technology counts once per project.
 */
export function rankStack(stacks: string[][]) {
  const tally = new Map<string, { name: string; count: number }>();
  for (const stack of stacks) {
    for (const key of new Set(stack.map((n) => bare(n).toLowerCase()))) {
      const name = bare(stack.find((n) => bare(n).toLowerCase() === key)!);
      const entry = tally.get(key) ?? { name, count: 0 };
      entry.count++;
      tally.set(key, entry);
    }
  }
  return [...tally.values()].sort((a, b) => b.count - a.count);
}
