// Event details and landing-page copy in one place.
// Items marked DRAFT are placeholders until Cine confirms them (see docs/PRD.md, Open questions).

export const EVENT_DATE = { year: 2027, monthIndex: 0, day: 30 } as const; // Saturday, January 30, 2027

export const EVENT_DATE_LABEL = "Saturday, January 30, 2027";

// DRAFT: address written from memory, not yet confirmed.
export const VENUE_LINES = [
  "UCC Gymnasium",
  "Unida Christian Colleges",
  "Anabu I-D, Imus City, Cavite",
] as const;

export const COPY = {
  saveTheDateLabel: "Alumni Homecoming 2027",
  // DRAFT
  saveTheDateSubheading: EVENT_DATE_LABEL,
  // DRAFT: existing event wording
  saveTheDateBody:
    "From different chapters and generations, we come together once again as one Unida family. Let us celebrate the friendships, faith, and memories that connect us.",
  // DRAFT
  venueSubheading: "Come home to where it all began.",
} as const;

// Placeholder labels until real photos arrive.
export const HERO_PHOTOS = ["Campus grounds", "Alumni gathering", "Graduation day", "Chapel"] as const;
export const STRIP_PHOTOS = ["Classmates", "Campus life", "Celebration"] as const;
export const CTA_PHOTOS = ["Reunion", "Chapter friends", "Homecoming night"] as const;
