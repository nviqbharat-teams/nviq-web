import { plural } from "@/lib/utils";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTruckCities, getAllTruckStateParams } from "@/data/rajasthan-trucks-master";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { KitPage, FaqSection, FinalCta } from "@/components/landing/kit";
import { TruckPageHero, TruckComplianceSection, TruckCategoryRows, RajasthanCityRows } from "@/components/trucks/truck-kit";

type Props = {
  params: Promise<{
    state: string;
  }>;
};

export async function generateStaticParams() {
  return getAllTruckStateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  if (resolved.state !== "rajasthan") {
    return {
      title: "Commercial Truck Passing & AIS 140 VLTD",
      description: "Doorstep AIS 140 VLTD fitment and RTO fitness passing for commercial trucks.",
    };
  }

  const title = "Rajasthan Truck Passing & AIS 140 VLTD Fitment";
  const description = "AIS 140 VLTD fitment for trucks, marble trollas, bajri tippers and cement bulkers across Rajasthan, tagged on Vahan.";

  return {
    title,
    description,
    keywords: null,
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/truck-passing/${resolved.state}`,
      siteName: "NViQ Bharat",
      locale: "en_IN",
      type: "website",
    },
    alternates: {
      canonical: `https://www.naviqbharat.com/truck-passing/${resolved.state}`,
    },
  };
}

export default async function TruckPassingStatePage({ params }: Props) {
  const resolved = await params;
  if (resolved.state !== "rajasthan") {
    notFound();
  }

  const cities = getAllTruckCities();
  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "Truck Passing", item: "https://www.naviqbharat.com/truck-passing/rajasthan" },
    { name: "Rajasthan Hubs", item: `https://www.naviqbharat.com/truck-passing/${resolved.state}` },
  ];

  const stateFaqs = [
    {
      q: "Which truck categories in Rajasthan are legally required to install AIS 140 VLTD?",
      a: "Public service vehicles and goods vehicles with a national permit need one under CMVR Rule 125H. In Rajasthan, a vehicle carrying minerals also needs a tracking device before a rawanna is issued (rule of January 2025).",
    },
    {
      q: "Do you provide on-site fitment at Transport Nagars and truck dhabas?",
      a: "Yes. Send your vehicle number and location on WhatsApp and we agree a time.",
    },
  ];

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle="Rajasthan Truck Passing & AIS 140 VLTD Fitment"
        description="Doorstep AIS 140 fitment for commercial trucks, marble trollas, bajri dumpers, and bulkers across Rajasthan."
        url={`https://www.naviqbharat.com/truck-passing/${resolved.state}`}
        locationName="Rajasthan"
        faqs={stateFaqs}
        breadcrumbs={breadcrumbs}
      />

      <TruckPageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Truck Categories", href: "/trucks" }, { name: "Rajasthan Truck Passing" }]}
        eyebrow="Rajasthan fleet passing"
        title="Rajasthan truck passing & AIS 140 VLTD fitment"
        highlight="truck passing"
        intro="Doorstep fitment for marble trollas, bajri tippers, bulkers and freight fleets across Rajasthan. Tagged to your vehicle on Vahan."
        points={["Fitment at transport nagars", "Tagged on Vahan", `${plural(cities.length, "city", "cities")} covered`]}
        waMessage="Hi NViQ, I need truck AIS 140 VLTD fitment & fitness certificate in Rajasthan."
        topic="Truck passing & AIS 140 fitment (Rajasthan)"
        source="truck_passing_rajasthan"
        track="truck_passing_state"
      />

      <TruckComplianceSection name="Rajasthan" />

      <RajasthanCityRows title="Pick your city" sub="Transport nagars, and RTO codes for each Rajasthan hub." />

      <TruckCategoryRows />


      <FaqSection faqs={stateFaqs} title="Rajasthan truck passing questions" track="truck_passing_state_faq_call" />

      <FinalCta
        title="Need your truck passed this week?"
        sub="Send your vehicle number on WhatsApp and we confirm the slot and price right away."
        whatsappMessage="Hi NViQ, I need truck AIS 140 VLTD fitment & fitness certificate in Rajasthan."
        track="truck_passing_state_final"
      />
    </KitPage>
  );
}
