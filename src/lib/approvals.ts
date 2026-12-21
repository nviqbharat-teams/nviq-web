// State backend approvals NViQ holds. Only add a state after the owner confirms it.
// Rajasthan: owner confirmed on 2026-12-02 that NViQ is an approved (enlisted) vendor
// on the Rajasthan VLT & EAS portal, so devices we fit activate on the state backend.
export const STATE_APPROVALS: Record<string, { portal: string; url: string; en: string; hi: string }> = {
  rajasthan: {
    portal: "vlts.rajasthan.gov.in",
    url: "https://vlts.rajasthan.gov.in/",
    en: "NViQ is an approved vendor on the Rajasthan VLTS portal (vlts.rajasthan.gov.in), so the devices we fit activate on the Rajasthan backend.",
    hi: "NViQ राजस्थान VLTS पोर्टल (vlts.rajasthan.gov.in) पर अप्रूव्ड वेंडर है, इसलिए हमारे लगाए डिवाइस राजस्थान बैकएंड पर एक्टिवेट होते हैं।",
  },
};

/**
 * States where our devices cannot be activated (owner confirmed Assam on 2026-12-17). Their
 * pages keep the rules but take no VLTD orders. Remove a state once activation works there.
 */
export const NO_ACTIVATION_STATES: readonly string[] = ["assam"];
const NO_ACTIVATION: ReadonlySet<string> = new Set(NO_ACTIVATION_STATES);

export const canActivate = (stateSlug: string) => !NO_ACTIVATION.has(stateSlug);

export function stateApproval(stateSlug: string) {
  return STATE_APPROVALS[stateSlug];
}
