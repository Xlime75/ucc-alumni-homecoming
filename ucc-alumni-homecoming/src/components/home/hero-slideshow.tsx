import Image from "next/image";
import { HERO_PHOTOS } from "./photos";

// Black-and-white photo crossfade behind the hero's green overlay.
// The timing lives in globals.css (.hero-slide), so no JavaScript is needed;
// the grayscale filter turns the color photos black and white.
export default function HeroSlideshow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grayscale">
      {HERO_PHOTOS.map((photo, i) => (
        <div key={i} className="hero-slide absolute inset-0">
          <Image src={photo.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
