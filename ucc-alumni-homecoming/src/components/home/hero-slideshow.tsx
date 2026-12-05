import PhotoPlaceholder from "./photo-placeholder";
import { HERO_PHOTOS } from "./event-info";

// Black-and-white photo crossfade behind the hero's green overlay.
// The timing lives in globals.css (.hero-slide), so no JavaScript is needed.
// When real photos arrive, swap each placeholder for a next/image with `fill`
// and sizes="100vw"; the grayscale filter here turns color photos black and white.
export default function HeroSlideshow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grayscale">
      {HERO_PHOTOS.map((label) => (
        <PhotoPlaceholder key={label} label={label} className="hero-slide absolute inset-0" />
      ))}
    </div>
  );
}
