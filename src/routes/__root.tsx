import {
  Outlet,
  createRootRoute,
  Link,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Logo, BrandLogo } from "@/components/Logo";
import { Cursor } from "@/components/Cursor";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, lockScroll, setLenis } from "@/lib/smooth";
import styles from "@/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "11:11 Pictures — Films, stories and the people who make them" },
      {
        name: "description",
        content:
          "11:11 Pictures is a film production house. Enter the frame: features, shorts, commercials and music films, made slowly and with care.",
      },
      { name: "theme-color", content: "#10100F" },
      { property: "og:title", content: "11:11 Pictures" },
      {
        property: "og:description",
        content: "Stories that remain after the screen goes dark.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: styles },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Homemade+Apple&display=swap",
      },
    ],
  }),
  component: RootComponent,
});

const navLinks = [
  { to: "/films", label: "Work" },
  { to: "/archive", label: "Archive" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close menu automatically on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Stop page scrolling while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    return () => lockScroll(false);
  }, [menuOpen]);

  // Tuck the header away while scrolling down, bring it back on the way up,
  // and give it a backdrop once the page has moved off the top.
  const headerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 40);
      header.classList.toggle("is-hidden", y > lastY && y > 160 && !menuOpen);
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [menuOpen, pathname]);

  return (
    <>
      <header
        ref={headerRef}
        id="site-nav"
        className="site-header fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-10 md:py-6"
      >
        <Link
          to="/"
          aria-label="11:11 Pictures — home"
          className="flex items-center gap-2.5 sm:gap-3 text-cream focus:outline-none"
        >
          <Logo className="h-5 w-auto sm:h-6" />
          <span className="font-script text-sm sm:text-base italic leading-none">11:11</span>
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav className="hidden items-center gap-6 md:flex md:gap-8">
          {[
            ...navLinks.slice(0, 3),
            { to: "/services", label: "Services" } as const,
            navLinks[3],
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-meta link-line text-cream/80 transition-colors hover:text-cream"
              activeProps={{ className: "text-meta link-line text-cream" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 rounded-full border border-cream/20 bg-warm-black/60 px-3.5 py-1.5 backdrop-blur-md transition-colors hover:border-cream/50 md:hidden"
        >
          <span className="text-meta text-[0.625rem] text-cream">
            {menuOpen ? "CLOSE" : "MENU"}
          </span>
          <span className="flex h-2.5 w-3 flex-col justify-between">
            <span
              className={`block h-[1.5px] w-full bg-cream transition-transform duration-300 ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-cream transition-transform duration-300 ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      {/* Cinematic Fullscreen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-warm-black/95 px-6 pb-safe pt-24 backdrop-blur-xl transition-all duration-500 ease-[var(--ease-cinema)] md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col gap-6">
          <p className="text-meta text-sand/60">Navigation</p>
          <nav className="flex flex-col gap-4">
            {navLinks.map((link, idx) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-border/60 py-3 text-h2 text-cream transition-colors active:text-sand"
              >
                <span>{link.label}</span>
                <span className="font-mono text-meta text-taupe">0{idx + 1}</span>
              </Link>
            ))}
            <Link
              to="/services"
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between border-b border-border/60 py-3 text-h2 text-cream transition-colors active:text-sand"
            >
              <span>Services</span>
              <span className="font-mono text-meta text-taupe">05</span>
            </Link>
          </nav>
        </div>

        <div className="border-t border-border pt-6 pb-4">
          <p className="text-meta text-taupe">Film inquiries</p>
          <a
            href="mailto:hello@1111pictures.com"
            className="text-h3 mt-2 inline-block text-sand hover:underline"
          >
            hello@1111pictures.com
          </a>
          <p className="text-meta mt-4 text-taupe/60">Mumbai · Worldwide</p>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 md:px-10 md:py-12 pb-safe">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <BrandLogo className="items-start text-cream" />
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-meta text-taupe sm:gap-x-8">
          <Link to="/films" className="link-line hover:text-cream">
            Work
          </Link>
          <Link to="/services" className="link-line hover:text-cream">
            Services
          </Link>
          <Link to="/archive" className="link-line hover:text-cream">
            Archive
          </Link>
          <Link to="/about" className="link-line hover:text-cream">
            About
          </Link>
          <Link to="/contact" className="link-line hover:text-cream">
            Contact
          </Link>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <p className="text-meta text-taupe/70">© 2026 11:11 Pictures</p>
          <Link to="/credits" className="text-meta link-line text-taupe/50 hover:text-cream">
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}

function useSmoothScroll(pathname: string) {
  // One Lenis instance drives scrolling; GSAP's ticker drives Lenis, and every
  // Lenis frame updates ScrollTrigger, so pinned sections never lag behind.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      lerp: reduce ? 1 : 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: false,
      anchors: true,
    });
    setLenis(lenis);

    const progress = document.getElementById("scroll-progress");
    lenis.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      if (progress) progress.style.transform = `scaleX(${e.progress || 0})`;
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Every route starts at the top. Jump there before paint, then let
  // ScrollTrigger re-measure once the new page's images and pins are in place.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  // Images arriving late change page height: re-measure once they have loaded.
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);
}

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useSmoothScroll(pathname);

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
        <div className="film-grain" aria-hidden="true" />
        <Cursor />
        <Header />
        <main key={pathname} className="page-enter">
          <Outlet />
        </main>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}
