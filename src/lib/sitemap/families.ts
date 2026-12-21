// One sitemap per page family, so Search Console shows indexing for each type.
// Only pages we want indexed are listed: no redirects, no noindex pages.
import { getAllStates, vltdHrefForCity } from "@/data/vltd-india";
import { RTO_SERVICES } from "@/data/rto-services";
import { VEHICLE_HELP } from "@/data/vehicle-help";
import { CASE_STUDIES } from "@/data/case-studies";
import { GUIDES, GUIDES_HI } from "@/data/guides";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { getRtoLocal } from "@/data/rto-local";
import { RTO_AGENTS } from "@/data/rto-agents";
import { isIndexedVltdCity } from "@/lib/seo-scope";
import { getStateRules } from "@/data/vltd-state-rules";
import { rtosInState, rtoStateHref } from "@/lib/rto-code";
import { UPDATED, latest } from "./dates";
import { RULES_AS_OF, VEHICLE_PAGE_SLUGS, getMatrixState, stateVehiclePairs } from "@/data/vltd-matrix";

export const BASE_URL = "https://www.naviqbharat.com";

export type SitemapEntry = { url: string; lastmod: string };

const entry = (path: string, lastmod: string): SitemapEntry => ({ url: `${BASE_URL}${path}`, lastmod });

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
    entry("/tools/panic-button-calculator", UPDATED.tools),
    entry("/tools/fitness-checklist", UPDATED.tools),
    entry("/tools/vltd-price", UPDATED.tools),
    entry("/tools/challan-fine-estimator", UPDATED.tools),
    // RTO partner programme: the hub only. Its 36 state pages are a noindex template.
    entry("/rto-partner", UPDATED.partner),
  ];
  if (CASE_STUDIES.length) {
    out.push(entry("/case-studies", UPDATED.caseStudies));
    CASE_STUDIES.forEach((c) => out.push(entry(`/case-studies/${c.slug}`, UPDATED.caseStudies)));
  }
  out.push(entry("/rto-services", UPDATED.rtoServices));
  for (const svc of RTO_SERVICES) {
    out.push(entry(`/rto-services/${svc.slug}`, UPDATED.rtoServices));
  }
  return out;
}

function guides(): SitemapEntry[] {
  return [entry("/guides", UPDATED.guides), ...GUIDES.map((g) => entry(`/guides/${g.slug}`, g.reviewed))];
}

/** VLTD hub, vehicle pages, 36 state pages, and the few cities with real local content. */
function vltd(): SitemapEntry[] {
  const out = [entry("/vltd", UPDATED.vltdHub), entry("/vltd/fleet", RULES_AS_OF)];
  // Pages built from src/data/vltd-matrix.ts change when its rules do.
  for (const slug of VEHICLE_PAGE_SLUGS) out.push(entry(`/vltd/vehicle/${slug}`, latest(UPDATED.vltdVehicle, RULES_AS_OF)));
  for (const { state, vehicle } of stateVehiclePairs()) out.push(entry(`/vltd/${state.slug}/${vehicle.slug}`, latest(UPDATED.vltdVehicle, RULES_AS_OF)));
  for (const state of getAllStates()) {
    out.push(entry(`/vltd/${state.slug}`, getMatrixState(state.slug) ? latest(UPDATED.vltdState, RULES_AS_OF) : latest(UPDATED.vltdState, getStateRules(state.slug)?.updated)));
    for (const city of state.cities) {
      if (!isIndexedVltdCity(state.slug, city.slug)) continue;
      out.push(entry(vltdHrefForCity(state.slug, city.slug)!, latest(UPDATED.vltdLocal, ...city.rtos.map((r) => getRtoLocal(r.code)?.updated))));
    }
  }
  return out;
}

/** RTO code lookup: the hub and one table page per state. /rto-code/<code> URLs redirect. */
function rtoCode(): SitemapEntry[] {
  return [
    entry("/rto-code", UPDATED.rtoCodeHub),
    ...ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) =>
      entry(rtoStateHref(s.slug), latest(UPDATED.rtoCode, ...rtosInState(s.slug).map((r) => getRtoOfficeDetails(r.code)?.checked))),
    ),
  ];
}

/** "RTO agent in <city>": nothing until there is a real agent, then the hub and those cities (src/data/rto-agents.ts). */
function rtoAgent(): SitemapEntry[] {
  const agents = Object.entries(RTO_AGENTS);
  if (!agents.length) return [];
  return [
    entry("/rto-agent", UPDATED.rtoAgentHub),
    ...agents.map(([key, a]) => entry(`/rto-agent/${key}`, latest(UPDATED.rtoAgentCity, a.checked))),
  ];
}

/** Hindi home, guides and vehicle-help pages. The Hindi VLTD / RTO service templates are noindex. */
function hindi(): SitemapEntry[] {
  return [
    entry("/hi", UPDATED.hiHome),
    entry("/hi/tools/panic-button-calculator", UPDATED.tools),
    ...GUIDES_HI.map((g) => entry(`/hi/guides/${g.slug}`, g.reviewed)),
    ...VEHICLE_HELP.map((v) => entry(`/hi/services/${v.slug}`, v.updated)),
  ];
}

/** The truck hub and the Rajasthan page; the templated category, city and area pages are noindex. */
function trucks(): SitemapEntry[] {
  return [entry("/trucks", UPDATED.trucks), entry("/truck-passing/rajasthan", UPDATED.trucks)];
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
