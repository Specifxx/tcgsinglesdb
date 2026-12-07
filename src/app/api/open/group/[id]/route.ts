import { LIVE_GAMES } from "@/site.config";
import { readSet, readSets } from "@/lib/store";
import { openJson, openSet, topOfSet } from "@/lib/open-api";

export const dynamic = "force-dynamic";

// A TCGplayer group (one set) by its id, with its most valuable cards: what TCG Prices' sealed product and set pages show as
// "the cards worth pulling" (2026-12-07). Sealed products there carry the same TCGplayer group id, so the match is exact,
// never by name. Cached by the CDN for a day like every open route.
export function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return openJson({ error: "bad id" }, 400);
  for (const g of LIVE_GAMES) {
    const set = readSets(g.slug).sets.find((s) => s.groupId === id);
    if (set) return openJson({ game: g.slug, gameName: g.name, set: openSet(set), top: topOfSet(readSet(g.slug, set.slug)) });
  }
  return openJson({ error: "unknown set" }, 404);
}
