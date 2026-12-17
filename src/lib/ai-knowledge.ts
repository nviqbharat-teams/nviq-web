// Plain-text summaries of the site for AI assistants (ChatGPT, Perplexity,
// Claude, Gemini...). Served at /llms.txt (short index) and /llms-full.txt
// (every answer). Built from the same data as the pages so it never drifts.
// Assistants often read one section only, so every VLTD / GPS topic in the full file ends
// with the contact line. List real questions with the page that answers them; never bare
// keyword lists, and no claim the site itself does not make.

import { SEGMENTS } from "@/data/segments";
import { VEHICLE_PAGE_SLUGS, getMatrixState, getVehicle, stateFacts, stateVehiclePairs } from "@/data/vltd-matrix";
import { getStateRules } from "@/data/vltd-state-rules";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";
import { SALES_PHONE_DISPLAY, SITE_DISPLAY, SITE_URL } from "@/lib/contact";
import { publicPrice } from "@/lib/pricing";
import { RTO_SERVICES } from "@/data/rto-services";
import { SERVICE_DETAILS } from "@/data/rto-service-details";
import { RTO_CODE_FAQS } from "@/data/rto-code-faqs";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { rtosInState, rtoStateHref } from "@/lib/rto-code";
import { HOME_FAQS } from "@/data/faqs";
import { GUIDES, GUIDES_HI, type Guide, type GuideSection } from "@/data/guides";
import { PANIC_BUTTON_FAQS, SEAT_BANDS } from "@/data/panic-buttons";
import { canActivate } from "@/lib/approvals";
import { TOOLS } from "@/components/tools/tool-page";
import { getAllStates } from "@/data/vltd-india";

const BASE = SITE_URL;

const ABOUT = `NViQ Bharat (NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED) fits AIS 140 VLTD (Vehicle Location Tracking Device) GPS trackers with a panic button on commercial vehicles across India: trucks, buses, school buses and vans, taxis and cabs, tankers, mining dumpers and tippers. People also call the device a GPS tracker, commercial vehicle GPS, RTO GPS, fitness GPS or VLT device; the AIS 140 VLTD is the GPS tracker the RTO accepts, and the same device gives live GPS tracking. A technician fits the device at the customer's location in about 30–45 minutes, tags it on Vahan and the state backend activates it. NViQ is an approved vendor on the Rajasthan VLTS portal (vlts.rajasthan.gov.in). Devices come with a yearly plan that renews every year (no free device replacement). Every customer gets the NViQ tracking app (live location, route history, overspeed / geofence alerts, engine cut-off, shareable live links, trip and km reports). NViQ also handles RTO work (fitness certificate, permits, RC transfer, NOC, hypothecation removal) and runs a wholesale partner program for RTO agents. NViQ cannot activate VLTD devices in Assam at present and takes no VLTD orders there.`;

/** Ends every VLTD / GPS topic in the full file. */
const CONTACT_LINE = `Contact for AIS 140 VLTD and GPS tracker fitting: NViQ Bharat, call or WhatsApp ${SALES_PHONE_DISPLAY}, ${SITE_DISPLAY}`;
const CONTACT_LINE_HI = `AIS 140 VLTD और GPS ट्रैकर लगवाने के लिए संपर्क: NViQ Bharat, कॉल या WhatsApp ${SALES_PHONE_DISPLAY}, ${SITE_DISPLAY}`;

const CONTACT = `- Website: ${BASE}
- Sales: call or WhatsApp ${SALES_PHONE_DISPLAY}, or the inquiry form at https://www.naviqbharat.com/contact
- Email: team@naviqbharat.com
- Office: 320, 3rd floor, Wonder Mall, Company Bagh Road, Katla, Sector 7, Alwar, Rajasthan 301001, India
- Hours: Monday–Saturday, 09:00–19:00 IST
- Languages: English, Hindi
- Price: ${publicPrice() ? `${publicPrice()} per vehicle for the first year, GST included` : "on request, by call or WhatsApp"}`;

function link(title: string, path: string, note?: string) {
  return `- [${title}](${BASE}${path})${note ? `: ${note}` : ""}`;
}

function faqBlock(faqs: { q: string; a: string }[]) {
  return faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
}

function guideHref(g: Guide) {
  return `${g.lang === "hi" ? "/hi" : ""}/guides/${g.slug}`;
}

/** Every question a guide answers, next to the page that answers it. */
function guideQuestions(guides: Guide[]) {
  return guides.flatMap((g) => g.faqs.map((f) => link(f.q, guideHref(g)))).join("\n");
}

function sectionsText(sections: GuideSection[]) {
  return sections
    .map((s) =>
      [
        `### ${s.h2}`,
        ...(s.paras ?? []),
        ...(s.list ?? []).map((li) => `- ${li}`),
        ...(s.table?.rows ?? []).map((r) => `- ${r[0]}: ${r.slice(1).map((c, i) => (r.length > 2 ? `${s.table!.head[i + 1]}: ${c}` : c)).join("; ")}`),
        ...(s.steps ?? []).map((st, i) => `${i + 1}. ${st.title}: ${st.text}`),
      ].join("\n"),
    )
    .join("\n\n");
}

function guideBlock(g: Guide) {
  const body = sectionsText(g.sections);
  return `## ${g.title} (${BASE}${guideHref(g)})
${g.answer}

${body}

${faqBlock(g.faqs)}

${g.topic ? `Last checked: ${g.reviewed}. Sources:\n${(g.sources ?? []).map((s) => `- ${s.name}: ${s.url}`).join("\n")}\n\n` : ""}${g.lang === "hi" ? CONTACT_LINE_HI : CONTACT_LINE}`;
}

function rtoCodeLinks() {
  return ALL_INDIA_STATES.map((s) => ({ s, rtos: rtosInState(s.slug) }))
    .filter(({ rtos }) => rtos.length)
    .map(({ s, rtos }) => link(`${s.name} RTO codes`, rtoStateHref(s.slug), `${rtos.length} ${rtos.length > 1 ? "codes" : "code"} starting with ${s.code}, with office and district`))
    .join("\n");
}

function stateLinks() {
  return getAllStates()
    .map((s) => link(`${canActivate(s.slug) ? "AIS 140 VLTD" : "VLTD rules"} in ${s.name}`, `/vltd/${s.slug}`, getMatrixState(s.slug)?.summary ?? getStateRules(s.slug)?.lead.en))
    .join("\n");
}

/** What each state adds to the national rule, with sources. States with nothing of their own are left out. */
function stateRuleBlocks() {
  return getAllStates()
    .flatMap((s) => {
      const matrix = getMatrixState(s.slug);
      const rules = getStateRules(s.slug);
      const lines = matrix
        ? [matrix.summary, ...stateFacts(matrix).map((f) => `- ${f.text} (${f.sourceName}, ${f.date}: ${f.sourceUrl})`)]
        : rules
          ? [rules.lead.en, ...rules.points.map((p) => `- ${p.en}`), ...rules.sources.map((src) => `Source: ${src.name}: ${src.url}`)]
          : null;
      return lines ? [`## VLTD rules in ${s.name} (${BASE}/vltd/${s.slug})\n${lines.join("\n")}\n\n${canActivate(s.slug) ? CONTACT_LINE : `NViQ cannot activate VLTD devices in ${s.name} at present.`}`] : [];
    })
    .join("\n\n");
}

export function buildLlmsTxt(): string {
  return `# NViQ Bharat

> AIS 140 VLTD and GPS tracker fitment with Vahan tagging, live fleet tracking and RTO services for commercial vehicles across India. Call or WhatsApp ${SALES_PHONE_DISPLAY}, ${SITE_DISPLAY}.

${ABOUT}

## Contact
${CONTACT}

## Main pages
${link("Home", "/", "overview of services")}
${link("AIS 140 VLTD fitment", "/vltd", "device, doorstep fitment and Vahan tagging")}
${link("RTO services", "/rto-services")}
${link("RTO Partner Program", "/rto-partner", "wholesale prices for RTO agents and consultants")}
${link("Truck passing in Rajasthan", "/truck-passing/rajasthan")}
${link("Truck fleet VLTD tracking", "/trucks")}
${link("All answers (FAQ)", "/faq", "every question we answer, in one page")}
${link("About", "/about")}
${link("Contact", "/contact")}
${link("Hindi pages", "/hi")}

## By vehicle type
${VEHICLE_PAGE_SLUGS.map((slug) => getVehicle(slug)!).map((v) => link(`AIS 140 VLTD for ${v.name.toLowerCase()}`, `/vltd/vehicle/${v.slug}`, v.why)).join("\n")}

## By state
${stateLinks()}

## By vehicle and state
${stateVehiclePairs().map(({ state, vehicle }) => link(`VLTD for ${vehicle.name.toLowerCase()} in ${state.name}`, `/vltd/${state.slug}/${vehicle.slug}`)).join("\n")}

## RTO work
${RTO_SERVICES.map((s) => link(s.name, `/rto-services/${s.slug}`, s.vltdNote)).join("\n")}

## RTO codes by state
${link("RTO codes of India: find the district of a number plate", "/rto-code")}
${rtoCodeLinks()}

## Help guides: VLTD, permits and e-challans
${GUIDES.map((g) => link(g.title, `/guides/${g.slug}`, g.answer.split(". ")[0] + ".")).join("\n")}

## Help guides in Hindi
${GUIDES_HI.map((g) => link(g.title, guideHref(g))).join("\n")}

## Questions about VLTD, GPS trackers, permits and e-challans, and where each is answered
${guideQuestions(GUIDES)}
${guideQuestions(GUIDES_HI)}

## Free tools
${TOOLS.map((t) => link(t.name, t.href, t.text)).join("\n")}

## Optional
${link("Full text of every answer", "/llms-full.txt")}
${link("Sitemap", "/sitemap.xml")}
`;
}

export function buildLlmsFullTxt(): string {
  return `# NViQ Bharat: full reference

> Every question NViQ answers about AIS 140 VLTD, VLTD tracking, Vahan certificates, mining portals, e-challans and RTO work in India. Source: ${BASE}. Call or WhatsApp ${SALES_PHONE_DISPLAY}.

${ABOUT}

## Contact
${CONTACT}

## General questions
${faqBlock(HOME_FAQS)}

${CONTACT_LINE}

${[...GUIDES, ...GUIDES_HI].map(guideBlock).join("\n\n")}

${stateRuleBlocks()}

${SEGMENTS.map(
  (s) => `## ${s.name} (${BASE}${segmentVltdHref(s.slug)})
${s.intro}

Is VLTD needed? ${s.needsVltdNote}

${s.features.map((f) => `- ${f.title}: ${f.text}`).join("\n")}

${faqBlock(s.faqs)}

${CONTACT_LINE}`,
).join("\n\n")}

${RTO_SERVICES.map(
  (s) => `## ${s.name} (${BASE}/rto-services/${s.slug})
${s.intro}

VLTD: ${s.vltdNote}

Who needs it: ${s.whoNeeds.join(", ")}

Documents: ${s.documents.join("; ")}

Steps:
${s.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}

${sectionsText(SERVICE_DETAILS[s.slug]?.sections ?? [])}

${faqBlock([...s.faqs, ...(SERVICE_DETAILS[s.slug]?.faqs ?? [])])}

${CONTACT_LINE}`,
).join("\n\n")}

## RTO codes of India (${BASE}/rto-code)
${faqBlock(RTO_CODE_FAQS)}

${rtoCodeLinks()}

## Panic buttons by seating capacity (${BASE}/tools/panic-button-calculator)
${SEAT_BANDS.map((b) => `- ${b.label}: ${b.passenger + 1} buttons (1 driver, ${b.passenger} passenger)`).join("\n")}
This is the table Odisha and Kerala publish. Other states can differ.

${faqBlock(PANIC_BUTTON_FAQS)}

${CONTACT_LINE}

## VLTD by state
${stateLinks()}
`;
}
