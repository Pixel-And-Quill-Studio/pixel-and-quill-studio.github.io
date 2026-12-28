/**
 * Consent-gated GA4 custom event helper and Google Play click tracker.
 * Events are sent ONLY after the user has explicitly accepted analytics cookies
 * (data-pq-consent="accepted") and gtag.js is initialized.
 */
declare global {
  interface Window {
    __pqPlayTrackingBound?: boolean;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (document.documentElement.getAttribute("data-pq-consent") !== "accepted") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params ?? {});
}

function initPlayStoreTracking(): void {
  if (window.__pqPlayTrackingBound) return;
  window.__pqPlayTrackingBound = true;

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;

    let parsed: URL;
    try {
      parsed = new URL(link.href, location.href);
    } catch {
      return;
    }

    if (parsed.hostname === "play.google.com") {
      trackEvent("play_store_click", {
        link_url: parsed.href,
        page_lang: document.documentElement.lang || "en",
      });
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPlayStoreTracking);
} else {
  initPlayStoreTracking();
}
