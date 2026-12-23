/**
 * Markdown rendering and localized legal document lookup.
 */
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { DATA_DIR, DEFAULT, LANGS } from "./config";
import { PAGES } from "./urls";

/** Studio-wide legal pages: pageKey -> URL slug / Markdown file stem. */
export const STUDIO_LEGAL_DOCS: Record<string, string> = {
  legal: "legal-notice",
  privacy: "privacy",
  terms: "terms",
};

/** Resolve a localized Markdown file under src/data/, falling back to English. */
export function localizedFile(pattern: string, lang: string): string {
  const p = path.join(DATA_DIR, pattern.replace("{lang}", lang));
  return fs.existsSync(p) ? p : path.join(DATA_DIR, pattern.replace("{lang}", DEFAULT));
}

/** Rewrite root-absolute internal links in rendered Markdown to the active language prefix. */
function localizeLinks(body: string, lang: string): string {
  const prefix = LANGS[lang].prefix;
  if (!prefix) return body;
  for (const suffix of Object.values(PAGES)) {
    if (suffix) {
      body = body.split(`href="/${suffix}"`).join(`href="/${prefix}${suffix}"`);
    }
  }
  return body;
}

/** Render a Markdown file to HTML and localize internal studio links. */
export function md(file: string, lang: string): string {
  const html = marked.parse(fs.readFileSync(file, "utf-8"), { async: false, gfm: true }) as string;
  return localizeLinks(html, lang);
}
