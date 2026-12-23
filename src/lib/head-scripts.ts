/**
 * Tiny pre-paint inline <head> scripts.
 *
 * These must stay inline in <head> (is:inline) so they run synchronously before first paint:
 *   1. langScript: redirects to the saved or browser language without flashing the wrong locale.
 *   2. CONSENT_BOOT_SCRIPT: sets data-pq-consent before paint so returning visitors never see the banner flash.
 *   (A third one-liner in Layout.astro adds html.nav-js before paint for the mobile hamburger menu.)
 */
import { CONSENT_KEY, CONSENT_TTL_MS, DEFAULT, LANGS, PUBLISHED } from "./config";
import { url } from "./urls";

function spacedJson(v: any): string {
  if (Array.isArray(v)) return "[" + v.map(spacedJson).join(", ") + "]";
  if (v && typeof v === "object") {
    return "{" + Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${spacedJson(x)}`).join(", ") + "}";
  }
  return JSON.stringify(v);
}

/**
 * Inline language-detection script: saved choice first, then browser languages (default-language pages only).
 * Search crawlers and social-preview bots are never redirected, so they can index every locale.
 */
export function langScript(page: string, lang: string): string {
  const alternates = Object.fromEntries(PUBLISHED.map((c) => [c.toLowerCase(), url(page, c)]));
  const supported = Object.keys(LANGS).map((c) => c.toLowerCase());
  const isDefault = lang === DEFAULT ? "true" : "false";
  return (
    "(function(){try{" +
    "if(/bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|whatsapp|telegram|applebot|yandex|baidu|duckduck|semrush|ahrefs|ia_archiver|twitterbot|linkedinbot|discordbot|google-inspectiontool|storebot-google|googleother|google-read-aloud|mediapartners-google|bytespider/i.test(navigator.userAgent||''))return;" +
    `var A=${spacedJson(alternates)},S=${spacedJson(supported)},cur=${JSON.stringify(lang.toLowerCase())},D=${isDefault};` +
    "var want=null,s=localStorage.getItem('pq-lang');" +
    "if(s&&A[s]){want=s}else if(D){" +
    "var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];" +
    "for(var i=0;i<L.length&&!want;i++){var l=(L[i]||'').toLowerCase(),b=l.split('-')[0];" +
    "var c=S.indexOf(l)>=0?l:(b==='pt'?'pt-br':(S.indexOf(b)>=0?b:null));" +
    "if(c){want=A[c]?c:'en'}}}" +
    "if(want&&want!==cur&&A[want]){location.replace(A[want]+location.hash)}" +
    "}catch(e){}})();"
  );
}

/** Early head script: hide the cookie banner for returning visitors before first paint. Does not load gtag. */
export const CONSENT_BOOT_SCRIPT =
  "(function(){try{" +
  `var k=${JSON.stringify(CONSENT_KEY)},raw=localStorage.getItem(k);` +
  "if(!raw)return;var d=JSON.parse(raw);" +
  "if(!d||!d.choice||!d.at)return;" +
  `if(Date.now()-d.at>${CONSENT_TTL_MS}){localStorage.removeItem(k);return;}` +
  "document.documentElement.setAttribute('data-pq-consent',d.choice);" +
  "}catch(e){}})();";
