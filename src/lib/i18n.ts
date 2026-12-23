/**
 * Internationalization helpers: UI string lookup and localized object picking.
 */
import fs from "node:fs";
import path from "node:path";
import { DATA_DIR, DEFAULT, LANGS } from "./config";

const I18N: Record<string, any> = {};
for (const code of Object.keys(LANGS)) {
  const file = path.join(DATA_DIR, "i18n", `${code}.json`);
  I18N[code] = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf-8")) : {};
}

/** Interface string for a language, falling back to the default language (English). */
export function t(lang: string, key: string): any {
  return I18N[lang]?.[key] ?? I18N[DEFAULT][key];
}

/** Optional interface string without fallback (returns undefined when absent). */
export function tOwn(lang: string, key: string): any {
  return I18N[lang]?.[key];
}

/** Pick a localized value from a { [lang]: value } map, falling back to English. */
export function loc(value: any, lang: string): any {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[lang] ?? value[DEFAULT];
  }
  return value;
}
