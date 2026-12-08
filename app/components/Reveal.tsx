"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fade-up on scroll without hiding anything in the server HTML.
 *
 * The content is fully visible until JavaScript runs. Only after hydration do we
 * hide the blocks that are still below the fold and reveal them when they scroll
 * into view. If JS is slow or fails (flaky mobile network), the page stays
 * readable instead of showing an empty area under the first screen.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Background tabs don't run observers reliably; never hide content there.
    if (document.visibilityState !== "visible") return;
    // Already on screen or scrolled past: leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.transitionDelay = `${delay}s`;
    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
      el.style.transitionDelay = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
