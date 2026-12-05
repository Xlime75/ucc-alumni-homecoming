import Link from "next/link";
import { ArrowRight } from "lucide-react";
import IntroSplash from "@/components/home/intro-splash";
import ScrollReveal from "@/components/home/scroll-reveal";
import HeroSlideshow from "@/components/home/hero-slideshow";
import { HeroCamera, HeroYearbook } from "@/components/home/hero-objects";
import EventTicket from "@/components/home/event-ticket";
import EventCalendar from "@/components/home/event-calendar";
import PhotoPlaceholder from "@/components/home/photo-placeholder";
import { COPY, CTA_PHOTOS, STRIP_PHOTOS, VENUE_LINES } from "@/components/home/event-info";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

const goldButton = `inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-gold px-7 py-3 font-semibold text-brand-ink shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`;

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <ScrollReveal />

      {/* HERO */}
      <section
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden bg-brand-green text-brand-light"
      >
        <HeroSlideshow />
        <div aria-hidden="true" className="absolute inset-0 bg-brand-green/85" />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:px-6 md:pb-20 md:pt-20">
          {/* Small text over photos uses brand-light: gold drops below 4.5:1 over bright photos. */}
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-light">
            Unida Christian Colleges
          </p>
          <div aria-hidden="true" className="mx-auto my-6 h-px max-w-xs bg-brand-gold/60" />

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

          <div className="mt-8 flex flex-wrap justify-center gap-4">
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

          <div className="mt-14 flex items-end justify-center gap-6 lg:gap-12">
            <HeroCamera className="hidden md:block" />
            <EventTicket />
            <HeroYearbook className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* SAVE THE DATE */}
      <section aria-labelledby="save-heading" className="overflow-x-clip py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 md:grid-cols-2 lg:gap-20">
          <div data-reveal="left" className="mx-auto w-full max-w-sm">
            <EventCalendar />
          </div>

          <div data-reveal="right">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-olive">
              {COPY.saveTheDateLabel}
            </p>
            <h2
              id="save-heading"
              className="mt-3 font-heading text-4xl font-bold text-brand-ink md:text-5xl"
            >
              Save the Date
            </h2>
            <p className="mt-3 font-heading text-xl text-brand-green">{COPY.saveTheDateSubheading}</p>
            <p className="mt-5 max-w-prose leading-7">{COPY.saveTheDateBody}</p>
            <Link
              href="/register"
              className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-brand-green underline-offset-4 hover:underline ${focusRing}`}
            >
              For more info
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* PHOTO STRIP: scrolls sideways on phones, three across from md */}
      <section aria-label="Homecoming photos">
        <div
          tabIndex={0}
          className={`flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible ${focusRing}`}
        >
          {STRIP_PHOTOS.map((label) => (
            <div key={label} data-reveal="scale" className="w-[85%] shrink-0 snap-start md:w-auto">
              <PhotoPlaceholder label={label} className="aspect-4/3 w-full" />
            </div>
          ))}
        </div>
      </section>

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
            data-reveal="right"
            className="border-l-4 border-brand-gold pl-6 text-lg not-italic leading-8 md:justify-self-end"
          >
            {VENUE_LINES.map((line, i) => (
              <span key={line} className={`block ${i === 0 ? "font-semibold text-brand-ink" : ""}`}>
                {line}
              </span>
            ))}
          </address>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section
        aria-labelledby="cta-heading"
        className="relative isolate overflow-hidden border-t-2 border-brand-gold text-brand-light"
      >
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3">
          {CTA_PHOTOS.map((label) => (
            <PhotoPlaceholder key={label} label={label} className="h-full" />
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brand-green/85" />

        <div data-reveal="up" className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 md:py-32">
          <h2 id="cta-heading" className="font-heading text-3xl font-bold sm:text-4xl">
            Your chapter, your memories, your homecoming
          </h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand-light">
            Alumni Homecoming 2027
          </p>
          <Link href="/register" className={`mt-8 ${goldButton}`}>
            Register for homecoming
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
