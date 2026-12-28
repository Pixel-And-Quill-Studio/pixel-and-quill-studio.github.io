import { trackEvent } from "./analytics";

/**
 * Brevo newsletter signup form handler.
 * Uses Brevo's official CORS AJAX endpoint (?isAjax=1) with strict JSON
 * confirmation. Never falls back to opaque no-cors requests (which caused
 * double submissions and unconfirmed success messages).
 */
document.querySelectorAll<HTMLFormElement>("form.nl-form").forEach((form) => {
  if (form.dataset.pqBound === "1") return;
  form.dataset.pqBound = "1";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
    const msg = form.querySelector<HTMLElement>(".nl-msg");
    if (!btn || !msg || btn.disabled) return;

    const show = (ok: boolean) => {
      msg.textContent = (ok ? form.dataset.ok : form.dataset.err) || "";
      msg.className = "nl-msg " + (ok ? "ok" : "err");
      msg.hidden = false;
    };

    const honeypot = form.querySelector<HTMLInputElement>('input[name="email_address_check"]');
    if (honeypot && honeypot.value.trim() !== "") {
      show(false);
      return;
    }

    btn.disabled = true;
    msg.hidden = true;

    const data = new FormData(form);
    const sep = form.action.includes("?") ? "&" : "?";
    const ajaxUrl = form.action + sep + "isAjax=1";
    let ok = false;

    try {
      const res = await fetch(ajaxUrl, {
        method: "POST",
        body: data,
        mode: "cors",
        headers: { Accept: "application/json" },
      });
      let json: { success?: unknown } | null = null;
      try {
        json = await res.json();
      } catch {
        json = null;
      }
      ok = res.ok && json !== null && json.success === true;
    } catch {
      ok = false;
    }

    show(ok);
    if (ok) {
      form.reset();
      trackEvent("newsletter_signup", {
        page_lang: document.documentElement.lang || "en",
      });
    }
    btn.disabled = false;
  });
});
