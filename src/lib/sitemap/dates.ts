// Sitemap lastmod dates: the date a page family's content last really changed.
//
// Google uses lastmod to decide what to recrawl, and stops trusting it once dates
// move without the page changing. So change a date here only when that family's
// text, data or layout changes, never on a plain redeploy. Single pages with their
// own date (RTO_LOCAL `updated`, RTO_OFFICE_DETAILS `checked`) use the later one.
//
// Dates as of 2026-12-15, taken from the git history of each template and its data.
export const UPDATED = {
  home: "2026-12-15",
  about: "2026-11-30",
  contact: "2026-12-15",
  faq: "2026-12-15",
  legal: "2026-11-30",
  services: "2026-12-15",
  tools: "2026-12-15",
  caseStudies: "2026-11-24",
  rtoServices: "2026-11-30",
  partner: "2026-12-15",
  vltdHub: "2026-12-15",
  vltdState: "2026-12-15",
  vltdVehicle: "2026-12-15",
  vltdLocal: "2026-12-15",
  rtoCodeHub: "2026-12-15",
  rtoCode: "2026-12-15",
  rtoAgentHub: "2026-12-15",
  rtoAgentCity: "2026-12-15",
  guides: "2026-12-15",
  hiHome: "2026-12-15",
  hi: "2026-12-02",
  trucks: "2026-12-15",
} as const;

/** The later of a family date and an optional per-page date (both YYYY-MM-DD). */
export function latest(...dates: (string | undefined)[]): string {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1)!;
}
