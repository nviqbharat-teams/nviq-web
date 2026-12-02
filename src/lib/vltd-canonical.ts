// Truck passing and truck-type pages repeat the VLTD offer for the same district, so
// they point Google at the one VLTD page for that place (decided 2026-12-02: 25 Jaipur
// URLs were competing for "VLTD Jaipur"). The pages stay live for visitors and links.
import { vltdHrefForCity, vltdHrefForCode } from "@/data/vltd-india";

const BASE = "https://www.naviqbharat.com";

/** Canonical for a district-level truck page: the VLTD district (or single RTO) page. */
export function truckCityCanonical(stateSlug: string, citySlug: string, selfPath: string): string {
  return BASE + (vltdHrefForCity(stateSlug, citySlug) ?? selfPath);
}

/** Canonical for an area / area-RTO truck page: the VLTD page of that RTO, else of the district. */
export function truckRtoCanonical(stateSlug: string, citySlug: string, rtoCode: string, selfPath: string): string {
  return BASE + (vltdHrefForCode(stateSlug, rtoCode) ?? vltdHrefForCity(stateSlug, citySlug) ?? selfPath);
}
