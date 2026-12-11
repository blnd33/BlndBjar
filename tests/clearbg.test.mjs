import { test } from "node:test";
import assert from "node:assert/strict";
import { clearBackground } from "../src/space/clearBg.ts";

/** Builds an RGBA image from rows of single-letter colors. */
const COLORS = { w: [255, 255, 255, 255], k: [10, 10, 10, 255], r: [220, 30, 30, 255], g: [130, 130, 130, 255], _: [0, 0, 0, 0] };
const img = (rows) => {
  const h = rows.length, w = rows[0].length, px = new Uint8Array(w * h * 4);
  rows.forEach((row, y) => [...row].forEach((c, x) => px.set(COLORS[c], (y * w + x) * 4)));
  return { px, w, h };
};
const alpha = ({ px, w }, x, y) => px[(y * w + x) * 4 + 3];

test("a white box around a logo becomes transparent", () => {
  const i = img(["wwww", "wrrw", "wrrw", "wwww"]);
  const out = clearBackground(i.px, i.w, i.h);
  assert.equal(alpha({ px: out, w: 4 }, 0, 0), 0);
  assert.equal(alpha({ px: out, w: 4 }, 3, 3), 0);
  assert.equal(alpha({ px: out, w: 4 }, 1, 1), 255);
});

test("white inside the logo is kept, only the outside is cleared", () => {
  const i = img(["wwwwwww", "wrrrrrw", "wrwwwrw", "wrwwwrw", "wrwwwrw", "wrrrrrw", "wwwwwww"]);
  const out = clearBackground(i.px, i.w, i.h);
  assert.equal(alpha({ px: out, w: 7 }, 0, 3), 0);
  assert.equal(alpha({ px: out, w: 7 }, 3, 3), 255);
});

test("a dark background is found and cleared too", () => {
  const i = img(["kkkk", "krrk", "kkkk"]);
  const out = clearBackground(i.px, i.w, i.h);
  assert.equal(alpha({ px: out, w: 4 }, 0, 1), 0);
  assert.equal(alpha({ px: out, w: 4 }, 1, 1), 255);
});

test("a second pass peels a tile that sits on the background", () => {
  const i = img(["wwwwww", "wkkkkw", "wkrrkw", "wkkkkw", "wwwwww"]);
  const once = clearBackground(i.px, i.w, i.h, { passes: 1 });
  assert.equal(alpha({ px: once, w: 6 }, 1, 1), 255);
  const twice = clearBackground(i.px, i.w, i.h, { passes: 2 });
  assert.equal(alpha({ px: twice, w: 6 }, 1, 1), 0);
  assert.equal(alpha({ px: twice, w: 6 }, 2, 2), 255);
});

test("specks and hairlines left from the old box are dropped", () => {
  // a 100×100 logo: red square in the middle, one dark speck, a grey line down the left edge
  const i = img(
    Array.from({ length: 100 }, (_, y) =>
      Array.from({ length: 100 }, (_, x) => (x === 0 ? "g" : x === 10 && y === 10 ? "k" : x >= 30 && x < 70 && y >= 30 && y < 70 ? "r" : "w")).join(""),
    ),
  );
  const out = clearBackground(i.px, i.w, i.h);
  assert.equal(alpha({ px: out, w: 100 }, 10, 10), 0, "speck");
  assert.equal(alpha({ px: out, w: 100 }, 0, 50), 0, "hairline");
  assert.equal(alpha({ px: out, w: 100 }, 50, 50), 255, "logo");
});

test("a logo that is already transparent is left as it is", () => {
  const i = img(["____", "_rr_", "____"]);
  const out = clearBackground(i.px, i.w, i.h);
  assert.deepEqual([...out], [...i.px]);
});

test("the input pixels are not changed", () => {
  const i = img(["www", "wrw", "www"]);
  const copy = [...i.px];
  clearBackground(i.px, i.w, i.h);
  assert.deepEqual([...i.px], copy);
});
