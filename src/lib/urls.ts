/**
 * URL registry, localized route builders, legacy redirect map, and full page list.
 */
import { DEFAULT, GAMES, LANGS, ORIGIN, PUBLISHED } from "./config";
import { updateGames, updateTabKey } from "./updates";

export const PAGES: Record<string, string> = {
  home: "",
  games: "games/",
  contact: "contact/",
  updates: "updates/",
  press: "press/",
  legal: "legal-notice/",
  privacy: "privacy/",
  terms: "terms/",
};

for (const g of GAMES) {
  PAGES[`game:${g.slug}`] = `${g.slug}/`;
  // Game-specific legal documents, e.g. /one-last-heist/privacy/
  for (const doc of Object.keys(g.legal_docs ?? {})) {
    PAGES[`game:${g.slug}:${doc}`] = `${g.slug}/${doc}/`;
  }
}

// One updates tab per game, e.g. /updates/sentence/ and /updates/one-last-heist/
for (const g of updateGames()) {
  PAGES[updateTabKey(g.slug)] = `updates/${g.slug}/`;
}

/** Root-absolute URL of a page in a language, e.g. /fr/privacy/. */
export function url(page: string, lang: string): string {
  return "/" + LANGS[lang].prefix + PAGES[page];
}

/** Absolute URL of a page in a language, e.g. https://pixelandquillstudio.com/fr/privacy/. */
export function absUrl(page: string, lang: string): string {
  return ORIGIN + url(page, lang);
}

/**
 * Static path entries for the optional [...lang] folder:
 * English lives at the root (lang: undefined), other published languages under /<code>/.
 */
export function langPaths() {
  return PUBLISHED.map((lang) => ({
    params: { lang: LANGS[lang].prefix.replace(/\/$/, "") || undefined },
    props: { lang },
  }));
}

// Old URLs (French at the root, English as *-en.html) that must keep redirecting.
export const LEGACY: Record<string, [string, string]> = {
  "en.html": ["home", "en"],
  "jeux/index.html": ["games", "fr"],
  "contact.html": ["contact", "fr"],
  "contact-en.html": ["contact", "en"],
  "mentions-legales.html": ["legal", "fr"],
  "legal-notice.html": ["legal", "en"],
};

for (const g of GAMES) {
  for (const [old, target] of Object.entries<any>(g.legacy_paths ?? {})) {
    LEGACY[old] = [target.page, target.lang];
  }
}

/** Target URL and language of a legacy path (unpublished languages fall back to default). */
export function legacyTarget(old: string): { target: string; lang: string } {
  let [key, lang] = LEGACY[old];
  if (!PUBLISHED.includes(lang)) lang = DEFAULT;
  return { target: url(key, lang), lang };
}

export interface PageEntry {
  key: string;
  lang: string;
  kind: string;
  game?: any;
  doc?: string;
}

/** Complete list of regular pages across all published languages (used by sitemap.xml). */
export function allPages(): PageEntry[] {
  const out: PageEntry[] = [];
  for (const lang of PUBLISHED) {
    out.push({ key: "home", lang, kind: "home" });
    out.push({ key: "games", lang, kind: "games" });
    out.push({ key: "contact", lang, kind: "contact" });
    // /updates/ is a canonical alias of the first game's tab and is left out of the sitemap.
    for (const g of updateGames()) {
      out.push({ key: updateTabKey(g.slug), lang, kind: "updates" });
    }
    out.push({ key: "press", lang, kind: "press" });
    for (const k of ["legal", "privacy", "terms"]) {
      out.push({ key: k, lang, kind: "legal" });
    }
    for (const g of GAMES) {
      out.push({ key: `game:${g.slug}`, lang, kind: "game", game: g });
      for (const d of Object.keys(g.legal_docs ?? {})) {
        out.push({ key: `game:${g.slug}:${d}`, lang, kind: "gamedoc", game: g, doc: d });
      }
    }
  }
  return out;
}
