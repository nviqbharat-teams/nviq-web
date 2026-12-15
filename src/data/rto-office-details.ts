// Public contact details of government RTO offices, shown on the /rto-code/<state> tables.
// Hand-checked entries live below; bulk entries collected from official state
// transport websites live in ./rto-office/<state>.json (source URL in `sources`).
// Only add what you have checked (Parivahan / state transport site, or a phone
// call). Leave a field out rather than guess: a wrong address hurts both the
// visitor and our ranking. `checked` is the date the details were confirmed.

export interface RtoOfficeDetails {
  /** Area people search by, e.g. "Mandaveli" (falls back to the name in brackets). */
  locality?: string;
  address?: string;
  pincode?: string;
  phone?: string;
  email?: string;
  /** Map link published by the state transport department, used instead of a search link. */
  mapsUrl?: string;
  /** Free text, e.g. "Monday to Friday, 10 am to 5 pm" */
  timings?: string;
  /** Areas under this office, for "which RTO covers my area" searches. */
  jurisdiction?: string[];
  /**
   * Series used before the state was formed, e.g. "UP 02D" for Haldwani (Uttarakhand
   * split from UP on 9 Nov 2000). Old vehicles still carry them and people search them.
   */
  formerCodes?: string[];
  checked?: string;
  /** Official page the details came from, shown on the state page. Starts with the host. */
  sources?: string[];
}

import { STATE_OFFICE_FILES } from "./rto-office";

// Empty since 2026-12-15: three entries (TN-06, MP-08, AS-04) had come from insurance and
// car-portal sites, not a government source, and were removed.
const HAND_CHECKED: Record<string, RtoOfficeDetails> = {};

/** State files first, so a hand-checked entry overrides a bulk one. */
export const RTO_OFFICE_DETAILS: Record<string, RtoOfficeDetails> = {
  ...(Object.assign({}, ...STATE_OFFICE_FILES) as Record<string, RtoOfficeDetails>),
  ...HAND_CHECKED,
};

export function getRtoOfficeDetails(code: string): RtoOfficeDetails | undefined {
  return RTO_OFFICE_DETAILS[code];
}
