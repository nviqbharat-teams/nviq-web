// RTO agents who actually work with NViQ, by city. A city listed here shows the agent's
// phone number on /rto-agent/{state}/{city} and is indexed by Google; every other city
// page is "noindex". Never add a city without a real agent who has agreed to be listed.
//
// TODO(owner): add the cities where you have an agent.

export interface RtoAgent {
  /** Agent or agency name as customers know it. */
  name: string;
  /** With country code, e.g. "+919800000000". */
  phoneE164: string;
  phoneDisplay: string;
  /** WhatsApp on the same number? */
  whatsapp: boolean;
  /** Office address, if customers can visit. */
  address?: string;
  /** RTO codes the agent files work at, e.g. ["RJ-02"]. */
  rtoCodes: string[];
  /** Date we last confirmed the number works, YYYY-MM-DD. Used as the sitemap lastmod. */
  checked: string;
}

/** Keyed by "state-slug/city-slug", e.g. "rajasthan/alwar". */
export const RTO_AGENTS: Record<string, RtoAgent> = {};

export function getRtoAgent(stateSlug: string, citySlug: string): RtoAgent | undefined {
  return RTO_AGENTS[`${stateSlug}/${citySlug}`];
}
