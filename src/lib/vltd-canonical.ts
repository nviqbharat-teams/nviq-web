// Truck passing and truck-type pages repeat the VLTD offer for the same district, so
// they point Google at the one VLTD page for that place (decided 2026-12-02: 25 Jaipur
// URLs were competing for "VLTD Jaipur"). The pages stay live for visitors and links.
import { getStateBySlug, vltdHrefForCity, vltdHrefForCode } from "@/data/vltd-india";
import { getMatrixState, isStateVehiclePage } from "@/data/vltd-matrix";
import { VLTD_PERMIT_SERVICES } from "@/data/rto-services";
import { hasHindiState } from "@/lib/hreflang";

const BASE = "https://www.naviqbharat.com";

/** Canonical for a district-level truck page: the VLTD district (or single RTO) page. */
export function truckCityCanonical(stateSlug: string, citySlug: string, selfPath: string): string {
  return BASE + (vltdHrefForCity(stateSlug, citySlug) ?? selfPath);
}

/** Canonical for an area / area-RTO truck page: the VLTD page of that RTO, else of the district. */
export function truckRtoCanonical(stateSlug: string, citySlug: string, rtoCode: string, selfPath: string): string {
  return BASE + (vltdHrefForCode(stateSlug, rtoCode) ?? vltdHrefForCity(stateSlug, citySlug) ?? selfPath);
}

/**
 * Where a moved permit service page goes (see VLTD_PERMIT_SERVICES): the state × vehicle
 * page where one exists, else that state's VLTD hub (Hindi hub for Hindi states), else
 * the vehicle page. Same choice as the matrix table links. Undefined: not a moved service.
 */
export function permitServiceTarget(serviceSlug: string, stateSlug?: string, lang: "en" | "hi" = "en"): string | undefined {
  const vehicleSlug = VLTD_PERMIT_SERVICES[serviceSlug];
  if (!vehicleSlug) return undefined;
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;
  if (!state) return `/vltd/vehicle/${vehicleSlug}`;
  const ms = getMatrixState(state.slug);
  if (ms && isStateVehiclePage(ms.code, vehicleSlug)) return `/vltd/${state.slug}/${vehicleSlug}`;
  return lang === "hi" && hasHindiState(state.slug) ? `/hi/vltd/${state.slug}` : `/vltd/${state.slug}`;
}
