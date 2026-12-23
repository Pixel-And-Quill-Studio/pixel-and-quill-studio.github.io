/**
 * Studio configuration, loaded JSON datasets, and shared constants.
 *
 * Data sources (all under src/data/):
 *   site.json          studio identity and language list
 *   games.json         catalogue of games
 *   updates.json       Sentence changelog entries
 *   i18n/<lang>.json   UI strings (see i18n.ts)
 *   content/legal/     studio-wide legal Markdown files
 *   content/games/     game-specific Markdown files
 */
import path from "node:path";
import siteData from "../data/site.json";
import gamesData from "../data/games.json";
import updatesData from "../data/updates.json";

export interface LangConfig {
  code: string;
  label: string;
  name: string;
  locale: string;
  prefix: string;
  published: boolean;
}

export const DATA_DIR = path.resolve("src/data");
export const SITE: any = siteData;
export const GAMES: any[] = (gamesData as any).games;
export const UPDATES: any = updatesData;

export const BASE = SITE.url.replace(/\/+$/, "") + "/";
export const ORIGIN = BASE.replace(/\/$/, "");
export const DEFAULT: string = SITE.default_language;

export const LANGS: Record<string, LangConfig> = Object.fromEntries(
  SITE.languages.map((l: LangConfig) => [l.code, l])
);

export const PUBLISHED: string[] = SITE.languages
  .filter((l: LangConfig) => l.published)
  .map((l: LangConfig) => l.code);

// Public token for Facebook domain verification (rendered on home pages only).
export const FB_DOMAIN_VERIFICATION = "z5867vdmxg2tzpp1zln0nvqnqm39xi";

// Google Analytics 4 measurement ID (loaded only after explicit user consent).
export const GA_MEASUREMENT_ID = "G-7VHPQT581J";
export const CONSENT_KEY = "pq-cookie-consent";
export const CONSENT_TTL_MS = 183 * 24 * 60 * 60 * 1000; // 6 months
export const GA_COOKIE_EXPIRES = 33696000; // 13 months in seconds
