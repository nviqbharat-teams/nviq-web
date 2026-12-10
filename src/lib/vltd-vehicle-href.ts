// The old /gps-tracking/[segment] pages were merged into the VLTD pages (2026-12-10):
// the business is AIS 140 and mines VLTD, and the GPS tracking comes with the device.
// This maps each old segment to the VLTD page that now covers it. It imports only
// vltd-matrix (no imports of its own), so client components can use it too.
import { getMatrixState, isStateVehiclePage, VEHICLE_PAGE_SLUGS } from "@/data/vltd-matrix";

/** Old segment slug -> VLTD vehicle slug. Undefined: no vehicle page, use the hub. */
export const SEGMENT_TO_VEHICLE: Record<string, string | undefined> = {
  "taxi-cab": "taxi",
  "school-bus": "school-bus",
  "college-bus": "school-bus", // "educational institution bus" (s.2(11)) covers colleges
  "bus-operator": "private-bus",
  "staff-transport": "tourist-bus", // staff and contract buses
  "truck-transporter": "national-permit-truck",
  "mining-tipper": "mining-truck",
  "vehicle-dealer": undefined, // see SEGMENT_PAGE
  ambulance: undefined, // see SEGMENT_PAGE
  tanker: "national-permit-truck", // tankers run on national or state goods permits
};

/**
 * Segments with no VLTD vehicle page of their own still get a page that fits them, so
 * none of them falls back to the same /vltd hub as "All India":
 * dealers fit before registration (dealer section of the fleet page); whether an ambulance needs a VLTD depends on the
 * state and permit (for tankers, on the permit), so they open the free checker with the
 * vehicle already chosen. With a state, tankers use the national-permit truck page.
 */
const SEGMENT_PAGE: Record<string, string> = {
  "vehicle-dealer": "/vltd/fleet#dealers",
  ambulance: "/tools/ais-140-checker?vehicle=ambulance#quick-lead",
  tanker: "/tools/ais-140-checker?vehicle=tanker#quick-lead",
};

/**
 * The VLTD page for a vehicle in a state: the state × vehicle page where one exists,
 * else the state hub. Without a state: the vehicle page, else the VLTD hub.
 */
export function vltdVehicleHref(vehicleSlug: string | undefined, stateSlug?: string): string {
  if (stateSlug) {
    const ms = getMatrixState(stateSlug);
    if (vehicleSlug && ms && isStateVehiclePage(ms.code, vehicleSlug)) return `/vltd/${stateSlug}/${vehicleSlug}`;
    return `/vltd/${stateSlug}`;
  }
  return vehicleSlug && VEHICLE_PAGE_SLUGS.includes(vehicleSlug) ? `/vltd/vehicle/${vehicleSlug}` : "/vltd";
}

/** Where an old /gps-tracking/[segment](/[state]) URL, or a link to one, now goes. */
export function segmentVltdHref(segmentSlug: string, stateSlug?: string): string {
  if (!stateSlug && SEGMENT_PAGE[segmentSlug]) return SEGMENT_PAGE[segmentSlug];
  return vltdVehicleHref(SEGMENT_TO_VEHICLE[segmentSlug], stateSlug);
}
