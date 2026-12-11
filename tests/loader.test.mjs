import { test } from "node:test";
import assert from "node:assert/strict";
import { LOADER_MS, shownProgress } from "../src/space/loader.ts";

test("the loader lasts four seconds", () => {
  assert.equal(LOADER_MS, 4000);
});

test("fast loads still count up over four seconds", () => {
  assert.equal(shownProgress(1, 1000), 0.25);
  assert.equal(shownProgress(1, 4000), 1);
});

test("slow loads wait for the real progress", () => {
  assert.equal(shownProgress(0.4, 6000), 0.4);
});

test("progress never goes past 100%", () => {
  assert.equal(shownProgress(1, 9000), 1);
});
