// Smoke tests: run with `node --test tests/smoke.test.mjs`
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(join(root, "index.html"), "utf8");
const app = await readFile(join(root, "js/app.js"), "utf8");
const ctx = { window: {} };
vm.runInNewContext(await readFile(join(root, "js/data.js"), "utf8"), ctx);
vm.runInNewContext(await readFile(join(root, "js/history.js"), "utf8"), ctx);
const EVENTS = ctx.window.EVENTS, MAP = ctx.window.MAP;

test("page is Dutch by default, UTF-8, with the four sections", () => {
  assert.match(html, /<html lang="nl">/);
  assert.match(html, /<meta charset="utf-8">/);
  for (const id of ["kaart", "cijfers", "tijdlijn", "bronnen"]) assert.match(html, new RegExp(`id="${id}"`));
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
});

test("every translatable key exists in both languages", () => {
  const src = app.slice(app.indexOf("const T = "), app.indexOf("\nconst STATUS"));
  const T = vm.runInNewContext(src.replace("const T = ", "(") .replace(/;\s*$/, ")"));
  const keys = new Set([...html.matchAll(/data-t="([^"]+)"/g)].map((m) => m[1]));
  for (const k of keys) {
    assert.equal(typeof T.nl[k], "string", `nl missing ${k}`);
    assert.equal(typeof T.en[k], "string", `en missing ${k}`);
  }
  assert.deepEqual(Object.keys(T.nl).sort(), Object.keys(T.en).sort());
});

test("every event has date, both languages, a link source and a known status", () => {
  assert.ok(EVENTS.length >= 30);
  for (const e of EVENTS) {
    assert.match(e.date, /^20(2[2-6])-\d\d-\d\d$/);
    assert.ok(e.nl && e.en, e.date);
    assert.match(e.src, /^https:\/\//);
    assert.ok(["single-news", "multi", "isw-only", "partly-checked", "one-side-estimate", "reference"].includes(e.status), e.status);
    if (e.lat != null) assert.ok(e.place_nl && e.place_en);
  }
});

test("map sites are cited only: no iframe, no script, image or data from them", async () => {
  const data = await readFile(join(root, "js/data.js"), "utf8");
  assert.doesNotMatch(html, /<iframe/i);
  assert.doesNotMatch(html, /<(img|script)[^>]+(deepstatemap|liveuamap)/i);
  assert.doesNotMatch(data, /deepstatemap|liveuamap/i);
  assert.ok(MAP.paths.UKR.length > 1000);
});

test("external links open safely", () => {
  const ext = html.match(/<a [^>]*href="https?:[^"]*"[^>]*>/g) || [];
  assert.ok(ext.length >= 6);
  for (const a of ext) assert.match(a, /rel="noopener"/);
});
