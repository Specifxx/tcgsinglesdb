import test from "node:test";
import assert from "node:assert/strict";
import { looksLikeBot } from "../src/lib/bot-click";
import { GET, HEAD } from "../src/app/out/tcgplayer/route";

const human = { "user-agent": "Mozilla/5.0 (Macintosh) Chrome/120", "accept-language": "en-US", "sec-fetch-mode": "navigate", "sec-fetch-site": "same-origin" };
const u = encodeURIComponent("https://www.tcgplayer.com/product/1");
const call = (h: Record<string, string>, qs = `u=${u}&sharedid=rc-us-card`) => GET(new Request(`https://tcgsinglesdb.com/out/tcgplayer?${qs}`, { headers: h }));

test("a person is sent to Impact with the sub-id", () => {
  const r = call(human);
  assert.equal(r.status, 302);
  assert.match(r.headers.get("location")!, /^https:\/\/partner\.tcgplayer\.com\/.*sharedid=rc-us-card/);
  assert.match(r.headers.get("x-robots-tag")!, /noindex/);
  assert.match(r.headers.get("cache-control")!, /no-store/);
});

test("a declared bot goes to TCGplayer untagged", () => {
  for (const h of [{ ...human, "user-agent": "Googlebot/2.1" }, { ...human, "user-agent": "python-requests/2.32" }, { ...human, "user-agent": "" }]) {
    assert.ok(looksLikeBot(new Headers(h)));
    assert.equal(call(h).headers.get("location"), "https://www.tcgplayer.com/product/1");
  }
});

test("owner, 2026-11-22: a person is not untagged for missing Sec-Fetch-* or a link opened from outside (a missing Accept-Language is, since 2026-11-30)", () => {
  const people: Record<string, string>[] = [
    { ...human, "sec-fetch-site": "cross-site" },
    { ...human, "sec-fetch-site": "none" },
    { "user-agent": human["user-agent"], "accept-language": "en-US" },
    { "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6.6 Mobile/15E148 Safari/604.1", "accept-language": "en-AU" },
  ];
  for (const h of people) {
    assert.equal(looksLikeBot(new Headers(h)), false);
    assert.match(call(h).headers.get("location")!, /^https:\/\/partner\.tcgplayer\.com\/.*sharedid=rc-us-card/);
  }
});

test("not an open redirect", () => {
  assert.equal(call(human, `u=${encodeURIComponent("https://evil.example/")}`).headers.get("location"), "/");
  assert.equal(call(human, `u=${encodeURIComponent("http://www.tcgplayer.com/x")}`).headers.get("location"), "/");
  assert.equal(call(human, "").headers.get("location"), "/");
});

test("owner, 2026-11-30: HEAD, no Accept-Language, no User-Agent and wider crawler UAs go to TCGplayer untagged, never a 403", () => {
  const plain = "https://www.tcgplayer.com/product/1";
  for (const h of [
    { "user-agent": human["user-agent"], "sec-fetch-mode": "navigate" },
    { ...human, "user-agent": "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)" },
    { ...human, "user-agent": "Go-http-client/2.0" },
    { ...human, "user-agent": "WhatsApp/2.23.20.0" },
    { ...human, "user-agent": "Discordbot/2.0" },
  ]) {
    const r = call(h);
    assert.equal(r.status, 302);
    assert.equal(r.headers.get("location"), plain);
    assert.match(r.headers.get("x-robots-tag")!, /noindex, nofollow/);
  }
  const head = HEAD(new Request(`https://tcgsinglesdb.com/out/tcgplayer?u=${u}&sharedid=rc-us-card`, { method: "HEAD", headers: human }));
  assert.equal(head.headers.get("location"), plain);
});
