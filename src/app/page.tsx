import Link from "next/link";
import type { Metadata } from "next";
import { BadgeCheck, Clock, FileText, MapPin, ShieldCheck, Smartphone, Truck, Wrench } from "lucide-react";
import { AppBanner, ButtonLink, CardGrid, Faq, Hero, LeadForm, Section, ServiceCard, Steps, TrustStrip } from "@/components/ds";
import { homeJsonLd } from "@/components/home/home-schema";
import { HOME_COPY } from "@/components/home/home-copy";
import { toolStates } from "@/components/tools/tool-page";
import { VEHICLE_TYPES } from "@/data/vltd-rules";
import { HOME_TOP_FAQS } from "@/data/faqs";
import { stateApproval } from "@/lib/approvals";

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

// Home page, written for a vehicle owner reading on a phone, in this order:
//   hero with a short form · two choices (VLTD / Permit) · how it works · what you get ·
//   trust proof · app · ONE "Other RTO services" section · FAQ · directory links.
// Only claims already made elsewhere on the site. No prices, ratings or counts here.
// The Hindi home (src/app/hi/page.tsx) still uses the earlier layout.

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
];

const jsonLd = homeJsonLd(HOME_TOP_FAQS);

const WHAT_YOU_GET = [
  { icon: ShieldCheck, title: "Device with panic button", text: "AIS 140 device, a panic button and a backup battery. Buses and taxis need more buttons, by seat count." },
  // TODO(owner): confirm how long the SIM and data last before stating a period here.
  { icon: Smartphone, title: "SIM and data included", text: "The SIM is already inside the device. Nothing extra to buy." },
  { icon: Wrench, title: "Fitting at your place", text: "A tamper-proof fitting at your yard, home, school or quarry. No trip to a workshop." },
  { icon: BadgeCheck, title: "Vahan tagging", text: "The device is tagged on Vahan and linked to your state portal where needed." },
];

export default function Home() {
  const states = toolStates().map(({ slug, name }) => ({ slug, name }));
  const approval = stateApproval("rajasthan");
  const steps = HOME_COPY.en.steps.items.map((s) => ({ title: s.title, text: `${s.when}. ${s.text}` }));

  return (
    <main className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero
        variant="photo"
        title="AIS 140 VLTD fitted at your yard, tagged on Vahan"
        highlight="tagged on Vahan"
        intro="The RTO will not pass fitness or issue a permit until an approved tracker shows on Vahan. We fit one where your vehicle is and tag it for you."
        points={["Fitted at your place", "Live tracking app included", "One yearly price: device, SIM, fitting and Vahan"]}
      >
        <LeadForm
          title="Get today's price"
          services={VEHICLE_TYPES.map((v) => ({ value: v.id, label: v.label }))}
          states={states.map((s) => ({ value: s.slug, label: s.name }))}
          defaultState="rajasthan"
          source="home_hero"
        />
      </Hero>

      <Section id="choose" title="What do you need?" sub="Pick one. Each page has the rules, the steps and a short form.">
        <CardGrid cols={2}>
          <ServiceCard icon={Truck} title="VLTD fitment" text="AIS 140 tracker with a panic button for trucks, tippers, buses, taxis and school vans." href="/vltd" cta="See VLTD rules and fitment" />
          <ServiceCard icon={FileText} title="Permit" text="Goods carriage permit help, with links to national and tourist permit pages." href="/rto-services/goods-permit" cta="See permit help" />
        </CardGrid>
      </Section>

      <Section id="how" title="How it works" sub="Three steps. No trip to the RTO for the tracker." tone="surface">
        <Steps steps={steps} />
      </Section>

      <Section id="included" title="What you get">
        <CardGrid cols={4}>
          {WHAT_YOU_GET.map((w) => (
            <ServiceCard key={w.title} icon={w.icon} title={w.title} text={w.text} />
          ))}
        </CardGrid>
      </Section>

      <Section id="proof" title="Check us before you book" tone="navy">
        <TrustStrip
          tone="dark"
          items={[
            { icon: BadgeCheck, label: "Approved vendor, Rajasthan", sub: approval?.portal },
            { icon: ShieldCheck, label: "Tagged on Vahan", sub: "Shows on the national portal" },
            { icon: MapPin, label: "Fitted where your vehicle is", sub: "Yard, home, school or quarry" },
            { icon: Clock, label: "Monday to Saturday", sub: "9 am to 7 pm" },
          ]}
        />
        {approval && (
          <p className="mt-6 text-white/90">
            {approval.en}{" "}
            <a href={approval.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-accent underline underline-offset-4">
              Open the portal
            </a>
          </p>
        )}
      </Section>

      <Section id="app">
        <AppBanner placement="home" />
      </Section>

      <Section id="other-rto" title="Other RTO services" sub="Fitness certificate, RC transfer, NOC and more. Pick the work, your state and your RTO." tone="surface">
        <ButtonLink href="/rto-services">See all RTO services</ButtonLink>
      </Section>

      <Faq faqs={HOME_TOP_FAQS} title="Questions people ask before they book" />

      {/* Directory: crawlable links to the places we fit in */}
      <Section id="directory" title="Find NViQ near your RTO">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY.map((col) => (
            <div key={col.title}>
              <h3 className="text-lg font-semibold text-navy-900">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map(([name, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-ink-muted underline-offset-4 hover:text-brand-600 hover:underline">{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
