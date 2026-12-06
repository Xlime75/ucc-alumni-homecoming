import type { CSSProperties } from "react";
import Image from "next/image";
import { Globe } from "lucide-react";

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function WebsiteIcon() {
  return <Globe aria-hidden="true" className="h-5 w-5" />;
}

// Links grouped by owner; each one's accessible name says whose page it is.
const linkGroups = [
  {
    owner: "Unida Christian Colleges",
    links: [
      {
        label: "on Facebook",
        href: "https://www.facebook.com/UnidaChristianCollegesOfficial",
        icon: FacebookIcon,
      },
      {
        label: "on Instagram",
        href: "https://www.instagram.com/ucc.ambassadors/",
        icon: InstagramIcon,
      },
      {
        label: "official website",
        href: "https://unidachristiancolleges.edu.ph",
        icon: WebsiteIcon,
      },
    ],
  },
];

// Turn order for a part of a data-reveal-group (see "Staggered reveals" in globals.css).
const step = (n: number) => ({ "--step": n }) as CSSProperties;

// The icons come in after the two text blocks (steps 0 and 1), one by one.
const firstIconStep = (groupIndex: number) =>
  2 + linkGroups.slice(0, groupIndex).reduce((count, group) => count + group.links.length, 0);

export default function Footer() {
  return (
    <footer className="border-t-2 border-brand-gold bg-brand-green-dark text-brand-light">
      <div
        data-reveal-group
        className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-start"
      >
        <div data-reveal-step="up" style={step(0)} className="flex items-start gap-4">
          <Image
            src="/logo/ucc-alumni-assoc-logo.png"
            alt="Unida Christian Colleges Alumni Association logo"
            width={2765}
            height={2730}
            sizes="80px"
            className="h-auto w-20 shrink-0 object-contain"
          />

          <div>
            <p className="font-heading text-2xl font-bold tracking-wide">
              UCC Alumni Association
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-brand-light/85">
              The UCC Alumni Association is an alumni initiative organization
              designed to unite Ambassadors from every batch and chapter of
              Unida Christian Colleges.
            </p>
          </div>
        </div>

        <div data-reveal-step="up" style={step(1)} className="md:justify-self-end md:text-right">
          <p className="font-heading text-lg font-bold tracking-wide text-brand-gold">
            Connect
          </p>
          <p className="mt-2 text-sm leading-6 text-brand-light/85">
            Follow Unida Christian Colleges&apos; official website and social
            pages for school news and updates.
          </p>

          {linkGroups.map(({ owner, links }, groupIndex) => (
            <div key={owner} className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                {owner}
              </p>
              <ul className="mt-2 flex gap-3 md:justify-end">
                {links.map(({ label, href, icon: Icon }, i) => (
                  <li key={href} data-reveal-step="pop" style={step(firstIconStep(groupIndex) + i)}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${owner} ${label} (opens in a new tab)`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-light/30 text-brand-light transition-colors duration-200 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold motion-reduce:transition-none"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-brand-light/15">
        <p className="mx-auto max-w-7xl px-4 py-4 text-sm text-brand-light/80 sm:px-6">
          © 2026 UCC Alumni Association
        </p>
      </div>
    </footer>
  );
}
