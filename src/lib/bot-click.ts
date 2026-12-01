// Bot rules for /go and /out. A click is sent on to the merchant's PLAIN page, with no affiliate tag, so the
// network never counts it as our click, when the request:
//   - is a HEAD request (a link checker or crawler probing the link; no browser follows a link with HEAD),
//   - sends no User-Agent (no browser does), or names itself a crawler, script, headless browser or link-preview bot,
//   - sends no Accept-Language (every mainstream browser does; scripts that borrow a browser UA usually do not).
// The visitor is NEVER refused: an untagged click still reaches the shop, so a person this misjudges loses us the
// commission and nothing else (owner, 2026-11-30: stop bot clicks reaching Impact, EPN, Awin and Amazon).
// Not used as a signal on purpose: Sec-Fetch-* (iOS before 16.4 and some in-app browsers leave it out) and Sec-Fetch-Site
// "none"/"cross-site" (a pasted link, Discord, an email, a translate proxy are real people); those only skip the
// server-side click log (suspectClick). History: a crawler opened ~28,000 links 10-13 Nov and came back with full
// browser headers on 14 Nov (DECISIONS.md, "Bot clicks on TCGplayer"); only a header-perfect bot gets past this.
const BOT_UA =
  /bot\b|bot\/|crawl|spider|slurp|scrap|headless|phantom|puppeteer|playwright|selenium|python|curl|wget|httpx|okhttp|axios|node-fetch|undici|go-http|java\/|libwww|aiohttp|feedfetcher|facebookexternalhit|bytespider|anthropic|claudebot|gptbot|ccbot|perplexity|amazonbot|petalbot|semrush|ahrefs|mj12|dotbot|whatsapp|discordbot|slackbot|twitterbot/i;

/** A self-declared crawler or script, or no User-Agent at all. Pure and edge-safe. */
export function looksLikeBot(headers: Headers): boolean {
  const ua = headers.get("user-agent") ?? "";
  return !ua || BOT_UA.test(ua.replace(/cubot/gi, ""));
}

export type UntagReason = "head" | "no-user-agent" | "bot-user-agent" | "no-accept-language";

/** Why this request's link goes out untagged, or null for a click that keeps its affiliate tag. */
export function untagReason(req: { method?: string; headers: Headers }): UntagReason | null {
  if ((req.method ?? "GET").toUpperCase() === "HEAD") return "head";
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua) return "no-user-agent";
  if (BOT_UA.test(ua)) return "bot-user-agent";
  if (!req.headers.get("accept-language")) return "no-accept-language";
  return null;
}

const counts = { allowed: 0, untagged: 0 };

/** One log line per click: `{"evt":"bot_filter","route":"go","verdict":"untagged","reason":"head",...}` with this instance's running counts. */
export function logClickVerdict(route: string, reason: UntagReason | null, host: string): void {
  if (reason) counts.untagged++;
  else counts.allowed++;
  console.log(JSON.stringify({ evt: "bot_filter", route, verdict: reason ? "untagged" : "allowed", reason, host, allowed: counts.allowed, untagged: counts.untagged }));
}

/** Probably not a click on our page (or a declared bot). Used only to leave a click out of the server-side log. */
export function suspectClick(headers: Headers): boolean {
  if (looksLikeBot(headers)) return true;
  if (!headers.get("accept-language") || !headers.get("sec-fetch-mode")) return true;
  const site = headers.get("sec-fetch-site");
  return !!site && site !== "same-origin" && site !== "same-site";
}

/** Where a bot is sent: TCGplayer's own page instead of our Impact link to it; any other destination as it is. */
export function untaggedDest(dest: string): string {
  try {
    const u = new URL(dest);
    if (u.hostname.toLowerCase() !== "partner.tcgplayer.com") return dest;
    const inner = new URL(u.searchParams.get("u") ?? "");
    return inner.protocol === "https:" && /(?:^|\.)tcgplayer\.com$/.test(inner.hostname.toLowerCase()) ? inner.toString() : dest;
  } catch {
    return dest;
  }
}

const EPN_PARAMS = ["mkevt", "mkcid", "mkrid", "campid", "toolid", "customid", "siteid", "ufes_redirect"];
const AMAZON_PARAMS = ["tag", "ascsubtag", "linkCode", "linkId", "creative", "creativeASIN", "camp", "ref_", "psc"];

/**
 * The merchant's own page with every affiliate parameter taken off: what a bot is sent to. A listing URL that eBay's Browse API
 * returned (itemAffiliateWebUrl) already carries our EPN campaign, so passing `dest` through as it is would still reach the network.
 */
export function stripAffiliateParams(dest: string): string {
  try {
    const u = new URL(dest);
    const host = u.hostname.toLowerCase();
    const drop = /(?:^|\.)ebay\./.test(host) ? EPN_PARAMS : /(?:^|\.)amazon\./.test(host) ? AMAZON_PARAMS.filter((p) => p !== "psc") : [];
    for (const p of drop) u.searchParams.delete(p);
    return u.toString();
  } catch {
    return dest;
  }
}
