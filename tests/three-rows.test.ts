import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { buyButtonClass, checkButtonLabel } from "../src/lib/buy-button";

const read = (f: string) => fs.readFileSync(f, "utf8");

// Owner, 2 January 2027: "ALL OTHER VIEW DEALS SHOULD BE GREY - BUT THE EBAY AND TCG PLAYER AND AMAZON ONES ARE GREEN ... THE TOP THREE ROWS SHOULD BE
// 1. TCGPLAYER, 2. EBAY, 3. AMAZON - AND IF THERE IS NO PRICE JUST MAKE THE BUTTON SAY "CHECK ON XXX"".
test("three green buttons, every other store grey, and the no-price words", () => {
  for (const s of ["tcgplayer", "ebay", "amazon"]) assert.equal(buyButtonClass(s), "btn-buy");
  assert.equal(buyButtonClass("some-store"), "btn-store");
  assert.deepEqual(["tcgplayer", "ebay", "amazon"].map(checkButtonLabel), ["Check on TCGplayer", "Check on eBay", "Check on Amazon"]);
  const css = read("src/app/globals.css");
  assert.match(css, /\.btn-buy\{background:#15803d/);
});

test("the price rows open with TCGplayer, eBay and Amazon, whatever has a price", () => {
  const s = read("src/app/[game]/[set]/[card]/page.tsx");
  const at = ["<b>TCGplayer</b>", "<b>eBay</b>", "<b>Amazon</b>", "<b>Graded PSA 10</b>", "{storeRows.map("].map((x) => s.indexOf(x));
  assert.ok(at.every((n) => n > 0), at.join());
  assert.deepEqual(at, [...at].sort((a, b) => a - b));
  assert.doesNotMatch(s, /View on TCGplayer|View at store|>link<|See eBay/);
});
