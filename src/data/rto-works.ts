// Every RTO work the inquiry form offers. The commercial services that have their own
// pages come from RTO_SERVICES; the rest are everyday works individual owners and
// drivers ask for (Vahan vehicle papers and Sarathi licence work), form-only for now.
// Keep slugs stable: they are stored in the inquiry's sourceElement.
import { RTO_SERVICES } from "@/data/rto-services";
import { RTO_SERVICES_HI } from "@/data/hi/rto-services-hi";

export type RtoWorkGroup = "vehicle" | "licence" | "commercial";

export type RtoWork = { slug: string; en: string; hi: string; group: RtoWorkGroup; vltd?: boolean };

const GROUP_LABEL: Record<RtoWorkGroup, { en: string; hi: string }> = {
  vehicle: { en: "Vehicle papers (RC)", hi: "गाड़ी के कागज़ (RC)" },
  licence: { en: "Driving licence", hi: "ड्राइविंग लाइसेंस" },
  commercial: { en: "Commercial vehicle", hi: "कमर्शियल गाड़ी" },
};

const INDIVIDUAL_WORKS: RtoWork[] = [
  { slug: "duplicate-rc", en: "Duplicate RC (lost or damaged)", hi: "डुप्लीकेट RC (खोई या खराब)", group: "vehicle" },
  { slug: "rc-address-change", en: "Address change in RC", hi: "RC में पता बदलना", group: "vehicle" },
  { slug: "rc-correction", en: "Correction in RC (name, details)", hi: "RC में सुधार (नाम, जानकारी)", group: "vehicle" },
  { slug: "mobile-update", en: "Mobile number update in RC / DL", hi: "RC / DL में मोबाइल नंबर अपडेट", group: "vehicle" },
  { slug: "rc-renewal", en: "RC renewal (15-year private vehicle)", hi: "RC रिन्यूअल (15 साल पुरानी गाड़ी)", group: "vehicle" },
  { slug: "transfer-on-death", en: "Ownership transfer after owner's death", hi: "मालिक की मृत्यु के बाद नाम ट्रांसफर", group: "vehicle" },
  { slug: "hypothecation-addition", en: "Add loan (hypothecation) to RC", hi: "RC में लोन (हाइपोथिकेशन) जोड़ना", group: "vehicle" },
  { slug: "re-registration-other-state", en: "Re-registration after moving state", hi: "दूसरे राज्य में दोबारा रजिस्ट्रेशन", group: "vehicle" },
  { slug: "bh-series", en: "BH series registration", hi: "BH सीरीज़ रजिस्ट्रेशन", group: "vehicle" },
  { slug: "hsrp", en: "High security number plate (HSRP)", hi: "हाई सिक्योरिटी नंबर प्लेट (HSRP)", group: "vehicle" },
  { slug: "fancy-number", en: "VIP / choice number", hi: "VIP / पसंद का नंबर", group: "vehicle" },
  { slug: "vehicle-alteration", en: "Alteration (colour, CNG, engine) in RC", hi: "RC में बदलाव (रंग, CNG, इंजन)", group: "vehicle" },
  { slug: "road-tax", en: "Road tax payment or refund", hi: "रोड टैक्स जमा या रिफंड", group: "vehicle" },
  { slug: "challan", en: "Challan settlement", hi: "चालान निपटारा", group: "vehicle" },
  { slug: "rc-cancellation", en: "RC cancellation / scrapping", hi: "RC रद्द करना / स्क्रैप", group: "vehicle" },
  { slug: "learner-licence", en: "Learner licence", hi: "लर्नर लाइसेंस", group: "licence" },
  { slug: "driving-licence", en: "New driving licence", hi: "नया ड्राइविंग लाइसेंस", group: "licence" },
  { slug: "dl-renewal", en: "Driving licence renewal", hi: "ड्राइविंग लाइसेंस रिन्यूअल", group: "licence" },
  { slug: "duplicate-dl", en: "Duplicate driving licence", hi: "डुप्लीकेट ड्राइविंग लाइसेंस", group: "licence" },
  { slug: "dl-address-change", en: "Address change in driving licence", hi: "ड्राइविंग लाइसेंस में पता बदलना", group: "licence" },
  { slug: "dl-class-addition", en: "Add vehicle class to licence", hi: "लाइसेंस में गाड़ी की क्लास जोड़ना", group: "licence" },
  { slug: "commercial-dl", en: "Commercial / heavy vehicle licence", hi: "कमर्शियल / भारी वाहन लाइसेंस", group: "licence" },
  { slug: "international-driving-permit", en: "International driving permit", hi: "इंटरनेशनल ड्राइविंग परमिट", group: "licence" },
];

// RC transfer, NOC and loan removal are asked by individuals too, so they sit with vehicle papers.
const VEHICLE_SERVICE_SLUGS = new Set(["rc-transfer", "noc-other-state", "hypothecation-removal"]);

export const RTO_WORKS: RtoWork[] = [
  ...RTO_SERVICES.filter((s) => VEHICLE_SERVICE_SLUGS.has(s.slug)).map((s) => toWork(s.slug, "vehicle")),
  ...INDIVIDUAL_WORKS,
  ...RTO_SERVICES.filter((s) => !VEHICLE_SERVICE_SLUGS.has(s.slug)).map((s) => toWork(s.slug, "commercial")),
];

function toWork(slug: string, group: RtoWorkGroup): RtoWork {
  const s = RTO_SERVICES.find((x) => x.slug === slug)!;
  return { slug, en: s.short, hi: RTO_SERVICES_HI[slug]?.short || s.short, group, vltd: s.vltdNeeded };
}

/** Options for the RTO inquiry form, with the group shown as a hint in the menu. */
export function rtoWorkOptions(lang: "en" | "hi" = "en") {
  return RTO_WORKS.map((w) => ({ slug: w.slug, label: w[lang], hint: GROUP_LABEL[w.group][lang], group: w.group, vltd: w.vltd }));
}
