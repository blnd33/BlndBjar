import { test } from "node:test";
import assert from "node:assert/strict";
import { groupJourney } from "../src/space/journey.ts";

// the timeline's shape and values as in src/data/site.ts
const en = [
  { year: "2021", title: "Started Computer Science", place: "Nawroz University", logo: "/images/logos/nawroz.png", text: "a" },
  { year: "2022", title: "First freelance projects", place: "Freelance", text: "b" },
  { year: "2024", title: "Founded Coda Tech", place: "Coda Tech", logo: "/images/logos/coda.webp", logoBg: "dark", text: "c" },
  { year: "2025", title: "Graduated", place: "Nawroz University", logo: "/images/logos/nawroz.png", text: "d" },
  { year: "2025 – 2026", title: "IT & Lab Assistant", place: "RAND Institute", logo: "/images/logos/rand.jpg", text: "e" },
  { year: "2026 – Now", title: "IT Specialist", place: "KRG · Department of Information Technology", logo: "/images/logos/krg-dit.jpg", text: "f" },
  { year: "Now", title: "Founder & Full Stack Developer", place: "Coda Tech", logo: "/images/logos/coda.webp", logoBg: "dark", text: "g" },
];

test("timeline entries are grouped by place, in first-seen order", () => {
  assert.deepEqual(groupJourney(en).map((c) => c.place), ["Nawroz University", "Freelance", "Coda Tech", "RAND Institute", "KRG · Department of Information Technology"]);
});

test("each place spans from its first year to its last", () => {
  assert.deepEqual(groupJourney(en).map((c) => c.years), ["2021 – 2025", "2022", "2024 – Now", "2025 – 2026", "2026 – Now"]);
});

test("a place takes the title and text of its latest entry", () => {
  const coda = groupJourney(en)[2];
  assert.equal(coda.title, "Founder & Full Stack Developer");
  assert.equal(coda.text, "g");
  assert.equal(coda.logoBg, "dark");
});

test("places that run to now are marked current", () => {
  assert.deepEqual(groupJourney(en).map((c) => c.current), [false, false, true, false, true]);
});

test("Arabic 'now' counts as current", () => {
  const ar = [{ year: "2024", title: "x", place: "كودا تك", text: "" }, { year: "الآن", title: "y", place: "كودا تك", text: "" }];
  const [card] = groupJourney(ar);
  assert.equal(card.years, "2024 – الآن");
  assert.equal(card.current, true);
});
