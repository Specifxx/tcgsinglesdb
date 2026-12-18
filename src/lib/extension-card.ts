// One single card in the shape TCG Prices' browser extension draws (tcgcompare extension/, its ExtensionItem), asked by the
// card's TCGplayer product id when a visitor opens that card's TCGplayer page (owner, 2026-12-18: the extension "should track
// anything tcg related, cards included"). The extension's daily price file is sealed only; 37 games of cards would be
// over 100 MB, so a card is looked up one id at a time here instead, and the CDN keeps each answer a day.
//
// Exact id only, never a title. Prices are TCGplayer's market price (US cents) and the stores' own US$ rows from
// data/offers, Near Mint and in stock, the same rows the card page shows; never converted, never eBay.
import type { CardRow, CardSet } from "./cards";
import type { OfferRow } from "./stores/match";
import type { Game } from "../site.config";
import { storeProductUrl } from "./affiliate";
import { bp } from "./base";

export interface ExtensionCardItem {
  n: string;
  u: string;
  g: null;
  s: number;
  m: number | null;
  p: { US?: number };
  /** the cheapest store: [store key, its own product URL]; `d` says the link goes straight there (unpaid, nofollow) */
  b?: { US: [string, string] };
  r?: { US: [string, number][] };
  d: 1;
  /** 1: a single card (the panel says so and names the printing) */
  card: 1;
  t: string;
  c?: string;
  no: string;
  pr: string | null;
}

export interface ExtensionCardAnswer {
  v: 1;
  id: number;
  item: ExtensionCardItem;
  stores: Record<string, string>;
  line: { name: string; ebay: string };
}

/** The printing the panel prices: the cheapest priced one (a TCGplayer product's base printing), or null when none is priced. */
export function basePrinting(p: CardRow["p"]): [string, number] | null {
  const priced = Object.entries(p ?? {}).filter((e): e is [string, number] => typeof e[1] === "number" && e[1] > 0);
  return priced.sort((a, b) => a[1] - b[1])[0] ?? null;
}

/** Pure: the answer for one card. Store rows count only for the priced printing, in stock, at a store we know. */
export function extensionCard(game: Game, set: CardSet, card: CardRow, rows: readonly OfferRow[], names: Record<string, { name: string; base: string }>): ExtensionCardAnswer {
  const base = basePrinting(card.p);
  const printing = base?.[0] ?? null;
  const live = rows
    .filter((r) => r[3] === 1 && names[r[0]] && (printing == null || r[1] === printing))
    .sort((a, b) => a[2] - b[2]);
  const seen = new Set<string>();
  const one = live.filter((r) => (seen.has(r[0]) ? false : (seen.add(r[0]), true)));
  const item: ExtensionCardItem = {
    n: printing && printing !== "Normal" ? `${card.n} (${printing})` : card.n,
    u: bp(`/${game.slug}/${set.slug}/${card.s}`),
    g: null,
    s: one.length,
    m: base?.[1] ?? null,
    p: one[0] ? { US: one[0][2] } : {},
    d: 1,
    card: 1,
    t: set.name,
    no: card.no,
    pr: printing,
  };
  if (set.abbr) item.c = set.abbr;
  if (one[0]) item.b = { US: [one[0][0], storeProductUrl(names[one[0][0]].base, one[0][4])] };
  if (one.length > 1) item.r = { US: one.slice(1, 3).map((r) => [r[0], r[2]] as [string, number]) };
  return {
    v: 1,
    id: card.id,
    item,
    stores: Object.fromEntries(one.slice(0, 3).map((r) => [r[0], names[r[0]].name])),
    line: { name: game.name, ebay: `${game.short} ${card.n} ${card.no}`.trim() },
  };
}
