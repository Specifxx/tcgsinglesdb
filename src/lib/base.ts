// TCG Singles DB lives on tcgprices.app/singles since 2026-12-01 (owner: "pretty much want the entire TCG Singles DB site to
// get put onto tcgprices.app"; DECISIONS.md). next.config.js sets the same basePath; Next adds it to <Link>, redirects,
// route handlers and /_next assets, but NOT to a plain <a href>, an <img src> or a fetch, which this site uses everywhere:
// every root-relative path in a page or component goes through bp(). tests/base-path.test.ts pins both.
export const BASE = "/singles";

/** A root-relative path on this site, with the base path: bp("/") = "/singles", bp("/#games") = "/singles#games". */
export const bp = (path: string): string => (path === "/" ? BASE : path.startsWith("/#") ? `${BASE}${path.slice(1)}` : `${BASE}${path}`);
