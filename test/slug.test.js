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
