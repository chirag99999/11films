import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap and ScrollTrigger are safe to import on the server; registering the
// plugin is only done in the browser, once, before any component uses it.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger };
