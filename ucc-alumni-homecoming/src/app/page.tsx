import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import IntroSplash from "@/components/home/intro-splash";
import ScrollReveal from "@/components/home/scroll-reveal";
import HeroSlideshow from "@/components/home/hero-slideshow";
import YearbookFan from "@/components/home/yearbook-fan";
import HeroMeasure from "@/components/home/hero-measure";
import EventCalendar from "@/components/home/event-calendar";
import { COPY, VENUE_LINES } from "@/components/home/event-info";
import { CTA_PHOTOS } from "@/components/home/photos";
import PhotoCarousel from "@/components/home/photo-carousel";

const ALUMNI_FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595183199373";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

// Turn order for a part of a data-reveal-group (see "Staggered reveals" in globals.css).
const step = (n: number) => ({ "--step": n }) as CSSProperties;

const goldButton = `inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-gold px-7 py-3 font-semibold text-brand-ink shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`;

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <ScrollReveal />
      <HeroMeasure />

      {/* HERO: with motion on, the stage stays pinned while the books fly up and
          the hero turns light (see "Hero scroll" in globals.css). */}
      <section aria-labelledby="hero-heading" className="hero-scroll relative">
        <div className="hero-stage relative isolate overflow-clip">
          <div aria-hidden="true" className="hero-bg absolute inset-0 bg-brand-green">
            <HeroSlideshow />
            <div className="absolute inset-0 bg-brand-green/85" />
          </div>

          {/* z-30 keeps the buttons above the yearbook fan, which sits just below them. */}
          <div className="hero-copy relative z-30 mx-auto max-w-6xl px-4 pt-14 text-center text-brand-light sm:px-6 md:pt-20">
            <h1
              id="hero-heading"
              className="font-heading text-6xl font-bold tracking-wide sm:text-7xl md:text-8xl"
            >
              UNIDA
            </h1>
            <p className="mt-4 font-heading text-xl sm:text-3xl">Uniting Chapters through Christ</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-light sm:text-base">
              One Faith. One Pag-Ibig. One Unida!
            </p>
            <p className="mt-8 font-heading text-2xl font-bold tracking-widest sm:text-4xl">
              Alumni Homecoming 2027
            </p>

            <div className="hero-actions mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/check-in"
                className={`inline-flex min-h-11 items-center rounded-lg border border-brand-gold px-7 py-3 font-semibold text-brand-light transition-colors duration-200 hover:bg-brand-gold hover:text-brand-ink motion-reduce:transition-none ${focusRing}`}
              >
                Check In
              </Link>
              <Link href="/register" className={goldButton}>
                Register Now
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>

          </div>

          <YearbookFan />
        </div>
      </section>

      {/* SAVE THE DATE */}
      <section
        id="save-the-date"
        aria-labelledby="save-heading"
        className="overflow-x-clip py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 md:grid-cols-2 lg:gap-20">
          <div data-reveal="tilt-left" className="mx-auto w-full max-w-sm">
            <EventCalendar />
          </div>

          <div data-reveal-group>
            <p
              data-reveal-step="up"
              style={step(0)}
              className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-olive"
            >
              {COPY.saveTheDateLabel}
            </p>
            <h2
              id="save-heading"
              data-reveal-step="up"
              style={step(1)}
              className="mt-3 font-heading text-4xl font-bold text-brand-ink md:text-5xl"
            >
              Save the Date
            </h2>
            <p data-reveal-step="up" style={step(2)} className="mt-3 font-heading text-xl text-brand-green">
              {COPY.saveTheDateSubheading}
            </p>
            <p data-reveal-step="up" style={step(3)} className="mt-5 max-w-prose leading-7">
              {COPY.saveTheDateBody}
            </p>
            <a
              href={ALUMNI_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal-step="up"
              style={step(4)}
              className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-brand-green underline-offset-4 hover:underline ${focusRing}`}
            >
              Visit UCC Alumni Association Page
              <span className="sr-only">(opens in a new tab)</span>
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* PHOTO CAROUSEL: 10 black-and-white photos sliding slowly in a loop */}
      <PhotoCarousel />

      {/* EVENT VENUE */}
      <section aria-labelledby="venue-heading" className="overflow-x-clip py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center">
          <div data-reveal="left">
            <h2
              id="venue-heading"
              className="font-heading text-4xl font-bold text-brand-ink md:text-5xl"
            >
              Event Venue
            </h2>
            <p className="mt-3 font-heading text-xl text-brand-green">{COPY.venueSubheading}</p>
          </div>

          <address
            data-reveal-group
            className="relative pl-7 text-lg not-italic leading-8 md:justify-self-end"
          >
            {/* The gold line draws itself downward, then the lines appear one by one. */}
            <span
              aria-hidden="true"
              data-reveal-step="draw-y"
              style={step(0)}
              className="absolute inset-y-0 left-0 w-1 bg-brand-gold"
            />
            {VENUE_LINES.map((line, i) => (
              <span
                key={line}
                data-reveal-step="left"
                style={step(i + 1)}
                className={`block ${i === 0 ? "font-semibold text-brand-ink" : ""}`}
              >
                {line}
              </span>
            ))}
          </address>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section
        aria-labelledby="cta-heading"
        className="relative isolate overflow-clip border-t-2 border-brand-gold text-brand-light"
      >
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3">
          {CTA_PHOTOS.map((photo, i) => (
            <div key={i} className="relative h-full overflow-clip">
              {/* 120% tall so the parallax drift never shows an edge. */}
              <div className="cta-parallax absolute inset-x-0 top-[-10%] h-[120%]">
                <Image src={photo.src} alt="" fill sizes="34vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brand-green/85" />

        <div data-reveal-group className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 md:py-32">
          <h2
            id="cta-heading"
            data-reveal-step="up"
            style={step(0)}
            className="font-heading text-3xl font-bold sm:text-4xl"
          >
            Your chapter, your memories, your homecoming
          </h2>
          <p
            data-reveal-step="up"
            style={step(1)}
            className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand-light"
          >
            Alumni Homecoming 2027
          </p>
          <Link href="/register" data-reveal-step="pop" style={step(2)} className={`mt-8 ${goldButton}`}>
            Register for homecoming
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
