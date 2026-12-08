"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts the first number in `value` up when it scrolls into view.
 * The server HTML always holds the final value, so crawlers and no-JS visitors see it.
 */
export function CountUp({ value, className, duration = 1300 }: { value: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/\d+/);
    if (!el || !match || typeof IntersectionObserver === "undefined" || reducedMotion()) return;
    if (document.visibilityState !== "visible") return;

    const target = Number(match[0]);
    // Years count up from a few years back; everything else from zero.
    const start = target > 1000 ? target - 12 : 0;
    let frame = 0;

    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = value.replace(match[0], String(Math.round(start + (target - start) * eased)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
