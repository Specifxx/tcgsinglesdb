import { LIVE_GAMES } from "@/site.config";
import { readOffers, readSearch, readSet, readStoreNames, setBySlug } from "@/lib/store";
import { openJson } from "@/lib/open-api";
import { CARD_BUCKETS, bucketOf, extensionBucket } from "@/lib/extension-card";

export const dynamic = "force-dynamic";

// Single cards for TCG Prices' browser extension, one bucket at a time (lib/extension-card.ts; DECISIONS.md 2026-12-18): the
// extension asks for bucket id % 512 when a visitor opens a card's TCGplayer page, so this route never learns the card.
// Cached by the CDN for a day like every open route.
let index: Map<number, [string, string, number][]> | null = null;
function bucketRows(bucket: number): [string, string, number][] {
  if (!index) {
    index = new Map();
    for (const g of LIVE_GAMES) {
      for (const r of readSearch(g.slug)) {
        if (!(r[4] > 0)) continue; // unpriced: nothing to show
        const b = bucketOf(r[6]);
        if (!index.has(b)) index.set(b, []);
        index.get(b)!.push([g.slug, r[0], r[6]]);
      }
    }
  }
  return index.get(bucket) ?? [];
}

export function GET(_req: Request, { params }: { params: { bucket: string } }) {
  const bucket = Number(params.bucket);
  if (!Number.isInteger(bucket) || bucket < 0 || bucket >= CARD_BUCKETS) return openJson({ error: "bad bucket" }, 400);
  const cards = [];
  for (const [g, s, id] of bucketRows(bucket)) {
    const game = LIVE_GAMES.find((x) => x.slug === g);
    const set = setBySlug(g, s);
    const card = readSet(g, s).find((c) => c.id === id);
    if (!game || !set || !card) continue;
    cards.push({ game, set, card, rows: readOffers(g, s)[card.s] ?? [] });
  }
  return openJson(extensionBucket(bucket, cards, readStoreNames()));
}
