// Pages are rendered per request and kept by Vercel's CDN for a day (never ISR: an ISR write is billed per page, and
// the data only changes with the daily release, which empties the CDN). Safe because no page reads a cookie, a header
// or the session (tests/cost-rules.test.ts). Query-string pages (/search) are not cached here; the search API caches itself.
const CDN_CACHE = "public, s-maxage=86400, stale-while-revalidate=86400";
const CDN_PAGES = ["/", "/about", "/terms", "/privacy", "/:game", "/:game/:set", "/:game/:set/:card", "/sitemap.xml", "/sitemaps/:file", "/llms.txt", "/sell", "/sell/list", "/scan"];
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

/** @type {import('next').NextConfig} */
module.exports = {
  // The site moved onto tcgprices.app/singles (owner, 2026-12-01; DECISIONS.md). tcgprices.app proxies /singles/* here
  // (tcgcompare next.config.js), so every page, asset and route answers under /singles. lib/base.ts holds the same value for
  // the plain links. The old URLs (anything not under /singles, on whatever host) 301 to the same path on tcgprices.app/singles,
  // so tcgsinglesdb.com/pokemon/base-set/charizard goes to tcgprices.app/singles/pokemon/base-set/charizard (tests/base-path.test.ts).
  basePath: "/singles",
  async redirects() {
    return [
      { source: "/", destination: "https://tcgprices.app/singles", basePath: false, statusCode: 301 },
      // /api/open (the CORS-open card API TCG Prices' collection app reads from the browser) keeps answering on the old host: a
      // cross-origin fetch fails on a redirect without CORS headers. Its pages are never indexed, so nothing is split.
      { source: "/:path((?!singles(?:/|$)|api/open(?:/|$)).*)", destination: "https://tcgprices.app/singles/:path", basePath: false, statusCode: 301 },
    ];
  },
  async rewrites() {
    // The open card API at its old address (tcgsinglesdb.com/api/open/...), served by the same routes under /singles.
    return [{ source: "/api/open/:path*", destination: "https://tcgsinglesdb.com/singles/api/open/:path*", basePath: false }];
  },
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  // The card files are read with fs at request time: trace them into the functions that read them. Price history and the
  // import's own state are NOT bundled (history grows daily; lib/store.ts reads it from the repository's raw file).
  experimental: {
    outputFileTracingIncludes: { "/**": ["./data/meta.json", "./data/cards/**/*.json", "./data/offers/**/*.json", "./data/stores/meta.json", "./data/buylist/**/*.json"] },
    outputFileTracingExcludes: { "/**": ["./data/history/**", "./data/details/**", "./data/state/**", "./data/stores/state/**"] },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...CDN_PAGES.map((source) => ({ source, headers: [{ key: "Vercel-CDN-Cache-Control", value: CDN_CACHE }] })),
    ];
  },
};
