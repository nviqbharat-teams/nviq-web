// One sitemap per page family, so Search Console shows indexing for each type.
// Only pages we want indexed are listed: no redirects, no noindex pages.
import { getAllStates, getStateCode, MAIN_STATE_CODES, FOCUS_STATE_CODES } from "@/data/vltd-india";
import { RTO_SERVICES } from "@/data/rto-services";
import { VEHICLE_HELP } from "@/data/vehicle-help";
import { CASE_STUDIES } from "@/data/case-studies";
import { GUIDES, GUIDES_HI } from "@/data/guides";
import { ALL_INDIA_STATES, ALL_INDIA_RTOS } from "@/data/india-rto-master";
import { TRUCK_CATEGORIES } from "@/data/rajasthan-trucks-master";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { getRtoLocal } from "@/data/rto-local";
import { isIndexedRtoPage, isServedState, isServedStateCode } from "@/lib/seo-scope";
import { rtoAgentHref } from "@/lib/rto-agent";
import { rtoCodeSlug, hasOfficePage, rtosInState, rtoStateHref } from "@/lib/rto-code";
import { UPDATED, latest } from "./dates";
import { hasHindiState } from "@/lib/hreflang";
import { RULES_AS_OF, VEHICLE_PAGE_SLUGS, getMatrixState, stateVehiclePairs } from "@/data/vltd-matrix";

export const BASE_URL = "https://www.naviqbharat.com";

export type SitemapEntry = { url: string; lastmod: string };

const entry = (path: string, lastmod: string): SitemapEntry => ({ url: `${BASE_URL}${path}`, lastmod });

// Main + focus states: the states with RTO-service state pages and Hindi twins.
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
    // Road tax, challan and insurance help (Hindi twins are in the hi family).
    ...VEHICLE_HELP.map((v) => entry(`/services/${v.slug}`, v.updated)),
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
  const out = [entry("/vltd", UPDATED.vltdHub), entry("/vltd/fleet", RULES_AS_OF)];
  // Pages built from src/data/vltd-matrix.ts change when its rules do.
  for (const slug of VEHICLE_PAGE_SLUGS) out.push(entry(`/vltd/vehicle/${slug}`, RULES_AS_OF));
  for (const { state, vehicle } of stateVehiclePairs()) out.push(entry(`/vltd/${state.slug}/${vehicle.slug}`, RULES_AS_OF));
  for (const state of getAllStates()) {
    out.push(entry(`/vltd/${state.slug}`, getMatrixState(state.slug) ? latest(UPDATED.vltdState, RULES_AS_OF) : UPDATED.vltdState));
    if (!isServedState(state.slug)) continue;
    for (const city of state.cities) {
      // Single-RTO districts redirect to their RTO page, so only multi-RTO hubs are listed.
      if (city.rtos.length > 1) out.push(entry(`/vltd/${state.slug}/${city.slug}`, UPDATED.vltdLocal));
      if (!isIndexedRtoPage(state.slug, city.rtos.length)) continue;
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

/**
 * RTO code lookup: the hub, one table page per state, and an office page only for codes
 * with checked office details. Thin per-code pages redirect to their state table
 * (Google manual action on /rto-code/, Dec 2026).
 */
function rtoCode(): SitemapEntry[] {
  return [
    entry("/rto-code", UPDATED.rtoCodeHub),
    ...ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) => entry(rtoStateHref(s.slug), UPDATED.rtoCode)),
    ...ALL_INDIA_RTOS.filter((r) => hasOfficePage(r.code)).map((r) =>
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
  const out = [
    entry("/hi", UPDATED.hiHome),
    ...GUIDES_HI.map((g) => entry(`/hi/guides/${g.slug}`, UPDATED.hi)),
    ...VEHICLE_HELP.map((v) => entry(`/hi/services/${v.slug}`, v.updated)),
  ];
  for (const svc of RTO_SERVICES) {
    out.push(entry(`/hi/rto-services/${svc.slug}`, UPDATED.hi));
    states.forEach((st) => out.push(entry(`/hi/rto-services/${svc.slug}/${st}`, UPDATED.hi)));
  }
  for (const state of getAllStates()) {
    if (!hasHindiState(state.slug) || !isServedState(state.slug)) continue;
    out.push(entry(`/hi/vltd/${state.slug}`, getMatrixState(state.slug) ? latest(UPDATED.hi, RULES_AS_OF) : UPDATED.hi));
    for (const city of state.cities) {
      if (!isIndexedRtoPage(state.slug, city.rtos.length)) continue;
      for (const rto of city.rtos)
        out.push(entry(`/hi/vltd/${state.slug}/${city.slug}/${rto.slug}`, latest(UPDATED.hi, getRtoLocal(rto.code)?.updated)));
    }
  }
  return out;
}

/** Rajasthan truck passing and truck category pages. */
function trucks(): SitemapEntry[] {
  const out = [entry("/trucks", UPDATED.trucks), entry("/truck-passing/rajasthan", UPDATED.trucks)];
  for (const cat of TRUCK_CATEGORIES) {
    out.push(entry(`/trucks/${cat.slug}`, UPDATED.trucks), entry(`/trucks/${cat.slug}/rajasthan`, UPDATED.trucks));
  }
  // District, area and area-RTO truck pages canonicalise to the VLTD page of the same
  // place (src/lib/vltd-canonical.ts), so they are not listed here.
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
