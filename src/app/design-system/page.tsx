// Internal preview of the design system. noindex, not in the sitemap, not linked.
import type { Metadata } from "next";
import { BadgeCheck, FileText, MapPin, Truck, Wrench, ShieldCheck, Smartphone, Clock } from "lucide-react";
import { AppBanner, ButtonLink, CardGrid, Faq, Hero, LeadForm, RelatedLinks, Section, ServiceCard, Steps, TrustStrip } from "@/components/ds";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const services = [
  { value: "truck", label: "Truck" },
  { value: "bus", label: "Bus" },
  { value: "taxi", label: "Taxi" },
];
const states = [
  { value: "rajasthan", label: "Rajasthan" },
  { value: "gujarat", label: "Gujarat" },
];

export default function DesignSystem() {
  return (
    <main>
      <Hero
        variant="photo"
        crumbs={[{ name: "Home", href: "/" }, { name: "Design system" }]}
        eyebrow="VLTD layout"
        title="AIS 140 VLTD fitted at your yard"
        highlight="at your yard"
        intro="Sample hero with a dark photo area and the enquiry form beside the text."
        points={["Fitted where your vehicle is", "Tagged on Vahan"]}
        actions={<ButtonLink href="#form">Get price</ButtonLink>}
      >
        <LeadForm services={services} states={states} source="design_system" defaultState="rajasthan" />
      </Hero>
      <Hero variant="desk" eyebrow="RTO layout" title="RTO work, one desk" highlight="one desk" intro="Light service-desk hero for RTO pages." />
      <Section id="trust" title="Trust strip" tone="surface">
        <TrustStrip items={[{ icon: BadgeCheck, label: "Vahan tagging" }, { icon: Wrench, label: "Fitted at your place" }, { icon: ShieldCheck, label: "Approved device" }, { icon: Clock, label: "Mon to Sat" }]} />
      </Section>
      <Section id="cards" title="Service cards">
        <CardGrid>
          <ServiceCard icon={Truck} title="Trucks" text="One short sentence about the service." href="/vltd" />
          <ServiceCard icon={FileText} title="Permit" text="One short sentence about the service." href="/rto-services/goods-permit" />
          <ServiceCard icon={MapPin} title="Coverage" text="One short sentence about the service." />
        </CardGrid>
      </Section>
      <Section id="steps" title="Steps" tone="surface">
        <Steps steps={[{ title: "Send enquiry", text: "Tell us the vehicle and state." }, { title: "We fit it", text: "A technician comes to you." }, { title: "Tagged on Vahan", text: "You get the certificate." }]} />
      </Section>
      <Section id="app"><AppBanner placement="design_system" /></Section>
      <Faq faqs={[{ q: "Sample question?", a: "Sample answer in plain words." }]} />
      <Section id="related"><RelatedLinks links={[{ href: "/vltd", label: "VLTD fitment" }, { href: "/rto-services", label: "RTO services" }]} /></Section>
      <p className="sr-only"><Smartphone aria-hidden="true" /></p>
    </main>
  );
}
