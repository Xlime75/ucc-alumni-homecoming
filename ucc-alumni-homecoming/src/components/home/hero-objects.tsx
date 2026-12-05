// Decorative camera and green yearbook beside the hero ticket.
// They lift and grow slightly on hover; they are not focusable, so keyboard
// users get the same lift on the ticket itself.

const lift =
  "transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100";

export function HeroCamera({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`-rotate-6 ${lift} ${className}`}>
      <svg viewBox="0 0 160 120" className="h-auto w-36 drop-shadow-xl lg:w-44">
        {/* strap lugs and top plate */}
        <rect x="22" y="14" width="34" height="16" rx="4" className="fill-brand-charcoal" />
        <rect x="104" y="18" width="26" height="12" rx="3" className="fill-brand-gold" />
        {/* body */}
        <rect x="6" y="26" width="148" height="88" rx="14" className="fill-brand-ink" />
        <rect x="6" y="46" width="148" height="10" className="fill-brand-charcoal" />
        {/* lens */}
        <circle cx="80" cy="72" r="34" className="fill-brand-charcoal" />
        <circle cx="80" cy="72" r="27" className="fill-brand-gold" />
        <circle cx="80" cy="72" r="21" className="fill-brand-navy" />
        <circle cx="80" cy="72" r="12" className="fill-brand-ink" />
        <circle cx="72" cy="64" r="5" className="fill-brand-light/50" />
        {/* viewfinder */}
        <rect x="128" y="36" width="16" height="8" rx="2" className="fill-brand-light/40" />
      </svg>
    </div>
  );
}

export function HeroYearbook({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`rotate-6 ${lift} ${className}`}>
      <svg viewBox="0 0 120 150" className="h-auto w-28 drop-shadow-xl lg:w-32">
        {/* page edges */}
        <rect x="14" y="8" width="100" height="136" rx="4" className="fill-brand-light" />
        {/* cover and spine */}
        <rect x="6" y="4" width="104" height="138" rx="6" className="fill-brand-green" />
        <rect x="6" y="4" width="16" height="138" rx="4" className="fill-brand-green-dark" />
        {/* gold frame and emblem */}
        <rect x="30" y="16" width="70" height="114" rx="3" fill="none" strokeWidth="2" className="stroke-brand-gold" />
        <circle cx="65" cy="58" r="17" fill="none" strokeWidth="3" className="stroke-brand-gold" />
        <circle cx="65" cy="58" r="7" className="fill-brand-gold" />
        <text
          x="65"
          y="104"
          textAnchor="middle"
          className="fill-brand-gold font-heading text-[18px] font-bold"
        >
          2027
        </text>
      </svg>
    </div>
  );
}
