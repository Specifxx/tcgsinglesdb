import { LIVE_GAMES } from "@/site.config";
import { readOffers, readSearch, readSet, readStoreNames, setBySlug } from "@/lib/store";
import { openJson } from "@/lib/open-api";
import { extensionCard } from "@/lib/extension-card";

export const dynamic = "force-dynamic";

// One single card for TCG Prices' browser extension, by its TCGplayer product id (lib/extension-card.ts; DECISIONS.md
// 2026-12-18). The extension asks only when a visitor opens that card's TCGplayer page and the id is not a sealed product.
// Cached by the CDN for a day like every open route; an unknown id is held an hour.
let where: Map<number, [string, string]> | null = null;
function locate(id: number): [string, string] | null {
  if (!where) {
    where = new Map();
    for (const g of LIVE_GAMES) for (const r of readSearch(g.slug)) where.set(r[6], [g.slug, r[0]]);
  }
  return where.get(id) ?? null;
}

export function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0 || id >= 1e9) return openJson({ error: "bad id" }, 400);
  const at = locate(id);
  const game = at ? LIVE_GAMES.find((g) => g.slug === at[0]) : null;
  const set = at ? setBySlug(at[0], at[1]) : null;
  const card = at ? readSet(at[0], at[1]).find((c) => c.id === id) : null;
  if (!game || !set || !card) return openJson({ error: "unknown card" }, 404, "public, s-maxage=3600");
  return openJson(extensionCard(game, set, card, readOffers(game.slug, set.slug)[card.s] ?? [], readStoreNames()));
}
