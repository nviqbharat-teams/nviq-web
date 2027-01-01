import { Metadata } from "next";
import Link from "next/link";
import { rtoLabel } from "@/lib/rto-label";
import { getPriorityStates } from "@/components/landing/landing-shared";
import { HOME_TOP_FAQS_HI } from "@/components/home/home-copy";
import { homeJsonLd } from "@/components/home/home-schema";
import HomeView, { CoverageGroup } from "@/components/home/home-view";
import { SitePage } from "@/components/theme";
import { VEHICLE_HELP } from "@/data/vehicle-help";
import { getAllStates } from "@/data/vltd-india";
import { hasHindiState } from "@/lib/hreflang";
import { VEHICLE_PAGE_SLUGS, getVehicle } from "@/data/vltd-matrix";
import { RTO_SERVICES } from "@/data/rto-services";
import { RTO_SERVICES_HI } from "@/data/hi/rto-services-hi";
import { stateHi } from "@/data/hi/places-hi";

const title = "AIS 140 VLTD और VLTD ट्रैकर | टैक्सी, बस, स्कूल बस, ट्रक | RTO काम";
const description =
  "टैक्सी, स्कूल बस, बस ऑपरेटर, ट्रक और डीलरों के लिए पैनिक बटन वाला AIS 140 VLTD। Vahan पर टैगिंग। फिटनेस, परमिट, RC ट्रांसफर में मदद। राजस्थान, UP, दिल्ली, हरियाणा, पंजाब, गुजरात, बिहार।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.naviqbharat.com/hi",
    languages: { "en-IN": "https://www.naviqbharat.com/", "hi-IN": "https://www.naviqbharat.com/hi", "x-default": "https://www.naviqbharat.com/" },
  },
  openGraph: { title, description, url: "https://www.naviqbharat.com/hi", siteName: "NViQ", locale: "hi_IN", type: "website" },
};

const jsonLd = homeJsonLd(HOME_TOP_FAQS_HI, "hi");

// Hindi home: the same view as the English home (components/home/home-view.tsx), in Hindi with
// Devanagari fonts, then the Hindi coverage links (vehicles, RTO work, states, RTO codes).
export default function HindiHome() {
  const vehicles = VEHICLE_PAGE_SLUGS.map((slug) => getVehicle(slug)!).map((v) => [v.nameHi, `/vltd/vehicle/${v.slug}`] as [string, string]);
  const work = [
    ...RTO_SERVICES.map((s) => [RTO_SERVICES_HI[s.slug].short, `/hi/rto-services/${s.slug}`] as [string, string]),
    ...VEHICLE_HELP.map((v) => [v.hi.short, `/hi/services/${v.slug}`] as [string, string]),
  ];
  const states = getAllStates()
    .filter((st) => hasHindiState(st.slug))
    .map((st) => [stateHi(st.slug, st.name), `/hi/vltd/${st.slug}`] as [string, string]);

  return (
    <SitePage lang="hi">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeView
        lang="hi"
        faqs={HOME_TOP_FAQS_HI}
        coverage={
          <>
            <div id="gps" className="scroll-mt-24">
              <CoverageGroup title="अपनी गाड़ी चुनें" links={vehicles} />
            </div>
            <div id="rto-services" className="scroll-mt-24">
              <CoverageGroup title="RTO के काम" links={work} />
            </div>
            <CoverageGroup title="राज्य के अनुसार VLTD फिटमेंट" links={states} />
            {getPriorityStates().map((st) => (
              <div key={st.slug} id={st.slug} className="scroll-mt-24">
                <CoverageGroup
                  title={`${stateHi(st.slug, st.name)} में VLTD फिटमेंट`}
                  sub={`सभी ${st.cities.reduce((n, c) => n + c.rtos.length, 0)} RTO`}
                  className="hm-rtos"
                  links={st.cities.flatMap((c) =>
                    c.rtos.map((r) => [`${r.code} ${rtoLabel(r, c.name, "hi")}`, `/hi/vltd/${st.slug}/${c.slug}/${r.slug}`] as [string, string])
                  )}
                />
              </div>
            ))}
          </>
        }
        coverageNote={
          <p className="hm-lang">
            Read in English:{" "}
            <Link href="/" lang="en" className="hm-link">
              English website →
            </Link>
          </p>
        }
      />
    </SitePage>
  );
}
