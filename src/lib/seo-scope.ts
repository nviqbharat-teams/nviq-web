// Which local pages Google should index.
//
// After the Dec 2026 manual action ("scaled content abuse") the rule is: a page about a
// place is indexed only when it holds something first-hand about that place. Templates
// filled with a city or RTO name stay live for visitors with "noindex, follow" and are
// left out of the sitemaps (src/lib/sitemap/families.ts uses the same functions).
//
// Nothing here is a switch to flip for more indexed pages: to index a city, add its real
// content to src/data/rto-local.ts (VLTD) or src/data/rto-agents.ts (RTO agent).
import type { Metadata } from "next";
import { getCityBySlug, type CityData } from "@/data/vltd-india";
import { getRtoLocal } from "@/data/rto-local";
import { getRtoAgent } from "@/data/rto-agents";

/** `robots` metadata for a page that may or may not be indexed. */
export function localRobots(indexed: boolean): Metadata["robots"] {
  return indexed ? { index: true, follow: true } : { index: false, follow: true };
}

/**
 * The only cities that may have an indexed VLTD page (about 30, never all of India).
 * Being listed is not enough: the city also needs the local content checked below.
 */
export const VLTD_TOP_CITIES: Record<string, readonly string[]> = {
  rajasthan: ["alwar", "jaipur", "jodhpur", "udaipur", "kota", "ajmer", "bikaner", "kishangarh", "bhilwara"],
  delhi: ["new-delhi"],
  haryana: ["gurugram", "faridabad", "rewari"],
  "uttar-pradesh": ["lucknow", "ghaziabad", "noida", "agra", "kanpur-nagar", "varanasi"],
  gujarat: ["ahmedabad", "surat", "vadodara"],
  "madhya-pradesh": ["indore", "bhopal", "gwalior"],
  punjab: ["ludhiana", "amritsar"],
  bihar: ["patna"],
  maharashtra: ["mumbai", "pune"],
};

/**
 * Real local content: a named technician, proof of work (a photo or a customer review)
 * and at least two questions local customers asked. RTO office data alone is not enough.
 */
export function hasRealLocalContent(city: CityData): boolean {
  const locals = city.rtos.map((r) => getRtoLocal(r.code)).filter((l) => l !== undefined);
  return (
    locals.some((l) => l.technician) &&
    locals.some((l) => l.photos?.length || l.reviews?.length) &&
    locals.reduce((n, l) => n + (l.localFaqs?.length ?? 0), 0) >= 2
  );
}

/**
 * Is this city's one VLTD page indexed? The page is the city hub, or the RTO page when
 * the city has a single RTO. RTO pages inside multi-RTO cities are never indexed.
 */
export function isIndexedVltdCity(stateSlug: string, citySlug: string): boolean {
  if (!VLTD_TOP_CITIES[stateSlug]?.includes(citySlug)) return false;
  const match = getCityBySlug(stateSlug, citySlug);
  return Boolean(match && hasRealLocalContent(match.city));
}

/** "RTO agent in <city>" is indexed only where a real agent with a phone number works. */
export function isIndexedAgentCity(stateSlug: string, citySlug: string): boolean {
  return Boolean(getRtoAgent(stateSlug, citySlug));
}
