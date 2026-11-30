// Local, first-hand content for /vltd/{state}/{district}/{rto} pages: the things a
// template can't fake, which make one RTO page worth ranking over another.
//
// Only add what is real: a fitment we did, a review a customer gave, a question a
// customer from this RTO actually asked on WhatsApp. Leave a field out rather than
// invent it. Each entry shows up on the page as soon as it is added here.
//
// Bump `updated` whenever an entry changes: the sitemap uses it as this page's
// lastmod, so Google recrawls the page.
//
// Photos go in /public/fitments/{rto-code}/ (e.g. /public/fitments/rj-42/1.jpg),
// resized to about 1200 px wide, under 200 KB.

export interface RtoLocalContent {
  /** Date this entry last changed, YYYY-MM-DD. Used as the page's sitemap lastmod. */
  updated: string;
  /** Google Maps link to the RTO office. */
  officeMapUrl?: string;
  /** Nearest automated testing station (fitness test) for vehicles from this RTO. */
  nearestAts?: { name: string; address?: string; mapUrl?: string; note?: string };
  /** The technician who does fitments here: first name only, plus the areas they cover. */
  technician?: { firstName: string; areas: string[]; since?: string };
  /** Real fitments in this town. `src` is a path under /public. */
  photos?: { src: string; alt: string; caption?: string; width: number; height: number }[];
  /** Customer reviews from this town. `date` as YYYY-MM. */
  reviews?: { name: string; vehicle?: string; text: string; date: string }[];
  /** Vehicle types that are common at this RTO, e.g. "Marble trollas (14–22 wheel)". */
  localVehicles?: string[];
  /** Questions customers from this RTO actually ask, with our answers. */
  localFaqs?: { q: string; a: string }[];
}

/** Keyed by RTO code in upper case, e.g. "RJ-42". */
export const RTO_LOCAL: Record<string, RtoLocalContent> = {
  // "RJ-42": {
  //   updated: "2026-12-05",
  //   officeMapUrl: "https://maps.google.com/?q=...",
  //   nearestAts: { name: "...", address: "...", note: "Fitness test slots open from 9 am" },
  //   technician: { firstName: "...", areas: ["Marble Mandi", "RIICO Industrial Area"] },
  //   photos: [{ src: "/fitments/rj-42/1.jpg", alt: "VLTD fitted in a marble trolla at Marble Mandi", width: 1200, height: 900 }],
  //   reviews: [{ name: "...", vehicle: "Marble trolla", text: "...", date: "2026-11" }],
  //   localVehicles: ["Marble trollas", "Granite block trailers"],
  //   localFaqs: [{ q: "...", a: "..." }],
  // },
};

export function getRtoLocal(code: string): RtoLocalContent | undefined {
  return RTO_LOCAL[code.toUpperCase()];
}
