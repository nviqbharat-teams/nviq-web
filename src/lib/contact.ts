// Single source for the sales number (calls + WhatsApp). Change it here only.
export const SALES_PHONE_E164 = "+919257038713";
export const SALES_PHONE_DISPLAY = "+91 92570 38713";
export const SALES_TEL_HREF = `tel:${SALES_PHONE_E164}`;
const SALES_WA_NUMBER = "919257038713";

// All sales lines, shown together wherever numbers are listed (footer, Contact page, schema).
// Listed in order 11, 12, 13. The call/WhatsApp buttons above use the main line (38713).
export const SALES_PHONES_DISPLAY = ["+91 92570 38711", "+91 92570 38712", "+91 92570 38713"] as const;

export function whatsappHref(message: string): string {
  return `https://wa.me/${SALES_WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Support line (existing customers / after-sales). Shown only in footer, About and Contact.
export const SUPPORT_PHONE_E164 = "+919257038714";
export const SUPPORT_PHONE_DISPLAY = "+91 92570 38714";
export const SUPPORT_TEL_HREF = `tel:${SUPPORT_PHONE_E164}`;

/** The website as written in text next to the number. */
export const SITE_URL = "https://www.naviqbharat.com";
export const SITE_DISPLAY = "www.naviqbharat.com";

// Official NViQ profiles on other sites. Listed as `sameAs` in the Organization schema
// (home and Contact pages) so Google and AI assistants connect them to this site as one
// company. Leave a profile null until the real URL exists: null entries are never rendered.
export const PROFILES: { googleBusiness: string | null; indiamart: string | null; justdial: string | null } = {
  // Google Business Profile, from the owner's share link https://share.google/R9SqFGqxWpwHQN9bc
  // (2026-12-02). Stored as the Knowledge Graph id URL, which does not expire like share links.
  googleBusiness: "https://www.google.com/search?kgmid=/g/11z5nc1lkw",
  // TODO(owner): IndiaMART company profile URL (none found by search on 2026-12-02).
  indiamart: null,
  // TODO(owner): Justdial listing URL (none found by search on 2026-12-02).
  justdial: null,
};

export const SAME_AS: string[] = Object.values(PROFILES).filter((u): u is string => Boolean(u));

/** The registered office, as on the Google Business Profile. Use it in every schema. */
export const BUSINESS_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "320, 3rd floor, Wonder Mall, Company Bagh Road, Katla, Sector 7",
  addressLocality: "Alwar",
  addressRegion: "Rajasthan",
  postalCode: "301001",
  addressCountry: "IN",
} as const;

/**
 * The company as a JSON-LD node, with its phone and website. Every page that names NViQ as
 * provider or publisher uses this one, so search engines and AI assistants read the same
 * contact details everywhere.
 */
export const ORGANIZATION_LD = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
  alternateName: "NViQ Bharat",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpeg`,
  image: `${SITE_URL}/logo.jpeg`,
  telephone: SALES_PHONE_E164,
  email: "team@naviqbharat.com",
  address: BUSINESS_ADDRESS,
  ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
};
