"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { X } from "lucide-react";
import TicketArt from "./ticket-art";

const MAX_TILT_DEG = 10;
const CLOSE_MS = 200; // matches the exit transition below

type TicketPreviewModalProps = {
  open: boolean;
  onClose: () => void;
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pop-up preview of the full ticket, built on the native <dialog>:
// the browser traps focus, makes the page behind inert and restores focus on close.
export default function TicketPreviewModal({ open, onClose }: TicketPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const closeTimerRef = useRef(0);

  // Open: show the dialog, then flip data-state on the next frame so the
  // fade and scale-in transitions run.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open || dialog.open) return;

    dialog.showModal();
    closeButtonRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      dialog.dataset.state = "open";
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Clean up whenever the dialog closes, however it was closed.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.documentElement.style.overflow = "";
      delete dialog.dataset.state;
      cancelAnimationFrame(frameRef.current);
      tiltRef.current?.style.removeProperty("--tilt-x");
      tiltRef.current?.style.removeProperty("--tilt-y");
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Restore page scrolling if the component unmounts while open.
  useEffect(() => {
    const frame = frameRef;
    const closeTimer = closeTimerRef;
    return () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(closeTimer.current);
      document.documentElement.style.overflow = "";
    };
  }, []);

  // Play the exit transition, then close.
  const requestClose = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.state === "closing") return;

    dialog.dataset.state = "closing";
    if (prefersReducedMotion()) {
      dialog.close();
    } else {
      closeTimerRef.current = window.setTimeout(() => dialog.close(), CLOSE_MS);
    }
  };

  const setTilt = (x: number, y: number) => {
    const card = tiltRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", `${x.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${y.toFixed(2)}deg`);
  };

  // Cursor left the ticket: settle flat (the 300ms transition eases it back).
  const resetTilt = () => {
    cancelAnimationFrame(frameRef.current);
    setTilt(0, 0);
  };

  // Tilt toward the cursor: the edge nearest the pointer leans toward the viewer.
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() =>
      setTilt(y * MAX_TILT_DEG * 2, -x * MAX_TILT_DEG * 2),
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Event ticket preview"
      onCancel={(event) => {
        // Escape: run the exit transition instead of closing at once.
        event.preventDefault();
        requestClose();
      }}
      className="group fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center overflow-hidden bg-transparent p-4 backdrop:bg-transparent open:flex"
    >
      {/* Backdrop: a click here closes the preview. */}
      <div
        aria-hidden="true"
        onClick={requestClose}
        className="absolute inset-0 bg-brand-ink/85 opacity-0 transition-opacity duration-200 ease-out group-data-[state=open]:opacity-100 motion-reduce:transition-none"
      />

      <div className="relative w-[min(92vw,40rem)] scale-90 opacity-0 transition duration-200 ease-out group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100 group-data-[state=open]:duration-300 motion-reduce:scale-100 motion-reduce:transition-none">
        <div className="mb-3 flex justify-end">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-light/40 px-4 font-semibold text-brand-light transition-colors duration-200 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold motion-reduce:transition-none"
          >
            <X aria-hidden="true" size={18} />
            Close
          </button>
        </div>

        <div onPointerMove={handlePointerMove} onPointerLeave={resetTilt} className="perspective-[1000px]">
          <div
            ref={tiltRef}
            className="transition-transform duration-300 ease-out transform-[rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-reduce:transition-none"
          >
            <TicketArt />
          </div>
        </div>
      </div>
    </dialog>
  );
}
