# Working in this repo

TCG Singles DB: single-card prices, price history and movers for every trading card game (owner, 2026-11-17:
"a new website dedicated just for TCG singles … every TCG game"). The card engine is MTG Compare's (`Specifxx/mtgcompare`,
`lib/cards.ts`) made game-agnostic. It is a copy, not a synced sister: change this repo on its own. Read `README.md`, then
`DECISIONS.md`. Game and brand facts live only in `src/site.config.ts`; engine code never names a game.

## Every game, Google rationed per game (owner, 2026-11-18)

Every game in `site.config.ts` is live (owner: "get all these singles in"); a game shows only once the import has cards for it
(`shownGames`, `lib/store.ts`). Magic, One Piece, Riftbound and Lorcana carry `index: false`: their pages are live for visitors
and noindex, and none of their cards is released to Google, because MTG Compare, OP Compare, Rift Compare and Lorcana Compare
serve those cards in search. Turn one on only with the owner, after that sister's indexing read (MTG Compare: about 9 Dec 2026).

## Google is rationed, not the catalogue

Every card has a live page; a card is indexable and in the sitemap only once the import released it (`ix`, `lib/cards.ts`):
US$1 and up, most valuable first, 1,000 per game on its first run, then `CARD_INDEX_GROWTH` (repository variable, default 250)
a day; `0` pauses it. Never put unreleased cards in a sitemap, never raise the numbers without the owner's go: two earlier card
sites put tens of thousands of URLs in front of Google and got the homepage indexed.

## URLs are frozen

`/<game>/<set>/<card>`. Set and card slugs are kept forever once given (`mergeSet`, the import's `slugByGroup`); a card that
leaves TCGplayer's list 308s to its set. No path change ships without a redirect map and a test. The host changed ONCE, by the owner (2026-12-01): the site
answers on tcgprices.app/singles (basePath `/singles`, proxied by tcgcompare) and every old tcgsinglesdb.com URL 301s to the same
path there (`tests/base-path.test.ts`). It never changes again.

## Data: files, never a database

`scripts/import.ts` (GitHub Actions only: the cloud container cannot reach tcgcsv.com) writes `data/cards/<game>/`,
`data/history/<game>/` and `data/meta.json`, and `card-prices.yml` commits them. Pages read them through `src/lib/store.ts`,
the one seam: if `data/` nears 150 MB (`tests/cost-rules.test.ts`) move the reads there, not in the pages. Never edit `data/`
by hand, never write anything private to it.

Prices are TCGplayer's market price only (recent sales, US$). Never invent a price, never show an ask as a price, never convert.
History starts the day this site first read a card; never backfill it from anywhere.

## Deploys are gated: never add `[deploy]` to a commit subject

One production build per 12 hours, production only (owner, 2026-11-02). Production builds only a commit whose SUBJECT carries
`[deploy]` (`scripts/vercel-ignore-build.sh`); the daily import's data commit on `main` carries it: one release a day. Code
rides the next one. `[urgent]` overrides the 12-hour gap only when the owner says so. Previews are off.

## Cost rules (`tests/cost-rules.test.ts`)

Pages are `force-dynamic` and cached by Vercel's CDN for a day (`next.config.js`), never ISR; no `generateStaticParams`; no page
reads a cookie or header; plain `<a>` and `<img>` (no prefetch, no image optimisation); no database; no accounts; no mail key.

## Store prices for singles (owner, 2026-11-18: "get all these singles and stores in")

`scripts/stores.ts`: `probe` (weekly, `stores-probe.yml`) finds the singles collections of the US Shopify stores in
`data/stores/candidates.json` (TCG Prices' US list minus its blocklist); `crawl` (in `card-prices.yml`, after the import) reads
them through `src/lib/stores/polite-http.ts` (robots.txt, honest User-Agent, one request a second per store, a 401/403/429 or
challenge stops the store, never worked around) and writes `data/offers/<game>/<set>.json`. A listing is a card ONLY by the
TCGplayer id it carries (photo, SKU, handle), exactly one; then Near Mint only, the printing named without doubt, 40-250% of
that printing's market price, cards of US$1+ only, in stock only (`src/lib/stores/match.ts`, `tests/stores.test.ts`). Rules
may only refuse; never match by title. A store too cheap to be true is left out whole. Rows are each store's own US$ price,
unpaid, below eBay and TCGplayer, never "the cheapest" claim in metadata or JSON-LD.

## Cash buylist prices (growth test #1, 2026-11-18)

`scripts/buylist.ts` (in `card-prices.yml`, never fatal): Card Kingdom's public price list (one request through `polite-http`)
matched to Magic cards ONLY by id, Card Kingdom's `scryfall_id` → Scryfall's bulk `tcgplayer_id` → our card (`lib/buylist.ts`,
`tests/buylist.test.ts`). Rules only refuse; never by title. Rows drop after 3 days without a read. Shown as the card page's
"Sell it" block and `/sell`; unpaid, nofollow links. DECISIONS.md, 2026-11-18.

## Money

TCGplayer first, eBay second, Amazon third (owner, 2027-01-02). "Check on eBay" (a tagged search, campaign 5339155912, customid prefix `tcgsdb`; no eBay price claimed: at most our labelled estimate, the cheapest printing's TCGplayer market price, owner 2026-11-29),
TCGplayer straight to the Impact deep link (owner, 2026-12-08: conversion for real people first; `/out/tcgplayer` stays for cached pages). This site has NO eBay keyset and must never be given one or pointed
at a sister's. No banner ads, no pop-ups, no interstitials.

## Names and art

Card and set names describe what is priced. Images are TCGplayer's own, hotlinked. Never use a publisher's logo, card art or
characters as decoration, and keep `SITE.disclaimer` in the footer, `/about` and `/terms`.

## The site watches itself

`ops-monitor.yml` runs `scripts/ops-monitor.ts` every six hours. A new scheduled job, external source or limit gets a check there.

## Three rows first, one button (owner, 2027-01-02)

"CAN WE MAKE THE BUTTON THE SAME - View Deal ... ALL OTHER VIEW DEALS SHOULD BE GREY - BUT THE EBAY AND TCG PLAYER AND AMAZON ONES ARE GREEN"; "EVEN IF THERE ISNT A
PRICE - THE TOP THREE ROWS SHOULD BE 1. TCGPLAYER, 2. EBAY, 3. AMAZON - AND IF THERE IS NO PRICE JUST MAKE THE BUTTON SAY "CHECK ON XXX"". Every price table opens with
those three rows, always. A price: "View deal". None: a tagged search with "Check on TCGplayer / eBay / Amazon" and no number. Those three buttons are green, every other
store's is grey (`lib/buy-button.ts`). Never an eBay or Amazon price here. `tests/three-rows.test.ts`.

## Checks

```
npm run typecheck
npm run lint
npm test
```

Record non-obvious decisions in `DECISIONS.md` (newest at the bottom).
