import { strict as assert } from "node:assert";
import { test } from "node:test";
import { pagesBasePath, portfolioPaths } from "./pages-config.mjs";

test("exports every portfolio page for static hosting", () => {
  assert.deepEqual(portfolioPaths, ["/", "/certifications", "/projects", "/skills"]);
});

test("supports a GitHub repository subpath", () => {
  assert.equal(pagesBasePath("/dylan-davies-portfolio"), "/dylan-davies-portfolio/");
});

test("supports account sites and custom domains at the root", () => {
  assert.equal(pagesBasePath(""), "/");
  assert.equal(pagesBasePath("/"), "/");
});