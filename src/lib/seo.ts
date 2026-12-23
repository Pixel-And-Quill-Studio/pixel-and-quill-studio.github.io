/**
 * Schema.org JSON-LD structured data builder.
 */
import { BASE, GAMES, ORIGIN, PUBLISHED, SITE } from "./config";
import { loc } from "./i18n";
import { playStoreUrl } from "./games";
import { absUrl } from "./urls";

/**
 * JSON-LD graph: Organization and WebSite on every page, plus VideoGame / SoftwareApplication
 * on the home and game pages. No offers, prices, or ratings.
 */
export function jsonLd(pageKey: string, lang: string): Record<string, unknown>[] {
  const about = loc(SITE.about, lang);
  const orgId = ORIGIN + "/#organization";
  const org: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: SITE.name,
    url: BASE,
    logo: {
      "@type": "ImageObject",
      url: BASE + "assets/brand/logo-email.png",
      width: 480,
      height: 368,
    },
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "138 avenue Victor Hugo",
      addressLocality: "Paris",
      postalCode: "75016",
      addressCountry: "FR",
    },
    description: about,
  };

  const socials = (SITE.socials ?? []).map((s: { url: string }) => s.url).filter(Boolean);
  if (socials.length) org.sameAs = socials;

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": ORIGIN + "/#website",
    url: BASE,
    name: SITE.name,
    description: about,
    publisher: { "@id": orgId },
    inLanguage: PUBLISHED,
  };

  const graph: Record<string, unknown>[] = [org, website];

  const addGame = (g: any) => {
    const node: Record<string, unknown> = {
      "@type": g.slug === "sentence" ? ["VideoGame", "SoftwareApplication"] : "SoftwareApplication",
      "@id": ORIGIN + "/#" + g.slug,
      name: `${loc(g.name, lang)}: ${loc(g.subtitle, lang)}`,
      url: absUrl(`game:${g.slug}`, lang),
      image: BASE + g.icon,
      description: loc(g.pitch, lang),
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
    };
    if (g.slug === "sentence") node.availableLanguage = PUBLISHED;
    const play = g.store?.google_play;
    if (play) {
      node.installUrl = playStoreUrl(g, lang) ?? play;
      node.sameAs = [play];
    }
    graph.push(node);
  };

  if (pageKey === "home") {
    for (const g of GAMES) addGame(g);
  } else if (pageKey.startsWith("game:")) {
    const slug = pageKey.split(":")[1];
    const g = GAMES.find((x: any) => x.slug === slug);
    if (g) addGame(g);
  }

  return graph;
}
