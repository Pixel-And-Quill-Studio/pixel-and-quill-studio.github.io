import type { APIRoute } from "astro";
import { ORIGIN } from "../../lib/config";
import { t } from "../../lib/i18n";
import { LEGACY, legacyTarget } from "../../lib/urls";

/** Lightweight redirect stubs for old nested URLs (e.g. /jeux/index.html, /sentence/privacy-fr.html). */
export function getStaticPaths() {
  return Object.keys(LEGACY)
    .filter((o) => o.includes("/"))
    .map((old) => {
      const [dir, file] = old.split("/");
      return { params: { dir, legacy: file.replace(/\.html$/, "") }, props: { old } };
    });
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

export const GET: APIRoute = ({ props }) => {
  const { target, lang } = legacyTarget(props.old as string);
  const full = ORIGIN + target;
  const text = escapeHtml(t(lang, "redirect_text"));
  const body = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="google-adsense-account" content="ca-pub-4074506497776412"><meta name="robots" content="noindex">
<title>${text}</title>
<link rel="canonical" href="${full}"><meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)}+location.hash)</script></head>
<body><p>${text} <a href="${target}">${full}</a></p></body></html>
`;
  return new Response(body, { headers: { "Content-Type": "text/html; charset=utf-8" } });
};
