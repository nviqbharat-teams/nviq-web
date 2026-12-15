import { Metadata } from "next";
import { ALL_INDIA_STATES, ALL_INDIA_RTOS } from "@/data/india-rto-master";
import Link from "next/link";
import { KitPage, PageHero, Section, SectionHead } from "@/components/landing/kit";
import { rtoStateHref, rtosInState, spokenCode } from "@/lib/rto-code";

const BASE = "https://www.naviqbharat.com";

export const metadata: Metadata = {
  title: "RTO Codes of India: Which District Is Each Number Plate From?",
  description: `Find the district and RTO office for any Indian number plate code. All ${ALL_INDIA_RTOS.length.toLocaleString("en-IN")} RTO codes, listed state by state.`,
  keywords: null,
  alternates: { canonical: `${BASE}/rto-code` },
  openGraph: {
    title: "RTO Codes of India: Which District Is Each Number Plate From?",
    description: "Find the district and RTO office for any Indian number plate code.",
    url: `${BASE}/rto-code`,
    siteName: "NViQ Bharat",
    locale: "en_IN",
    type: "website",
  },
};

export default function RtoCodeIndexPage() {
  const states = [...ALL_INDIA_STATES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <KitPage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Codes" }]}
        eyebrow="All India RTO codes"
        title="Which district is this number plate from?"
        highlight="which district"
        intro={`The first letters and digits of a number plate (like TN 57 or RJ 14) are the RTO code. Pick a state to see every code with its district and RTO office. ${ALL_INDIA_RTOS.length.toLocaleString("en-IN")} codes listed.`}
      />
      <Section>
        <ul className="grid border-t border-[#D9DEE6] sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {states.map((st) => {
            const rtos = rtosInState(st.slug);
            if (!rtos.length) return null;
            return (
              <li key={st.slug} id={st.slug} className="scroll-mt-24 border-b border-[#D9DEE6]">
                <Link
                  href={rtoStateHref(st.slug)}
                  className="group flex items-baseline gap-3 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]"
                >
                  <span className="w-10 shrink-0 font-display text-lg font-bold">{st.code}</span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug group-hover:text-[#1D5BD8] group-hover:underline group-hover:underline-offset-4">
                      {st.name}
                    </span>
                    <span className="block text-sm text-slate-500">
                      {spokenCode(rtos[0].code)} to {spokenCode(rtos[rtos.length - 1].code)}, {rtos.length} {rtos.length > 1 ? "codes" : "code"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section tone="grey" labelledBy="read-title">
        <SectionHead id="read-title" title="How to read a number plate" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">
          In RJ 14 AB 1234, &ldquo;RJ&rdquo; is Rajasthan and &ldquo;14&rdquo; is the RTO office where the vehicle was first registered. The letters
          after it are the series and the last four digits are the vehicle&rsquo;s own number. A vehicle keeps its code when it moves within the
          state; it gets a new one only if it is re-registered in another state.
        </p>
        <p className="mt-6 max-w-3xl text-slate-600">NViQ is a private company that fits vehicle tracking devices. This is not a government website and we are not an RTO.</p>
      </Section>
    </KitPage>
  );
}
