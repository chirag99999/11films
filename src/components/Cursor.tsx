import { useEffect, useRef, useState } from "react";

/**
 * A two-part cursor: an amber dot that sits exactly on the pointer, and a ring
 * that trails it slightly. Over links and buttons the ring grows; over elements
 * with data-cursor="LABEL" it fills and shows the label.
 *
 * It only runs on devices with a fine pointer (mouse, trackpad), and the native
 * cursor is hidden only once this one is running, so it can never vanish.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    setEnabled(true);
    root.classList.add("has-custom-cursor");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let shown = false;
    let lastLabel: string | null = null;
    let lastHover = false;

    const render = () => {
      const ease = reduce ? 1 : 0.25;
      rx += (x - rx) * ease;
      ry += (y - ry) * ease;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1 ? requestAnimationFrame(render) : 0;
    };

    const setShown = (value: boolean) => {
      if (shown === value) return;
      shown = value;
      dot.style.opacity = value ? "1" : "0";
      ring.style.opacity = value ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        rx = x;
        ry = y;
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      setShown(true);
      if (!raf) raf = requestAnimationFrame(render);

      probe(e.target instanceof Element ? e.target : null);
    };

    // What is under the pointer changes while the page scrolls under a still
    // mouse, so look again after each scroll frame.
    let scrollRaf = 0;
    const onScroll = () => {
      if (!shown || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        probe(document.elementFromPoint(x, y));
      });
    };

    const probe = (target: Element | null) => {
      const labelled = target?.closest("[data-cursor]");
      const nextLabel = labelled ? labelled.getAttribute("data-cursor") : null;
      const nextHover =
        !nextLabel && !!target?.closest("a, button, [role='button'], label, select, summary");
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextHover !== lastHover) {
        lastHover = nextHover;
        setHover(nextHover);
      }
    };

    const onLeave = () => setShown(false);
    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(scrollRaf);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const state = label ? "is-label" : hover ? "is-hover" : "";

  return (
    <div aria-hidden="true" className={enabled ? undefined : "hidden"}>
      <div ref={ringRef} className={`cursor-ring ${state}`}>
        <div className="cursor-ring__inner">
          {label && <span className="cursor-ring__label">{label}</span>}
        </div>
      </div>
      <div ref={dotRef} className={`cursor-dot ${state}`} />
    </div>
  );
}
