/**
 * Brevo newsletter signup form handler (CORS with no-cors fallback).
 */
document.querySelectorAll<HTMLFormElement>("form.nl-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
    const msg = form.querySelector<HTMLElement>(".nl-msg");
    if (!btn || !msg) return;

    const show = (ok: boolean) => {
      msg.textContent = (ok ? form.dataset.ok : form.dataset.err) || "";
      msg.className = "nl-msg " + (ok ? "ok" : "err");
      msg.hidden = false;
    };

    btn.disabled = true;
    msg.hidden = true;

    const data = new FormData(form);
    let ok = false;

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: data,
        mode: "cors",
        headers: { Accept: "application/json" },
      });
      let json: any = null;
      try {
        json = await res.json();
      } catch {
        // Non-JSON response is still treated as success if HTTP status is ok
      }
      ok = res.ok && (!json || json.success !== false);
    } catch {
      try {
        await fetch(form.action, { method: "POST", body: data, mode: "no-cors" });
        ok = true;
      } catch {
        ok = false;
      }
    }

    show(ok);
    if (ok) form.reset();
    btn.disabled = false;
  });
});
