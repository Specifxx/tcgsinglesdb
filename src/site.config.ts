// The ONE file that names games and the brand. Engine code (src/lib, src/app, scripts) never names a game.
//
// Each game is a TCGplayer product line (TCGCSV category id). A game is imported and shown only while `live` is true, and a game
// goes live only after the one before it passed its indexing gate (DECISIONS.md, 2026-11-18). `slug` is the first URL segment and
// is frozen once the game is live.
export interface Game {
  slug: string;
  name: string;
  /** How the game is named in a sentence and an eBay search. */
  short: string;
  category: number;
  live: boolean;
  /** false: every page is live for visitors but no card is released to Google (a sister site serves these cards in search). */
  index?: boolean;
  /** Cards released to Google per day for this game instead of CARD_INDEX_GROWTH. Only with the owner's go: Pokémon may get a
   *  faster ramp after the 8 Dec 2026 read if its released cards pass 150+ Google clicks a week (owner, 2026-11-19). */
  growth?: number;
  /** The card scanner (/scan) reads this game. Set only once the game's accuracy eval passed (scan-eval/<game>.json,
   *  tests/scan.test.ts; DECISIONS.md 2026-11-20 "Card scanner"). */
  scan?: boolean;
  /** TCGplayer group ids whose cards go to the FRONT of this game's release queue (still US$1 and up, still inside the day's
   *  allowance and the hold): a set people are searching right now is released before the back catalogue (owner's yes
   *  2026-12-14, untapped-demand research item 8). Remove an entry once its cards are released. */
  prioritySets?: number[];
  /** Fetch TCG's own id for the game (fetchtcg.com/marketplace/games/<id>): Australian and New Zealand visitors get a "Search on
   *  Fetch TCG" row on card pages, tagged with our referral code (components/FetchSearchRow.tsx; owner, 2026-12-17). Only for games
   *  Fetch lists; the ids are the ones in Fetch's own game menu, read 17 Dec 2026. */
  fetchTcg?: string;
  /** Why a game is not live yet (shown nowhere; for the next reader). */
  note?: string;
}

export const SITE = {
  // On tcgprices.app/singles since 2026-12-01 (owner; DECISIONS.md "The site moves onto tcgprices.app/singles"): one brand, one host. The
  // old host 301s every path here (next.config.js). Not read from an env var: a stale NEXT_PUBLIC_SITE_URL would split the canonicals.
  name: "TCG Prices",
  url: "https://tcgprices.app/singles",
  tagline: "Single-card prices for every trading card game",
  /** EPN customid and Impact sharedid prefix: tells this site apart in the networks' reports. */
  tag: "tcgsdb",
  /** Rift Compare reads the scanner's photo (one model call; it holds the key, the caps and the counters). */
  scanReadUrl: "https://riftcompare.com/api/scan/read",
  disclaimer:
    "TCG Prices is an independent price guide. It is not affiliated with, endorsed by or sponsored by The Pokémon Company, Nintendo, Konami, Wizards of the Coast, TCGplayer, eBay or any card game publisher. Card names and images belong to their owners.",
} as const;

export const GAMES: Game[] = [
  // Every game live at once (owner, 2026-11-18: "get all these singles in"). Google still sees cards only as the per-game
  // index ramp releases them (1,000 a game, then CARD_INDEX_GROWTH a day). Category ids are TCG Prices' (tcgcompare site.config).
  // 30th Celebration and its Classic Collection first (Christmas 2026 "pokemon card value" searches; owner's yes 2026-12-14).
  { slug: "pokemon", fetchTcg: "poke", name: "Pokémon", short: "Pokemon", category: 3, live: true, prioritySets: [24722, 24837] },
  { slug: "magic", fetchTcg: "mtg", index: false, name: "Magic: The Gathering", short: "MTG", category: 1, live: true },
  { slug: "yugioh", fetchTcg: "yugi", scan: true, name: "Yu-Gi-Oh!", short: "Yugioh", category: 2, live: true },
  { slug: "one-piece", fetchTcg: "ope", scan: true, index: false, name: "One Piece Card Game", short: "One Piece", category: 68, live: true },
  { slug: "lorcana", fetchTcg: "lorc", index: false, name: "Disney Lorcana", short: "Lorcana", category: 71, live: true },
  { slug: "riftbound", fetchTcg: "rift", index: false, name: "Riftbound", short: "Riftbound", category: 89, live: true },
  { slug: "pokemon-japan", fetchTcg: "pkjp", name: "Pokémon Japan", short: "Pokemon Japanese", category: 85, live: true },
  { slug: "star-wars-unlimited", fetchTcg: "star", name: "Star Wars: Unlimited", short: "Star Wars Unlimited", category: 79, live: true },
  { slug: "gundam", fetchTcg: "gdm", index: false, name: "Gundam Card Game", short: "Gundam Card Game", category: 86, live: true },
  { slug: "flesh-and-blood", fetchTcg: "fab", name: "Flesh and Blood", short: "Flesh and Blood", category: 62, live: true },
  { slug: "digimon", fetchTcg: "digi", name: "Digimon Card Game", short: "Digimon", category: 63, live: true },
  { slug: "dragon-ball-fusion-world", fetchTcg: "dbfw", name: "Dragon Ball Super Fusion World", short: "Dragon Ball Fusion World", category: 80, live: true },
  { slug: "union-arena", fetchTcg: "uniona", name: "Union Arena", short: "Union Arena", category: 81, live: true },
  { slug: "weiss-schwarz", fetchTcg: "weiss", name: "Weiß Schwarz", short: "Weiss Schwarz", category: 20, live: true },
  { slug: "cardfight-vanguard", name: "Cardfight!! Vanguard", short: "Cardfight Vanguard", category: 16, live: true },
  { slug: "sorcery", fetchTcg: "sorc", name: "Sorcery: Contested Realm", short: "Sorcery Contested Realm", category: 77, live: true },
  { slug: "grand-archive", fetchTcg: "gran", name: "Grand Archive", short: "Grand Archive", category: 74, live: true },
  { slug: "hololive", name: "hololive OFFICIAL CARD GAME", short: "hololive card game", category: 87, live: true },
  { slug: "godzilla", name: "Godzilla Card Game", short: "Godzilla Card Game", category: 88, live: true },
  { slug: "cyberpunk", fetchTcg: "cyber", index: false, name: "Cyberpunk TCG", short: "Cyberpunk TCG", category: 92, live: true },
  { slug: "final-fantasy", fetchTcg: "fif", name: "Final Fantasy TCG", short: "Final Fantasy TCG", category: 24, live: true },
  { slug: "dragon-ball-super-masters", fetchTcg: "dbs", name: "Dragon Ball Super Masters", short: "Dragon Ball Super Card Game", category: 27, live: true },
  { slug: "shadowverse-evolve", name: "Shadowverse: Evolve", short: "Shadowverse Evolve", category: 73, live: true },
  { slug: "universus", fetchTcg: "universus", name: "UniVersus", short: "UniVersus", category: 25, live: true },
  { slug: "naruto", name: "Naruto Card Game", short: "Naruto Card Game", category: 93, live: true },
  { slug: "elestrals", name: "Elestrals", short: "Elestrals", category: 83, live: true },
  { slug: "cookierun-braverse", name: "CookieRun: Braverse", short: "CookieRun Braverse", category: 90, live: true },
  { slug: "palworld", fetchTcg: "pal", name: "Palworld Card Game", short: "Palworld Card Game", category: 91, live: true },
  { slug: "wixoss", name: "WIXOSS", short: "WIXOSS", category: 67, live: true },
  { slug: "battle-spirits-saga", name: "Battle Spirits Saga", short: "Battle Spirits Saga", category: 72, live: true },
  { slug: "alpha-clash", name: "Alpha Clash", short: "Alpha Clash", category: 78, live: true },
];

export const LIVE_GAMES = GAMES.filter((g) => g.live);
export const gameBySlug = (slug: string): Game | null => LIVE_GAMES.find((g) => g.slug === slug) ?? null;
