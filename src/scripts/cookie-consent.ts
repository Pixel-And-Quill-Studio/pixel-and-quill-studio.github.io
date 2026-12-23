/**
 * Cookie consent banner and conditional Google Analytics 4 loader.
 * - Stores the user's choice ("accepted" | "refused") for 6 months in localStorage.
 * - Loads gtag.js ONLY after explicit acceptance.
 * - Deletes GA cookies on refusal or withdrawal.
 */
declare global {
  interface Window {
    __pqGaLoaded?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const KEY = "pq-cookie-consent";
const TTL_MS = 183 * 24 * 60 * 60 * 1000; // 6 months
const GA_ID = "G-7VHPQT581J";
const GA_COOKIE_EXPIRES = 33696000; // 13 months in seconds

function getChoice(): string | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data?.choice || !data?.at) return null;
    if (Date.now() - data.at > TTL_MS) {
      localStorage.removeItem(KEY);
      return null;
    }
    return data.choice;
  } catch {
    return null;
  }
}

function saveChoice(choice: "accepted" | "refused"): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Ignore storage errors
  }
  document.documentElement.setAttribute("data-pq-consent", choice);
  document.documentElement.removeAttribute("data-pq-banner");
}

function showBanner(): void {
  document.documentElement.setAttribute("data-pq-banner", "open");
  const banner = document.getElementById("pq-cookies");
  banner?.removeAttribute("hidden");
  document.getElementById("pq-cookie-accept")?.focus();
}

function hideBanner(): void {
  document.documentElement.removeAttribute("data-pq-banner");
}

function deleteGaCookies(): void {
  const parts = document.cookie.split(";");
  const host = location.hostname;
  const domains = [host, "." + host];
  if (host.startsWith("www.")) {
    const root = host.slice(4);
    domains.push(root, "." + root);
  }

  for (const part of parts) {
    const name = part.split("=")[0].trim();
    if (
      name === "_ga" ||
      name.startsWith("_ga_") ||
      name === "_gid" ||
      name === "_gat" ||
      name.startsWith("_gat_")
    ) {
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;SameSite=Lax`;
      for (const domain of domains) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${domain};SameSite=Lax`;
      }
    }
  }
}

function loadGA(): void {
  if (window.__pqGaLoaded) return;
  window.__pqGaLoaded = true;

  window.dataLayer = window.dataLayer || [];
  // gtag.js expects the native Arguments object in dataLayer (not a plain Array).
  function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  }
  window.gtag = gtag;

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: GA_COOKIE_EXPIRES,
    cookie_flags: "SameSite=Lax;Secure",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function denyGA(): void {
  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  deleteGaCookies();
}

function accept(): void {
  saveChoice("accepted");
  hideBanner();
  loadGA();
}

function refuse(): void {
  saveChoice("refused");
  hideBanner();
  denyGA();
}

function init(): void {
  document.getElementById("pq-cookie-accept")?.addEventListener("click", accept);
  document.getElementById("pq-cookie-refuse")?.addEventListener("click", refuse);

  document.querySelectorAll("[data-cookie-settings]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      showBanner();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.documentElement.getAttribute("data-pq-banner") === "open") {
      hideBanner();
      document.querySelector<HTMLElement>("[data-cookie-settings]")?.focus();
    }
  });

  const choice = getChoice();
  if (choice) document.documentElement.setAttribute("data-pq-consent", choice);
  if (choice === "accepted") loadGA();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
