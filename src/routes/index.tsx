import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { ScrollFrames, type Frame } from "@/components/ScrollFrames";
import { expandFilmThumbnail } from "@/components/FilmExpand";
import { films, featuredFilm, stills } from "@/data/films";
import { responsive, thumb } from "@/data/images";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll, scrollToY } from "@/lib/smooth";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

const ENTERED_KEY = "1111:entered";
const ENTER_EVENT = "1111:enter";

function hasEntered(): boolean {
  return typeof window !== "undefined" && sessionStorage.getItem(ENTERED_KEY) === "1";
}

function ShutterIntro() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"pending" | "show" | "done">("pending");

  useEffect(() => {
    if (hasEntered()) {
      setStatus("done");
      window.dispatchEvent(new Event(ENTER_EVENT));
      return;
    }
    setStatus("show");
  }, []);

  useEffect(() => {
    if (status !== "show" || !containerRef.current) return;

    lockScroll(true);
    const container = containerRef.current;
    const q = gsap.utils.selector(container);
    const reduce = prefersReducedMotion();

    const paths = q("[data-draw] path, [data-draw] circle, [data-draw] rect");
    (paths as unknown as SVGGeometryElement[]).forEach((el) => {
      if (el.getTotalLength) {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      }
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (reduce) {
      tl.set([q(".n1"), q(".n2"), q(".colon"), q(".pic"), q(".enter"), paths], {
        opacity: 1,
        strokeDashoffset: 0,
      });
    } else {
      tl.fromTo(q(".n1"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(q(".n2"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.15)
        .fromTo(q(".colon"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.45)
        .to(paths, { strokeDashoffset: 0, duration: 0.7, stagger: 0.03, ease: "power2.inOut" }, 0.5)
        .fromTo(
          q(".pic"),
          { opacity: 0, letterSpacing: "0.9em" },
          { opacity: 1, letterSpacing: "0.45em", duration: 0.8 },
          0.9,
        )
        .fromTo(q(".enter"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, 1.5)
        .fromTo(
          q(".bg"),
          { scale: 1.12, opacity: 0 },
          { scale: 1, opacity: 0.35, duration: 3 },
          0.2,
        );
    }

    return () => {
      tl.kill();
      lockScroll(false);
    };
  }, [status]);

  const handleEnter = () => {
    sessionStorage.setItem(ENTERED_KEY, "1");
    const container = containerRef.current;
    if (!container) return;

    gsap
      .timeline({
        onComplete: () => setStatus("done"),
      })
      .to(container.querySelector(".content"), {
        opacity: 0,
        scale: 0.96,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(container, { clipPath: "inset(50% 0 50% 0)", duration: 0.85, ease: "power4.inOut" }, 0.15)
      .call(() => window.dispatchEvent(new Event(ENTER_EVENT)), [], 0.55);
  };

  if (status === "done") return null;

  return (
    <div
      ref={containerRef}
      className="grain fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-warm-black"
      style={{
        clipPath: "inset(0 0 0 0)",
        opacity: status === "pending" ? 0 : 1,
      }}
    >
      <div className="bg pointer-events-none absolute inset-0 opacity-0 [background:radial-gradient(ellipse_at_center,oklch(0.63_0.13_55/0.35),transparent_60%)]" />
      <div className="content relative flex flex-col items-center px-4 py-8 text-center text-cream">
        <Logo draw className="h-16 w-auto sm:h-20 md:h-24" />
        <div className="mt-4 sm:mt-6 flex items-baseline font-script text-[clamp(2.25rem,8vw,5.5rem)] italic leading-none">
          <span className="n1 opacity-0">11</span>
          <span className="colon mx-2 sm:mx-3 opacity-0">:</span>
          <span className="n2 opacity-0">11</span>
        </div>
        <span className="pic mt-2 sm:mt-3 font-script text-[clamp(0.875rem,2.2vw,1.5rem)] tracking-[0.35em] sm:tracking-[0.45em] opacity-0">
          pictures
        </span>
        <button
          type="button"
          onClick={handleEnter}
          data-cursor="ENTER"
          className="enter group mt-10 sm:mt-16 flex flex-col items-center gap-3 text-meta text-cream/70 opacity-0 transition-colors hover:text-cream"
        >
          <span className="block h-6 sm:h-8 w-px bg-current opacity-60 transition-transform duration-500 group-hover:scale-y-125" />
          Enter
        </button>
      </div>
    </div>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const q = gsap.utils.selector(el);
    const nav = document.getElementById("site-nav");
    const reduce = prefersReducedMotion();

    if (nav) gsap.set(nav, { autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
    if (reduce) {
      tl.set([q("[data-img]"), q("[data-text]"), nav], { autoAlpha: 1, scale: 1 });
    } else {
      tl.fromTo(
        q("[data-img]"),
        { autoAlpha: 0, scale: 1.18 },
        { autoAlpha: 1, scale: 1.04, duration: 2.4, ease: "power2.inOut" },
      )
        .fromTo(
          q("[data-line]"),
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, stagger: 0.1, ease: "power4.out" },
          1.1,
        )
        .fromTo(
          q("[data-text]"),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 },
          1.6,
        );
      if (nav) tl.to(nav, { autoAlpha: 1, duration: 0.9 }, 1.9);
    }

    const start = () => tl.play();
    if (hasEntered()) start();
    window.addEventListener(ENTER_EVENT, start, { once: true });

    const scrollTl = reduce
      ? null
      : gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          })
          .to(q("[data-parallax]"), { yPercent: 16, ease: "none" }, 0)
          .to(q("[data-copy]"), { y: -80, autoAlpha: 0, ease: "none" }, 0);

    return () => {
      window.removeEventListener(ENTER_EVENT, start);
      tl.kill();
      scrollTl?.scrollTrigger?.kill();
      scrollTl?.kill();
      if (nav) gsap.set(nav, { clearProps: "opacity,visibility" });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="vignette relative h-[100svh] w-full overflow-hidden bg-warm-black"
    >
      <div data-parallax className="absolute inset-0">
        <img
          data-img
          {...responsive(featuredFilm.hero)}
          alt={featuredFilm.title}
          width={1920}
          height={1080}
          fetchPriority="high"
          className="ken-burns absolute inset-0 h-full w-full object-cover opacity-0"
        />
      </div>
      <div
        data-copy
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-6 px-5 pb-safe md:flex-row md:items-end md:justify-between md:px-10 md:pb-12"
      >
        <div>
          <p data-text className="text-meta text-sand opacity-0">
            Now showing · Film / 01
          </p>
          <h1 className="text-display mt-3 text-cream">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                {featuredFilm.title.split(" ").slice(0, -1).join(" ") || featuredFilm.title}
              </span>
            </span>
            {featuredFilm.title.includes(" ") && (
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block text-sand italic">
                  {featuredFilm.title.split(" ").slice(-1)}
                </span>
              </span>
            )}
          </h1>
          <p data-text className="text-body-lg mt-4 max-w-md text-cream/75 opacity-0">
            {featuredFilm.logline}
          </p>
        </div>
        <Link
          data-text
          to="/films/$slug"
          params={{ slug: featuredFilm.slug }}
          data-cursor="VIEW"
          className="text-meta group inline-flex items-center gap-3 self-start rounded-full border border-cream/30 px-5 py-3 text-cream opacity-0 transition-colors duration-300 hover:border-amber hover:bg-amber hover:text-obsidian md:self-auto"
        >
          Explore the film
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-meta text-cream/50">Scroll</span>
        <span className="block h-10 w-px origin-top animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-cream/50" />
      </div>
    </section>
  );
}

function Marquee() {
  const titles = films.map((f) => f.title);
  const row = [...titles, ...titles];
  return (
    <section
      aria-hidden="true"
      className="marquee-wrap overflow-hidden border-y border-border bg-obsidian py-6 md:py-9"
    >
      <div className="marquee">
        {row.map((t, i) => (
          <span
            key={i}
            className="text-h2 flex shrink-0 items-center whitespace-nowrap px-6 text-cream/80 md:px-10"
          >
            {t}
            <span className="ml-12 inline-block h-2 w-2 rounded-full bg-amber md:ml-20" />
          </span>
        ))}
      </div>
    </section>
  );
}

function Carousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stRef = useRef<ScrollTriggerInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const last = cards.length - 1;
    let step = 0;
    let offset = 0;
    let current = 0;

    const measure = () => {
      const first = cards[0];
      const second = cards[1];
      if (!first) return;
      step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
      offset = (section.clientWidth - first.offsetWidth) / 2;
    };

    // Everything here is transform and opacity only, so it never triggers layout.
    const render = (progress: number) => {
      const pos = progress * last;
      track.style.transform = `translate3d(${offset - pos * step}px, 0, 0)`;
      cards.forEach((card, i) => {
        const d = Math.min(Math.abs(i - pos), 1.5);
        card.style.transform = `scale(${1 - Math.min(d, 1) * 0.32})`;
        card.style.opacity = String(1 - Math.min(d, 1) * 0.6);
      });
      const idx = Math.round(pos);
      if (idx !== current) {
        current = idx;
        setActiveIndex(idx);
      }
    };

    measure();
    render(0);

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${last * (isMobile ? 420 : 560)}`,
      pin: true,
      anticipatePin: 1,
      scrub: 0.5,
      invalidateOnRefresh: true,
      onRefresh: (self) => {
        measure();
        render(self.progress);
      },
      onUpdate: (self) => render(self.progress),
    });
    stRef.current = st;

    return () => {
      st.kill();
      stRef.current = null;
    };
  }, []);

  const handleSelect = (idx: number, imgEl: HTMLImageElement | null) => {
    const st = stRef.current;
    if (idx !== activeIndex && st) {
      scrollToY(st.start + (idx / (films.length - 1)) * (st.end - st.start));
      return;
    }
    if (imgEl) {
      expandFilmThumbnail(imgEl, () => {
        navigate({ to: "/films/$slug", params: { slug: films[idx]!.slug } });
      });
    }
  };

  const current = films[activeIndex] ?? films[0]!;
  const pad = (n: number) => String(n).padStart(2, "0");

  // ScrollTrigger wraps a pinned element in its own spacer div. The outer div stays React's, so React never tries to remove a node GSAP has moved.
  return (
    <div>
      <section
        ref={sectionRef}
        className="relative flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-warm-black"
        aria-label="Featured films"
      >
        <div className="flex shrink-0 items-center justify-between px-5 pt-20 sm:pt-24 md:px-10 md:pt-28">
          <p className="text-meta text-taupe">Featured work</p>
          <p className="text-meta font-mono text-taupe">
            <span className="text-cream">{pad(activeIndex + 1)}</span> / {pad(films.length)}
          </p>
        </div>

        <div className="flex min-h-0 w-full flex-1 items-center">
          <div ref={trackRef} className="flex items-center gap-4 will-change-transform sm:gap-6">
            {films.map((film, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={film.slug}
                  type="button"
                  data-cursor={isActive ? "VIEW" : "SELECT"}
                  onClick={(e) => handleSelect(i, e.currentTarget.querySelector("img"))}
                  className="relative h-[42vh] w-[78vw] shrink-0 overflow-hidden rounded-sm will-change-transform focus:outline-none sm:h-[46vh] sm:w-[62vw] md:h-[50vh] md:w-[44vw]"
                  aria-label={`${film.title}, ${film.year}`}
                >
                  <img
                    {...responsive(film.hero, "(min-width: 768px) 46vw, 76vw")}
                    alt={film.title}
                    width={1920}
                    height={1080}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-warm-black/60 to-transparent" />
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="flex shrink-0 flex-col items-center gap-2 px-5 pb-safe pt-2 text-center sm:gap-2.5 md:pb-12"
          aria-live="polite"
        >
          <p className="text-meta text-amber">{current.category}</p>
          <h2 key={current.slug} className="text-h1 animate-fade-in text-cream">
            {current.title}
          </h2>
          <p className="text-meta text-taupe">
            {current.director} · {current.year} · {current.runtime}
          </p>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {films.map((f, i) => (
              <span
                key={f.slug}
                className={`h-[2px] rounded-full transition-all duration-500 ${i === activeIndex ? "w-8 bg-amber" : "w-3 bg-cream/25"}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const storyFrames: Frame[] = [
  {
    src: stills.sunset,
    eyebrow: "Stories",
    title: "We make pictures.",
    body: "Stories that remain after the screen goes dark.",
  },
  {
    src: stills.slate,
    eyebrow: "Character",
    title: "A face, watched closely.",
  },
  {
    src: stills.crew,
    eyebrow: "Craft",
    title: "Light we waited for.",
  },
  {
    src: stills.coast,
    eyebrow: "Place",
    title: "Countries that feel like weather.",
  },
];

function HomeComponent() {
  const allStills = Object.values(stills).slice(0, 12);

  return (
    <>
      <ShutterIntro />
      <Hero />
      <Marquee />
      <Carousel />
      <ScrollFrames frames={storyFrames} />

      <section className="px-5 py-24 md:px-10 md:py-44">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-5">
            <p className="text-meta text-taupe">Archive</p>
            <h2 className="mt-4 sm:mt-6 text-h2 text-cream">
              Every frame we kept,
              <br />
              in one dark room.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-6" delay={0.15}>
            <Link to="/archive" data-cursor="VIEW" className="group block">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 sm:gap-1.5">
                {allStills.map((src, i) => (
                  <img
                    key={i}
                    src={thumb(src)}
                    alt=""
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover opacity-50 transition-[opacity,transform] duration-700 group-hover:opacity-90 hover:!opacity-100 hover:scale-[1.04]"
                    style={{ transitionDelay: `${(i % 6) * 40}ms` }}
                  />
                ))}
              </div>
              <p className="text-meta link-line mt-6 inline-block text-cream">Open the archive →</p>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border px-5 py-24 md:px-10 md:py-40 pb-safe">
        <Reveal>
          <p className="text-meta text-taupe">Contact</p>
          <h2 className="mt-6 text-display text-cream">
            Let's
            <br />
            make
            <br />
            something.
          </h2>
          <a
            href="mailto:hello@1111pictures.com"
            className="text-h3 link-line mt-8 sm:mt-12 inline-block text-sand"
          >
            hello@1111pictures.com
          </a>
        </Reveal>
      </section>
    </>
  );
}
