"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { INTRO_PHOTO } from "./photos";

const STORAGE_KEY = "ucc-intro-seen";
const AUTO_FADE_DELAY_MS = 2000; // matches the animation delay of .intro-splash

// Runs while the server HTML is parsed, before the first paint, so a reload in
// the same session never flashes the intro. Set through innerHTML so React
// neither re-runs it nor warns about it on client-side navigation.
const prePaintScript = `<script>try{if(sessionStorage.getItem("${STORAGE_KEY}")){document.getElementById("intro-splash").style.display="none"}}catch(e){}</script>`;

// Decided once per page load (React's dev Strict Mode runs effects twice):
// "showing" while the intro is up, "done" once it is hidden or skipped, so
// navigating back to Home inside the site never shows it again.
let introState: "unknown" | "showing" | "done" = "unknown";

export default function IntroSplash() {
  const [render] = useState(() => introState !== "done");
  const splashRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const splash = splashRef.current;
    if (!splash) return;

    const hide = () => {
      splash.style.display = "none";
      introState = "done";
    };

    if (introState === "unknown") {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem(STORAGE_KEY) === "1";
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage blocked: show the intro, it still fades on its own.
      }
      introState = seen || reducedMotion ? "done" : "showing";
    }

    // The CSS fade may already have finished before this script loaded.
    if (introState === "done" || getComputedStyle(splash).visibility === "hidden") {
      hide();
      return;
    }

    // The automatic fade starts after AUTO_FADE_DELAY_MS (see globals.css);
    // once it has begun, skipping would only restart it.
    const autoFadeStarted = () => {
      const fade = splash.getAnimations()[0];
      return !fade || Number(fade.currentTime ?? 0) >= AUTO_FADE_DELAY_MS;
    };

    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const skip = () => {
      if (!autoFadeStarted()) splash.classList.add("intro-splash--leaving");
      removeListeners();
    };
    const removeListeners = () =>
      events.forEach((type) => window.removeEventListener(type, skip));

    events.forEach((type) => window.addEventListener(type, skip, { passive: true }));
    splash.addEventListener("animationend", hide);

    return () => {
      removeListeners();
      splash.removeEventListener("animationend", hide);
    };
  }, []);

  if (!render) return null;

  return (
    <>
      <div
        id="intro-splash"
        ref={splashRef}
        aria-hidden="true"
        suppressHydrationWarning
        className="intro-splash fixed inset-0 z-60 flex items-center justify-center overflow-hidden bg-brand-green"
      >
        {/* Blurred campus photo: a small version is enough under the blur. */}
        <Image
          src={INTRO_PHOTO.src}
          alt=""
          fill
          sizes="640px"
          loading="eager"
          className="scale-110 object-cover blur-md"
        />
        <div className="absolute inset-0 bg-brand-green/75" />

        <div className="relative flex items-center gap-5 px-6 sm:gap-8">
          <Image
            src="/logo/ucc-alumni-assoc-logo.png"
            alt=""
            width={2765}
            height={2730}
            sizes="(min-width: 640px) 160px, 112px"
            loading="eager"
            className="h-auto w-28 object-contain sm:w-40"
          />
          <span className="h-24 w-px bg-brand-light sm:h-32" />
          <p className="font-heading text-2xl font-bold leading-tight tracking-wide text-brand-light sm:text-4xl">
            Alumni
            <br />
            Association
          </p>
        </div>
      </div>
      <div hidden dangerouslySetInnerHTML={{ __html: prePaintScript }} />
    </>
  );
}
