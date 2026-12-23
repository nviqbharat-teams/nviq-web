import Link from "next/link";
import { Barlow_Semi_Condensed } from "next/font/google";
import type { Metadata } from "next";
import TravelHero from "@/components/home/travel-hero";
import TrustBar from "@/components/home/trust-bar";
import NeedsGrid from "@/components/home/needs-grid";
import PlanPillars from "@/components/home/plan-pillars";
import HowItWorks from "@/components/home/how-it-works";
import SegmentSplit from "@/components/home/segment-split";
import FuelPrices from "@/components/home/fuel-prices";
import HomeFaq from "@/components/home/home-faq";
import SectionHead from "@/components/home/section-head";
import { homeJsonLd } from "@/components/home/home-schema";
import { toolStates } from "@/components/tools/tool-page";
import { whatsappHref } from "@/lib/contact";
import { HOME_TOP_FAQS } from "@/data/faqs";

// Title and description come from the root layout. This adds the hreflang pair with
// the Hindi homepage, which points back here (src/app/hi/page.tsx).
export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.naviqbharat.com",
    languages: {
      "en-IN": "https://www.naviqbharat.com/",
      "hi-IN": "https://www.naviqbharat.com/hi",
      "x-default": "https://www.naviqbharat.com/",
    },
  },
};

// Home page, written for a vehicle owner reading on a phone. Section order (the Hindi
// home, src/app/hi/page.tsx, renders the same sections 1–7 in Hindi):
//   1 hero + quote form · 2 trust & govt portals · 3 services + VLTD checker
//   4 yearly plan (4 cards, app badge) · 5 three steps · 6 single vs fleet
//   6b petrol/diesel price by city (backend API, hourly revalidate)
//   7 top six FAQs (FAQPage schema) · 8 state / RTO / truck directory, then the footer.
// Only claims already made elsewhere on the site.

const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-face",
});

const WA_GENERAL = whatsappHref("Hi NViQ, I need AIS 140 VLTD for my vehicle. Please share today's price.");

const DIRECTORY = [
  {
    title: "Top transport states",
    links: [
      // One link per state, always to its /vltd buyer hub: the states we fit in.
      ["Rajasthan", "/vltd/rajasthan"],
      ["Gujarat", "/vltd/gujarat"],
      ["Madhya Pradesh", "/vltd/madhya-pradesh"],
      ["Haryana", "/vltd/haryana"],
      ["Uttar Pradesh", "/vltd/uttar-pradesh"],
      ["Delhi NCR", "/vltd/delhi"],
      ["Punjab", "/vltd/punjab"],
      ["Bihar", "/vltd/bihar"],
      ["Uttarakhand", "/vltd/uttarakhand"],
      ["Himachal Pradesh", "/vltd/himachal-pradesh"],
      ["Chandigarh", "/vltd/chandigarh"],
      ["Jammu & Kashmir", "/vltd/jammu-and-kashmir"],
      ["All India", "/vltd"],
    ],
  },
  {
    title: "Industrial and mining hubs",
    links: [
      ["Jaipur (RJ-14 / RJ-45)", "/vltd/rajasthan/jaipur"],
      ["Kishangarh marble (RJ-42)", "/vltd/rajasthan/kishangarh/rj-42"],
      ["Chittorgarh cement (RJ-09)", "/vltd/rajasthan/chittorgarh/rj-09"],
      ["Bhilwara mining (RJ-06)", "/vltd/rajasthan/bhilwara/rj-06"],
      ["Jodhpur stone (RJ-19)", "/vltd/rajasthan/jodhpur/rj-19"],
      ["Kota freight (RJ-20)", "/vltd/rajasthan/kota/rj-20"],
      ["Alwar transport (RJ-02)", "/vltd/rajasthan/alwar/rj-02"],
      ["Ahmedabad (GJ-01)", "/vltd/gujarat/ahmedabad"],
      ["Morbi ceramic (GJ-36)", "/vltd/gujarat/morbi/gj-36"],
      ["Gurugram (HR-26)", "/vltd/haryana/gurugram/hr-26"],
    ],
  },
  {
    title: "Truck fitment",
    links: [
      ["Marble trolla passing", "/trucks/marble-trolla"],
      ["Mining dumper VLTD tracking", "/trucks/mining-dumper"],
      ["Bajri tipper fitment", "/trucks/bajri-truck"],
      ["Cement bulker AIS 140", "/trucks/cement-bulker"],
      ["Rajasthan truck passing", "/truck-passing/rajasthan"],
      ["Mining VLTD & e-Rawanna", "/guides/mining-vltd-rawanna"],
      ["Rajasthan VLTD rules 2026", "/guides/rajasthan-vltd-rules"],
    ],
  },
  {
    // The smaller paperwork services (they used to sit under the services grid).
    title: "Vehicle papers",
    links: [
      ["Fitness certificate", "/rto-services/fitness-certificate"],
      ["Goods permit", "/rto-services/goods-permit"],
      ["RC transfer", "/rto-services/rc-transfer"],
      ["NOC for other state", "/rto-services/noc-other-state"],
      ["Hypothecation removal", "/rto-services/hypothecation-removal"],
      ["Road tax & tax clearance", "/services/road-tax-clearance"],
      ["Challan help", "/services/challan-help"],
      ["Insurance renewal", "/services/insurance-renewal"],
    ],
  },
];

const jsonLd = homeJsonLd(HOME_TOP_FAQS);

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const link = "font-semibold text-[#1D5BD8] underline decoration-[#1D5BD8]/30 underline-offset-4 hover:decoration-[#1D5BD8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";

export default function Home() {
  const states = toolStates().map(({ slug, name }) => ({ slug, name }));
  return (
    <div className={`${display.variable} bg-white text-[#18202E]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <TravelHero />
      <TrustBar />
      <NeedsGrid states={states} />
      <PlanPillars waHref={WA_GENERAL} />
      <HowItWorks />
      <SegmentSplit />
      <FuelPrices />
      <HomeFaq faqs={HOME_TOP_FAQS} waHref={WA_GENERAL} />

      {/* 8. DIRECTORY: local pages for people and crawlers */}
      <section className="py-16 sm:py-24" aria-labelledby="directory-title">
        <div className={wrap}>
          <SectionHead
            id="directory-title"
            eyebrow="Near you"
            title="Find NViQ near your RTO"
            sub={
              <>
                Fitment and RTO help, state by state.{" "}
                <Link href="/vltd#states" className={link}>
                  See every state
                </Link>
              </>
            }
          />
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORY.map((col) => (
              <div key={col.title}>
                <h3 className="font-semibold">{col.title}</h3>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {col.links.map(([name, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-slate-600 underline-offset-4 hover:text-[#1D5BD8] hover:underline">
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
