import { test } from "node:test";
import assert from "node:assert/strict";
import { siteLabel, inkFor, brandAccent, clearLogo } from "../src/space/case.ts";

test("the site link shows just the domain", () => {
  assert.equal(siteLabel("https://padel-house.net/"), "padel-house.net");
  assert.equal(siteLabel("https://www.dubaiskin.co/shop?x=1"), "dubaiskin.co");
  assert.equal(siteLabel("https://harekar.coda-agency.net/en"), "harekar.coda-agency.net");
});

test("a link that isn't a URL is shown as it is", () => {
  assert.equal(siteLabel("not a url"), "not a url");
});

test("text on a brand color is dark on light colors and light on dark ones", () => {
  assert.equal(inkFor("#d9f99d"), "#03071e");
  assert.equal(inkFor("#ffffff"), "#03071e");
  assert.equal(inkFor("#065f46"), "#ffffff");
  assert.equal(inkFor("#1a1a1a"), "#ffffff");
});

test("the accent is the brighter brand color, so it shows on the dark stage", () => {
  assert.equal(brandAccent(["#d9f99d", "#065f46"]), "#d9f99d");
  assert.equal(brandAccent(["#1e3a5f", "#2563eb"]), "#2563eb");
});

test("logos point to their background-free copies", () => {
  assert.equal(clearLogo("/images/logos/z-padel.webp"), "/images/logos/clear/z-padel.png");
  assert.equal(clearLogo("/images/logos/lattafa.png"), "/images/logos/clear/lattafa.png");
});
