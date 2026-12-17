# Digital Information Defence

Tweetalige (NL/EN) site met openbare informatie over de oorlog van Rusland tegen Oekraïne: kaart, tijdlijn 2022–2026, laatste koppen, video's en podcasts. Elk feit heeft een bron en een controlelabel.

- Statische site: `index.html`, `css/`, `js/`. Geen build nodig.
- `tools/fetch-feeds.mjs` haalt elk uur nieuwskoppen op via RSS (GitHub Actions) en schrijft `js/feed.js`.
- Tests: `node --test tests/smoke.test.mjs tests/feed.test.mjs`
- Kaartgrenzen: Natural Earth (publiek domein).
