"use client";

import { useCallback, useRef, useState } from "react";
import TicketArt from "./ticket-art";
import TicketPreviewModal from "./ticket-preview-modal";

export default function EventTicket({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`block w-73 shrink-0 cursor-pointer rounded-xl transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 focus-visible:-translate-y-2 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-visible:translate-y-0 motion-reduce:focus-visible:scale-100 sm:w-85 ${className}`}
      >
        {/* The ticket is artwork; the button's name comes from the hidden text,
            so the visible ticket text never conflicts with it (voice control). */}
        <span aria-hidden="true" className="block">
          <TicketArt />
        </span>
        <span className="sr-only">Preview the event ticket</span>
      </button>

      <TicketPreviewModal open={open} onClose={handleClose} />
    </>
  );
}
