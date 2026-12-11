import { test } from "node:test";
import assert from "node:assert/strict";
import { SLIDES, slideFromHash, clampSlide, hashFor } from "../src/space/slides.ts";

test("there are nine slides in order", () => {
  assert.deepEqual([...SLIDES], ["home", "about", "skills", "journey", "agency", "projects", "featured", "clients", "contact"]);
});

test("a hash opens its slide", () => {
  assert.equal(slideFromHash("#projects"), 5);
  assert.equal(slideFromHash("#contact"), 8);
});

test("an empty or unknown hash opens home", () => {
  assert.equal(slideFromHash(""), 0);
  assert.equal(slideFromHash("#"), 0);
  assert.equal(slideFromHash("#nope"), 0);
});

test("slide numbers are clamped to the deck", () => {
  assert.equal(clampSlide(-1), 0);
  assert.equal(clampSlide(99), 8);
  assert.equal(clampSlide(3), 3);
});

test("home has no hash, the others use their id", () => {
  assert.equal(hashFor(0), "");
  assert.equal(hashFor(8), "#contact");
});
