// Reading the card files (server only). The ONE seam between pages and data/: if the catalogue outgrows a function bundle, change
// where these read from, not the pages. A missing or unreadable file gives the empty value, never an error page.
import fs from "node:fs";
import path from "node:path";
import type { CardRow, CardSet, DetailsFile, HistoryFile, Point, SearchRow, SetFile, SetsFile, TopFile } from "./cards";
import type { OffersFile } from "./stores/match";
import type { BuylistFile } from "./buylist";
import { STORE_HISTORY_DIR } from "./store-history";
import { gameBySlug, LIVE_GAMES, type Game } from "../site.config";

const root = () => process.env.TSDB_DATA_DIR || path.join(process.cwd(), "data");
const memo = new Map<string, unknown>();
const SAFE = /^[a-z0-9-]+$/;

function read<T>(file: string, fallback: T): T {
  if (memo.has(file)) return memo.get(file) as T;
  let v: T = fallback;
  try {
    v = JSON.parse(fs.readFileSync(path.join(root(), file), "utf8")) as T;
  } catch {
    // Missing or unreadable.
  }
  memo.set(file, v);
  return v;
}

export interface Meta {
  generatedAt: string;
  games: Record<string, { sets: number; cards: number; priced: number; indexed: number; generatedAt: string }>;
}
export const readMeta = (): Meta => read<Meta>("meta.json", { generatedAt: "", games: {} });
/** Live games the import has cards for, biggest catalogue first after the config's first three. A live game with fewer than MIN_GAME_CARDS cards (none yet, or a stub like Naruto's 3 on 18 Nov) has no page. */
export const MIN_GAME_CARDS = 50;
export const shownGames = (): Game[] => LIVE_GAMES.filter((g) => (readMeta().games[g.slug]?.cards ?? 0) >= MIN_GAME_CARDS);
export const shownGame = (slug: string): Game | null => shownGames().find((g) => g.slug === slug) ?? null;
export const readSets = (game: string): SetsFile => (gameBySlug(game) ? read<SetsFile>(`cards/${game}/sets.json`, { generatedAt: "", source: "", sets: [] }) : { generatedAt: "", source: "", sets: [] });
export const readTop = (game: string): TopFile => (gameBySlug(game) ? read<TopFile>(`cards/${game}/top.json`, { top: [], up: [], down: [] }) : { top: [], up: [], down: [] });
export const readSearch = (game: string): SearchRow[] => (gameBySlug(game) ? read<SearchRow[]>(`cards/${game}/search.json`, []) : []);
export const setBySlug = (game: string, slug: string): CardSet | null => readSets(game).sets.find((s) => s.slug === slug) ?? null;
export function readSet(game: string, slug: string): CardRow[] {
  if (!gameBySlug(game) || !SAFE.test(slug)) return [];
  return read<SetFile>(`cards/${game}/sets/${slug}.json`, { slug, cards: [] }).cards;
}
// Price history is NOT bundled into the functions (next.config.js): it grows every day and would push data/ past a function's
// size. Locally (dev, tests, the import) it is read from disk; on Vercel from this repository's raw file at the deployed commit
// (the repo is public, and the page is cached a day, so a set's file is fetched about once a day per page).
const HISTORY_RAW = "https://raw.githubusercontent.com/Specifxx/tcgsinglesdb";
const rawMemo = new Map<string, Promise<unknown>>();
/** One unbundled data file (history, details): from disk when present, else this repository's raw copy at the deployed commit. */
async function rawFile<T extends object>(rel: string): Promise<T> {
  const local = path.join(root(), rel);
  if (fs.existsSync(local)) return read<T>(rel, {} as T);
  const sha = process.env.VERCEL_GIT_COMMIT_SHA || "main";
  const key = `${sha}/${rel}`;
  if (!rawMemo.has(key)) {
    // The URL is pinned to one commit, so the file never changes under it: let Next's Data Cache keep it. Without this
    // every cold function instance re-downloads and re-parses the set's details and history files (up to ~1.3 MB each)
    // on the first card view it serves, which is Fluid CPU on the bill (8 Dec cost review).
    const p = fetch(`${HISTORY_RAW}/${sha}/data/${rel}`, { cache: "force-cache", signal: AbortSignal.timeout(4000) })
      .then((r) => (r.ok ? (r.json() as Promise<T>) : ({} as T)))
      .catch(() => ({}) as T);
    if (rawMemo.size > 200) rawMemo.clear();
    rawMemo.set(key, p);
  }
  return rawMemo.get(key) as Promise<T>;
}
const historyFile = (game: string, slug: string) => rawFile<HistoryFile>(`history/${game}/${slug}.json`);
/** TCGplayer's own fields for one card (type, HP, attacks, text, artist…), written by the import (lib/cards.ts detailsOfGroup). */
export async function readDetails(game: string, slug: string, id: number): Promise<[string, string][]> {
  if (!gameBySlug(game) || !SAFE.test(slug)) return [];
  return (await rawFile<DetailsFile>(`details/${game}/${slug}.json`))[String(id)] ?? [];
}
export async function readHistory(game: string, slug: string, id: number): Promise<Point[]> {
  if (!gameBySlug(game) || !SAFE.test(slug)) return [];
  return (await historyFile(game, slug))[String(id)] ?? [];
}
/** The card's cheapest in-stock US store price history (data/history/_stores, lib/store-history.ts), read like the history. */
export async function readStoreHistory(game: string, slug: string, id: number): Promise<Point[]> {
  if (!gameBySlug(game) || !SAFE.test(slug)) return [];
  return (await historyFile(`${STORE_HISTORY_DIR}/${game}`, slug))[String(id)] ?? [];
}
/** Store rows for one set (data/offers/<game>/<set>.json, written by scripts/stores.ts crawl), and who the stores are. */
export function readOffers(game: string, slug: string): OffersFile {
  if (!gameBySlug(game) || !SAFE.test(slug)) return {};
  return read<OffersFile>(`offers/${game}/${slug}.json`, {});
}
export const readStoreNames = (): Record<string, { name: string; base: string }> => read<{ stores?: Record<string, { name: string; base: string }> }>("stores/meta.json", {}).stores ?? {};
/** Cash buy prices for one set (data/buylist/<game>/<set>.json, written by scripts/buylist.ts). */
export function readBuylist(game: string, slug: string): BuylistFile {
  if (!gameBySlug(game) || !SAFE.test(slug)) return {};
  return read<BuylistFile>(`buylist/${game}/${slug}.json`, {});
}
export const readBuylistTop = () => read<{ set: string; setName: string; slug: string; n: string; no?: string; id: number; row: import("./buylist").BuyRow; market: number }[]>("buylist/top.json", []);
export const readBuylistMeta = () => read<{ at: string; buyers: Record<string, { readAt: string; matched: number }> }>("buylist/meta.json", { at: "", buyers: {} });
/** For tests: forget what was read. */
export const resetStore = () => memo.clear();
