/**
 * Game catalogue helpers: status labels, Google Play links, screenshots, press kit assets, OG images.
 */
import fs from "node:fs";
import path from "node:path";
import { DEFAULT, GAMES, LANGS } from "./config";
import { loc, t } from "./i18n";

/** Find a game entry by slug. */
export function getGame(slug: string): any {
  return GAMES.find((g) => g.slug === slug);
}

/** Status label: the game's own label (e.g. a release month) or the generic one. */
export function statusText(g: any, lang: string): string {
  if (g.status_label) return loc(g.status_label, lang);
  return t(lang, "status")[g.status ?? "coming_soon"];
}

/** Short badge text (fits on one line on phones), falling back to statusText. */
export function badgeText(g: any, lang: string): string {
  return g.status_badge ? loc(g.status_badge, lang) : statusText(g, lang);
}

/** True when the game's Google Play page is open for pre-registration (not released yet). */
export function isPreregistration(g: any): boolean {
  return Boolean(g?.store?.google_play && g?.store?.preregistration);
}

/** Google Play listing URL with a language `hl` parameter (English keeps the canonical URL). */
export function playStoreUrl(g: any, lang: string): string | null {
  const play = g?.store?.google_play;
  if (!play) return null;
  const hl: Record<string, string> = {
    fr: "fr",
    es: "es",
    "pt-BR": "pt_BR",
    de: "de",
    it: "it",
    ja: "ja",
    ko: "ko",
    pl: "pl",
  };
  if (!hl[lang]) return play;
  const u = new URL(play);
  u.searchParams.set("hl", hl[lang]);
  return u.toString();
}

/** Official localized Google Play badge PNG stored under public/assets/badges/. */
export function playBadgeSrc(lang: string): string {
  const code = LANGS[lang] ? lang : DEFAULT;
  return `/assets/badges/google-play-${code}.png`;
}

/** Official localized "Pre-register on Google Play" badge PNG stored under public/assets/badges/. */
export function preregBadgeSrc(lang: string): string {
  const code = LANGS[lang] ? lang : DEFAULT;
  return `/assets/badges/google-play-prereg-${code}.png`;
}

/** Localized screenshot or trailer path (falls back to English when absent in public/). */
export function shot(src: string, lang: string): string {
  const pick = (l: string) => src.replace("{lang2}", l).replace("{tlang}", l);
  const own = pick(lang.toLowerCase());
  return "/" + (fs.existsSync(path.resolve("public", own)) ? own : pick(DEFAULT));
}

/** Language code for press-kit ZIP downloads, falling back to English. */
export function pressLang(lang: string): string {
  const l = lang.toLowerCase();
  return fs.existsSync(path.resolve("public/press", `sentence-press-kit-${l}.zip`)) ? l : DEFAULT;
}

/** Language code for press-page screenshots, falling back to English. */
export function pressShotsLang(lang: string): string {
  const l = lang.toLowerCase();
  const f = `press/shots/${l}/sentence-${l}-play-01-visiting.png`;
  return fs.existsSync(path.resolve("public", f)) ? l : DEFAULT;
}

/** 16:9 trailer download path, falling back to English when a language has none. */
export function pressTrailer16(lang: string): string {
  const l = lang.toLowerCase();
  const own = `press/sentence-trailer-${l}-16x9.mp4`;
  const fallback = `press/sentence-trailer-${DEFAULT}-16x9.mp4`;
  return "/" + (fs.existsSync(path.resolve("public", own)) ? own : fallback);
}

/** Open Graph share image (og-<lang>.png), falling back to English. */
export function ogImage(lang: string): string {
  const l = lang.toLowerCase();
  return fs.existsSync(path.resolve("public", `og-${l}.png`)) ? `og-${l}.png` : `og-${DEFAULT}.png`;
}
