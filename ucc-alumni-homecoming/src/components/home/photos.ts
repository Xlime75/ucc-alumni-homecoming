import type { StaticImageData } from "next/image";

import campus from "../../../public/assets/alumni-photos/ucc-alumni-pics (1).jpg";
import heroGroup from "../../../public/assets/alumni-photos/ucc-alumni-pics (3).jpg";
import heroStage from "../../../public/assets/alumni-photos/ucc-alumni-pics (5).jpeg";
import heroHall from "../../../public/assets/alumni-photos/ucc-alumni-pics (19).jpg";
import heroUniforms from "../../../public/assets/alumni-photos/ucc-alumni-pics (17).jpg";
import stripSelfie from "../../../public/assets/alumni-photos/ucc-alumni-pics (15).jpg";
import stripBus from "../../../public/assets/alumni-photos/ucc-alumni-pics (21).jpg";
import stripAssembly from "../../../public/assets/alumni-photos/ucc-alumni-pics (7).jpg";
import stripCamping from "../../../public/assets/alumni-photos/ucc-alumni-pics (14).jpg";
import stripLaughing from "../../../public/assets/alumni-photos/ucc-alumni-pics (2).jpg";
import stripScouts from "../../../public/assets/alumni-photos/ucc-alumni-pics (16).jpg";
import stripPoses from "../../../public/assets/alumni-photos/ucc-alumni-pics (22).jpg";
import stripBanner from "../../../public/assets/alumni-photos/ucc-alumni-pics (12).jpg";
import stripLineUp from "../../../public/assets/alumni-photos/ucc-alumni-pics (6).jpg";
import stripFestival from "../../../public/assets/alumni-photos/ucc-alumni-pics (23).jpg";
import ctaClassmates from "../../../public/assets/alumni-photos/ucc-alumni-pics (5).jpg";
import ctaGroup from "../../../public/assets/alumni-photos/ucc-alumni-pics (25).jpg";
import ctaDance from "../../../public/assets/alumni-photos/ucc-alumni-pics (2).jpeg";
import yearbook2009 from "../../../public/assets/year-books/ucc-yearbooks (1).png";
import yearbook2000 from "../../../public/assets/year-books/ucc-yearbooks (2).png";
import yearbook2021 from "../../../public/assets/year-books/ucc-yearbooks (3).png";
import yearbook2017 from "../../../public/assets/year-books/ucc-yearbooks (4).png";
import yearbook2016 from "../../../public/assets/year-books/ucc-yearbooks (5).png";

// Which photo goes where. To swap one, change its import above.
// Decorative photos (under overlays) have no alt text; the photo strip does.

export type Photo = { src: StaticImageData; alt: string };

export const INTRO_PHOTO: Photo = { src: campus, alt: "" };

export const HERO_PHOTOS: Photo[] = [
  { src: heroGroup, alt: "" },
  { src: heroStage, alt: "" },
  { src: heroHall, alt: "" },
  { src: heroUniforms, alt: "" },
];

export const STRIP_PHOTOS: Photo[] = [
  { src: stripSelfie, alt: "Alumni friends taking a group selfie" },
  { src: stripCamping, alt: "Scouts posing in front of their tents at a camping trip" },
  { src: stripBus, alt: "Classmates smiling together on a school bus trip" },
  { src: stripLaughing, alt: "Friends in uniform laughing together" },
  { src: stripAssembly, alt: "Students in school uniform at a campus assembly" },
  { src: stripScouts, alt: "Scouts gathered together outdoors" },
  { src: stripPoses, alt: "Friends striking playful poses on campus" },
  { src: stripBanner, alt: "Classmates holding their section banner at an event" },
  { src: stripLineUp, alt: "Students in uniform lined up at a campus event" },
  { src: stripFestival, alt: "Children in costume on stage at the English Festival" },
];

export const CTA_PHOTOS: Photo[] = [
  { src: ctaClassmates, alt: "" },
  { src: ctaGroup, alt: "" },
  { src: ctaDance, alt: "" },
];

// Hero yearbook fan, left to right as in the draft; the middle one sits in front.
export const YEARBOOKS: Photo[] = [
  { src: yearbook2017, alt: "" },
  { src: yearbook2009, alt: "" },
  { src: yearbook2021, alt: "" },
  { src: yearbook2000, alt: "" },
  { src: yearbook2016, alt: "" },
];
