// Public contact details of government RTO offices, shown on /rto-code/[code].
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
  /** Where the details came from, kept for the team (not shown). */
  sources?: string[];
}

import { STATE_OFFICE_FILES } from "./rto-office";

const HAND_CHECKED: Record<string, RtoOfficeDetails> = {
  "TN-06": {
    locality: "Mandaveli",
    // House number differs between sources (No. 4 vs No. 42); street and pincode agree.
    address: "V.C. Garden 2nd Street, Mandaveli, Chennai",
    pincode: "600028",
    phone: "044-24610405",
    email: "rtotn06@nic.in",
    // Sources give 9 am or 10 am opening; shown as a range with "call to confirm".
    timings: "Working days, from 9–10 am to 5 pm. Call to confirm before you visit.",
    checked: "2026-11-24",
    sources: ["acko.com/rto/chennai", "godigit.com mandaveli-rto-office-tn-06", "rto.quruktimes.com tn06"],
  },
  "AS-04": {
    // Official Assam transport department listing of the District Transport Office.
    address: "District Transport Office, Rang Ghar Chari Ali, Sivasagar",
    pincode: "785640",
    phone: "03772-222137",
    timings: "Working days. Hours differ between sources, so call to confirm before you visit.",
    checked: "2026-11-24",
    sources: ["comtransport.assam.gov.in/node/92396", "godigit.com sivsagar", "acko.com/rto/assam/sivasagar"],
  },
  "MP-08": {
    address: "Model Town Colony, Guna",
    pincode: "473001",
    phone: "07542-221905",
    timings: "Monday to Saturday, 10 am to 5 pm. Call to confirm before you visit.",
    checked: "2026-11-24",
    sources: ["auto.shriramfinance.in/rto-guna", "bajajfinserv.in rto-madhya-pradesh-guna", "spinny.com mp-08"],
  },
};

/** State files first, so a hand-checked entry overrides a bulk one. */
export const RTO_OFFICE_DETAILS: Record<string, RtoOfficeDetails> = {
  ...(Object.assign({}, ...STATE_OFFICE_FILES) as Record<string, RtoOfficeDetails>),
  ...HAND_CHECKED,
};

export function getRtoOfficeDetails(code: string): RtoOfficeDetails | undefined {
  return RTO_OFFICE_DETAILS[code];
}
