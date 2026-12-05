import type { CSSProperties } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { YEARBOOKS } from "./photos";

// The hero's fan of old yearbooks. At first the books sit just under the
// buttons, their bottoms clipped by the hero. On scroll (CSS in globals.css,
// "Hero scroll") they fly up one by one, left to right, into a full arc, then
// "See more" appears. Phones show the middle 3. A book lifts on hover; the
// books are decoration, so they are hidden from screen readers.

// Per position, from the left: tilt and drop at the start (--r0, --y0) and in
// the arc at the end (--r1, --y1, --x1), and its turn in the order (--i).
type BookVars = Record<`--${string}`, string | number>;

const POSITIONS: BookVars[] = [
  { "--i": 0, "--r0": "-14deg", "--y0": "4.5rem", "--r1": "-12deg", "--y1": "5rem", "--x1": "-3vw" },
  { "--i": 1, "--r0": "-7deg", "--y0": "1.75rem", "--r1": "-6deg", "--y1": "1.5rem", "--x1": "-1.5vw" },
  { "--i": 2, "--r0": "0deg", "--y0": "0rem", "--r1": "0deg", "--y1": "0rem", "--x1": "0vw" },
  { "--i": 3, "--r0": "7deg", "--y0": "1.75rem", "--r1": "6deg", "--y1": "1.5rem", "--x1": "1.5vw" },
  { "--i": 4, "--r0": "14deg", "--y0": "4.5rem", "--r1": "12deg", "--y1": "5rem", "--x1": "3vw" },
];

const STACKING = ["z-0 hidden sm:block", "z-10", "z-20", "z-10", "z-0 hidden sm:block"];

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
            className={`hero-book relative mx-[-6vw] w-[46vw] shrink-0 sm:mx-[-4.5vw] sm:w-[28vw] xl:-mx-14 xl:w-96 ${STACKING[i]}`}
          >
            <div className="transition-transform duration-300 ease-out hover:-translate-y-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <Image
                src={book.src}
                alt=""
                sizes="(min-width: 1280px) 384px, (min-width: 640px) 28vw, 46vw"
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
