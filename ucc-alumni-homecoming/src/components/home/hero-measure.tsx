"use client";

import { useEffect } from "react";

// Measures two things for the hero scroll (see "Hero scroll" in globals.css)
// and passes them to the CSS, since fixed values can't fit every screen:
// --nav-h, the navbar's height, so the hero pins right under it; and --copy-b,
// where the hero buttons end (from the top of the hero stage), which sets how
// far the yearbooks rise. Layout offsets are used, so the scroll animation's
// own movement doesn't affect the reading.
export default function HeroMeasure() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>("header");
    const stage = document.querySelector<HTMLElement>(".hero-stage");
    const actions = document.querySelector<HTMLElement>(".hero-actions");
    if (!stage || !actions) return;

    const measure = () => {
      // Rounded down, so the hero tucks just under the navbar, never below it.
      if (header) {
        const navHeight = Math.floor(header.getBoundingClientRect().height);
        root.style.setProperty("--nav-h", `${navHeight}px`);
      }

      let bottom = actions.offsetHeight;
      let el: HTMLElement | null = actions;
      while (el && el !== stage) {
        bottom += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      if (el === stage) stage.style.setProperty("--copy-b", `${bottom}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(actions);
    if (header) observer.observe(header);

    return () => {
      observer.disconnect();
      stage.style.removeProperty("--copy-b");
      root.style.removeProperty("--nav-h");
    };
  }, []);

  return null;
}
