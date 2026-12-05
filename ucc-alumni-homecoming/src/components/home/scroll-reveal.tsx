"use client";

import { useEffect } from "react";

// Fallback for browsers without CSS scroll-driven animations (see globals.css,
// "Scroll reveals" and "Staggered reveals"): toggles .is-in-view on [data-reveal]
// elements and [data-reveal-group] containers in both directions so sections
// replay every time they scroll in and out.
export default function ScrollReveal() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    let armed = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        }
        // Hide content only after the first pass has marked what is already on
        // screen, so nothing visible flickers on load.
        if (!armed) {
          armed = true;
          requestAnimationFrame(() => root.classList.add("js-reveal"));
        }
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll("[data-reveal], [data-reveal-group]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("js-reveal");
    };
  }, []);

  return null;
}
