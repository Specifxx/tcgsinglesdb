# Decisions

## 2026-11-18: a separate site for singles, one game at a time

The owner asked for a new site just for TCG singles covering every game ("tcgsinglesdb", 17 Nov) and approved the plan
(`ops/tcgsinglesdb-plan-2026-11-18.html` in the project files).

- **Own domain, not a section of TCG Prices.** TCG Prices went live on 14 Nov 2026, so it has no authority to lend, and the
  sealed sites earned A$2,444 of the network's A$3,144 in the 30 days before: a bad indexing result must stay off them.
- **Why rationed.** Dex's full card catalogue fell to zero impressions by September 2026 (5,594 URLs still "crawled, not indexed"
  on 16 Nov); MTG Compare's 42,000 sitemap URLs got its homepage indexed (19 Oct). YGO Compare's cards did index: its Google clicks
  fell 88% when they were removed (6 Nov), but singles earned A$1.53 of its A$39.93 a week. So: every card is a page, Google sees
  1,000 per game first, then 250 a day, US$1 and up.
- **Order.** Pokémon (no singles anywhere in the network, and it keeps them off Dex during the dexcompare.io move), Yu-Gi-Oh!
  (proven demand, no home), the uncovered games, Magic only after MTG Compare's read on about 9 Dec, the sister-covered games last.
- **Stop rules.** Under 30% of released cards indexed three weeks after a game's launch: `CARD_INDEX_GROWTH=0`, no new game. A
  sealed sister's Google clicks down 15% week on week with no other cause: that game goes noindex. Under A$0.01 a visitor after
  eight weeks: keep, add nothing.
- **What a page has that TCGplayer's does not.** History from the first import (a point only when the value moves 2% and 5 cents;
  cards at US$1 and up), the week's movers (cards at US$5 and up), every game in one search, and a plain dated price sentence plus
  `Product` structured data without an `Offer` (we do not sell the card).
- **Prices per printing as TCGplayer names them** (`Record<subTypeName, cents>`), not MTG Compare's fixed normal/foil/etched:
  Pokémon has Holofoil, Reverse Holofoil and 1st Edition; Yu-Gi-Oh! has 1st Edition, Unlimited and Limited.
- **Data is read with fs and traced into the functions.** Simple and proven on MTG Compare (24 MB of cards). A test fails at
  150 MB; `lib/store.ts` is the one place to change then.
- **US only.** TCGplayer's price is one US-dollar figure; the eBay row is eBay.com. Regions are not built.
- **Not built yet:** the one footer link to `/our-sites` (needs `lib/family-network.ts`), a per-card JSON endpoint, share images.

## 2026-11-18: every game live at once, Google still rationed

The owner, on launch day: "we need to get all these singles and stores in." Every game TCG Prices lists (31, its TCGplayer
category ids) is live, instead of one game per three-week gate. What protects the site from a thin-content verdict is not the
catalogue but what Google is shown, and that stays rationed per game: 1,000 cards on a game's first run, then 250 a day, US$1
and up. The four games a sister site already serves in search (Magic, One Piece, Riftbound, Lorcana) are `index: false`:
visitors get every card, Google gets none of them, so two of our hosts never compete for one card. A game with no data yet has
no page, menu entry or sitemap file. The tripwire stays: under 30% of a game's released cards indexed three weeks after its
launch pauses that game's growth.

## 2026-11-18: Store prices for singles, by TCGplayer id only

Owner, 18 Nov: "we need to get all these singles and stores in". Card pages now list independent US stores that have the card
Near Mint and in stock, under the eBay and TCGplayer rows. Why this shape:

- **By id, never by title.** Stores on TCGplayer-linked point-of-sale systems put TCGplayer's product id in the photo file name
  or the SKU; that id is the card. A title-only match would put a reverse holo's price on a holo, so a listing without exactly
  one id is skipped. The printing must then be named without doubt, else skipped.
- **US stores, US$ only, for now.** The site's reference price is TCGplayer's US$ market price and the band (40-250%) compares
  like with like; prices are never converted. Other markets can follow with their own band once the US rows prove out.
- **Rotation, not a full read.** A big store lists tens of thousands of singles. Each run reads up to 60 pages a store from a
  saved cursor, least recently read stores first, within 110 minutes; a matched listing is shown for 4 days after its last read.
- **Candidates from TCG Prices.** `data/stores/candidates.json` is a one-time copy of TCG Prices' US store list (its blocklist
  and refused stores left out, `data/stores/blocklist.json` copied too). Refresh it by hand from that repo when it grows.


## 2026-11-18: A share button, counted like the sister sites' (owner)

Owner: a share feature on every site so links spread by word of mouth. Card and set pages carry `ShareButton` (the phone's share
sheet, else copy link) sharing the canonical path plus `utm_source=share&utm_medium=card|set`; each tap sends `share { medium }`
and `Trackers` sends `share_visit { medium }` once per session for a visit a shared link brings, the same events RiftCompare's
growth report reads for every site. robots.txt allows `/*utm_source=share` so X's and Reddit's preview fetchers can read a
shared link. The preview stays the card's own TCGplayer image: no image is drawn, so sharing costs nothing. No share-for-a-deal
offer here yet: this site has no deals page.

## 2026-11-18: a return-visit beacon, so retention has a number on every site

Owner, 2026-11-18: "we want new visitors and we want to retain those visitors". Vercel Web Analytics cannot tell a returning
visitor from a new one, and Google Analytics runs on only four of the sites (consent-gated on two). `lib/return-visit.ts` keeps one
small localStorage record (`rv`: first day, last day, visit days) and `components/ReturnBeacon.tsx` (root layout, renders nothing)
sends ONE `return_visit` event the first time a returning visitor opens the site on a new day. New visitors send nothing (Vercel's
visitor count is the denominator), so it costs at most one event per returning visitor per day. Properties are buckets only:
`k` = "<days since last visit>:<page type>", `age` = days since first visit, `n` = visit days, `via` (direct, search, email, share,
social, ai, other), plus the arm of each live 50/50 test (`rn`, `ln`, `share`, `cart`, `watch`) so every retention lever reads its
return rate on against off. No id, date or URL leaves the browser. The identical file is in every Compare repo; read weekly by the
retention thread. Rollback: remove `<ReturnBeacon />` from the layout.

## 2026-11-18: the return-visit beacon also carries the `since` arm

Retention lever 2 ("Since your last visit", on the sister sites) is a 50/50 test under `since-arm`; `ARM_KEYS` in
`lib/return-visit.ts` gains `since` so the file stays the same in every repo. Nothing changes on this site until it runs the lever.

## 2026-11-18 — "Who pays most?": Card Kingdom's cash buylist on Magic card pages (growth test #1)

Owner's go (18 Nov, growth ideas list, item 1): a seller-side comparison, starting with Card Kingdom. `scripts/buylist.ts` runs
in `card-prices.yml` after the store crawl and never stops the release. It reads Card Kingdom's public price list
(`api.cardkingdom.com/api/v2/pricelist`, one request through `polite-http`; that host's robots.txt allows every path, while
www.cardkingdom.com's disallows `/api/`, which we never ask) and Scryfall's bulk `default_cards` file, streamed
(`JsonArraySplitter`, about half a gigabyte, never held whole). A row reaches a card ONLY by id: Card Kingdom's `scryfall_id` →
Scryfall's `tcgplayer_id` → our card. Never by title. `matchCk` only refuses: not buying, no id, not our card, etched and other
special finishes (TCGplayer files them under another id), a card under US$1, or a cash price under 10% or over 125% of the
printing's TCGplayer market (a mismatch, not a bargain). Output: `data/buylist/magic/<set>.json`, `top.json` (the 200 best
offers, for `/sell`) and `meta.json`; after 3 days without a good read the rows are dropped, never shown stale. The card page
shows a "Sell it: who pays most?" block (cash, Near Mint, share of market, copies wanted, date); `/sell` lists the 100 best
offers. Links to the buyer are unpaid, `rel="nofollow"`. The ops monitor's "Card Kingdom buylist" check is red after 50 hours.
Read the result on 9 Dec (clicks on "Sell to", `/sell` visits). More buyers (Star City Games, ABU, TCGplayer's buylist) join
`BUYERS` only through a public list that carries an id we can map, never a title.

## 2026-11-18: Graded-card demand test (PSA 10 on eBay)

Every TCG in TCGplayer's Q3 2026 top 10 already has a site of ours; the open market is graded slabs (Collectr's
June 2026 report: 60% of tracked TCG sales value, PSA 85% of it). Before building a graded site, Pokémon card pages
carry one more row, "PSA 10 on eBay": a tagged eBay search (customid `tcgsdb-us-graded`), no API call, no price
claimed, `GRADED_TEST_GAMES` in `lib/affiliate.ts`. The click event carries `kind: graded`. Read on 2 Dec 2026:
EPN clicks and sales on `tcgsdb-us-graded` against `tcgsdb-us-card-ebay`. If it earns, propose the graded site
(domain is Bill's spend); if not, remove the row. Plan: `/mnt/project-files/strategy/new-market-ranking-2026-11-18.html`.

## 2026-11-18: Gundam and Cyberpunk singles noindex too (core update)

Gundam Compare and Cyberpunk Compare serve the same single cards in search, from the same TCGplayer prices, and both lost
most of their Google impressions in the November 2026 core update (Gundam about 327 a day to 2, Cyberpunk 287 to 28). A
second host of ours offering the same card pages is the network duplication the quality push is removing, so these two games
join the four `index: false` ones: every card stays live for visitors, none is released to Google or put in a sitemap. Turn one
back on only with the owner, and only if its sister drops its card pages.


## Who runs it and what it costs, on /about (2026-11-19)

Core-update quality pass (owner, 2026-11-19). The site has no banner ads and a four-link footer, so nothing moved. /about
now says who runs it (Bill and George), how AI tools are used, and what the sites cost (about A$790 a month, our books,
30 days to 15 Nov 2026).

## 2026-11-19: A phone ad strip, on the owner's word (owner)

The owner, 2026-11-19, of the sister sites' phone dock: "I want it for all the sites, so people have like an ad on their phone right
there … we can have eBay as a strip banner there." This site had no ad unit at all (CLAUDE.md, "Money": no banner ads), so the
owner's ask is the exception, and only this one unit: `components/PhoneStrip.tsx`, a slim bar at the foot of a phone screen (below
720px) with a tagged eBay search and a TCGplayer link (through `/out/tcgplayer`), both labelled Ad, rel sponsored, claiming no
price, under their own placements (`dock-ebay`, `dock-tcgplayer`). On a card page it searches that card; elsewhere the game in the
path. Browser only (nothing in the server HTML), never on the first screen, hidden near the card page's buy rows, the footer and
while typing, ✕ for the visit, moved on transform only (CLS 0), never Amazon, never a pop-up. `tests/phone-strip.test.ts` pins it.
CLAUDE.md's "No banner ads" line is the owner's to amend.

## 2026-11-19: Price history draws the cheapest US store listing against TCGplayer's market price

Owner: "I really really like opcompare's price history where you have the tcgplayer market price as well as the cheapest price
locally. Can we pls copy it across all our tcg websites?" The card page's chart (`components/PriceHistory.tsx`, maths in
`lib/history-chart.ts`, the same helpers as TCG Prices and the engine sites) now draws two lines in US$: the cheapest in-stock
store row of the card's headline printing (solid red) and TCGplayer's market price (dashed gold), with Now / Low / High, the
change, 7D / 30D / 90D / All tabs once the history is longer than them, and a hover, touch or arrow-key tooltip reading both.

- The red line is new data: `scripts/stores.ts crawl` folds each card's cheapest in-stock row of the HEADLINE printing (the one
  `cardValue` reads, so both lines price the same copy) into `data/history/_stores/<game>/<set>.json`, change-points as
  `data/history`, followed from the day a store first has the card, 0 on a day none has it (a gap, never a price)
  (`lib/store-history.ts`, `tests/store-history.test.ts`). It sits under `data/history/` so it is never bundled into a function
  and is read from the raw file like the TCGplayer history. It starts with the next crawl; until then the gold line draws alone.
- No new request to any store or API: the rows are the ones the store table already shows. Nothing reads the line to rank,
  badge or claim a cheapest.

## 2026-11-19: a per-game Google ramp, for Pokémon after the 8 Dec read

Owner, 19 Nov (boardroom plan, move N1): Pokémon singles may release to Google faster than 250 a day after the 8 Dec read, if
the cards released so far bring 150+ Google clicks a week. `Game.growth` overrides `CARD_INDEX_GROWTH` for one game; `0` in the
variable still pauses every game. Nothing is set yet: on 8 Dec, pass sets Pokémon's `growth` (proposed 1,000 a day, which
releases its 17,069 US$1+ cards in about two weeks); a miss keeps 250 and the 9 Dec 30%-indexed tripwire still applies.


## 2026-11-20: A Santa hat on the logo and lights under the header

**Owner, 2026-11-20:** "change the logo for all of our websites so that it's Christmas themed now. Put a Santa hat on top
of the logos … and add some decorations here and there, like some Christmas lights … and yeah, Santa Claus." The owner
asked for hats and lights by name, so they come back after the 2026-11-08 tone-down, kept to the header.

- The logo mark wears a Santa hat (class `xmas-cap` on its wrapper), a string of lights hangs under the sticky header
  (`xmas-garland`), and the home page's gift-guide line, where there is one, gets a small Santa. All of it is the
  `xmas-logo` block in `globals.css`, the same block on every Compare site (RiftCompare's DECISIONS has the history).
- CSS only: three inline SVG data URIs (~2.5 KB of stylesheet), no request, no script, no animation. Every piece is
  `position: absolute` and `pointer-events: none`: no layout shift, no tap caught, nothing in the server HTML changes
  but two class names, so titles, metadata and structured data are untouched. Favicons and share images are unchanged.
- Off switch: `CHRISTMAS_FESTIVE_LAYER` in the new `lib/season.ts`. This site has no boot script, so the layout sets
  `data-season` and `data-festive` from the UTC date (1 Nov to 26 Dec); with pages held a day by the CDN it ends by
  28 December at the latest. The hat sits on the "T" of the word logo, sized in em. Remove after New Year: delete the block and the two classes.

## 2026-11-20: Card pages v2: details, tracked highs and lows, rank in set, reprints, insights

Owner's brief (20 Nov): card pages should hold as much as a collector wants to know. The import now keeps TCGplayer's own
fields for each card (`extendedData` minus number and rarity: type, HP, attacks, text, artist…), as plain text, capped at 14
fields of 600 characters, in `data/details/<game>/<set>.json` (`detailsOfGroup`, `lib/cards.ts`). Like history it is NOT bundled
(next.config.js excludes it; `tests/cost-rules.test.ts`): the card page fetches the set's file from this public repo's raw copy at
the deployed commit (`rawFile` in `lib/store.ts`), so data/ stays well under the function limit. A failed group read keeps
yesterday's file. The page adds "at a glance" (tracked high and low once the price has moved, 7- and 30-day change once the
history reaches that far, rank in set and share of the set's value), plain-English insights (`lib/insights.ts`: each one a
number the page already shows; never a forecast or advice to buy or sell), a card details table and other printings of the same
name (exact name, from search.json). Highs and lows are "since we began reading the card": history is never backfilled.

## 2026-11-20: The card coverage guard (owner: every card on every site, promos and new sets included)

Owner, 2026-11-20: "every new set that comes in, we have all the cards on our websites", promos and special printings too,
for every game, kept true without him (he knows only Riftbound). `coverage.yml` runs `scripts/coverage.ts`:

- **Daily 23:47 UTC, the release watch**: every TCGplayer group published in the last 21 days or dated in the next 45 (TCGplayer's
  own release calendar), every group TCGplayer modified in the last 3 days (promo and event groups keep a years-old date and gain
  cards monthly), and any group we lack. **Mondays, the full audit**: every group of all 31 games.
- Compared with this site's cards and with the sister site of each game (OP Compare's snapshot, MTG Compare's card files,
  Lorcana / Gundam / Cyberpunk Compare's catalogues; Rift Compare has its own `coverage-audit.yml`), all public data.
- Independent lists, Mondays: Scryfall (Magic: every short or promo set card by card through Scryfall's TCGplayer ids),
  YGOPRODeck (every printed code), pokemontcg.io (set sizes, matched by code then name), Lorcast (Lorcana, by TCGplayer id,
  else by name) and OPTCG API (One Piece numbers and printings). These only report: a card TCGplayer does not sell has no
  price to show, so it is listed, never invented.
- A card counts as a gap only after two days missing (`data/coverage/state.json`): a card TCGplayer adds after a site's import
  is normal for a day. A gap opens or updates the issue "Card coverage gaps" and turns the ops monitor red.
- Cards Lorcana, Gundam and Cyberpunk Compare leave out under their US$1 floor (owner, 2026-11-07) are counted apart, not
  as gaps: every one of them has a page here.

First run (20 Nov): TCGplayer's catalogue is mirrored in full here (gaps only cards TCGplayer added after the 19 Nov import);
MTG Compare lacked 22 numbered "Emblem" cards (fixed, mtgcompare #242).

## 2026-11-20 — Card scanner: Rift reads the photo, we match it, the visitor picks look-alikes

**Decision (owner's brief: "I really like the card scanner in Rift Compare … is it good for this site?").** `/scan` (noindex,
app screen) brings Rift Compare's auto-detect camera here for Pokémon, Yu-Gi-Oh! and One Piece first.

- **No accounts, no key, no database here.** The browser sends the capture once to Rift's `POST /api/scan/read`
  (`SITE.scanReadUrl`, exact-origin CORS), which makes ONE Haiku 5.5 read (name, set code, number, 1st Edition and promo
  stamps) and returns only that. Rift holds the key and the caps: 5 free reads a visitor a day (salted IP hash; per visitor,
  not per account, because this site has none) and 500 a day for this site (about US$0.15). The photo is never stored.
- **The match is ours** (`lib/scan/match.ts`, pure, `/api/scan/match` over the committed card files): the printed number is
  the key, the name must agree. Printings that share number and name (One Piece parallels and reprints, Yu-Gi-Oh! rarities
  and reprints, Pokémon stamped promos, Shadowless) are never guessed: they come back as a pick list with pictures and the
  visitor taps one. A set code read off a modern Pokémon card settles a reprint. Non-English cards and name-only reads of a
  common name are refused. A perfect reading of every US$1+ card of the three games returns no wrong card as the match
  (`tests/scan.test.ts`).
- **A game goes live only after its eval passes** (`Game.scan`; TCGEmpire's `singles-scan-eval.yml` measures image coverage
  and accuracy on 150 cards a game in five phone-photo conditions): found (the match or in the pick list) at least 95% and a
  wrong card as THE match at most 1%. The verdict is copied to `scan-eval/verdict.json`; `tests/scan.test.ts` fails a game
  set to `scan` without a passing verdict.
- **My Collection** is browser-local (`lib/scan/collection.ts`): localStorage `sdb_collection_v1`, `{ v: 1, items: [{ id,
  game, set, s, printing, qty, addedAt, src }] }`, one item per (id, printing) with `printing` exactly a key of the card's
  prices ("Normal" when it has none), and an `sdb:collection` window event after each write. The /collection page reads it.
- DON!! cards and other cards with no printed number cannot be scanned; search finds them.

## 2026-11-22: Bot rules never untag a real person

The owner (22 Nov): "make sure that there are literally zero false negatives when you filter bots, and false positives are okay."
A buy link sent untagged to a real person is a lost sale; a bot sent tagged costs nothing we can see. `lib/bot-click.ts` had
untagged anything with no Accept-Language, no Sec-Fetch-Mode, or a Sec-Fetch-Site of "none" or "cross-site". Real people
send all of those: iOS before 16.4 and some in-app browsers send no Sec-Fetch-*, and a link opened from Discord, an email, a
pasted URL or a translate proxy is "none" or "cross-site". "yandex" and "baidu" also matched real browsers' UAs (YaBrowser
builds, baiduboxapp). Now `looksLikeBot` (the one thing that untags) is only an empty User-Agent or a self-named crawler or
script; the header checks moved to `suspectClick`, which at most leaves a click out of the server-side click log, never the tag.
The 10-14 Nov crawler with full browser headers will reach the networks tagged again: accepted by the owner's rule.

## 2026-11-24: The Sell desk: where each of a seller's cards nets the most

Owner's yes (19 Nov, after the tcghq.ai assessment, /mnt/project-files/strategy/tcghq-assessment-2026-11-19.html): not a clone of
seller-listing software, but the one question those tools don't answer: "where should I sell this card for the most?" `/sell/list`
(linked from `/sell`, in the sitemap) takes a pasted list or a CSV export (ManaBox, Collectr, TCGplayer's app, any sheet), up to
100 cards, and shows per card the TCGplayer market price of its printing, what it nets after TCGplayer's and eBay's published US
seller fees (`lib/sell.ts`, `FEES_READ`, sources linked on the page), Card Kingdom's cash offer where we have one, and the best
route; a spreadsheet out.

- **Nothing stored, no calls.** `/api/sell/price` reads only the committed card and buylist files and answers `no-store`. No eBay
  call, no model call, no account. Analytics get counts and buckets only (`sell_list`, `sell_export`, `seller_pro`), never text.
- **A wrong card is worse than a question.** A line settles on a card only when the search finds exactly one, or exactly one
  candidate carries the printed number it gives ("2/102" and "002/102" read alike); otherwise the seller picks from up to six,
  and an unpicked line stays out of the totals. A CSV id is read only from a column that says PRODUCT id (TCGplayer's seller
  export's "TCGplayer Id" is a SKU) and only when the card's name agrees.
- **No marketplace upload file.** TCGplayer's inventory upload keys on its SKU ids, which we do not hold, and eBay's listing
  templates need condition and category fields per card: an export that half-works would cost a seller more than a plain sheet.
- **Seller Pro is a fake door.** "I'd use Seller Pro" (US$7.99 a month, unlimited and saved lists, a weekly email) only counts
  interest; nothing is charged or promised. Read 10 Dec: 150+ `sell_list` AND 30+ `seller_pro` events build it; fewer, the free
  page stays as it is.

## 2026-11-26: The header's string of Christmas lights is removed (owner)

Owner, 2026-11-26: "I don't really like the Christmas lights on the very top." The string of lights hanging under the header
(2026-11-20) is removed on every Compare site: the `.xmas-garland::after` rule is gone from the `xmas-logo` block in `globals.css`
and the class is off the header. The Santa hat on the logo stays, and nothing else of the Christmas layer changes.

## 2026-11-26: An open card API for our own collection apps

Owner, 2026-11-26: a collection app "better than Collectr", on the web, nothing to install. TCG Prices (sealed only) now lets a
member keep single cards in My collection, and it values them from here: `/api/open/search`, `/api/open/sets/<game>`,
`/api/open/set/<game>/<set>` and `/api/open/history/<game>/<set>?ids=` (lib/open-api.ts). Public card data only (what every
card page already shows: TCGplayer market price per printing, the catalogue's own names and numbers), GET only, CORS-open,
`noindex`, CDN-cached a day like the pages, nothing stored and no request header read (tests/open-api.test.ts). One copy of
the catalogue serves every sister site, with no card file on theirs. History answers only the asked ids (at most 200, sorted,
so one collection is one cache key). A sister page names this site as the source in words; it never links here from every
row (the one-footer-link rule).

## 2026-11-26: Graded card values: the engine first, sold data next

The owner buys PSA 10 slabs and wants a price people can trust, with eBay sold prices weighted most. eBay's sold
data (Marketplace Insights) is Limited Release and our keys cannot reach it; scraping eBay's sold pages breaks its
terms; the free graded APIs either forbid redistribution (PokeInvest) or license public use only on a paid plan
(PokemonPriceTracker Business, US$99 a month). The owner chose to ask eBay for access first and pay only if refused.

So `src/lib/graded-price.ts` lands now, pure and tested, with no page and no data: recent sales at the exact
grader and grade lead (90 days, half weight after 30, accepted Best Offers half), outliers dropped by MAD on log
price and listed, the cheapest three live asks less 10% as a weak signal and the cheapest ask as a ceiling, a
PSA 10 ÷ raw multiple only when measured from 3+ similar cards' sales, population as context that never moves the
number. No signal → `null`, never a guess. The page, the collection values and any Reddit post wait for sold data.

## 2026-11-27: Crawlers are not walked down the noindex long tail

From 17 to 23 Nov the site went from no requests to about 200k a day, mostly crawlers, and Vercel's included CDN
requests ran out on 22 Nov (each extra million is billed until the cycle resets). The card route had 32k requests in
12 hours at 0.1% cached, and `/out/tcgplayer` 7.7k. What was already in place: card pages carry a one-day CDN header,
robots.txt disallows `/out/`, and every paid link is `sponsored nofollow`. A day-long cache cannot help here: about
330k card pages, each fetched once by a crawler between two releases (a release empties the CDN), is a miss every time.

The fix is fewer crawler fetches, not a longer cache. About 90% of cards are noindex (not released to Google yet), but
set lists, the card page's previous/next pager, "Other printings" and the set's other cards linked them all as plain
links, so a crawler could walk every card in a set one by one. Those links now carry `rel="nofollow"` when the target
card is noindex (`cardLinkRel` in `lib/cards.ts`); links to released cards stay followed, and the sitemap is unchanged.
People see and use every link as before. Nothing is blocked or rate-limited (the owner's rule: zero false negatives on
humans; only self-declared crawlers are ever refused), and no affiliate tag changes.

## 2026-11-29: a labelled estimate on the singles eBay row

The owner asked for a number on every price row that had none. The singles page's eBay row was a search with no price; it
now shows OUR estimate, the TCGplayer market price of the card's CHEAPEST priced printing (the eBay search names no printing),
as "≈ $X ungraded (Normal) · Estimate, not eBay's price". The graded PSA 10 row stays without a figure on purpose.
No market price: the old "Search listings" text. It is never eBay's price, never a sort, best price, deal, JSON-LD or data.
Amazon rows never carry a number that is not Amazon's own API price (owner's decision card, 2026-11-29; Associates policy 2(b)).
The graded demand test (2026-11-18, read 2 Dec) compares clicks on `card-ebay`: split that read before and after 29 Nov.

## 2026-12-01: The site moves onto tcgprices.app/singles

Owner, 2026-12-01: "let's merge TCG singles DB and TCG prices.app … we pretty much want the entire TCG Singles DB site to get
put onto tcgprices.app" (the bottom bar and the scanner included). This repository keeps its data, import, crawl and cache; the
app now answers under the basePath `/singles` and tcgprices.app proxies every `/singles` path to it (tcgcompare
`next.config.js`). `SITE.url` is `https://tcgprices.app/singles` (no longer read from an env var, so a stale value cannot split
the canonicals), `SITE.name` is TCG Prices, and the logo and a "Sealed" link lead to tcgprices.app's home.

- Every old URL, on any host, that is not under `/singles` 301s to the same path on tcgprices.app/singles: tcgsinglesdb.com/
  pokemon/base-set/charizard → tcgprices.app/singles/pokemon/base-set/charizard. URLs, slugs and the per-game index ramp are
  unchanged; only the host and prefix moved (`tests/base-path.test.ts`).
- Next adds the basePath to assets, route handlers and redirects, not to a plain `<a href>`, `<img src>` or `fetch`, which this
  site uses everywhere: those go through `bp()` (`lib/base.ts`), and the test fails on a bare root-relative path. `/` (TCG Prices'
  home) and `/collection` (its collection app) are the two deliberate exceptions.
- tcgprices.app's proxy shipped first, so a redirected visitor never lands on a missing page.

## 2026-12-02: Card page lists stores before eBay and TCGplayer (mobile test, BUG-02)

DexCompare's phone test read marketplace rows above the cheapest store as a paid-for ranking, and the owner moved the family's marketplaces below the stores. The card page's rows now start with the stores (each "in stock, checked <date>"), then "Check on eBay", graded, and TCGplayer, still labelled and tagged as before. No URL, title or data changes.

## 2026-12-05: the singles eBay estimate sits just under the cheapest printing

Bill: the estimated eBay price is too high; make it just under the current lowest price. The labelled ungraded estimate on the eBay row is now 2.5% under the cheapest priced printing's TCGplayer market price, rounded down to the cent, and never at or above it. It replaces the 2026-11-29 figure. Still labelled "Estimate, not eBay's price"; the graded row stays without a figure.

## 2026-12-05: Paid rows blend in as ordinary price rows

2026-12-05, owner (Bill): paid rows blend in as ordinary price rows at the top; only the Best price tag and a small Ad tag remain; no coloured or larger pinned rows.

The eBay row on a card page wears the store rows' plain button (no filled, glowing primary button). The eBay and TCGplayer rows stay first, above the store rows.

## 2026-12-08: 8 Dec Pokémon read FAILED; 9 Dec tripwire holds every game's Google release to 15 Jan 2027

The 8 Dec read (Bill's 19 Nov yes: Pokémon to 1,000 a day if its released cards reach 150+ Google clicks a week) read Search
Console for 30 Nov-6 Dec: 0 clicks on Pokémon singles pages on either host (tcgprices.app/singles, where the site moved on 26 Nov,
and tcgsinglesdb.com, 0 clicks and 14 impressions on its home page only). Verdict FAIL: Pokémon stays on the ordinary ramp.
The 9 Dec tripwire (pause any game with under 30% of its released cards indexed) trips for every game: Google indexed 237 of
~39k known pages on 29 Nov while about 71k cards are released, and tcgprices.app as a whole had 12 impressions that week. The
repository variable cannot be set from an agent session, so the hold is in code: `INDEX_HOLD_UNTIL` (lib/cards.ts) stops new
releases for any game that already has released cards; released cards stay released and pages stay live. It ends on the same day
as MTG Compare's hold, after the December core update settles. Then re-read indexing per game before releasing more.

## 2026-12-08: TCGplayer links go straight to Impact again (owner: conversion for real people first)

Owner (2026-12-08): "focus on increasing conversion for real human traffic", "lets not worry about bots for now". Every TCGplayer
link on a page now points at the Impact deep link itself (`partner.tcgplayer.com/c/...?u=<tcgplayer url>&sharedid=<sub id>`), the
same tag and shared id as before, instead of our own `/out/tcgplayer` first. A buyer now makes one redirect fewer (two before:
our function, then Impact). `/out/tcgplayer` stays deployed, unchanged, for links already on cached pages and shared posts.

Why the hop went: it was not stopping the flood. Impact counted 45,000 to 88,000 TCGplayer clicks a day from 1 to 7 December
(about 100 to 2,500 a day before 25 November) while our route was in place, because the bot rules untag only a declared crawler
or a script's TLS (2026-11-22, "Bot rules never untag a real person"). So the hop cost every person a redirect and bought little.
It was not the cause of the earnings drop either: Impact orders held at 7.5 a day on 1-6 December against 7.6 a day on 15-24
November (with the hop) and 4.8 a day on 1-14 November (without it); the drop is the end of TCGplayer's Black Friday sale
(25-30 November: 75 orders, US$23,600 of sales).

Risk accepted by the owner: declared crawlers that follow links now reach Impact as our clicks. If Impact or TCGplayer raise
click quality, put the hop back (one line in `affiliate.ts`) and add a Vercel Firewall rate limit on `/out/*`.

## 2026-12-08 — TCG Singles DB shut down; this repository is the singles data feed only

**Owner:** "can we kill tcgsinglesdb entirely - like pause the project and give the domain to tcgprices? Do it immediately as it
is costing us money." This project was the top line of the Vercel bill on 5-6 Dec (US$2.92 and US$3.37 a day), almost all crawlers
on ~330k card pages proxied through tcgprices.app/singles.

- The last routes this app served (the scanner, the sell desk, the open card API, the TCGplayer redirect, the singles sitemaps)
  moved into tcgprices (Specifxx/tcgcompare, `src/app/singles`), and tcgprices proxies nothing here any more.
- The `tcgsinglesdb` Vercel project is **paused**, not deleted. The tcgsinglesdb.com domain stays registered and is attached to
  the tcgprices project, which 301s every old URL to the same path under tcgprices.app/singles and still answers the open card
  API at tcgsinglesdb.com/api/open.
- What still runs here: the daily import (`card-prices.yml`), the store crawl and the ops monitor. The data commit carries no
  `[deploy]` marker; tcgprices copies `data/` at each of its own builds (`scripts/fetch-singles.sh` there).
- The app code under `src/app` is no longer deployed anywhere; change the singles pages in tcgcompare. Unpausing is one click in
  Vercel if the owner ever wants it back.

## 2026-12-08: IndexNow pings are signed with TCG Prices' key

Review of the shutdown (Fable, same day). This app's `/indexnow-key.txt` went with its Vercel project: tcgprices.app/singles/indexnow-key.txt
is a 404, so the daily ping (`scripts/indexnow.ts`, key location under `SITE.url`) could no longer be verified. The URLs are on
tcgprices.app, so the ping now carries TCG Prices' own public key and its root key file (`INDEXNOW_HOST_KEY`,
`INDEXNOW_KEY_LOCATION` in `src/lib/indexnow.ts`; the key is in Specifxx/tcgcompare `src/lib/indexnow-key.ts`). If that key
ever changes there, change it here too.

## 2026-12-14 — Scanner: a name-only read shows 36 pictures

Christmas week is when "pokemon card scanner" searches peak (Google Trends US, 2.5x year on year), and Pokémon is the one big
game whose scanner is still off: the 25 Nov eval found 90.0% (bar 95%), wrong 0%. Replaying that eval's stored readings
through the matcher showed 9 in 10 misses were reads with a name and no legible number ("far and small" photos), where the
right card was at place 13 to 36 among its name's printings and the pick list stopped at 12. Two changes, both refuse nothing
new and never turn a pick into a match: a name-only read offers up to `MAX_NAME_PICK` (36) pictures, and a promo code the
model filed as the set code with no number ("SL9", "SM84") is tried as the number. The pick screen adds "or scan closer so
the card number is in view" on a name-only pick. Replay on the stored readings: Pokémon 89.7% → 97.3%, One Piece 97.4% →
97.8%, Yu-Gi-Oh! 95.7% → 98.5%, wrong 0% on all three. Pokémon stays `scan: false` until the real eval re-runs and passes.
Real eval re-run the same day (TCGEmpire claude/project-thread-0oe73e, fresh sample): Yu-Gi-Oh! PASSES (found 97.3%, wrong
0.14%) and is switched on (`scan: true`); One Piece still passes (96.0%, wrong 0%); Pokémon still fails (found 93.0%, wrong
1.2%; US$1+ cards alone 98.5% / 0.6%, look-alike printings 84.9%), so it stays off. `scan-eval/verdict.json` is this run's.
## 2026-12-14: 30th Celebration goes to the front of Pokémon's release queue

The owner said yes (14 Dec) to the untapped-demand research: Christmas-week Google searches for Pokémon card values roughly
double, and ME: 30th Celebration is the set people are buying now (12 of its 161 cards released to Google). A game may name
TCGplayer group ids in `prioritySets` (`site.config.ts`); `releaseForIndexing` puts those cards first in the queue. Nothing else
changes: the US$1 gate, the day's allowance and the 9 Dec hold (`INDEX_HOLD_UNTIL`, 15 Jan 2027) still apply, so no card is released
during the hold or the December core update; on the first day releases resume, these go first. The set page itself (served by
TCG Prices) got the chase cards and the cheapest box/ETB/bundle the same day (tcgcompare). Remove the entry once its cards are out.

## 2026-12-17 — A Fetch TCG row on card pages for Australian and New Zealand visitors (owner: Fetch in more places)

Fetch TCG's referral programme pays (code BCOMPARE: 50% of Fetch's fees on each new customer for 6 months; A$30.87 from 24
referrals by 16 Dec), and the owner asked for Fetch on more sites without work for him. This site has no Fetch feed key, so the
row claims no price: it is a search of Fetch's own catalogue for the card's name in that game
(`fetchtcg.com/marketplace/games/<id>?q=<name>&invitedBy=BCOMPARE`, `fetchSearchUrl`). `Game.fetchTcg` holds Fetch's id for each
game Fetch lists (Fetch's game menu, read 17 Dec 2026); a game without one gets no row. The card page is one page for everyone,
so `FetchSearchRow` is drawn only by a browser in an Australian or New Zealand time zone, under TCGplayer, labelled Ad. Clicks are
buy_click network `fetchtcg`.

## 2026-12-18: Single cards for the browser extension, in 512 buckets (/api/open/cards/<bucket>)

Owner (18 Dec): the TCG Prices extension "should track anything tcg related, cards included". Its daily price file is sealed
only and every game's cards would be over 100 MB. Asking for one card by id would tell our server which TCGplayer card each
visitor opens (browsing activity, which the extension promises never leaves the browser), so the extension asks for the BUCKET
the id falls in (id % 512): every priced card sharing that remainder, about 650 cards from every game, ~170 KB (~35 KB
gzipped), and finds its card by exact id inside it. Never by title. Each item is the extension's item shape
(`lib/extension-card.ts`): TCGplayer's market price of the card's cheapest priced printing, and the in-stock US store rows of
that same printing from data/offers (the card page's rows), cheapest first, one per store, linked straight to the store
(unpaid). An open route like the others: GET only, CORS-open, CDN a day. The bucket index is built once per instance from the
games' search files.

## 2026-12-22: The card coverage guard no longer checks Lorcana, Gundam and Cyberpunk Compare for cards

Those three sites went sealed only on 18 Dec (owner), so the 21 Dec audit counted 2,792 of their cards as missing and would have
opened the gaps issue and turned the ops monitor red the next day. `scripts/coverage.ts` compares cards only with sites that have
card pages (OP Compare, MTG Compare); the US$1 floor code served only those three and is gone; `state.json` forgets sites no longer
checked. Their sealed products are still checked daily by `scripts/sealed-coverage.ts`, and their games' cards here on this site.
If one brings cards back, add it to `SISTER_OF` again.

## 2026-12-23: Boxing Day sales take over from Christmas Eve

The owner, 23 Dec: "We need to start re theming the site for boxing day", "I don't think any of the Christmas theme is going to
convert to any money as none will be buying at this time", "We want to leverage as much boxing day promotions as possible".

- **The sale calendar (`lib/offer-calendar.ts`, the same file on every site):** `boxingDay` now runs 24 to 26 December in the
  visitor's own time (Amazon AU and many AU and UK shops open their Boxing Day sale on Christmas Eve), labelled "Boxing Day
  sales"; 27 to 31 December is "Boxing Week" (`afterChristmas`). The bar under the header (`OFFER_BAR_PHASES`) now shows on
  Boxing Day, through Boxing Week and in the January sales' first week (`newYear`, 1 to 7 January), still without the paid button.
  On a site with a Boxing Day page the bar links it on Boxing Day too (`hrefs.boxingDay`).
- **The Christmas look ends on 23 December** (`lib/season.ts`): the hat, the red and green line and the gift card go on Christmas
  Eve, three days early. No palette, snow or new decoration replaces them: the winter look test (wt1, 21 Dec) lost buy clicks.
- Copy says only what is true: Boxing Day sales, our own prices today, TCGplayer's standing offer. No invented discount.
- Undo: `if (d >= 24 && d <= 26)` back to `d === 26`, `OFFER_BAR_PHASES` back to the three sale days, the Christmas window back to
  26 December. Pinned by `tests/offer-calendar.test.ts` and the season tests.

## 2026-12-28: The hold on new card pages for Google moves from 15 January to 1 March 2027

The owner picked this from the daily ideas ("All"). The hold of 8 December ended by itself on 15 January; from then on the daily import would have
released 250 more cards a day per game to Google again.

- **Why not yet:** Google has left this site out since 26 November and none of the network's dropped sites has stayed back. Our own audit
  (27 December) says not to add pages while that lasts, and its next reads are on 10 and 24 January.
- **What changes:** `INDEX_HOLD_UNTIL` only. Cards already released stay released; every card page stays live for visitors and other engines.
- **Before 1 March:** read how many released cards Google holds. Extend the hold if it is still a small share.

## 2027-01-02: TCGplayer, eBay and Amazon always open the price rows; one "View deal" button

Bill, 2 January 2027: "EVEN IF THERE ISNT A PRICE - THE TOP THREE ROWS SHOULD BE 1. TCGPLAYER, 2. EBAY, 3. AMAZON - AND IF THERE IS NO PRICE JUST MAKE THE BUTTON SAY
"CHECK ON XXX"", "ALL OTHER VIEW DEALS SHOULD BE GREY - BUT THE EBAY AND TCG PLAYER AND AMAZON ONES ARE GREEN", on all our sites.

- The three rows are always drawn, in that order, each a tagged link; with no price the button says where it goes and no number is shown.
- TCGplayer moved above eBay, also in the phone strip. The click counter now sees the direct TCGplayer links (it only knew the old hop, so those clicks went uncounted) and Amazon.
- Amazon is a tagged search with no price of its own, and the footer now carries Amazon's own disclosure line, which its terms ask for.
- One button, two colours, same words: `lib/buy-button.ts`, pinned by `tests/three-rows.test.ts`.
