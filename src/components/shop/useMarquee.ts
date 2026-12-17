import { useEffect, useRef } from "react";

const PIXELS_PER_SECOND = 36;

/**
 * Keeps a duplicated row drifting sideways, then jumps back halfway
 * so the motion never stops. Arrows nudge one card without breaking the loop.
 */
export function useMarquee(enabled: boolean) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !enabled) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(now - last, 48);
      last = now;
      if (!paused.current) {
        el.scrollLeft += (PIXELS_PER_SECOND * delta) / 1000;
        const loop = el.scrollWidth / 2;
        if (loop > 0 && el.scrollLeft >= loop) el.scrollLeft -= loop;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [enabled]);

  function nudge(direction: number) {
    const el = scrollerRef.current;
    const card = el?.querySelector<HTMLElement>("[data-marquee-card]");
    if (!el || !card) return;
    const step = card.offsetWidth + 20;
    el.scrollLeft += direction * step;
    const loop = el.scrollWidth / 2;
    if (loop > 0 && el.scrollLeft >= loop) el.scrollLeft -= loop;
    if (el.scrollLeft < 0) el.scrollLeft += loop;
  }

  return {
    scrollerRef,
    nudge,
    pause: () => {
      paused.current = true;
    },
    resume: () => {
      paused.current = false;
    },
  };
}
