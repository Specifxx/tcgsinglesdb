// Card scanner, the match (DECISIONS.md 2026-11-20 "Card scanner"). Pure: no fs, no network, so the tests and the accuracy
// eval (TCGEmpire's scripts/scan-eval/singles.ts, which checks this repository out) run exactly what production runs.
//
// Rift's scanner READS the photo (one small model call: name, set code, collector number, 1st Edition and promo stamps); this
// file turns that reading into TCGplayer products of OUR catalogue. The model never picks an id. The printed number is the key,
// the name must agree with it, and printings that share both (a One Piece parallel, a Yu-Gi-Oh! rarity, a stamped Pokémon promo,
// a pre-release copy) are NEVER guessed between: they come back as `pick`, shown with their pictures, and the visitor taps one.
// A wrong card shown as the answer is worse than asking.

export interface ScanRow {
  /** TCGplayer product id. */
  id: number;
  set: string;
  setName: string;
  setAbbr: string | null;
  /** Card slug inside its set. */
  s: string;
  n: string;
  no: string;
  /** TCGplayer market value in cents, 0 when unpriced. */
  v: number;
}

export interface ScanReading {
  isTradingCard: boolean;
  game: string | null;
  name: string | null;
  setCode: string | null;
  collectorNumber: string | null;
  promoStamp: boolean;
  language: string | null;
  firstEdition: boolean;
}

export type ScanResult =
  | { kind: "match"; ids: [number]; why: string }
  | { kind: "pick"; ids: number[]; why: string }
  | { kind: "none"; ids: []; why: string };

export const MAX_PICK = 12;
/**
 * A name read with no legible number (a card held far off, glare over the corner, an old promo whose code sits small) is
 * shown as a larger picture grid: on the 25 Nov eval 9 in 10 Pokémon misses were the right card at place 13 to 36 of its
 * name's printings (DECISIONS.md 2026-12-14 "Scanner: a name-only read shows 36 pictures").
 */
export const MAX_NAME_PICK = 36;

export function normName(s: string | null | undefined): string {
  return (s ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

/** The card's own name, without the printing notes TCGplayer adds: "Charizard (Black Dot Error)", "Uta - OP09-002 (Alt Art)". */
export function baseName(n: string): string {
  return n
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+-\s+.*$/, "")
    .trim();
}

/**
 * One key for a printed number however it is written: case, spaces and leading zeros dropped, and Yu-Gi-Oh!'s English
 * region letters ("LOB-EN001", "LOB-E001" and the first print's "LOB-001" are the same English card). "058/107" -> "58/107",
 * "TG05/TG30" -> "TG5/TG30", "OP01-001" -> "OP1-1", "SVP 045" -> "SVP45".
 */
export function numberKey(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let s = raw.toUpperCase().replace(/[\s·•]+/g, "").replace(/[‐‑–—]/g, "-");
  s = s.replace(/(?<=\d)O|O(?=\d)/g, "0"); // a model reads 0 as O now and then
  s = s.replace(/-(EN|E)(?=[A-Z]?\d)/, "-");
  s = s.replace(/\d+/g, (d) => String(Number(d)));
  return /\d/.test(s) ? s : null;
}

/** "58/107" -> "58": the number without its set total, for a total the photo cut off or misread. */
const numerator = (k: string) => (k.includes("/") ? k.split("/")[0] : k);

export function nameSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return 1 - prev[b.length] / Math.max(a.length, b.length);
}

const nameAgrees = (read: string, row: ScanRow, min: number) => {
  const base = normName(baseName(row.n));
  return nameSimilarity(read, base) >= min || (base.length >= 5 && read.startsWith(base)) || (read.length >= 5 && base.startsWith(read));
};

const PROMO_SET = /promo|pre-?release|release event|championship|tournament|regional|staff|prize|judge|event|league|jumbo|oversize/i;
const PROMO_NAME = /stamp|promo|pre-?release|staff|prize|winner|judge|event|championship|regional|treasure cup|playmat/i;

/** Printings in the order a hand most likely holds them: what the stamps say, the plain booster copy, then the rest by value. */
function order(rows: ScanRow[], r: ScanReading): ScanRow[] {
  const promoish = (x: ScanRow) => PROMO_SET.test(x.setName) || PROMO_NAME.test(x.n);
  const plain = (x: ScanRow) => !/\(/.test(x.n) && !/\s-\s/.test(x.n);
  const abbr = (r.setCode ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return [...rows].sort((a, b) => {
    if (abbr) {
      const sa = a.setAbbr?.toUpperCase() === abbr ? 0 : 1;
      const sb = b.setAbbr?.toUpperCase() === abbr ? 0 : 1;
      if (sa !== sb) return sa - sb;
    }
    const fa = /1st edition/i.test(a.setName) === r.firstEdition ? 0 : 1; // Base Set and its 1st Edition are two sets
    const fb = /1st edition/i.test(b.setName) === r.firstEdition ? 0 : 1;
    if (fa !== fb) return fa - fb;
    const pa = promoish(a) === r.promoStamp ? 0 : 1;
    const pb = promoish(b) === r.promoStamp ? 0 : 1;
    if (pa !== pb) return pa - pb;
    const ja = /jumbo|oversize/i.test(a.setName) ? 1 : 0; // a jumbo card does not fit in a hand
    const jb = /jumbo|oversize/i.test(b.setName) ? 1 : 0;
    if (ja !== jb) return ja - jb;
    if (plain(a) !== plain(b)) return plain(a) ? -1 : 1;
    return b.v - a.v || a.id - b.id;
  });
}

function finish(rows: ScanRow[], r: ScanReading, why: string): ScanResult {
  // Only a card with no look-alike at all is THE match. Printings that share number and name (a pre-release or staff copy with
  // the same art, a deck exclusive, a reprint) cannot be told apart from a photo even when the set code is read (eval run 1,
  // 2026-11-20: 16% of One Piece and 1% of Pokémon scans returned the booster copy of a stamped promo as the match). They
  // come back as a pick, the likeliest first.
  if (rows.length === 1) return { kind: "match", ids: [rows[0].id], why };
  return { kind: "pick", ids: order(rows, r).slice(0, MAX_PICK).map((x) => x.id), why: `${why}; ${rows.length} printings look alike` };
}

function editDistance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

type Index = { byKey: Map<string, ScanRow[]>; byNumerator: Map<string, ScanRow[]>; byDigits: Map<string, ScanRow[]> };
/** The number's last digit run before any total: "SWSH110" -> "110", "3/53" -> "3", "OP1-120" -> "120". */
const tailDigits = (k: string) => numerator(k).match(/(\d+)\D*$/)?.[1] ?? null;
const indexes = new WeakMap<ScanRow[], Index>();
function indexOf(catalog: ScanRow[]): Index {
  let ix = indexes.get(catalog);
  if (!ix) {
    ix = { byKey: new Map(), byNumerator: new Map(), byDigits: new Map() };
    for (const x of catalog) {
      const k = numberKey(x.no);
      if (!k) continue;
      (ix.byKey.get(k) ?? ix.byKey.set(k, []).get(k)!).push(x);
      const n = numerator(k);
      (ix.byNumerator.get(n) ?? ix.byNumerator.set(n, []).get(n)!).push(x);
      const t = tailDigits(k);
      if (t) (ix.byDigits.get(t) ?? ix.byDigits.set(t, []).get(t)!).push(x);
    }
    indexes.set(catalog, ix);
  }
  return ix;
}

/** game: the slug the visitor scanned for; `catalog` that game's rows. */
export function matchScan(r: ScanReading, catalog: ScanRow[], opts: { foreignOk?: boolean } = {}): ScanResult {
  const none = (why: string): ScanResult => ({ kind: "none", ids: [], why });
  if (!r.isTradingCard) return none("no card in the photo");
  if (!opts.foreignOk && r.language && !/^en/i.test(r.language)) return none("only English cards for now");
  const read = normName(r.name);
  // A promo code the model filed as the set code ("SL9", "SM84", "BW87") when it read no number: tried as the number.
  const promoCode = !r.collectorNumber && r.setCode && /^[A-Z]{1,4}\s?\d{1,3}$/i.test(r.setCode.trim()) ? r.setCode : null;
  const key = numberKey(r.collectorNumber ?? promoCode);

  let sameNumber: ScanRow[] = [];
  if (key) {
    const ix = indexOf(catalog);
    sameNumber = ix.byKey.get(key) ?? [];
    if (!sameNumber.length && key.includes("/")) sameNumber = ix.byNumerator.get(numerator(key)) ?? [];
    // Digits only ("110" off a "SWSH110" promo, "3" off "03/53"): the cards whose number ends in them; the name must agree.
    if (/^\d+$/.test(key)) sameNumber = [...new Set([...sameNumber, ...(ix.byDigits.get(key) ?? [])])];
    if (sameNumber.length) {
      // No legible name to confirm the number: never "match", the visitor checks the picture.
      if (!read) return { kind: "pick", ids: order(sameNumber, r).slice(0, MAX_PICK).map((x) => x.id), why: "number only, the name was not legible" };
      const agree = sameNumber.filter((x) => nameAgrees(read, x, 0.75));
      if (agree.length) return finish(agree, r, "number and name agree");
    }
  }
  if (!read) return none("neither a name nor a number could be read");
  const byName = catalog.filter((x) => nameAgrees(read, x, 0.9));
  // A number one character off (a 0 read as 8, ST08 for ST06) on a card of the name we read: offered first, never the match.
  const near = key ? byName.filter((x) => { const k = numberKey(x.no); return !!k && editDistance(k, key) <= 1; }) : [];
  // A number that exists under another name: the model misread the name, or made the number up (eval run 1: it wrote
  // "LOB-EN001" on Yu-Gi-Oh! cards whose code it could not read). Near numbers first, then the name, then that number's cards.
  if (near.length || (sameNumber.length && !byName.length)) {
    const ids = [...order(near, r), ...order(byName, r), ...order(sameNumber, r)].map((x) => x.id);
    return { kind: "pick", ids: [...new Set(ids)].slice(0, MAX_PICK), why: near.length ? "the number was one character off" : "the number and the name disagree" };
  }
  // The number was missing or matches nothing: go by the name, set code and value first, and never call that certain.
  if (!byName.length) return none("nothing in the catalogue matches what was read");
  return { kind: "pick", ids: order(byName, r).slice(0, key ? MAX_PICK : MAX_NAME_PICK).map((x) => x.id), why: `matched by name only (${byName.length} printings)` };
}

/**
 * The printing (a key of the card's TCGplayer prices) to save, or null when the visitor must choose. The 1st Edition stamp
 * picks a 1st Edition key; a card with one printing takes it ("Normal" when it has no price yet).
 */
export function printingFor(prices: Record<string, number>, firstEdition: boolean): string | null {
  const keys = Object.keys(prices);
  if (!keys.length) return "Normal";
  const first = keys.filter((k) => /1st edition/i.test(k));
  if (firstEdition && first.length === 1) return first[0];
  const rest = firstEdition ? keys : keys.filter((k) => !/1st edition/i.test(k));
  return rest.length === 1 ? rest[0] : null;
}
