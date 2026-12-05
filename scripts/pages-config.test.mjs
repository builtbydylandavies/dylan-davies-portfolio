import { strict as assert } from "node:assert";
import { test } from "node:test";
import { pagesBasePath, portfolioPaths } from "./pages-config.mjs";
import { certifications, getCertificationSlug } from "../src/content/certifications.mjs";

test("exports every portfolio page for static hosting", () => {
  assert.deepEqual(portfolioPaths.slice(0, 4), ["/", "/certifications", "/projects", "/skills"]);
  assert.deepEqual(
    portfolioPaths.slice(4),
    certifications.map(
      (certification, index) => `/certificates/${getCertificationSlug(certification, index)}`,
    ),
  );
});

test("supports a GitHub repository subpath", () => {
  assert.equal(pagesBasePath("/dylan-davies-portfolio"), "/dylan-davies-portfolio/");
});

test("supports account sites and custom domains at the root", () => {
  assert.equal(pagesBasePath(""), "/");
  assert.equal(pagesBasePath("/"), "/");
});
