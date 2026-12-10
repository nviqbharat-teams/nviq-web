import { Metadata } from "next";
import Link from "next/link";
import { rtoLabel } from "@/lib/rto-label";
import { getPriorityStates } from "@/components/landing/landing-shared";
import { display } from "@/components/landing/kit";
import TravelHero from "@/components/home/travel-hero";
import TrustBar from "@/components/home/trust-bar";
import NeedsGrid from "@/components/home/needs-grid";
import PlanPillars from "@/components/home/plan-pillars";
import HowItWorks from "@/components/home/how-it-works";
import SegmentSplit from "@/components/home/segment-split";
import HomeFaq from "@/components/home/home-faq";
import { HOME_TOP_FAQS_HI } from "@/components/home/home-copy";
import { homeJsonLd } from "@/components/home/home-schema";
import { toolStates } from "@/components/tools/tool-page";
import { whatsappHref } from "@/lib/contact";
import { VEHICLE_HELP } from "@/data/vehicle-help";
import { getAllStates } from "@/data/vltd-india";
import { hasHindiState } from "@/lib/hreflang";
import { VEHICLE_PAGE_SLUGS, getVehicle } from "@/data/vltd-matrix";
import { RTO_SERVICES } from "@/data/rto-services";
import { RTO_SERVICES_HI } from "@/data/hi/rto-services-hi";
import { stateHi } from "@/data/hi/places-hi";

const title = "AIS 140 VLTD और VLTD ट्रैकर | टैक्सी, बस, स्कूल बस, ट्रक | RTO काम";
const description =
  "टैक्सी, स्कूल बस, बस ऑपरेटर, ट्रक और डीलरों के लिए पैनिक बटन वाला AIS 140 VLTD। लगभग 1 घंटे में Vahan सर्टिफिकेट। फिटनेस, परमिट, RC ट्रांसफर में मदद। राजस्थान, UP, दिल्ली, हरियाणा, पंजाब, गुजरात, बिहार।";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.naviqbharat.com/hi",
    languages: { "en-IN": "https://www.naviqbharat.com/", "hi-IN": "https://www.naviqbharat.com/hi", "x-default": "https://www.naviqbharat.com/" },
  },
  openGraph: { title, description, url: "https://www.naviqbharat.com/hi", siteName: "NViQ", locale: "hi_IN", type: "website" },
};

const WA_HI = whatsappHref("नमस्ते NViQ, मुझे AIS 140 VLTD चाहिए। आज का रेट बताइए।");
const jsonLd = homeJsonLd(HOME_TOP_FAQS_HI, "hi");

// Hindi home: the same sections 1–7 as the English home (src/app/page.tsx), in Hindi,
// then the Hindi directory (vehicles, RTO work, states, RTO codes) as section 8.
export default function HindiHome() {
  const states = toolStates().map(({ slug, name }) => ({ slug, name: stateHi(slug, name) }));
  return (
    <main lang="hi" className={`${display.variable} min-h-screen bg-white text-gray-900`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TravelHero lang="hi" />
      <TrustBar lang="hi" />
      <NeedsGrid lang="hi" states={states} />
      <PlanPillars lang="hi" waHref={WA_HI} />
      <HowItWorks lang="hi" />
      <SegmentSplit lang="hi" />
      <HomeFaq lang="hi" faqs={HOME_TOP_FAQS_HI} waHref={WA_HI} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <section id="gps" className="scroll-mt-24">
          <h2 className="text-xl font-black mb-4">अपनी गाड़ी चुनें</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {VEHICLE_PAGE_SLUGS.map((slug) => getVehicle(slug)!).map((v) => (
              <Link key={v.slug} href={`/vltd/vehicle/${v.slug}`} className="rounded-xl border border-gray-200 p-4 font-bold hover:border-blue-400">
                {v.nameHi}
              </Link>
            ))}
          </div>
        </section>

        <section id="rto-services" className="mt-12 scroll-mt-24">
          <h2 className="text-xl font-black mb-4">RTO के काम</h2>
          <div className="flex flex-wrap gap-2">
            {RTO_SERVICES.map((s) => (
              <Link key={s.slug} href={`/hi/rto-services/${s.slug}`} className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-semibold hover:border-blue-400">
                {RTO_SERVICES_HI[s.slug].short}
              </Link>
            ))}
            {VEHICLE_HELP.map((v) => (
              <Link key={v.slug} href={`/hi/services/${v.slug}`} className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-semibold hover:border-blue-400">
                {v.hi.short}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-black mb-3">राज्य के अनुसार VLTD फिटमेंट</h2>
          <div className="flex flex-wrap gap-2">
            {getAllStates()
              .filter((st) => hasHindiState(st.slug))
              .map((st) => (
                <Link key={st.slug} href={`/hi/vltd/${st.slug}`} className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-semibold hover:border-blue-400">
                  {stateHi(st.slug, st.name)}
                </Link>
              ))}
          </div>
        </section>

        {getPriorityStates().map((st) => (
          <section key={st.slug} id={st.slug} className="mt-12 scroll-mt-24">
            <h2 className="text-xl font-black mb-1">
              <Link href={`/hi/vltd/${st.slug}`} className="hover:text-blue-700 hover:underline">
                {stateHi(st.slug, st.name)} में VLTD फिटमेंट
              </Link>
            </h2>
            <p className="text-sm text-gray-600 mb-3">सभी {st.cities.reduce((n, c) => n + c.rtos.length, 0)} RTO</p>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-10 gap-2">
              {st.cities.flatMap((c) =>
                c.rtos.map((r) => (
                  <Link key={r.code} href={`/hi/vltd/${st.slug}/${c.slug}/${r.slug}`} className="rounded-lg border border-gray-200 px-2 py-1.5 text-center hover:border-blue-400" title={`${r.name}, ${c.name}`}>
                    <span className="block text-xs font-black text-blue-700">{r.code}</span>
                    <span className="block text-[10px] text-gray-700 truncate">{rtoLabel(r, c.name, "hi")}</span>
                  </Link>
                ))
              )}
            </div>
          </section>
        ))}

        <p className="mt-12 text-sm text-gray-600">
          Read in English:{" "}
          <Link href="/" lang="en" className="font-semibold text-blue-700 hover:underline">
            English website →
          </Link>
        </p>
      </div>
    </main>
  );
}
