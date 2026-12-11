import { test } from "node:test";
import assert from "node:assert/strict";
import { rankStack } from "../src/space/skills.ts";

test("versions are dropped and repeats are counted once per project", () => {
  const ranked = rankStack([["Laravel 13", "React"], ["Laravel", "Tailwind CSS 4"], ["React", "React"]]);
  assert.deepEqual(ranked, [{ name: "Laravel", count: 2 }, { name: "React", count: 2 }, { name: "Tailwind CSS", count: 1 }]);
});

test("names match whatever their case", () => {
  assert.deepEqual(rankStack([["Next.js"], ["next.js 16"]]), [{ name: "Next.js", count: 2 }]);
});

test("ties keep the order they first appear in", () => {
  assert.deepEqual(rankStack([["Flask", "Python"]]).map((t) => t.name), ["Flask", "Python"]);
});
