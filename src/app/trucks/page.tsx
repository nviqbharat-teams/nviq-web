import { VltdExtras } from "@/components/vltd/vltd-extras";
import { Metadata } from "next";

import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { KitPage, FaqSection, FinalCta } from "@/components/landing/kit";
import { TruckPageHero, TruckCategoryRows, RajasthanCityRows } from "@/components/trucks/truck-kit";

export const metadata: Metadata = {
  title: "Commercial Truck AIS 140 VLTD Passing Centers",
  description: "AIS 140 VLTD fitment for marble trollas, mining dumpers, bajri tippers, cement bulkers, and oil tankers. Fitted at your yard.",
  keywords: null,
  openGraph: {
    title: "Commercial Truck AIS 140 VLTD Passing Centers",
    description: "AIS 140 VLTD fitment for commercial trucks at your yard.",
    url: "https://www.naviqbharat.com/trucks",
    siteName: "NViQ Bharat",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.naviqbharat.com/trucks",
  },
};

export default function TrucksIndexPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "Trucks & Fleet Categories", item: "https://www.naviqbharat.com/trucks" },
  ];

  const faqs = [
    {
      q: "Which commercial truck types are required to install AIS 140 VLTD in India?",
      a: "Public service vehicles (buses, taxis, cabs) and goods vehicles with a national permit need one under CMVR Rule 125H. Some states ask more vehicles for it.",
    },
    {
      q: "What is the difference between ordinary GPS and AIS 140 VLTD for trucks?",
      a: "Ordinary GPS trackers only offer vehicle tracking for the owner. An AIS 140 VLTD is a type-approved device with 1 emergency SOS button, internal battery backup, tamper detection, and encrypted live telemetry feeds routed to Parivahan Vahan 4.0 and state emergency monitoring command centers.",
    },
    {
      q: "How long does it take to show on Vahan?",
      a: "The technician tests the panic button and tags the device on Vahan. The state backend then activates it; the time this takes differs by state.",
    },
  ];

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle="Commercial Truck AIS 140 VLTD Passing Centers"
        description="AIS 140 VLTD fitment for heavy commercial trucks, trailers, and dumpers."
        url="https://www.naviqbharat.com/trucks"
        locationName="India & Rajasthan"
        faqs={faqs}
        breadcrumbs={breadcrumbs}
      />

      <TruckPageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Partner Network", href: "/rto-partner" }, { name: "Truck Categories" }]}
        eyebrow="Commercial fleet AIS 140"
        title="Commercial truck AIS 140 VLTD fitment"
        highlight="AIS 140 VLTD fitment"
        intro="Fitment for marble trollas, dumpers, bajri trucks, bulkers and tankers across India, tagged to your vehicle on Vahan."
        points={["1 emergency panic button", "Tagged on Vahan", "Technician comes to you"]}
        waMessage="Hi NViQ, I need AIS 140 VLTD fitment & certificate for my commercial truck. Please share quotation."
        topic="Commercial truck AIS 140 VLTD fitment"
        source="trucks_hub"
        track="trucks_hub"
      />

      <TruckCategoryRows title="Pick your vehicle type" sub="Fitment specs, supported models and passing rules for each truck category." />

      <RajasthanCityRows />


      <VltdExtras blocks={["checker", "included", "app", "coverage"]} stateSlug="rajasthan" />

      <FaqSection faqs={faqs} title="Truck VLTD tracking questions" track="trucks_hub_faq_call" />

      <FinalCta
        title="Need your truck passed this week?"
        sub="Send your vehicle number on WhatsApp and we confirm the slot and price right away."
        whatsappMessage="Hi NViQ, I need AIS 140 VLTD fitment & certificate for my commercial truck. Please share quotation."
        track="trucks_hub_final"
      />
    </KitPage>
  );
}
