import RtoDeskSearch from "@/components/rto/rto-desk-search";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { rtosInState } from "@/lib/rto-code";
import { Metadata } from "next";
import { X } from "lucide-react";
import { SERVICE_OPTIONS } from "@/components/landing/rto-service-view";
import { BASE_URL, BreadcrumbJsonLd, getPriorityStates } from "@/components/landing/landing-shared";
import Link from "next/link";
import { NumList } from "@/components/theme";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import "./rto-hub.css";
import { KitPage, Section, SectionHead, Steps, LinkRows, ChipLinks, FinalCta, AnchorButton, FaqSection, textLink } from "@/components/landing/kit";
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

const HUB_FAQS = [
  {
    q: "Which RTO work do you handle?",
    a: "Commercial vehicle fitness certificate, new vehicle registration, RC transfer, NOC for another state, hypothecation removal, and goods, taxi, bus, tourist and national permits. Each has its own page above with the documents and steps.",
  },
  {
    q: "How does it work?",
    a: "You send a short inquiry with your state, city and the work needed. We check Vahan and send you the list of pending documents and the total cost. If the work needs a tracker, our technician fits it in the same visit and updates Vahan. Our RTO partner network then files the work.",
  },
  {
    q: "Will I know the cost before the work starts?",
    a: "Yes. After we check Vahan you get the pending documents and the total cost before anything is filed or paid.",
  },
  {
    q: "Do I have to upload documents with the inquiry?",
    a: "No. Documents are optional at the inquiry stage. If something is missing, the pending list we send tells you exactly what to arrange.",
  },
  {
    q: "When does my vehicle need a VLTD?",
    a: "Buses, taxis, school vehicles and national-permit goods vehicles need an active AIS 140 VLTD on Vahan before fitness or permit work can go ahead. If it is missing or not updated on Vahan, we fit it and tag it as part of the job.",
  },
  {
    q: "I have many vehicles. Can you handle them together?",
    a: "Yes. Send all the vehicles in one inquiry and ask for a bulk quote. You get one quote for the lot and one person to deal with.",
  },
];

export default function RtoServicesHub() {
  return (
    <KitPage theme="rto">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "RTO services", href: "/rto-services" }]} />
      <div className="rtohub">
        {/* 1. BANNER: off-white paper, centred headline, illustration edge to edge along the bottom */}
        <section className="rh-hero" aria-labelledby="rto-h1">
          <div className="rh-wrap">
            <div className="rh-stack">
              <p className="rh-pill">
                <span>Commercial Vehicle RTO Work</span>
              </p>
              <h1 id="rto-h1" className="rh-title">
                <span>RTO work for commercial vehicles,</span>
                <em>done without running around.</em>
              </h1>
              <p className="rh-intro">
                Fitness, registration, transfers and NOC. Send a short inquiry, we check Vahan, tell you what is pending and the total cost, and fit the AIS 140 VLTD in the same visit when the work needs it.
              </p>
              <div className="rh-actions">
                <a href="#quick-lead" className="hm-btn">
                  Send RTO inquiry
                </a>
                <a href="#find-rto" className="hm-btn rh-btn-outline">
                  Find your RTO code
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FORM + SEARCH: desktop two columns, phones one column with the form first */}
        <section className="rh-sec" aria-labelledby="desk-title">
          <div className="rh-wrap rh-desk">
            <div className="rh-find">
              <p className="rh-eyebrow">Find it yourself</p>
              <h2 id="desk-title" className="rh-h2">
                Tell us the work, or look it up first
              </h2>
              <p className="rh-sub">Search a service, a state or an RTO code. Or send the short inquiry: we check Vahan and tell you the cost before any work starts.</p>
              <div id="find-rto" className="rh-search">
                <RtoDeskSearch services={RTO_SERVICES.map((s) => ({ name: s.name, href: `/rto-services/${s.slug}` }))} states={ALL_INDIA_STATES.filter((s) => rtosInState(s.slug).length).map((s) => ({ name: s.name, slug: s.slug, code: s.code }))} />
              </div>
              <div className="rh-popular">
                <p className="rh-popular-h">Popular work</p>
                <ul className="rh-chips">
                  {["fitness-certificate", "rc-transfer", "noc-other-state", "national-permit", "commercial-vehicle-registration", "hypothecation-removal"]
                    .map((slug) => RTO_SERVICES.find((s) => s.slug === slug))
                    .filter((s): s is (typeof RTO_SERVICES)[number] => !!s)
                    .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/rto-services/${s.slug}`} className="rh-chip">
                        {s.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="rh-points">
                <li>We check Vahan first</li>
                <li>Exact cost before any work</li>
                <li>Pending papers listed for you</li>
              </ul>
            </div>
            <div id="quick-lead" className="rh-desk-form">
              <RtoServiceInquiryForm services={SERVICE_OPTIONS} source="rto_service_hub" />
            </div>
          </div>
        </section>

      {/* SERVICES: numbered list, same look as the home page "One price. Four things." block */}
      <Section tone="dark" labelledBy="services-title">
        <SectionHead
          id="services-title"
          dark
          title="What do you need done?"
          sub="Pick the work. Each page lists the documents, the steps and whether VLTD is needed."
        />
        <p className="mt-6 max-w-3xl text-white/80">
          National permit, tourist permit, taxi or bus permit? These need an AIS 140 VLTD on Vahan first, so they are
          handled on the <Link href="/vltd" className="font-semibold text-white underline underline-offset-4">VLTD pages</Link>: see{" "}
          <Link href="/vltd/vehicle/national-permit-truck" className="font-semibold text-white underline underline-offset-4">national-permit trucks</Link>,{" "}
          <Link href="/vltd/vehicle/taxi" className="font-semibold text-white underline underline-offset-4">taxis</Link> and{" "}
          <Link href="/vltd/vehicle/private-bus" className="font-semibold text-white underline underline-offset-4">buses</Link>, or read{" "}
          <Link href="/guides/vltd-for-permit" className="font-semibold text-white underline underline-offset-4">VLTD for permit</Link>.
        </p>
        <NumList
          dark
          twoCols
          more="See more"
          items={RTO_SERVICES.map((s) => ({
            title: s.name,
            text: s.intro.length > 170 ? `${s.intro.slice(0, 170).replace(/\s+\S*$/, "")}...` : s.intro,
            href: `/rto-services/${s.slug}`,
            tag: s.vltdNeeded ? "VLTD included" : undefined,
          }))}
        />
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

      {/* BULK: fleets with many vehicles. No prices or discount figures: the quote is given after the inquiry. */}
      <Section tone="dark" labelledBy="bulk-title">
        <SectionHead
          id="bulk-title"
          title="Many vehicles? Get a bulk deal."
          sub="Fleet owners, transporters, bus operators and dealers: send all your commercial vehicles' RTO work in one go and get one quote for the lot."
        />
        <ul className="mt-8 grid gap-4 text-lg sm:grid-cols-3">
          {[
            ["One quote for the whole fleet", "Fitness, RC transfer, NOC and registration priced together, with the exact cost shown before any work starts."],
            ["One person to deal with", "A single contact handles every vehicle and tells you what is pending on each one."],
            ["VLTD fitted in the same visit", "Where a vehicle needs an AIS 140 VLTD, we fit it while doing the RTO work, so the vehicle is not left waiting."],
          ].map(([t, d]) => (
            <li key={t} className="border-t border-white/25 pt-4">
              <p className="font-display text-xl font-semibold">{t}</p>
              <p className="mt-2 text-base opacity-85">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <AnchorButton href="#quick-lead">Ask for a bulk quote</AnchorButton>
        </div>
      </Section>

      {/* PARTNER PROGRAM: local RTO agents and consultants receive the RTO work that comes in from their own area. No earnings figures. */}
      <Section tone="grey" id="partner" labelledBy="partner-title">
        <SectionHead
          id="partner-title"
          title="RTO agent or consultant? Join our partner program."
          sub="We receive RTO work from truck, bus and taxi owners across India. Partners get the work that comes in from their own city and RTO, so they can take it up locally."
        />
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            ["All the RTO work from your area", "Fitness, RC transfer, NOC, registration and permit work that comes in from your city and RTO is sent to you."],
            ["Work you can see and accept", "Each job shows the vehicle, the work needed and the pending papers, so you know what it involves before you take it."],
            ["No hunting for customers", "We bring the inquiries and check Vahan first. You do the RTO work in the office you already know."],
          ].map(([t, d]) => (
            <li key={t} className="border-t border-slate-300 pt-4">
              <p className="font-display text-xl font-semibold">{t}</p>
              <p className="mt-2 text-base text-slate-700">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <AnchorButton href="/rto-partner#apply">Become a partner</AnchorButton>
          <Link href="/rto-partner" className={textLink}>
            See how the partner program works
          </Link>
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HUB_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
      <FaqSection faqs={HUB_FAQS} title="Questions about RTO work" showContact={false} tone="white" />

      <FinalCta
        title="Fitness or transfer due? Send an inquiry, we'll tell you what's pending."
        sub="Exact cost and document list before any work starts."
        primary={<AnchorButton href="#quick-lead">Send RTO inquiry</AnchorButton>}
      />
      </div>
    </KitPage>
  );
}
