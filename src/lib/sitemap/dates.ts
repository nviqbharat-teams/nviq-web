// Sitemap lastmod dates: the date a page family's content last really changed.
//
// Google uses lastmod to decide what to recrawl, and stops trusting it once dates
// move without the page changing. So change a date here only when that family's
// text, data or layout changes, never on a plain redeploy. Single pages with their
// own date (RTO_LOCAL `updated`, RTO_OFFICE_DETAILS `checked`) use the later one.
//
// Dates as of 2026-11-30, taken from the git history of each template and its data.
export const UPDATED = {
  home: "2026-11-30",
  about: "2026-11-30",
  contact: "2026-11-30",
  faq: "2026-11-24",
  legal: "2026-11-30",
  services: "2026-11-24",
  tools: "2026-11-24",
  caseStudies: "2026-11-24",
  gpsTracking: "2026-11-30",
  rtoServices: "2026-11-30",
  partner: "2026-11-30",
  vltdHub: "2026-11-30",
  vltdState: "2026-11-30",
  vltdLocal: "2026-11-30",
  rtoCodeHub: "2026-11-24",
  rtoCode: "2026-11-30",
  rtoAgentHub: "2026-11-24",
  rtoAgentCity: "2026-11-30",
  guides: "2026-11-30",
  hiHome: "2026-11-24",
  hi: "2026-11-30",
  trucks: "2026-11-30",
} as const;

/** The later of a family date and an optional per-page date (both YYYY-MM-DD). */
export function latest(...dates: (string | undefined)[]): string {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1)!;
}
