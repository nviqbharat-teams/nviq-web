import { SitePage } from "@/components/theme";
import Link from "next/link";
import type { Metadata } from "next";
import HomeView, { CoverageGroup } from "@/components/home/home-view";
import { homeJsonLd } from "@/components/home/home-schema";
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

// Home page in the /profile look. The sections live in components/home/home-view.tsx and the
// Hindi home (src/app/hi/page.tsx) renders the same view. Only claims already made elsewhere
// on the site. The coverage links below are the old state / RTO / truck directory, unchanged.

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

export default function Home() {
  return (
    <SitePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeView
        faqs={HOME_TOP_FAQS}
        coverage={DIRECTORY.map((col) => (
          <CoverageGroup key={col.title} title={col.title} links={col.links as [string, string][]} />
        ))}
        coverageNote={
          <p className="hm-body">
            <Link href="/vltd#states" className="hm-link">
              See every state
            </Link>
          </p>
        }
      />
    </SitePage>
  );
}
