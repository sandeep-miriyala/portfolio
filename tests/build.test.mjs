// Checks the built site (run `npm run build` first, then `npm test`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const page = new URL("../.next/server/app/index.html", import.meta.url);
const built = existsSync(page);
const html = built ? readFileSync(page, "utf8") : "";

test("the home page was built", { skip: !built && "run npm run build first" }, () => {
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /Skip to content/);
});

test("the page shows the contact email and key sections", { skip: !built && "run npm run build first" }, () => {
  assert.match(html, /sandeepmiriyala03@gmail\.com/);
  for (const id of ["specialisms", "work", "writing", "skills", "faq", "book", "contact"]) assert.match(html, new RegExp(`id="${id}"`), `section #${id}`);
});

test("no phone numbers on the public site", { skip: !built && "run npm run build first" }, () => {
  assert.doesNotMatch(html, /\b[6-9]\d{4}[\s-]?\d{5}\b/);
});

test("the app can be installed: manifest with name and icons", () => {
  const m = JSON.parse(readFileSync(new URL("../public/manifest.json", import.meta.url), "utf8"));
  assert.ok(m.name && m.short_name && m.start_url && m.display === "standalone");
  for (const size of ["192x192", "512x512"]) assert.ok(m.icons.some((i) => i.sizes === size), `icon ${size}`);
});
