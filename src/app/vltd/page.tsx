import { VltdExtras } from "@/components/vltd/vltd-extras";
import { RelatedRtoWork } from "@/components/vltd/vltd-sections";
import { Metadata } from "next";
import QuickLeadForm from "@/components/quick-lead-form";
import AppPreview from "@/components/home/app-preview";
import { VEHICLE_PAGE_SLUGS, getVehicle } from "@/data/vltd-matrix";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { VltdPriceSection, VltdProofSection } from "@/components/vltd/vltd-trust";
import { getAllStates } from "@/data/vltd-india";
import { TRUCK_CATEGORIES } from "@/data/rajasthan-trucks-master";
import {
  KitPage,
  PageHero,
  Section,
  SectionHead,
  Steps,
  TickList,
  LinkRows,
  ChipLinks,
  FaqSection,
  FinalCta,
  textLink,
} from "@/components/landing/kit";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AIS 140 & Mines VLTD: Rules, Price and Fitment in India",
  description: "AIS 140 and mines VLTD for trucks, mining dumpers, buses, school vans and taxis. Fitted at your yard, tagged on Vahan, live tracking app included.",
  keywords: null,
  openGraph: {
    title: "AIS 140 & Mines VLTD Tracker India",
    description: "AIS 140 VLTD fitted at your yard and tagged on Vahan.",
    url: "https://www.naviqbharat.com/vltd",
    siteName: "NViQ",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.naviqbharat.com/vltd",
  },
};

const GENERAL_FAQS = [
  {
    q: "What is an AIS 140 VLTD device, and why is it mandatory?",
    a: "AIS 140 is the Automotive Industry Standard for vehicle location tracking devices with an emergency button. CMVR Rule 125H requires one on public service vehicles such as buses, school buses, taxis and cabs. Use the vehicle table on this page to see how each state treats trucks.",
  },
  {
    q: "How fast will I receive the fitment certificate for RTO fitness passing?",
    a: "It depends on the state backend. After fitting, the device has to be tagged to your vehicle and activated by the state before it shows on Vahan. Do not leave it for the day of the fitness test.",
  },
  {
    q: "Do I need a separate device for live VLTD tracking?",
    a: "No. The AIS 140 VLTD we fit does the tracking. The same device that clears the RTO and the mining portal shows your vehicle live in the NViQ app, with route history, alerts and trip reports.",
  },
  {
    q: "Which vehicles need an AIS 140 VLTD?",
    a: "Public service vehicles such as buses, school buses and vans, taxis and maxi cabs need it under CMVR Rule 125H. National-permit trucks are checked by some states, and mining trucks need it under the state mines department. Pick your vehicle above to see the rule state by state, or use the free checker.",
  },
  {
    q: "I am a vehicle dealer. Can you fit VLTD before registration?",
    a: "Yes. A technician fits the device at your showroom or stockyard and tags it by chassis number. WhatsApp us to set up a dealer account.",
  },
];

const WA_MESSAGE = "Hi NViQ, I need AIS 140 & Mines VLTD fitment for my fleet. Please send details.";

const STEPS = [
  { title: "Send your vehicle number", text: "On WhatsApp or the form above. We check Vahan and reply with the price." },
  { title: "Technician comes to you", text: "At your yard, depot, mine pit or transport nagar. Panic button wired and tested on the spot." },
  { title: "Tagging and activation", text: "The device is linked to your vehicle on Vahan, and the state backend activates it once it is sending data." },
  { title: "Fitness or permit goes ahead", text: "Once the activation shows on Vahan, book the fitness test. You can track the vehicle live in the NViQ app." },
];

// The same device that clears the RTO is the GPS tracker (the old /gps-tracking pages
// were merged into this hub on 2026-12-10).
const APP_FEATURES = [
  ["See it live", "Location refreshes every 5 seconds, even on highways and in mines."],
  ["Know where it went", "Full route history with every stop, halt and idle time."],
  ["Get told when something's wrong", "Alerts for overspeed, leaving a set area, and ignition on at night."],
  ["Stop theft", "Cut the engine from your phone if the vehicle is taken."],
  ["Share a live link", "Send your customer, a parent or the family a link that shows the vehicle moving."],
  ["Trip and km reports", "Daily distance and trip reports for billing and fuel checks."],
];

const VEHICLES = VEHICLE_PAGE_SLUGS.map((slug) => getVehicle(slug)!);

const PILLARS = [
  { title: "Fitted where the vehicle is", text: "A technician comes to your transport yard, mine pit or depot and wires the device and panic button." },
  { title: "Tagged on Vahan", text: "The device is linked to your registration or chassis number, which is what the RTO looks up at fitness or permit." },
  { title: "One device for the RTO and for you", text: "The AIS 140 device reports to the state backend and shows the vehicle live in the NViQ app." },
  { title: "A yearly plan", text: "SIM and data are included for the first year. We remind you before the plan is due." },
];

export default function VltdIndexPage() {
  const states = getAllStates();

  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "AIS 140 & Mines VLTD", item: "https://www.naviqbharat.com/vltd" },
  ];

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle="AIS 140 & Mines VLTD Tracker India"
        description="AIS 140 VLTD fitted at your yard and tagged on Vahan."
        url="https://www.naviqbharat.com/vltd"
        locationName="India"
        faqs={GENERAL_FAQS}
        breadcrumbs={breadcrumbs}
      />

      {/* HERO */}
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "AIS 140 VLTD fitment" }]}
        eyebrow="Approved vendor on vlts.rajasthan.gov.in"
        title="AIS 140 & mines VLTD, fitted at your door"
        highlight="fitted at your door"
        intro="For trucks, mining dumpers, buses, school vans and taxis. We fit the device at your yard, depot or mine, tag it to your vehicle on Vahan, and you track the vehicle live on your phone."
        points={["Panic buttons by seat count", "Technician comes to you", "Tagged on Vahan", "Live tracking app included"]}
        contact={{ message: WA_MESSAGE, track: "vltd_hub_hero" }}
      >
        <QuickLeadForm variant="kit" topic="AIS 140 VLTD fitment (VLTD hub)" source="vltd_hub" productOfInterest="ais_140_vltd" />
      </PageHero>

      {/* WHAT YOU GET */}
      <Section labelledBy="pillars-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHead
              id="pillars-title"
              title="Everything the RTO checks, in one visit"
              sub="Device, fitting and Vahan tagging are handled together."
            />
            <p className="mt-6 text-slate-600">
              Not sure your vehicle needs it?{" "}
              <Link href="/tools/ais-140-checker" className={textLink}>
                Check in 10 seconds
              </Link>
            </p>
          </div>
          <TickList items={PILLARS} />
        </div>
      </Section>

      {/* VEHICLES: each buyer finds their vehicle and its rule */}
      <Section tone="grey" id="vehicles" labelledBy="vehicles-title">
        <SectionHead
          id="vehicles-title"
          title="VLTD for your kind of vehicle"
          sub="Each page shows whether that vehicle needs a VLTD, state by state, with the date and source of every rule."
        />
        <div className="mt-10">
          <LinkRows items={VEHICLES.map((v) => ({ href: `/vltd/vehicle/${v.slug}`, name: v.name, text: v.why, tag: v.short }))} />
        </div>
        <p className="mt-6 text-slate-600">
          Vehicle dealer, ambulance or tanker? We fit and activate VLTD for these too. Send your vehicle count on the form
          above, or{" "}
          <Link href="/tools/ais-140-checker" className={textLink}>
            check if your vehicle needs it
          </Link>
          .
        </p>
      </Section>

      {/* TRACKING: the VLTD does the tracking */}
      <Section id="tracking" labelledBy="tracking-title">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHead
              id="tracking-title"
              title="Live tracking comes with every VLTD"
              sub="No second VLTD device. The AIS 140 VLTD that clears the RTO and the mining portal shows you where your vehicles are and how they are driven."
            />
            <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {APP_FEATURES.map(([t, text]) => (
                <div key={t}>
                  <dt className="font-display text-lg font-semibold">{t}</dt>
                  <dd className="mt-1 leading-relaxed text-slate-600">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <AppPreview />
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone="grey" labelledBy="steps-title">
        <SectionHead id="steps-title" title="How fitment works" sub="You don't have to visit the RTO for the tracker." />
        <Steps steps={STEPS} />
        <p className="mt-10 text-slate-600">
          Bus or taxi?{" "}
          <Link href="/tools/panic-button-calculator" className={textLink}>
            Check how many panic buttons it needs
          </Link>
          {" · "}
          Already have a device?{" "}
          <Link href="/guides/vltd-status-check" className={textLink}>
            Check its status
          </Link>
          {" · "}
          <Link href="/guides/vltd-renewal" className={textLink}>
            Recharge or renew it
          </Link>
          {" · "}
          <Link href="/guides/vltd-not-showing-in-vahan" className={textLink}>
            Fix &ldquo;details not found&rdquo; in Vahan
          </Link>
        </p>
      </Section>

      <VltdPriceSection tone="white" />
      <VltdProofSection tone="white" />

      {/* STATES */}
      <Section tone="grey" id="states" labelledBy="states-title">
        <SectionHead
          id="states-title"
          title="Pick your state"
          sub="The VLTD rules we could verify for each state, with sources."
        />
        <div className="mt-10">
          <ChipLinks items={states.map((s) => ({ href: `/vltd/${s.slug}`, name: s.name }))} />
        </div>
      </Section>

      {/* TRUCKS */}
      <Section labelledBy="trucks-title">
        <SectionHead
          id="trucks-title"
          title="Fitment for your kind of truck"
          sub="AIS 140 fitment specs by vehicle category."
        />
        <div className="mt-10">
          <LinkRows
            cols={4}
            items={TRUCK_CATEGORIES.map((c) => ({ href: `/trucks/${c.slug}`, name: c.title, text: c.shortDesc, tag: c.wheelAxle }))}
          />
        </div>
        <p className="mt-6">
          <Link href="/truck-passing/rajasthan" className={textLink}>
            See all of Rajasthan
          </Link>
        </p>
      </Section>

      <VltdExtras blocks={["checker"]} />

      <FaqSection faqs={GENERAL_FAQS} track="vltd_faq_call" />

      <RelatedRtoWork tone="white" />

      <FinalCta
        title="Fitness or permit due soon?"
        sub="Send your vehicle number. We check Vahan and tell you what is needed."
        whatsappMessage={WA_MESSAGE}
        track="vltd_final"
      />

    </KitPage>
  );
}
