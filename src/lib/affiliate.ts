// Paid links. eBay: one EPN campaign for every Compare Empire site (5339155912), told apart by the customid prefix (SITE.tag).
// TCGplayer: the Impact deep link, straight from the page (2026-12-08; /out/tcgplayer stays only for cached pages).
// No eBay API anywhere on this site: the eBay row is a tagged search and claims no price.
import { SITE } from "../site.config";

export const EBAY_CAMPAIGN_ID = "5339155912";
export const TCGPLAYER_IMPACT_LINK = process.env.NEXT_PUBLIC_TCGPLAYER_IMPACT_LINK || "https://partner.tcgplayer.com/c/7385758/1780961/21018";
export const OUT_TCGPLAYER_PATH = "/singles/out/tcgplayer"; // the basePath (lib/base.ts): a plain <a href>, so it carries it
export const REL_SPONSORED = "sponsored nofollow noopener";
export const AFFILIATE_NOTE = "Paid links: we may earn a commission when you buy through TCGplayer, eBay or Amazon. As an Amazon Associate we earn from qualifying purchases. It never changes a price shown here.";

export type Placement = "card-ebay" | "card-tcgplayer" | "tile-ebay" | "set-ebay" | "graded" | "dock-ebay" | "dock-tcgplayer";

/** Graded-card demand test (18 Nov 2026, read 2 Dec): a tagged "PSA 10" search on Pokémon card pages only. No API call, no price claimed. */
export const GRADED_TEST_GAMES = new Set(["pokemon"]);
export const subId = (placement: Placement) => `${SITE.tag}-us-${placement}`;

/** A tagged eBay.com Buy It Now search for one card: "<game> <name> <set> <number>". */
export function ebayCardSearchUrl(query: string, placement: Placement): string {
  const u = new URL("https://www.ebay.com/sch/i.html");
  u.searchParams.set("_nkw", query.replace(/[^\p{L}\p{N}\s/'&-]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 120));
  u.searchParams.set("LH_BIN", "1");
  u.searchParams.set("mkevt", "1");
  u.searchParams.set("mkcid", "1");
  u.searchParams.set("mkrid", "711-53200-19255-0");
  u.searchParams.set("siteid", "0");
  u.searchParams.set("campid", EBAY_CAMPAIGN_ID);
  u.searchParams.set("toolid", "10001");
  u.searchParams.set("customid", subId(placement));
  return u.toString();
}

/** A tcgplayer.com page through the Impact deep link, straight (owner, 2026-12-08: conversion for real people first; the old
 *  hop through /singles/out/tcgplayer, which stays for cached pages, cost every buyer a redirect). */
export function tcgplayerOutUrl(tcgplayerUrl: string, placement: Placement): string {
  return impactUrl(tcgplayerUrl, subId(placement));
}
export function impactUrl(plainTcgplayerUrl: string, sharedId: string): string {
  return `${TCGPLAYER_IMPACT_LINK}?u=${encodeURIComponent(plainTcgplayerUrl)}&sharedid=${encodeURIComponent(sharedId)}`;
}

/** A store's own product page (unpaid): the listing path the crawl kept, tagged so the store sees where the visit came from. */
export function storeProductUrl(base: string, productPath: string): string {
  const u = new URL(`${base.replace(/\/+$/, "")}/products/${productPath}`);
  u.searchParams.set("utm_source", "tcgprices.app");
  return u.toString();
}

// Fetch TCG's referral programme (owner, 2026-12-14; Dhanish Semar's written terms): one code for every site of ours, BCOMPARE, on
// the end of any Fetch page. 50% of Fetch's fees on each new customer who signs up through it, for 6 months. Fetch sells in
// Australia and New Zealand only, so the card page's Fetch row is drawn for visitors there alone (components/FetchSearchRow.tsx).
// No price is claimed: it is a search of Fetch's own catalogue for the card's name in that game (owner, 2026-12-17).
export const FETCH_INVITE_CODE = "BCOMPARE";

/** Fetch TCG's catalogue of one game, searched for a card name, with our referral code and this site's tag. */
export function fetchSearchUrl(fetchGameId: string, cardName: string, gameSlug: string): string {
  const u = new URL(`https://www.fetchtcg.com/marketplace/games/${encodeURIComponent(fetchGameId)}`);
  u.searchParams.set("q", cardName);
  u.searchParams.set("invitedBy", FETCH_INVITE_CODE);
  u.searchParams.set("utm_source", "tcgprices.app");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", `${SITE.tag}-${gameSlug}-card-fetch`.toLowerCase().replace(/[^a-z0-9_-]+/g, "-"));
  return u.toString();
}

/** Amazon (owner, 2027-01-02: TCGplayer, eBay and Amazon open every price table, with or without a price): a tagged amazon.com search, never a price. */
export const AMAZON_US_TAG = "riftcompare-20";
export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_US_TAG}`;
}
