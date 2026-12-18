// The open card API (lib/open-api.ts): public card data for our sister sites' collection apps, read-only and CDN-cached.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openCard, openHeaders, parseIds, pickHistory, topOfSet } from "../src/lib/open-api";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const walk = (d: string): string[] => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])) : []);

test("ids are whole, positive, unique, sorted and capped (one collection = one cache key)", () => {
  assert.deepEqual(parseIds("5,3,3,abc,-1,2.5,,7"), [3, 5, 7]);
  assert.deepEqual(parseIds(null), []);
  assert.equal(parseIds(Array.from({ length: 500 }, (_, i) => i + 1).join(",")).length, 200);
});

test("a card keeps only real prices and none of the index fields", () => {
  const c = openCard({ id: 1, s: "a-1", n: "A", no: "1/2", r: "Rare", p: { Normal: 120, Holofoil: 0 } as never, ix: 1, since: "2026-11-18" });
  assert.deepEqual(c, { id: 1, s: "a-1", n: "A", no: "1/2", r: "Rare", p: { Normal: 120 } });
});

test("history returns only the asked cards", () => {
  assert.deepEqual(pickHistory({ "1": [[1, 100]], "2": [[1, 5]], "3": [] }, [1, 3, 9]), { "1": [[1, 100]] });
});

test("headers: CORS-open GET, CDN-cached at least six hours, never indexed", () => {
  const h = openHeaders();
  assert.equal(h["Access-Control-Allow-Origin"], "*");
  assert.equal(h["Access-Control-Allow-Methods"], "GET");
  assert.equal(h["X-Robots-Tag"], "noindex");
  const s = Number(/s-maxage=(\d+)/.exec(h["Vercel-CDN-Cache-Control"])?.[1]);
  assert.ok(s >= 21600);
});

test("every open route is GET-only, reads no request headers or cookies, and answers through openJson", () => {
  const routes = walk(join(ROOT, "src/app/api/open")).filter((f) => f.endsWith("route.ts"));
  assert.equal(routes.length, 6);
  for (const f of routes) {
    const t = readFileSync(f, "utf8");
    assert.match(t, /export (async )?function GET/, f);
    assert.doesNotMatch(t, /export (async )?function (POST|PUT|PATCH|DELETE)/, f);
    assert.doesNotMatch(t, /req\.headers|cookies\(|headers\(\)/, f);
    assert.match(t, /openJson\(/, f);
  }
});

test("a set's top cards: priced only, most valuable printing first, capped", () => {
  const row = (id: number, p: Record<string, number>) => ({ id, s: `c-${id}`, n: `C${id}`, no: `${id}`, r: null, p } as never);
  const top = topOfSet([row(1, { Normal: 100 }), row(2, {}), row(3, { Normal: 50, Holofoil: 900 }), row(4, { Normal: 100 })], 2);
  assert.deepEqual(top.map((c) => c.id), [3, 1]);
});

test("extension card: priced printing, in-stock known stores only, cheapest first, straight store link", async () => {
  const { extensionCard, basePrinting } = await import("../src/lib/extension-card");
  assert.deepEqual(basePrinting({ Holofoil: 900, Normal: 120, Reverse: 0 } as never), ["Normal", 120]);
  const game = { slug: "pokemon", name: "Pokémon", short: "Pokemon", category: 3, live: true } as never;
  const set = { slug: "base-set", name: "Base Set", abbr: "BS", groupId: 604, released: null, cards: 102, indexed: 0 } as never;
  const card = { id: 42382, s: "charizard-004-102", n: "Charizard", no: "004/102", r: "Holo Rare", p: { Holofoil: 99132 }, ix: 1, since: "2026-11-18" } as never;
  const names = { a: { name: "Shop A", base: "https://a.example" }, b: { name: "Shop B", base: "https://b.example" } };
  const rows = [
    ["b", "Holofoil", 95000, 1, "char-b", "2026-12-17"],
    ["a", "Holofoil", 97000, 1, "char-a", "2026-12-17"],
    ["a", "Holofoil", 96000, 1, "char-a2", "2026-12-17"],
    ["x", "Holofoil", 10000, 1, "unknown-store", "2026-12-17"],
    ["b", "Holofoil", 90000, 0, "sold-out", "2026-12-17"],
  ] as never;
  const a = extensionCard(game, set, card, rows, names);
  assert.equal(a.item.n, "Charizard (Holofoil)");
  assert.equal(a.item.u, "/singles/pokemon/base-set/charizard-004-102");
  assert.equal(a.item.m, 99132);
  assert.deepEqual(a.item.p, { US: 95000 });
  assert.equal(a.item.s, 2);
  assert.equal(a.item.b?.US[0], "b");
  assert.match(a.item.b!.US[1], /^https:\/\/b\.example\/products\/char-b\?utm_source=tcgprices\.app$/);
  assert.deepEqual(a.item.r, { US: [["a", 96000]] });
  assert.deepEqual(a.stores, { b: "Shop B", a: "Shop A" });
  assert.equal(a.item.card, 1);
  const none = extensionCard(game, set, card, [] as never, names);
  assert.deepEqual(none.item.p, {});
  assert.equal(none.item.b, undefined);
});
