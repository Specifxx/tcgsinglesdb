import test from "node:test";
import assert from "node:assert/strict";
import { looksLikeBot } from "../src/lib/bot-click";

// Owner, 2026-12-01: a real person is never untagged. "Cubot X20" is a phone brand; the crawler word "bot" must not match it.
test("a Cubot phone's browser keeps the affiliate tag", () => {
  const ua = "Mozilla/5.0 (Linux; Android 12; Cubot X20 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
  assert.equal(looksLikeBot(new Headers({ "user-agent": ua })), false);
  assert.equal(looksLikeBot(new Headers({ "user-agent": ua.replace("Cubot X20 Pro", "CUBOT_KINGKONG") })), false);
});

test("a real crawler is still a bot", () => {
  assert.ok(looksLikeBot(new Headers({ "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" })));
});
