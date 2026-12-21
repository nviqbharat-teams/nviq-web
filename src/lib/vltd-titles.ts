// Titles for the VLTD location pages, in the words people type: "vltd jaipur",
// "rj 14 vltd", "ais 140 gps jaipur", "vltd dealer in jaipur" (the wording Justdial and
// IndiaMART category pages rank for). The place comes first, then the service.
//
// "Mines" stays out of these titles (most readers fit buses, taxis and permit trucks);
// mining pages (/trucks/mining-*, the mining guide) keep it. The root layout appends
// " | NViQ" (7 characters), so each title here aims at 53 characters or less, giving
// about 60 in search results. The first candidate that fits wins; the last one is used
// even if it is longer.
import type { CityData, RtoOffice, StateData } from "@/data/vltd-india";
import { rtoLabel } from "@/lib/rto-label";

export const TITLE_BUDGET = 53;

export const DESCRIPTION_BUDGET = 158;

/**
 * Keeps a meta description under what Google shows (about 155 to 160 characters). Cuts at the
 * last full sentence that fits, else the last clause break, else the last word. A text that
 * already fits is returned unchanged.
 */
export function fitDescription(text: string, max = DESCRIPTION_BUDGET): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max);
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! "));
  if (sentence >= 80) return head.slice(0, sentence + 1);
  const clause = Math.max(head.lastIndexOf("; "), head.lastIndexOf(", "), head.lastIndexOf(": "));
  if (clause >= 100) return `${head.slice(0, clause)}.`;
  return `${head.replace(/\s+\S*$/, "").replace(/[,;:.\s]+$/, "")}…`;
}

export function fitTitle(...candidates: string[]): string {
  return candidates.find((c) => c.length <= TITLE_BUDGET) ?? candidates[candidates.length - 1];
}

function codesLabel(city: CityData, max: number): string {
  return city.rtos.length > max
    ? `${city.rtos.slice(0, max).map((r) => r.code).join(", ")} +${city.rtos.length - max}`
    : city.rtos.map((r) => r.code).join(", ");
}

export function vltdStateTitle(state: StateData, rtoCount: number): string {
  return fitTitle(
    `VLTD Dealer in ${state.name}: AIS 140 VLTD Tracking, All ${rtoCount} RTOs`,
    `VLTD Dealer in ${state.name}: AIS 140 VLTD Fitment`,
    `VLTD in ${state.name}: AIS 140 VLTD Fitment`,
    `VLTD in ${state.name}`,
  );
}

export function vltdCityTitle(city: CityData): string {
  return fitTitle(
    `VLTD Dealer in ${city.name} (${codesLabel(city, 3)}): AIS 140 VLTD Tracking`,
    `VLTD Dealer in ${city.name} (${codesLabel(city, 2)}): AIS 140 VLTD Tracking`,
    `VLTD Dealer in ${city.name} (${codesLabel(city, 1)}): AIS 140 VLTD Tracking`,
    `VLTD in ${city.name} (${codesLabel(city, 1)}): AIS 140 VLTD Tracking`,
  );
}

/**
 * The town an RTO sits in when it is not the district town ("Bhiwadi" for RJ-40 in
 * Alwar district): people search "VLTD dealer in Bhiwadi", not "in Alwar". Only plain
 * town names: many master names are invented ("Gurugram Commercial", "Ajmer Central"),
 * so labels with zone words, brackets or the district name stay out of titles.
 */
export function rtoTown(city: CityData, rto: RtoOffice): string | undefined {
  const label = rtoLabel(rto, city.name);
  if (label === city.name || label.startsWith(city.name) || /[()]/.test(label)) return undefined;
  if (/\b(Hub|Commercial|Central|North|South|East|West|City|Cantt|Rural|Urban|Zone|Area)\b/i.test(label)) return undefined;
  return label;
}

export function vltdRtoTitle(city: CityData, rto: RtoOffice): string {
  const town = rtoTown(city, rto);
  return fitTitle(
    ...(town
      ? [
          `VLTD Dealer in ${town} (${rto.code}), ${city.name}: AIS 140 VLTD Tracking`,
          `VLTD Dealer in ${town} (${rto.code}): AIS 140 VLTD Fitment`,
          `VLTD Dealer in ${town} (${rto.code}): AIS 140 VLTD Tracking`,
        ]
      : []),
    `VLTD Dealer in ${city.name} (${rto.code}): AIS 140 VLTD Fitment`,
    `VLTD in ${city.name} (${rto.code}): AIS 140 VLTD Fitment`,
    `VLTD in ${city.name} (${rto.code}): AIS 140 VLTD Tracking`,
  );
}

export function vltdRtoTitleHi(city: CityData, rto: RtoOffice): string {
  return fitTitle(
    `${city.name} (${rto.code}) में VLTD डीलर: AIS 140 VLTD ट्रैकिंग`,
    `${city.name} (${rto.code}) में VLTD डीलर: AIS 140 VLTD फिटमेंट`,
    `${city.name} (${rto.code}) में VLTD: AIS 140 VLTD फिटमेंट`,
  );
}
