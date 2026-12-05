import Image from "next/image";
import { STRIP_PHOTOS } from "./photos";

// Slow, endless photo strip. The track holds the photos twice and slides left
// by exactly one set (CSS in globals.css, .photo-marquee), so the loop is seamless.
// Matches the wireframe: photos at 630:657, edge to edge, 3 across the screen
// (2 across on phones). It pauses while the cursor is over it; with reduced
// motion only the first 3 show, still. The mask fades both edges into the page.
export default function PhotoCarousel() {
  return (
    // The outer clip stops the slide-in entrance (data-reveal="grow") from
    // pushing past the page edge.
    <div className="overflow-x-clip">
      <section
        aria-label="Homecoming photos"
        data-reveal="grow"
        className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] motion-reduce:mask-none"
      >
        <ul className="photo-marquee flex w-max">
          {[...STRIP_PHOTOS, ...STRIP_PHOTOS].map((photo, i) => {
            const duplicate = i >= STRIP_PHOTOS.length;
            return (
              <li
                key={i}
                aria-hidden={duplicate || undefined}
                className="relative aspect-630/657 w-[50vw] shrink-0 md:w-[33.3333vw]"
              >
                <Image
                  src={photo.src}
                  alt={duplicate ? "" : photo.alt}
                  fill
                  sizes="(min-width: 768px) 34vw, 50vw"
                  placeholder="blur"
                  className="object-cover opacity-60 grayscale"
                />
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
