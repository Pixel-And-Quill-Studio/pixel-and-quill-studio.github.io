import { trackEvent } from "./analytics";

/**
 * Brevo newsletter signup form handler.
 * Uses Brevo's official CORS AJAX endpoint (?isAjax=1) with strict JSON
 * confirmation. Never falls back to opaque no-cors requests (which caused
 * double submissions and unconfirmed success messages).
 */
type TurnstileSize = "compact" | "flexible";

interface TurnstileAPI {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
  getResponse(widgetId: string): string | undefined;
}

type TurnstileWindow = Window & {
  turnstile?: TurnstileAPI;
  pqTurnstileReady?: () => void;
};
const win = window as TurnstileWindow;

let loading: Promise<TurnstileAPI> | null = null;

function loadTurnstile(): Promise<TurnstileAPI> {
  if (win.turnstile) return Promise.resolve(win.turnstile);
  if (loading) return loading;

  loading = new Promise<TurnstileAPI>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=pqTurnstileReady";
    script.async = true;
    script.defer = true;

    const fail = () => {
      window.clearTimeout(timer);
      script.remove();
      delete win.pqTurnstileReady;
      loading = null;
      reject(new Error("Turnstile could not be loaded"));
    };
    const timer = window.setTimeout(fail, 15000);
    win.pqTurnstileReady = () => {
      if (!win.turnstile) {
        fail();
        return;
      }
      window.clearTimeout(timer);
      delete win.pqTurnstileReady;
      resolve(win.turnstile);
    };
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return loading;
}

document.querySelectorAll<HTMLFormElement>("form.nl-form").forEach((form) => {
  if (form.dataset.pqBound === "1") return;
  form.dataset.pqBound = "1";

  const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
  const msg = form.querySelector<HTMLElement>(".nl-msg");
  const container = form.querySelector<HTMLElement>(".nl-captcha");
  const tokenInput = form.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]');
  if (!btn || !msg || !container || !tokenInput) return;

  let widgetId: string | undefined;
  let size: TurnstileSize | undefined;
  let token = "";
  let pending: Promise<void> | null = null;
  let failed = false;
  let submitting = false;

  const setToken = (value: string) => {
    token = value;
    tokenInput.value = value;
  };

  const showMessage = (text: string, ok = false) => {
    msg.textContent = text;
    msg.className = "nl-msg " + (ok ? "ok" : "err");
    msg.hidden = false;
  };

  const show = (ok: boolean) => {
    showMessage((ok ? form.dataset.ok : form.dataset.err) || "", ok);
  };

  const desiredSize = (): TurnstileSize =>
    container.getBoundingClientRect().width < 300 ? "compact" : "flexible";

  const captchaError = () => {
    setToken("");
    failed = true;
    if (!submitting) showMessage(form.dataset.captchaError || form.dataset.err || "");
  };

  const render = (api: TurnstileAPI) => {
    setToken("");
    failed = false;
    size = desiredSize();
    const renderedSize = size;
    widgetId = api.render(container, {
      sitekey: form.dataset.sitekey,
      language: document.documentElement.lang || form.dataset.lang || "en",
      size: renderedSize,
      theme: "dark",
      "response-field": false,
      callback: (value: string) => {
        failed = false;
        setToken(value);
        if (!submitting && (msg.textContent === form.dataset.captcha || msg.textContent === form.dataset.captchaError)) {
          msg.hidden = true;
          msg.textContent = "";
        }
      },
      "expired-callback": () => setToken(""),
      "timeout-callback": () => setToken(""),
      "error-callback": () => {
        captchaError();
        return true;
      },
      "unsupported-callback": captchaError,
    });
    if (widgetId === undefined) throw new Error("Turnstile could not be rendered");
  };

  const ensureWidget = (): Promise<void> => {
    if (widgetId !== undefined) return Promise.resolve();
    if (pending) return pending;
    pending = loadTurnstile()
      .then((api) => {
        if (widgetId === undefined) render(api);
      })
      .catch(() => {
        captchaError();
      })
      .finally(() => {
        pending = null;
      });
    return pending;
  };

  const resetWidget = () => {
    setToken("");
    if (widgetId === undefined || !win.turnstile) return;
    try {
      const nextSize = desiredSize();
      if (nextSize !== size) {
        win.turnstile.remove(widgetId);
        widgetId = undefined;
        render(win.turnstile);
      } else {
        failed = false;
        win.turnstile.reset(widgetId);
      }
    } catch {
      captchaError();
    }
  };

  for (const name of ["focusin", "pointerdown", "input", "change"]) {
    form.addEventListener(name, (event) => {
      // Opening the privacy policy does not need to load the captcha.
      if (event.target instanceof Element && event.target.closest("a")) return;
      void ensureWidget();
    });
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => {
      if (widgetId !== undefined && !submitting && container.getBoundingClientRect().width > 0 && desiredSize() !== size) {
        resetWidget();
      }
    });
    observer.observe(container);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting || btn.disabled) return;

    const honeypot = form.querySelector<HTMLInputElement>('input[name="email_address_check"]');
    if (honeypot && honeypot.value.trim() !== "") {
      show(false);
      resetWidget();
      return;
    }

    const currentToken = widgetId !== undefined ? win.turnstile?.getResponse(widgetId) : "";
    if (!token || !currentToken || currentToken !== token) {
      setToken("");
      if (widgetId === undefined) {
        void ensureWidget();
      } else if (failed) {
        resetWidget();
      }
      showMessage(form.dataset.captcha || form.dataset.err || "");
      return;
    }

    submitting = true;
    btn.disabled = true;
    msg.hidden = true;

    const data = new FormData(form);
    data.set("cf-turnstile-response", token);
    setToken("");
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

    submitting = false;
    if (ok) {
      form.reset();
      trackEvent("newsletter_signup", {
        page_lang: document.documentElement.lang || "en",
      });
    }
    resetWidget();
    show(ok);
    btn.disabled = false;
  });
});
