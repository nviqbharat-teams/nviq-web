// One sitemap per page family, so Search Console shows indexing for each type.
// Only pages we want indexed are listed: no redirects, no noindex pages.
import { getAllStates, getStateCode, MAIN_STATE_CODES, FOCUS_STATE_CODES } from "@/data/vltd-india";
import { SEGMENTS } from "@/data/segments";
import { RTO_SERVICES } from "@/data/rto-services";
import { CASE_STUDIES } from "@/data/case-studies";
import { GUIDES, GUIDES_HI } from "@/data/guides";
import { ALL_INDIA_STATES, ALL_INDIA_RTOS } from "@/data/india-rto-master";
import { TRUCK_CATEGORIES, RAJASTHAN_TRUCK_CITIES } from "@/data/rajasthan-trucks-master";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { getRtoLocal } from "@/data/rto-local";
import { isServedState, isServedStateCode } from "@/lib/seo-scope";
import { rtoAgentHref } from "@/lib/rto-agent";
import { rtoCodeSlug } from "@/lib/rto-code";
import { UPDATED, latest } from "./dates";

export const BASE_URL = "https://www.naviqbharat.com";

export type SitemapEntry = { url: string; lastmod: string };

const entry = (path: string, lastmod: string): SitemapEntry => ({ url: `${BASE_URL}${path}`, lastmod });

// Main + focus states: the states with segment / RTO-service state pages and Hindi twins.
const priorityStateSlugs = () =>
  [...MAIN_STATE_CODES, ...FOCUS_STATE_CODES]
    .map((code) => getAllStates().find((s) => getStateCode(s.slug) === code)?.slug)
    .filter((s): s is string => Boolean(s));

function pages(): SitemapEntry[] {
  const out = [
    entry("", UPDATED.home),
    entry("/about", UPDATED.about),
    entry("/contact", UPDATED.contact),
    entry("/faq", UPDATED.faq),
    entry("/privacy-policy", UPDATED.legal),
    entry("/terms", UPDATED.legal),
    entry("/services", UPDATED.services),
    entry("/tools", UPDATED.tools),
    entry("/tools/ais-140-checker", UPDATED.tools),
    entry("/tools/fitness-checklist", UPDATED.tools),
    entry("/tools/vltd-price", UPDATED.tools),
    // RTO partner programme: one hub plus one page per state (no district / RTO pages).
    entry("/rto-partner", UPDATED.partner),
    ...ALL_INDIA_STATES.map((st) => entry(`/rto-partner/${st.slug}`, UPDATED.partner)),
  ];
  if (CASE_STUDIES.length) {
    out.push(entry("/case-studies", UPDATED.caseStudies));
    CASE_STUDIES.forEach((c) => out.push(entry(`/case-studies/${c.slug}`, UPDATED.caseStudies)));
  }
  const states = priorityStateSlugs();
  out.push(entry("/gps-tracking", UPDATED.gpsTracking));
  for (const seg of SEGMENTS) {
    out.push(entry(`/gps-tracking/${seg.slug}`, UPDATED.gpsTracking));
    states.forEach((st) => out.push(entry(`/gps-tracking/${seg.slug}/${st}`, UPDATED.gpsTracking)));
  }
  out.push(entry("/rto-services", UPDATED.rtoServices));
  for (const svc of RTO_SERVICES) {
    out.push(entry(`/rto-services/${svc.slug}`, UPDATED.rtoServices));
    states.forEach((st) => out.push(entry(`/rto-services/${svc.slug}/${st}`, UPDATED.rtoServices)));
  }
  return out;
}

function guides(): SitemapEntry[] {
  return [entry("/guides", UPDATED.guides), ...GUIDES.map((g) => entry(`/guides/${g.slug}`, UPDATED.guides))];
}

/** All India -> state -> district -> RTO. District and RTO pages only in served states. */
function vltd(): SitemapEntry[] {
  const out = [entry("/vltd", UPDATED.vltdHub)];
  for (const state of getAllStates()) {
    out.push(entry(`/vltd/${state.slug}`, UPDATED.vltdState));
    if (!isServedState(state.slug)) continue;
    for (const city of state.cities) {
      // Single-RTO districts redirect to their RTO page, so only multi-RTO hubs are listed.
      if (city.rtos.length > 1) out.push(entry(`/vltd/${state.slug}/${city.slug}`, UPDATED.vltdLocal));
      for (const rto of city.rtos) {
        out.push(
          entry(
            `/vltd/${state.slug}/${city.slug}/${rto.slug}`,
            latest(UPDATED.vltdLocal, getRtoLocal(rto.code)?.updated, getRtoOfficeDetails(rto.code)?.checked),
          ),
        );
      }
    }
  }
  return out;
}

/** RTO code lookup pages ("TN 57 which district"): informational, kept for every state. */
function rtoCode(): SitemapEntry[] {
  return [
    entry("/rto-code", UPDATED.rtoCodeHub),
    ...ALL_INDIA_RTOS.map((r) =>
      entry(`/rto-code/${rtoCodeSlug(r.code)}`, latest(UPDATED.rtoCode, getRtoOfficeDetails(r.code)?.checked)),
    ),
  ];
}

/** "RTO agent in <city>" pages, served states only (the rest are noindex). */
function rtoAgent(): SitemapEntry[] {
  return [
    entry("/rto-agent", UPDATED.rtoAgentHub),
    ...ALL_INDIA_STATES.filter((st) => isServedStateCode(st.code)).flatMap((st) =>
      st.cities.map((ct) => entry(rtoAgentHref(st.slug, ct.slug), UPDATED.rtoAgentCity)),
    ),
  ];
}

function hindi(): SitemapEntry[] {
  const states = priorityStateSlugs();
  const out = [entry("/hi", UPDATED.hiHome), ...GUIDES_HI.map((g) => entry(`/hi/guides/${g.slug}`, UPDATED.hi))];
  for (const seg of SEGMENTS) {
    out.push(entry(`/hi/gps-tracking/${seg.slug}`, UPDATED.hi));
    states.forEach((st) => out.push(entry(`/hi/gps-tracking/${seg.slug}/${st}`, UPDATED.hi)));
  }
  for (const svc of RTO_SERVICES) {
    out.push(entry(`/hi/rto-services/${svc.slug}`, UPDATED.hi));
    states.forEach((st) => out.push(entry(`/hi/rto-services/${svc.slug}/${st}`, UPDATED.hi)));
  }
  for (const state of getAllStates()) {
    if (!states.includes(state.slug) || !isServedState(state.slug)) continue;
    for (const city of state.cities)
      for (const rto of city.rtos)
        out.push(entry(`/hi/vltd/${state.slug}/${city.slug}/${rto.slug}`, latest(UPDATED.hi, getRtoLocal(rto.code)?.updated)));
  }
  return out;
}

/** Rajasthan truck passing and truck category pages. */
function trucks(): SitemapEntry[] {
  const out = [entry("/trucks", UPDATED.trucks), entry("/truck-passing/rajasthan", UPDATED.trucks)];
  for (const cat of TRUCK_CATEGORIES) {
    out.push(entry(`/trucks/${cat.slug}`, UPDATED.trucks), entry(`/trucks/${cat.slug}/rajasthan`, UPDATED.trucks));
  }
  for (const c of RAJASTHAN_TRUCK_CITIES) {
    out.push(entry(`/truck-passing/${c.stateSlug}/${c.slug}`, UPDATED.trucks));
    for (const catSlug of c.dominantCategories) out.push(entry(`/trucks/${catSlug}/${c.stateSlug}/${c.slug}`, UPDATED.trucks));
    for (const a of c.areas) {
      out.push(
        entry(`/truck-passing/${c.stateSlug}/${c.slug}/${a.slug}`, UPDATED.trucks),
        entry(`/truck-passing/${c.stateSlug}/${c.slug}/${a.slug}/${a.rtoSlug}`, UPDATED.trucks),
      );
    }
  }
  return out;
}

/** Served at /sitemap-{name}.xml and listed in the /sitemap.xml index. */
export const SITEMAP_FAMILIES = {
  pages,
  guides,
  vltd,
  "rto-code": rtoCode,
  "rto-agent": rtoAgent,
  hi: hindi,
  trucks,
} as const;

export type SitemapFamily = keyof typeof SITEMAP_FAMILIES;
