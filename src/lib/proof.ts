// Documents that back a claim on the site. A claim ("ARAI certified", "empanelled in X")
// may be written only when its document is listed here with a link anyone can open.
// While a list is empty, the site says "AIS 140 VLTD" and makes no certification claim.
//
// TODO(owner): add the ARAI / ICAT certificate of the device model you fit (certificate
// number + PDF in /public/certificates/) and each state empanelment letter.

export interface ProofDoc {
  /** e.g. "ICAT AIS 140 type approval certificate, model XYZ" */
  name: string;
  number?: string;
  /** "/certificates/xyz.pdf" or the official page that lists it. */
  href: string;
  /** Set for a state empanelment letter. */
  stateSlug?: string;
}

export const PROOF_DOCS: ProofDoc[] = [];

/** Device certificates plus the letters for one state (all letters when no state given). */
export function proofFor(stateSlug?: string): ProofDoc[] {
  return PROOF_DOCS.filter((d) => !d.stateSlug || !stateSlug || d.stateSlug === stateSlug);
}
