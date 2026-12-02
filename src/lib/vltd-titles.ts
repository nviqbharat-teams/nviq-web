// Titles for the VLTD location pages, in the words people type: "vltd jaipur",
// "rj 14 vltd", "ais 140 gps jaipur", "vltd dealer in jaipur" (the wording Justdial and
// IndiaMART category pages rank for). The place comes first, then the service. "Mines"
// stays out of titles (most readers fit buses, taxis and permit trucks); the mining
// portal goes in the description instead. The root layout appends " | NViQ".
import type { CityData, RtoOffice, StateData } from "@/data/vltd-india";

export function vltdStateTitle(state: StateData, rtoCount: number, mining: boolean): string {
  return mining
    ? `VLTD Dealer in ${state.name}: AIS 140 GPS for Fitness & Mining, All ${rtoCount} RTOs`
    : `VLTD Dealer in ${state.name}: AIS 140 GPS Fitment at All ${rtoCount} RTOs`;
}

export function vltdCityTitle(city: CityData): string {
  const codes =
    city.rtos.length > 3
      ? `${city.rtos.slice(0, 3).map((r) => r.code).join(", ")} +${city.rtos.length - 3}`
      : city.rtos.map((r) => r.code).join(", ");
  return `VLTD Dealer in ${city.name} (${codes}): AIS 140 GPS Fitment at Your Door`;
}

export function vltdRtoTitle(city: CityData, rto: RtoOffice): string {
  return `VLTD Dealer in ${city.name} (${rto.code}): AIS 140 GPS Fitment, Same-Day Vahan`;
}

export function vltdRtoTitleHi(city: CityData, rto: RtoOffice): string {
  return `${city.name} (${rto.code}) में VLTD डीलर: AIS 140 GPS फिटमेंट, उसी दिन Vahan`;
}
