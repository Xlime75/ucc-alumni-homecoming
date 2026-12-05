// PLACEHOLDER TICKET: replace the markup below with Cine's ticket design.
// Both the hero ticket and the pop-up preview render this component, so this is
// the only file to change. Set TICKET_ASPECT to the design's width / height so
// the layout keeps its space while the design loads (no layout shift).
// For an image design, render a next/image here with `fill` inside this box.

export const TICKET_ASPECT = "2 / 1";

export default function TicketArt({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ aspectRatio: TICKET_ASPECT }}
      className={`@container relative flex w-full overflow-hidden rounded-xl bg-brand-navy text-left text-brand-light shadow-2xl ring-1 ring-brand-gold/60 ${className}`}
    >
      <div className="flex flex-1 flex-col justify-between p-[5cqw]">
        <p className="text-[4.8cqw] font-semibold uppercase tracking-[0.2em] text-brand-gold">
          Unida Christian Colleges
        </p>
        <div className="font-heading font-bold leading-none">
          <p className="text-[8cqw]">Alumni</p>
          <p className="text-[8cqw]">Homecoming</p>
        </div>
        <p className="text-[4.8cqw]">Jan 30, 2027 · UCC</p>
      </div>

      <div className="flex w-[28%] items-center justify-center border-l-2 border-dashed border-brand-navy bg-brand-gold text-brand-ink">
        <p className="rotate-180 font-heading text-[7cqw] font-bold tracking-widest [writing-mode:vertical-rl]">
          2027
        </p>
      </div>
    </div>
  );
}
