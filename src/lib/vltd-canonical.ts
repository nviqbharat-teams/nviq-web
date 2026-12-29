import { getStateBySlug } from "@/data/vltd-india";
import { getMatrixState, isStateVehiclePage } from "@/data/vltd-matrix";
import { VLTD_PERMIT_SERVICES } from "@/data/rto-services";
import { hasHindiState } from "@/lib/hreflang";

/**
 * Where a permit service's STATE page goes (see VLTD_PERMIT_SERVICES): the state × vehicle
 * page where one exists, else that state's VLTD hub (Hindi hub for Hindi states). The service
 * page itself (no state) is a live RTO page since 2026-12-29, so it returns undefined.
 * Undefined: nothing to redirect.
 */
export function permitServiceTarget(serviceSlug: string, stateSlug?: string, lang: "en" | "hi" = "en"): string | undefined {
  const vehicleSlug = VLTD_PERMIT_SERVICES[serviceSlug];
  if (!vehicleSlug || !stateSlug) return undefined;
  const state = getStateBySlug(stateSlug);
  if (!state) return `/vltd/vehicle/${vehicleSlug}`;
  const ms = getMatrixState(state.slug);
  if (ms && isStateVehiclePage(ms.code, vehicleSlug)) return `/vltd/${state.slug}/${vehicleSlug}`;
  return lang === "hi" && hasHindiState(state.slug) ? `/hi/vltd/${state.slug}` : `/vltd/${state.slug}`;
}
