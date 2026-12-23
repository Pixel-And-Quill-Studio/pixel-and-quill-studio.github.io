/**
 * Mobile / tablet hamburger menu (active up to 799px).
 * Without JS, html.nav-js is never set and the navigation links stay visible in the header.
 */
const header = document.querySelector<HTMLElement>("header.top");

if (header) {
  const toggleBtn = header.querySelector<HTMLButtonElement>(".nav-toggle");
  const menu = header.querySelector<HTMLElement>("nav.menu");
  const langDrop = header.querySelector<HTMLDetailsElement>("details.lang-drop");

  if (toggleBtn && menu) {
    const mq = window.matchMedia("(max-width:799px)");

    const isOpen = () => header.classList.contains("nav-open");

    const setOpen = (open: boolean) => {
      header.classList.toggle("nav-open", open);
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      const label = open ? toggleBtn.dataset.labelClose : toggleBtn.dataset.labelOpen;
      if (label) toggleBtn.setAttribute("aria-label", label);
      if (open && langDrop?.open) langDrop.open = false;
    };

    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!isOpen());
    });

    menu.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a") && isOpen()) {
        setOpen(false);
      }
    });

    langDrop?.addEventListener("toggle", () => {
      if (langDrop.open && isOpen()) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (
        isOpen() &&
        event.target instanceof Node &&
        !menu.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    const onMediaChange = () => {
      if (!mq.matches && isOpen()) setOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onMediaChange);
    else mq.addListener(onMediaChange);

    window.addEventListener("pageshow", () => {
      if (isOpen()) setOpen(false);
    });
  }
}
