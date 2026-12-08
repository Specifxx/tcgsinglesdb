import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Owner, 2026-12-04: a price data commit always builds, even inside the 12-hour gap.
// A static guard: the gate must keep its data-release exemption, or the daily price
// release is skipped again (the 7 Dec Camcompare incident).
test("the build gate keeps the price data-release exemption", () => {
  const src = readFileSync("scripts/vercel-ignore-build.sh", "utf8");
  assert.match(src, /DATA_RELEASE_RE='\^\(data: /);
  assert.match(src, /grep -qE -- "\$DATA_RELEASE_RE"/);
});
