import RtoDeskSearch from "@/components/rto/rto-desk-search";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { rtosInState } from "@/lib/rto-code";
import { Metadata } from "next";
import { X } from "lucide-react";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { SERVICE_OPTIONS } from "@/components/landing/rto-service-view";
import { BASE_URL, BreadcrumbJsonLd, getPriorityStates } from "@/components/landing/landing-shared";
import Link from "next/link";
import { KitPage, PageHero, Section, SectionHead, Steps, LinkRows, ChipLinks, FinalCta, AnchorButton, textLink } from "@/components/landing/kit";
import { RTO_SERVICES } from "@/data/rto-services";

const title = "RTO Services for Trucks & Buses: Fitness, RC, NOC";
const description =
  "Fitness certificate, goods permit, new registration, RC transfer, NOC and loan removal for commercial vehicles. Vahan checked and the total cost told before any work starts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE_URL}/rto-services` },
  openGraph: { title, description, url: `${BASE_URL}/rto-services`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const STEPS = [
  { title: "Send an inquiry", text: "Choose your state, city and the work, add your name and mobile. Documents are optional." },
  { title: "We check Vahan", text: "You get the list of pending documents and the total cost before anything starts." },
  { title: "VLTD fitted if needed", text: "When the work needs a tracker, our technician fits it in the same visit and updates Vahan." },
  { title: "Work filed for you", text: "Our RTO partner network handles the filing while your vehicle stays on the road." },
];

const NOT_NEEDED = [
  "Stand in RTO queues to find out what is pending",
  "Find one person for the tracker and another for the paperwork",
  "Discover a missing document after the fee is paid",
];

export default function RtoServicesHub() {
  return (
    <KitPage theme="rto">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "RTO services", href: "/rto-services" }]} />
      <PageHero
        tone="light"
        actions={<RtoDeskSearch services={RTO_SERVICES.map((s) => ({ name: s.name, href: `/rto-services/${s.slug}` }))} states={ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) => ({ name: s.name, slug: s.slug, code: s.code }))} />}
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO services" }]}
        eyebrow="Commercial vehicle RTO work"
        title="RTO work for commercial vehicles, done without running around"
        highlight="done without running around"
        intro="Fitness, registration, transfers and NOC. Send a short inquiry, we check Vahan, tell you what is pending and the total cost, and fit the AIS 140 VLTD in the same visit when the work needs it."
      >
        <RtoServiceInquiryForm services={SERVICE_OPTIONS} source="rto_service_hub" />
      </PageHero>

      {/* SERVICES */}
      <Section labelledBy="services-title">
        <SectionHead
          id="services-title"
          title="What do you need done?"
          sub="Pick the work. Each page lists the documents, the steps and whether VLTD is needed."
        />
        <p className="mt-6 text-slate-600">
          National permit, tourist permit, taxi or bus permit? These need an AIS 140 VLTD on Vahan first, so they are
          handled on the <Link href="/vltd" className={textLink}>VLTD pages</Link>: see{" "}
          <Link href="/vltd/vehicle/national-permit-truck" className={textLink}>national-permit trucks</Link>,{" "}
          <Link href="/vltd/vehicle/taxi" className={textLink}>taxis</Link> and{" "}
          <Link href="/vltd/vehicle/private-bus" className={textLink}>buses</Link>, or read{" "}
          <Link href="/guides/vltd-for-permit" className={textLink}>VLTD for permit</Link>.
        </p>
        <div className="mt-10">
          <LinkRows
            items={RTO_SERVICES.map((s) => ({
              href: `/rto-services/${s.slug}`,
              name: s.name,
              text: s.intro,
              tag: s.vltdNeeded ? "VLTD included" : undefined,
              strong: s.vltdNeeded,
            }))}
          />
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone="grey" labelledBy="steps-title">
        <SectionHead id="steps-title" title="How it works" sub="You know the cost and the pending papers before anything is filed." />
        <Steps steps={STEPS} />
        <div className="mt-14 max-w-xl border-l-4 border-[#1D5BD8] bg-white p-6">
          <h3 className="font-display text-lg font-semibold">What you won&apos;t have to do</h3>
          <ul className="mt-3 space-y-2.5">
            {NOT_NEEDED.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-slate-700">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* STATES */}
      <Section labelledBy="states-title">
        <SectionHead id="states-title" title="Commercial vehicle fitness by state" sub="Fees, documents and RTO coverage for your state." />
        <div className="mt-10">
          <ChipLinks items={getPriorityStates().map((s) => ({ href: `/rto-services/fitness-certificate/${s.slug}`, name: s.name }))} />
        </div>
      </Section>

      {/* RTO CODES: crawlable links so every state table (and from there every RTO) is reachable */}
      <Section tone="grey" labelledBy="codes-title">
        <SectionHead id="codes-title" title="Find your RTO code and office" sub="Look up the RTO code, district and office address for your state." />
        <p className="mt-4"><Link href="/rto-code" className={textLink}>Search all RTO codes</Link></p>
        <div className="mt-6">
          <ChipLinks items={ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) => ({ href: `/rto-code/${s.slug}`, name: s.name }))} />
        </div>
      </Section>

      <FinalCta
        title="Fitness or transfer due? Send an inquiry, we'll tell you what's pending."
        sub="Exact cost and document list before any work starts."
        primary={<AnchorButton href="#quick-lead">Send RTO inquiry</AnchorButton>}
      />
    </KitPage>
  );
}
