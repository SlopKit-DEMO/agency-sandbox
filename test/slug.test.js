import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slug.js";

test("lowercases and joins words with dashes", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("drops leading and trailing separators", () => {
  assert.equal(slugify("  --Agency sandbox!-- "), "agency-sandbox");
});

test("folds accented letters to ASCII", () => {
  assert.equal(slugify("Zażółć gęślą jaźń"), "zazolc-gesla-jazn");
});

test("maxLength cuts the slug at the last dash inside the limit", () => {
  assert.equal(slugify("Hello World Again", { maxLength: 12 }), "hello-world");
});

test("maxLength hard-cuts when no dash falls inside the limit", () => {
  assert.equal(slugify("Hello World", { maxLength: 5 }), "hello");
});

test("maxLength landing on a dash leaves no trailing dash", () => {
  assert.equal(slugify("Hello World", { maxLength: 6 }), "hello");
});

test("maxLength at or above the slug length returns the full slug", () => {
  assert.equal(slugify("Hello World", { maxLength: 11 }), "hello-world");
  assert.equal(slugify("Hello World", { maxLength: 100 }), "hello-world");
});

test("without maxLength the result is unchanged", () => {
  assert.equal(slugify("Hello World", {}), "hello-world");
  assert.equal(slugify("Hello World", { maxLength: undefined }), "hello-world");
});

test("maxLength applies to the finished ASCII slug, not the title", () => {
  // "Café, Crème" is 11 characters; its slug "cafe-creme" is 10.
  // Cutting the title first would leave "Café, Crèm" -> "cafe-crem".
  assert.equal(slugify("Café, Crème", { maxLength: 10 }), "cafe-creme");
  // "Zażółć, gęślą jaźń" is 18 characters; its slug "zazolc-gesla-jazn" is 17.
  // Cutting the title first would leave "Zażółć, gęślą j" -> "zazolc-gesla-j".
  assert.equal(
    slugify("Zażółć, gęślą jaźń", { maxLength: 15 }),
    "zazolc-gesla",
  );
});
