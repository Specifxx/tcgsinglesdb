import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fetchSearchUrl } from "../src/lib/affiliate";
import { GAMES } from "../src/site.config";

test("the Fetch row searches Fetch's own catalogue of the game, with our referral code and tag", () => {
  const u = new URL(fetchSearchUrl("mtg", "Jhoira, Weatherlight Captain", "magic"));
  assert.equal(u.origin + u.pathname, "https://www.fetchtcg.com/marketplace/games/mtg");
  assert.equal(u.searchParams.get("q"), "Jhoira, Weatherlight Captain");
  assert.equal(u.searchParams.get("invitedBy"), "BCOMPARE");
  assert.equal(u.searchParams.get("utm_source"), "tcgprices.app");
  assert.match(u.searchParams.get("utm_campaign") ?? "", /-magic-card-fetch$/);
});

test("only games Fetch lists carry a Fetch id; ids are plain slugs", () => {
  const withId = GAMES.filter((g) => g.fetchTcg);
  assert.ok(withId.length >= 10);
  for (const g of withId) assert.match(g.fetchTcg!, /^[a-z]+$/, g.slug);
});

test("the row is AU/NZ only, drawn in the browser, labelled Ad, claims no price, and its clicks count as fetchtcg", () => {
  const row = fs.readFileSync("src/components/FetchSearchRow.tsx", "utf8");
  assert.match(row, /^"use client";/);
  assert.match(row, /\^Australia\\\//);
  assert.match(row, /Pacific\\\/\(Auckland\|Chatham\)/);
  assert.match(row, />Ad</);
  assert.doesNotMatch(row, /\$\{|cheapest|Best price/i);
  const page = fs.readFileSync("src/app/[game]/[set]/[card]/page.tsx", "utf8");
  assert.ok(page.indexOf("<FetchSearchRow") > page.indexOf("View on TCGplayer"), "under TCGplayer");
  assert.match(fs.readFileSync("src/components/Trackers.tsx", "utf8"), /"fetchtcg"/);
});
