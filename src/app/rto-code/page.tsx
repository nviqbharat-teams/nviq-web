import { Metadata } from "next";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/landing/landing-shared";
import { KitPage, PageHero, Section, SectionHead, FaqSection, textLink } from "@/components/landing/kit";
import RtoCodeLookup from "@/components/rto/rto-code-lookup";
import { RTO_CODE_FAQS, RTO_CODE_SOURCES } from "@/data/rto-code-faqs";
import { STATE_CODE_ALIAS, rtoStateHref, rtosInState, spokenCode } from "@/lib/rto-code";

const BASE = "https://www.naviqbharat.com";
const CODE_COUNT = ALL_INDIA_STATES.reduce((n, s) => n + rtosInState(s.slug).length, 0);

export const metadata: Metadata = {
  title: "RTO Code List of India: Find District by Number Plate",
  description: `Find the district and RTO office for any Indian number plate code. ${CODE_COUNT.toLocaleString("en-IN")} RTO codes, listed state by state.`,
  keywords: null,
  alternates: { canonical: `${BASE}/rto-code` },
  openGraph: {
    title: "RTO Code List of India: Find District by Number Plate",
    description: "Find the district and RTO office for any Indian number plate code.",
    url: `${BASE}/rto-code`,
    siteName: "NViQ Bharat",
    locale: "en_IN",
    type: "website",
  },
};

const PLATES: [string, string][] = [
  ["Black on white", "Private vehicles, and BH series vehicles"],
  ["Black on yellow", "Transport vehicles: taxis, buses, trucks and other vehicles run for hire"],
  ["Starts with a year and BH, like 22 BH", "Bharat series: not tied to one state"],
];

export default function RtoCodeIndexPage() {
  const states = [...ALL_INDIA_STATES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <KitPage theme="rto">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "RTO Codes", href: "/rto-code" }]} />
      <PageHero
        tone="light"
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Codes" }]}
        eyebrow="All India RTO codes"
        title="Which district is this number plate from?"
        highlight="which district"
        intro={`The first letters and digits of a number plate (like TN 57 or RJ 14) are the RTO code. Pick a state to see every code with its district and RTO office. ${CODE_COUNT.toLocaleString("en-IN")} codes listed.`}
      />
      <Section labelledBy="states-title">
        <RtoCodeLookup states={[...states.map((st) => st.code), ...Object.keys(STATE_CODE_ALIAS)]} />
        <h2 id="states-title" className="mb-6 mt-14 font-display text-2xl font-semibold sm:text-3xl">
          RTO codes by state
        </h2>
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
        <div className="mt-8 max-w-3xl overflow-x-auto" tabIndex={0} role="region" aria-label="Number plate colours">
          <table className="w-full border-collapse text-left leading-relaxed text-slate-700">
            <thead>
              <tr className="border-b-2 border-slate-900 text-slate-900">
                <th scope="col" className="py-3 pr-5 font-semibold">Plate</th>
                <th scope="col" className="py-3 font-semibold">Vehicle</th>
              </tr>
            </thead>
            <tbody>
              {PLATES.map(([plate, meaning]) => (
                <tr key={plate} className="border-b border-[#C9D0DB] align-top">
                  <th scope="row" className="py-3 pr-5 font-semibold text-slate-900">{plate}</th>
                  <td className="py-3">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section labelledBy="yellow-title">
        <SectionHead id="yellow-title" title="Yellow plate? Check the tracking device before fitness" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">
          Buses, taxis and national-permit trucks must carry an AIS 140 tracking device (VLTD) with an emergency button. Since May 2026 the fitness test
          also checks that the device is active on Vahan and that its e-SIM is valid until the next fitness date.
        </p>
        <ul className="mt-6 space-y-3 text-lg">
          <li><Link href="/tools/ais-140-checker" className={textLink}>Check whether your vehicle needs a VLTD</Link></li>
          <li><Link href="/guides/vltd-status-check" className={textLink}>See whether a device shows on Vahan</Link></li>
          <li><Link href="/rto-services/fitness-certificate" className={textLink}>What the 2026 fitness test checks</Link></li>
          <li><Link href="/guides/aitp-permit" className={textLink}>All India Tourist Permit: fee and rules</Link></li>
        </ul>
      </Section>
      <FaqSection faqs={RTO_CODE_FAQS} title="Questions about RTO codes" showContact={false} />
      <Section>
        <h2 className="font-display text-xl font-semibold">Sources</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {RTO_CODE_SOURCES.map((src) => (
            <li key={src.url}><a href={src.url} target="_blank" rel="noopener" className={textLink}>{src.name}</a></li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-slate-600">NViQ is a private company that fits vehicle tracking devices. This is not a government website and we are not an RTO.</p>
      </Section>
    </KitPage>
  );
}
