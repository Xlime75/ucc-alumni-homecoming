import Image from "next/image";

// Social links appear only once a URL is set, so the footer never shows dead links.
// TODO: add the UCC Alumni Association Facebook page URL when confirmed.
const FACEBOOK_URL = "";

const socialLinks = [
  { label: "Facebook", href: FACEBOOK_URL, icon: FacebookIcon },
].filter((link) => link.href);

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t-2 border-brand-gold bg-brand-green-dark text-brand-light">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-start">
        <div className="flex items-start gap-4">
          <Image
            src="/alumni-association-04.png"
            alt="Unida Christian Colleges Alumni Association logo"
            width={4501}
            height={5626}
            sizes="80px"
            className="h-24 w-auto shrink-0 object-contain"
          />

          <div>
            <p className="font-heading text-2xl font-bold tracking-wide">UCC</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-brand-light/85">
              Unida Christian Colleges Alumni Association, formerly Pag-ibig
              Unida School. Uniting chapters through Christ.
            </p>
          </div>
        </div>

        <div className="md:justify-self-end md:text-right">
          <p className="font-heading text-lg font-bold tracking-wide text-brand-gold">
            Connect
          </p>
          <p className="mt-2 text-sm leading-6 text-brand-light/85">
            Stay in touch for homecoming news and chapter updates.
          </p>

          {socialLinks.length > 0 && (
            <ul className="mt-4 flex gap-3 md:justify-end">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-light/30 text-brand-light transition-colors duration-200 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold motion-reduce:transition-none"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          )}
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
