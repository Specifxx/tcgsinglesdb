// IndexNow (Bing, Yandex, Seznam…). The key is public by design (every engine fetches it from /indexnow-key.txt to check a
// ping came from this host), so it lives in the code, not in a secret.
export const INDEXNOW_KEY = "6b9c187f5f2786fc599945e90f5c8f58";
// Since 2026-12-08 this app is paused and tcgprices.app serves every /singles page, so its /singles/indexnow-key.txt is gone
// (404) and a ping signed with the key above would be refused. The pings are signed with TCG Prices' own public key, served
// at the root of that host (Specifxx/tcgcompare src/lib/indexnow-key.ts), which covers every URL under it.
export const INDEXNOW_HOST_KEY = "056890b1b7038dfce029aa3f408d966d";
export const INDEXNOW_KEY_LOCATION = "https://tcgprices.app/indexnow-key.txt";
export const INDEXNOW_MAX = 1000;

/** Pure: the URLs never sent before, most valuable first, at most INDEXNOW_MAX. */
export function pickNew(cands: { url: string; w: number }[], sent: Record<string, string>): string[] {
  return cands
    .filter((c) => !(c.url in sent))
    .sort((a, b) => b.w - a.w)
    .slice(0, INDEXNOW_MAX)
    .map((c) => c.url);
}
