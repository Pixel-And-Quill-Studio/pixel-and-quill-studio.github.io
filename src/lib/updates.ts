/**
 * Updates / Nouveautés helpers: one tab per game, page keys and canonical URLs.
 *
 * URL scheme (localized like every other page, English at the root):
 *   /updates/                  Sentence tab content; canonical alias kept for the nav link
 *   /updates/sentence/         Sentence tab (canonical Sentence page)
 *   /updates/<game-slug>/      tab of any other game, e.g. /updates/one-last-heist/
 */
import { GAMES, UPDATES } from "./config";

/** Games that have at least one updates entry, in games.json order. */
export function updateGames(): any[] {
  const withEntries = new Set(UPDATES.releases.map((r: any) => r.game ?? "sentence"));
  return GAMES.filter((g: any) => withEntries.has(g.slug));
}

/** First tab (Sentence): also the game shown on /updates/. */
export function defaultUpdateGame(): any {
  return updateGames()[0];
}

/** Page key of a game tab, e.g. "updates:sentence". */
export function updateTabKey(slug: string): string {
  return "updates:" + slug;
}

/** Entries of one game, in updates.json order. */
export function updatesOf(slug: string): any[] {
  return UPDATES.releases.filter((r: any) => (r.game ?? "sentence") === slug);
}

function versionParts(v: string): number[] {
  return String(v).split(".").map((n) => parseInt(n, 10) || 0);
}

function compareVersions(a: string, b: string): number {
  const A = versionParts(a);
  const B = versionParts(b);
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    const d = (A[i] ?? 0) - (B[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

/**
 * Latest versioned entry of a game (highest version number), or null when the game
 * has no versioned entry (e.g. a pre-registration announcement only).
 */
export function latestVersionEntry(slug: string): any | null {
  let best: any | null = null;
  for (const r of updatesOf(slug)) {
    if (!r.version) continue;
    if (!best || compareVersions(r.version, best.version) > 0) best = r;
  }
  return best;
}

/** Localized "Latest version" pill label, taken from the tag stored in updates.json. */
export function latestTag(): any {
  return UPDATES.releases.find((r: any) => r.tag)?.tag;
}
