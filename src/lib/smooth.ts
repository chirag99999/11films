import type Lenis from "lenis";

// One Lenis instance for the whole site, created in the root layout.
let lenis: Lenis | null = null;
let locks = 0;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Scroll the page, through Lenis when it is running so both stay in sync. */
export function scrollToY(y: number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(y, { immediate, force: true, duration: 1.2 });
  } else {
    window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  }
}

/** Stop page scrolling while a modal or menu is open. Calls must be paired. */
export function lockScroll(locked: boolean) {
  locks = Math.max(0, locks + (locked ? 1 : -1));
  const on = locks > 0;
  document.documentElement.classList.toggle("scroll-locked", on);
  if (lenis) {
    if (on) lenis.stop();
    else lenis.start();
  }
}
