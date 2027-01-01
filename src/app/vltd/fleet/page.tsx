import type { Metadata } from "next";
import Link from "next/link";
import FleetLeadForm from "@/components/vltd/fleet-lead-form";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { KitPage, PageHero, Section, SectionHead, Steps, TickList, ChipLinks, FaqSection, FinalCta, textLink } from "@/components/landing/kit";
import { MATRIX_STATES, VEHICLES } from "@/data/vltd-matrix";
import { vehicleHref } from "@/components/vltd/matrix-sections";

// Bulk VLTD for 10+ vehicles. Fleet price on request.
const URL = "https://www.naviqbharat.com/vltd/fleet";
const TITLE = "Fleet VLTD: AIS 140 Fitment for 10+ Vehicles";
const DESCRIPTION =
  "Bulk AIS 140 VLTD for transporters, bus, school and cab operators: one visit at your yard, batch tagging on Vahan, one invoice and a fleet price on request.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const FAQS = [
  { q: "Is there a lower price for fleets?", a: "Yes. The price per vehicle drops as the number of vehicles grows. Share your fleet size and we send the fleet price." },
  { q: "Can you fit vehicles at night or on Sundays?", a: "Tell us when the vehicles are parked and we plan the fitting around it." },
  { q: "Do you fit vehicles registered in different states?", a: "Yes. Tell us the states; each device is tagged on Vahan against its own registration number." },
  { q: "What do you need before the visit?", a: "The list of registration numbers, the vehicle types, where they park, and the fitness or permit dates due in the next 60 days." },
];

export default function FleetPage() {
  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle="Fleet VLTD fitment"
        description={DESCRIPTION}
        url={URL}
        locationName="India"
        faqs={FAQS}
        breadcrumbs={[
          { name: "Home", item: "https://www.naviqbharat.com" },
          { name: "VLTD", item: "https://www.naviqbharat.com/vltd" },
          { name: "Fleet", item: URL },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "AIS 140 VLTD", href: "/vltd" }, { name: "Fleet" }]}
        eyebrow="Transporters, bus, school and cab operators"
        title="VLTD for your whole fleet, in one visit"
        intro="Send your vehicle list. Our team fits every vehicle at your yard or depot, tags them on Vahan in a batch, and sends one invoice. Fleet price per vehicle on request."
        points={["One visit, one invoice", "Batch tagging on Vahan", "Fleet price on request"]}
        contact={{ message: "Hi NViQ, I need AIS 140 VLTD for my fleet. Number of vehicles: ", track: "vltd_fleet_hero" }}
      >
        <FleetLeadForm />
      </PageHero>

      <Section labelledBy="how-title">
        <SectionHead id="how-title" title="How a fleet fitting runs" sub="Planned around your fitness and permit dates, so no trip is lost." />
        <Steps
          steps={[
            { title: "Plan by due date", text: "Vehicles with fitness or permit due soonest are fitted first." },
            { title: "Fitting at your yard", text: "Several vehicles a day while they are parked." },
            { title: "Batch tagging and activation", text: "Each device is tagged to its registration number on Vahan and activated." },
            { title: "One app for the fleet", text: "Live location, route history and alerts for every vehicle." },
          ]}
        />
      </Section>

      <Section tone="grey" labelledBy="ask-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead id="ask-title" title="What to ask before you sign" sub="Fair questions for any fleet quote, ours included." />
          <TickList
            cols={1}
            items={[
              { title: "All-inclusive price per vehicle", text: "Device, panic button, SIM and subscription, fitting and Vahan activation." },
              { title: "Renewal cost per vehicle", text: "What the yearly subscription costs after the first period." },
              { title: "Replacement time", text: "How fast a failed device is replaced." },
              { title: "State enlistment", text: "Whether the maker is enlisted in each state you run in (Rajasthan, Uttarakhand and others enlist makers)." },
            ]}
          />
        </div>
      </Section>

      {/* Vehicle dealers: the home page and the old /gps-tracking/vehicle-dealer link land here. */}
      <Section id="dealers" labelledBy="dealers-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead
            id="dealers-title"
            title="For vehicle dealers: VLTD before registration"
            sub="New buses, taxis and national-permit trucks need an AIS 140 VLTD on Vahan before registration. We fit at your showroom or stockyard so deliveries are not held up."
          />
          <TickList
            cols={1}
            items={[
              { title: "Fitment at your showroom", text: "A technician at your showroom or stockyard on call." },
              { title: "Tagged by chassis number", text: "We tag each device on Vahan before registration." },
              { title: "One account, monthly billing", text: "One statement for all fitments across your customers." },
            ]}
          />
        </div>
      </Section>

      <Section tone="grey" labelledBy="rules-title">
        <SectionHead id="rules-title" title="Which of your vehicles need it" />
        <div className="mt-6">
          <ChipLinks items={VEHICLES.filter((v) => v.priority !== "P3").map((v) => ({ href: vehicleHref(v), name: v.short }))} />
        </div>
        <h3 className="mt-10 font-semibold">By state</h3>
        <div className="mt-3">
          <ChipLinks items={MATRIX_STATES.map((s) => ({ href: `/vltd/${s.slug}`, name: s.name }))} />
        </div>
        <p className="mt-6 text-slate-600">
          More detail:{" "}
          <Link href="/guides/vltd-for-fleets" className={textLink}>
            VLTD for fleets, the full guide
          </Link>
          .
        </p>
      </Section>

      <FaqSection faqs={FAQS} title="Fleet VLTD questions" track="vltd_fleet_faq_call" tone="white" />

      <FinalCta
        title="Fitting 10 vehicles or more?"
        sub="Send the list on WhatsApp. We reply with the fleet price and a fitting plan around your fitness dates."
        whatsappMessage="Hi NViQ, I need a fleet quote for AIS 140 VLTD. I'll share my vehicle list."
        track="vltd_fleet_final"
      />
    </KitPage>
  );
}
