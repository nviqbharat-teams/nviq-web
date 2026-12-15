import { getStateBySlug } from "@/data/vltd-india";
import { getMatrixState, isStateVehiclePage } from "@/data/vltd-matrix";
import { VLTD_PERMIT_SERVICES } from "@/data/rto-services";
import { hasHindiState } from "@/lib/hreflang";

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
