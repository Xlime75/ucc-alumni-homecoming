import type { CSSProperties } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { YEARBOOKS } from "./photos";

// The hero's fan of old yearbooks. At first the books sit just under the
// buttons, their bottoms clipped by the hero. On scroll (CSS in globals.css,
// "Hero scroll") they fly up one by one, left to right, into a full arc, then
// "See more" appears. On phones the books start stacked from the center (the
// middle 3 peek out, the outer 2 wait below the edge) and fly out to scattered
// spots over the whole screen. A book lifts on hover; the books are
// decoration, so they are hidden from screen readers.

// Per position, from the left: its turn in the order (--i); tilt and drop at
// the start (--r0, --y0) and in the arc at the end (--r1, --y1, --x1); and the
// phone versions (--p...), where --py1 is a share of the stage height (--s)
// and --ps1 enlarges the middle book.
type BookVars = Record<`--${string}`, string | number>;

const S = "(100svh - 5rem)";

const POSITIONS: BookVars[] = [
  {
    "--i": 0,
    "--r0": "-14deg", "--y0": "4.5rem",
    "--r1": "-12deg", "--y1": "5rem", "--x1": "-3vw",
    "--pr0": "-14deg", "--py0": "100svh", "--px0": "-20vw",
    "--pr1": "-11deg", "--py1": `calc(-0.21 * ${S})`, "--px1": "-22vw",
  },
  {
    "--i": 1,
    "--r0": "-7deg", "--y0": "1.75rem",
    "--r1": "-6deg", "--y1": "1.5rem", "--x1": "-1.5vw",
    "--pr0": "-7deg", "--py0": "1.75rem", "--px0": "-38vw",
    "--pr1": "8deg", "--py1": `calc(-0.15 * ${S})`, "--px1": "22vw",
  },
  {
    "--i": 2,
    "--r0": "0deg", "--y0": "0rem",
    "--r1": "0deg", "--y1": "0rem", "--x1": "0vw",
    "--pr0": "0deg", "--py0": "0rem", "--px0": "0vw",
    "--pr1": "-3deg", "--py1": "0rem", "--px1": "0vw", "--ps1": 1.08,
  },
  {
    "--i": 3,
    "--r0": "7deg", "--y0": "1.75rem",
    "--r1": "6deg", "--y1": "1.5rem", "--x1": "1.5vw",
    "--pr0": "7deg", "--py0": "1.75rem", "--px0": "38vw",
    "--pr1": "-7deg", "--py1": `calc(0.15 * ${S})`, "--px1": "-24vw",
  },
  {
    "--i": 4,
    "--r0": "14deg", "--y0": "4.5rem",
    "--r1": "12deg", "--y1": "5rem", "--x1": "3vw",
    "--pr0": "14deg", "--py0": "100svh", "--px0": "20vw",
    "--pr1": "12deg", "--py1": `calc(0.21 * ${S})`, "--px1": "22vw",
  },
];

// Middle book in front. Tablet and up hide nothing; phones show all 5 too.
const STACKING = ["z-0", "z-10", "z-20", "z-10", "z-0"];

export default function YearbookFan() {
  return (
    <>
      <ul
        aria-hidden="true"
        className="relative mt-2 flex h-[35vw] items-start justify-center sm:h-[22vw] xl:h-76"
      >
        {YEARBOOKS.map((book, i) => (
          <li
            key={i}
            style={POSITIONS[i] as CSSProperties}
            className={`hero-book relative shrink-0 max-sm:absolute max-sm:top-0 max-sm:left-1/2 max-sm:ml-[calc(min(56vw,27svh)/-2)] max-sm:w-[min(56vw,27svh)] sm:mx-[-4.5vw] sm:w-[28vw] xl:-mx-14 xl:w-96 ${STACKING[i]}`}
          >
            <div className="transition-transform duration-300 ease-out hover:-translate-y-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <Image
                src={book.src}
                alt=""
                sizes="(min-width: 1280px) 384px, (min-width: 640px) 28vw, 56vw"
                placeholder="blur"
                className="h-auto w-full opacity-80 drop-shadow-xl grayscale"
              />
            </div>
          </li>
        ))}
      </ul>

      {/* Shown only with the scroll animation, once the hero has turned light. */}
      <a
        href="#save-the-date"
        className="hero-see-more absolute inset-x-0 bottom-3 z-30 mx-auto flex min-h-11 w-fit flex-col items-center rounded-sm px-3 text-sm font-semibold text-brand-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        See more
        <ChevronDown aria-hidden="true" size={20} />
      </a>
    </>
  );
}
