export type JourneyEntry = { year: string; title: string; place: string; text: string; href?: string; logo?: string; logoBg?: "light" | "dark" };
export type JourneyCard = JourneyEntry & { years: string; current: boolean };

const NOW = ["Now", "الآن"];
const parts = (year: string) => year.split("–").map((s) => s.trim());

/**
 * One card per place, in the order places first appear on the timeline.
 * A place spans from the start of its first entry to the end of its last,
 * and shows its latest title and text ("Founded Coda Tech" … "Founder & Full Stack Developer").
 */
export function groupJourney(items: JourneyEntry[]): JourneyCard[] {
  const byPlace = new Map<string, JourneyEntry[]>();
  for (const item of items) byPlace.set(item.place, [...(byPlace.get(item.place) ?? []), item]);
  return [...byPlace.values()].map((entries) => {
    const first = entries[0], last = entries[entries.length - 1];
    const start = parts(first.year)[0], end = parts(last.year).at(-1)!;
    return { ...last, years: start === end ? start : `${start} – ${end}`, current: NOW.includes(end) };
  });
}
