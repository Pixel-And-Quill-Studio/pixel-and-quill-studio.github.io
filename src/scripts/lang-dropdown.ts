/**
 * Language dropdown behavior:
 * - Saves the chosen language in localStorage ("pq-lang") when a language link is clicked.
 * - Keeps aria-expanded in sync with <details class="lang-drop">.
 * - Closes the dropdown on Escape or when clicking outside.
 */
document.querySelectorAll<HTMLAnchorElement>("a[data-lang]").forEach((link) => {
  link.addEventListener("click", () => {
    try {
      if (link.dataset.lang) localStorage.setItem("pq-lang", link.dataset.lang);
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
  });
});

document.querySelectorAll<HTMLDetailsElement>("details.lang-drop").forEach((details) => {
  const summary = details.querySelector("summary");
  if (!summary) return;

  details.addEventListener("toggle", () => {
    summary.setAttribute("aria-expanded", details.open ? "true" : "false");
  });

  details.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && details.open) {
      details.open = false;
      summary.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (details.open && event.target instanceof Node && !details.contains(event.target)) {
      details.open = false;
    }
  });
});
