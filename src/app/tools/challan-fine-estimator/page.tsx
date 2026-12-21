import type { Metadata } from "next";
import Link from "next/link";
import ToolPage from "@/components/tools/tool-page";
import ChallanFineEstimator from "@/components/tools/ChallanFineEstimator";
import { BASE_URL } from "@/components/landing/landing-shared";
import { whatsappHref } from "@/lib/contact";

const path = "/tools/challan-fine-estimator";
const title = "Truck & Bus Challan Fine Calculator – Free Checker (2026)";
const description =
  "Free 2026 challan calculator for trucks, buses & taxis: overloading, no permit, insurance, speeding fines under the MV Act. Instant result, no login.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "commercial vehicle challan fine estimator",
    "truck overloading challan calculator",
    "bus challan fine 2026",
    "e-challan fine list commercial vehicle",
    "no permit challan amount",
    "without insurance challan commercial vehicle",
    "jan vishwas act motor vehicle fine",
    "check challan fine amount",
    "pay challan online help",
  ],
  alternates: { canonical: `${BASE_URL}${path}` },
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const faqs = [
  {
    q: "What is the fine for truck overloading in 2026?",
    a: "Under Section 194(1) of the Motor Vehicles Act the central amount is ₹20,000 plus ₹2,000 for every tonne of excess load, and the owner also pays for unloading the extra goods. Since 15 April 2026, National Highway toll plazas also charge 2× the base toll for 10–40% overload and 4× above 40%. Your state may notify different compounding amounts.",
  },
  {
    q: "What is the challan for running a commercial vehicle without a permit?",
    a: "Under Section 192A, as amended by the Jan Vishwas Act 2026, the penalty is ₹10,000 for the first time and ₹20,000 for a repeat. Breaking a permit condition on route, area or purpose is covered by the same section.",
  },
  {
    q: "What is the fine for driving a truck or bus without insurance?",
    a: "Since the Jan Vishwas Act 2026 changes, Section 196 sets the penalty at three times the base insurance premium or ₹5,000, whichever is higher, for the first time. For a repeat it is five times the base premium or ₹10,000, whichever is higher.",
  },
  {
    q: "Is there a fine if the AIS-140 VLTD is not working?",
    a: "The Motor Vehicles Act has no separate fixed fine for a missing or inactive VLTD. In practice, fitness and permit work is blocked until an approved AIS-140 VLTD is fitted, active and tagged on Vahan. Some states book it under a general or permit-condition section, so check your state transport portal.",
  },
  {
    q: "Can a pending challan stop fitness renewal or RC transfer?",
    a: "Yes. Many RTOs will not process fitness, RC transfer or NOC while challans are pending on the vehicle. Check and pay on echallan.parivahan.gov.in before applying.",
  },
];

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Commercial Vehicle Challan Fine Estimator (2026)",
  url: `${BASE_URL}${path}`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any (web browser)",
  inLanguage: ["en-IN", "hi-IN"],
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  description:
    "Free tool to estimate Motor Vehicles Act challan amounts for trucks, buses, taxis and tankers: overloading per tonne, extra passengers, no permit, no insurance, over-speeding and more. Works instantly, no login.",
  featureList: [
    "Overloading fine with per-tonne calculation and NH toll slab",
    "First-time vs repeat offence amounts",
    "Light vs medium/heavy vehicle speeding rates",
    "Jan Vishwas Act 2026 changes included",
  ],
  dateModified: "2026-12-17",
  publisher: { "@type": "Organization", name: "NaviqBharat", url: `${BASE_URL}/` },
};

export default function Page() {
  return (
    <ToolPage
      path={path}
      name="Challan fine estimator"
      h1="Commercial Vehicle e-Challan Fine Estimator (2026)"
      intro="Pick your vehicle type and tick the offences on the challan to see the MV Act fine range, NH toll overload slab, and court or licence rules."
      faqs={faqs}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c") }}
      />
      <ChallanFineEstimator
        ctaHref={whatsappHref("Hi NViQ, I need help clearing a pending challan or linking my AIS-140 VLTD on Vahan.")}
      />
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">
        <p>
          A challan is often only half the problem. If your bus, taxi or national-permit truck has no working{" "}
          <Link href="/vltd" className="font-semibold text-blue-700 underline underline-offset-4">
            AIS-140 VLTD with panic button
          </Link>
          , the RTO will hold back fitness and permit renewal until the device is fitted and tagged on Vahan. Not sure your vehicle needs one? Use the free{" "}
          <Link href="/tools/ais-140-checker" className="font-semibold text-blue-700 underline underline-offset-4">
            AIS-140 checker
          </Link>
          .
        </p>
        <p className="mt-2">
          Need help checking and paying pending challans on your vehicle? Visit our{" "}
          <Link href="/services/challan-help" className="font-semibold text-blue-700 underline underline-offset-4">
            pending e-Challan help service
          </Link>
          .
        </p>
      </div>
    </ToolPage>
  );
}
