import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { BASE, bp } from "@/lib/base";
import { SITE } from "@/site.config";
import { pageMeta } from "@/lib/seo";
import { OUT_TCGPLAYER_PATH } from "@/lib/affiliate";

// The site lives on tcgprices.app/singles (owner, 2026-12-01). The base path, the canonical host and the 301s must agree.
const cfg = require(path.join(process.cwd(), "next.config.js"));

test("one base path: next.config, lib/base, the canonical URL and the TCGplayer out-link agree", () => {
  assert.equal(cfg.basePath, BASE);
  assert.equal(SITE.url, `https://tcgprices.app${BASE}`);
  assert.ok(OUT_TCGPLAYER_PATH.startsWith(`${BASE}/`));
  assert.equal(bp("/"), "/singles");
  assert.equal(bp("/#games"), "/singles#games");
  assert.equal(bp("/pokemon/base-set/charizard"), "/singles/pokemon/base-set/charizard");
  assert.equal((pageMeta({ title: "t", description: "d", path: "/" }).alternates as { canonical: string }).canonical, "https://tcgprices.app/singles");
});

test("every old URL 301s to the same path on tcgprices.app/singles, and nothing under /singles redirects", async () => {
  const rs = await cfg.redirects();
  for (const r of rs) {
    assert.equal(r.basePath, false);
    assert.equal(r.statusCode, 301);
    assert.match(r.destination, /^https:\/\/tcgprices\.app\/singles/);
  }
  const catchAll = rs.find((r: { source: string }) => r.source.includes(":path"));
  const re = new RegExp(`^/${catchAll.source.slice(catchAll.source.indexOf("(") + 1, catchAll.source.lastIndexOf(")"))}$`);
  assert.ok(re.test("/pokemon/base-set/charizard"));
  assert.ok(re.test("/sitemap.xml"));
  assert.ok(re.test("/singlesx"));
  assert.ok(!re.test("/singles"));
  assert.ok(!re.test("/singles/pokemon"));
  // The open card API keeps its old address (TCG Prices' collection app fetches it cross-origin; a redirect would fail CORS).
  assert.ok(!re.test("/api/open/search"));
  assert.ok(re.test("/api/search"));
});

test("no page or component links a root-relative path without the base path", () => {
  const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx$/.test(e.name) ? [path.join(d, e.name)] : []));
  const bad: string[] = [];
  for (const f of walk(path.join(process.cwd(), "src"))) {
    const s = fs.readFileSync(f, "utf8");
    // Allowed bare: "/" (TCG Prices' home: the logo) and "/collection" (TCG Prices' collection app).
    for (const m of s.matchAll(/(?:href|src|action)="(\/[^"]*)"|(?:href|src)=\{`(\/[^`]*)`\}|fetch\(["`](\/[^"`]*)/g)) {
      const p = m[1] ?? m[2] ?? m[3];
      if (p !== "/" && p !== "/collection") bad.push(`${path.relative(process.cwd(), f)}: ${p}`);
    }
  }
  assert.deepEqual(bad, []);
});
