import { canActivate } from "@/lib/approvals";
// Helpers for the /rto-code pages ("TN 57 which district?" style searches).
import {
  ALL_INDIA_RTOS,
  ALL_INDIA_STATES,
  getRtoRegionName,
  type FlattenedRto,
} from "@/data/india-rto-master";

/** "TN-57" -> "tn-57" */
export const rtoCodeSlug = (code: string) => code.toLowerCase();

/** "TN-57" -> "TN 57" (how people type it) */
export const spokenCode = (code: string) => code.replace("-", " ");

/** Plate letters that mean the same state as the ones in our list: Telangana (TG, listed as TS) and Odisha (old OR, now OD). */
export const STATE_CODE_ALIAS: Record<string, string> = { TG: "TS", OR: "OD" };

/** Accepts "tn-57", "tn57", "TN 57", "tn-057" and returns the matching RTO. */
export function findRtoByCodeParam(param: string): FlattenedRto | undefined {
  const m = decodeURIComponent(param).toUpperCase().replace(/[^A-Z0-9]/g, "").match(/^([A-Z]{2})0*(\d{1,3}[A-Z]?)$/);
  if (!m) return undefined;
  const num = m[2].replace(/^(\d)([A-Z]?)$/, "0$1$2"); // 1 -> 01
  const st = STATE_CODE_ALIAS[m[1]] ?? m[1];
  return ALL_INDIA_RTOS.find((r) => r.code === `${st}-${num}`) ?? ALL_INDIA_RTOS.find((r) => r.code === `${st}-${m[2]}`);
}

export const findStateBySlug = (slug: string) => ALL_INDIA_STATES.find((s) => s.slug === slug);

/** "/rto-code/tamil-nadu": every code of the state in one table. */
export const rtoStateHref = (stateSlug: string) => `/rto-code/${stateSlug}`;

/**
 * Where to link a code: its row on the state page. Codes have no page of their own since
 * the Dec 2026 manual action on /rto-code/ (one thin page per code = scaled content).
 */
export function rtoCodeHref(rto: { code: string; stateSlug: string }): string {
  return `${rtoStateHref(rto.stateSlug)}#${rtoCodeSlug(rto.code)}`;
}

const codeNumber = (code: string) => parseInt(code.split("-")[1], 10);

/**
 * Codes whose district we could not confirm (17 December 2026): no official table lists them
 * and published lists contradict our entry. Not shown on /rto-code until an official source settles them.
 */
export const UNCONFIRMED_CODES: ReadonlySet<string> = new Set([
  "MP-72", "MP-73", "MP-74",
  "WB-43", "WB-44", "WB-48", "WB-71", "WB-89", "WB-90", "WB-91",
]);

/** Drops labels that are ours, not the office's: "Satna Cement Hub DTO" -> "Satna DTO". */
export const cleanOfficeName = (name: string) =>
  name
    .replace(/\(([^)]*?)\s*(?:IT|Mining|Trucking|Fleet|Garment) Hub\)/g, (_, place: string) => (place ? `(${place})` : ""))
    .replace(/\s(?:(?:Auto|Cement|Ceramic|Coal Mining|Energy|Glass|Granite|Industrial|Manganese|Marble|Mineral|Mining|Textile & Coach|Textile|Trucking) Hub)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

export function rtosInState(stateSlug: string): FlattenedRto[] {
  return ALL_INDIA_RTOS.filter((r) => r.stateSlug === stateSlug && !UNCONFIRMED_CODES.has(r.code)).sort((a, b) => codeNumber(a.code) - codeNumber(b.code) || a.code.localeCompare(b.code));
}

export function rtosInDistrict(rto: FlattenedRto): FlattenedRto[] {
  return ALL_INDIA_RTOS.filter((r) => r.stateSlug === rto.stateSlug && r.citySlug === rto.citySlug);
}

/** The codes just before and after this one in the same state. */
export function neighbourCodes(rto: FlattenedRto, span = 3): FlattenedRto[] {
  const list = rtosInState(rto.stateSlug);
  const i = list.findIndex((r) => r.code === rto.code);
  return list.slice(Math.max(0, i - span), i).concat(list.slice(i + 1, i + 1 + span));
}

/** Link to the RTO partner programme page for this office's state (partner pages stop at state level). */
export function partnerHref(rto: FlattenedRto): string {
  const state = ALL_INDIA_STATES.find((s) => s.slug === rto.stateSlug);
  return state && canActivate(state.slug) ? `/rto-partner/${state.slug}` : "/rto-partner";
}

export const officeName = (rto: FlattenedRto) => getRtoRegionName(rto.rtoName, rto.cityName);

/**
 * Area people search by, for metro offices: "Chennai South East (Mandaveli) RTO"
 * -> "Mandaveli". Brackets elsewhere are usually the district ("Ongole (Prakasam)"),
 * so they are only used when the name starts with the city and the city has several RTOs.
 */
export function officeLocality(rto: FlattenedRto, details?: { locality?: string }): string | undefined {
  if (details?.locality) return details.locality;
  const m = rto.rtoName.match(/^(.*?)\s*\(([^)]+)\)/);
  if (!m) return undefined;
  const [, before, inside] = m;
  if (!before.toLowerCase().startsWith(rto.cityName.toLowerCase()) || rtosInDistrict(rto).length < 2) return undefined;
  // Labels that are not places people search by.
  if (/\b(Trucking|Fleet|Garment|Port|Metro|Rural|Goa|Kannada|Mewat|Bellary)\b/i.test(inside)) return undefined;
  const inner = inside.replace(/\b(IT Hub|Mining Hub)\b/gi, "").replace(/\s+/g, " ").trim();
  return inner || undefined;
}

/** Office type from its name: "Guna DTO" -> "DTO", "Roorkee ARTO" -> "ARTO". */
export function officeType(rto: FlattenedRto): string {
  const t = rto.rtoName.trim().split(/\s+/).pop() ?? "";
  return /^[A-Z][A-Z-]{1,5}$/.test(t) ? t : "RTO";
}

/** Place people search by: locality for metro offices, else the name without type/brackets. */
export function officePlace(rto: FlattenedRto, locality?: string): string {
  if (locality) return locality;
  const t = officeType(rto);
  const place = rto.rtoName.replace(/\s*\([^)]*\)/g, "").replace(new RegExp(`\\s+${t}\\s*$`), "").trim();
  return place || rto.cityName;
}

/**
 * "Dindigul RTO Office", "Guna RTO / DTO Office", "Roorkee RTO / ARTO Office".
 * People search "rto office <place>" even where the office is a DTO or ARTO, so both words are kept.
 */
export function officeTitle(rto: FlattenedRto, locality?: string): string {
  const t = officeType(rto);
  return `${officePlace(rto, locality)} ${t === "RTO" ? "RTO" : `RTO / ${t}`} Office`;
}

/** "GJ-38" -> "GJ38", as many people type it. */
export const compactCode = (code: string) => code.replace("-", "");

const placeSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * "/rto-code/haldwani" -> UK-04, for people who type the place instead of the code.
 * Matches the office's place name first, then a district with a single RTO; returns
 * nothing when the name is ambiguous, so the page 404s rather than guessing.
 */
export function findRtoByPlaceParam(param: string): FlattenedRto | undefined {
  const want = placeSlug(decodeURIComponent(param).replace(/-?rto(-code|-office)?$/, ""));
  if (!want) return undefined;
  const byPlace = ALL_INDIA_RTOS.filter((r) => placeSlug(officePlace(r, officeLocality(r))) === want);
  if (byPlace.length === 1) return byPlace[0];
  const byDistrict = ALL_INDIA_RTOS.filter((r) => r.citySlug === want);
  return byDistrict.length === 1 ? byDistrict[0] : undefined;
}
