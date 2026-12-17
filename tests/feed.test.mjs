import { test } from "node:test";
import assert from "node:assert/strict";
import { parse } from "../tools/fetch-feeds.mjs";
const feed = { name: "Test", country: "NL" };
test("keeps only Ukraine/Russia headlines with https links", () => {
  const xml = `<rss><channel>
  <item><title><![CDATA[Nieuwe aanval op Kyiv]]></title><link>https://example.org/a</link><pubDate>Thu, 17 Dec 2026 09:00:00 GMT</pubDate></item>
  <item><title>Weerbericht voor morgen</title><link>https://example.org/b</link></item>
  <item><title>Poetin &amp; Trump bellen</title><link>http://example.org/c</link></item>
  <item><title>Russland meldet Drohnen</title><link>https://example.org/d</link></item>
  </channel></rss>`;
  const items = parse(xml, feed);
  assert.deepEqual(items.map((i) => i.url), ["https://example.org/a", "https://example.org/d"]);
  assert.equal(items[0].time, "2026-12-17T09:00:00.000Z");
});
test("reads Atom entries", () => {
  const xml = `<feed><entry><title>Oekraïne krijgt steun</title><link href="https://example.org/e"/><updated>2026-12-17T08:00:00Z</updated></entry></feed>`;
  assert.equal(parse(xml, feed)[0].url, "https://example.org/e");
});
