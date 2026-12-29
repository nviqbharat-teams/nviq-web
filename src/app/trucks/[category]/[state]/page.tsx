import { VltdExtras } from "@/components/vltd/vltd-extras";
import { Metadata } from "next";
import { localRobots } from "@/lib/seo-scope";
import { notFound } from "next/navigation";
import { getTruckCategoryBySlug, RAJASTHAN_TRUCK_CITIES, TRUCK_CATEGORIES } from "@/data/rajasthan-trucks-master";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { KitPage, Section, SectionHead, LinkRows, FaqSection, FinalCta, DirectoryBand } from "@/components/landing/kit";
import { TruckPageHero, TruckComplianceSection } from "@/components/trucks/truck-kit";

type Props = {
  params: Promise<{
    category: string;
    state: string;
  }>;
};

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  if (resolved.state !== "rajasthan") {
    return {
      title: "Commercial Truck VLTD Fitment",
      description: "State-approved AIS 140 VLTD fitment for commercial vehicles.",
    };
  }

  const cat = getTruckCategoryBySlug(resolved.category);
  if (!cat) {
    return {
      title: "Rajasthan Truck AIS 140 VLTD",
      description: "AIS 140 VLTD fitment across Rajasthan.",
    };
  }

  const title = `Rajasthan ${cat.title} AIS 140 VLTD in Rajasthan`;
  const description = `AIS 140 VLTD installation for ${cat.title} across Rajasthan. Fitted at major transport nagars.`;

  return {
    title,
    description,
    keywords: null,
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/trucks/${resolved.category}/${resolved.state}`,
      siteName: "NViQ Bharat",
      locale: "en_IN",
      type: "website",
    },
    // Template filled with a place name: noindex since the Dec 2026 manual action.
    robots: localRobots(false),
    alternates: {
      canonical: `https://www.naviqbharat.com/trucks/${resolved.category}/${resolved.state}`,
    },
  };
}

export default async function StateTruckCategoryPage({ params }: Props) {
  const resolved = await params;
  if (resolved.state !== "rajasthan") {
    notFound();
  }

  const cat = getTruckCategoryBySlug(resolved.category);
  if (!cat) {
    notFound();
  }

  const dominantCities = RAJASTHAN_TRUCK_CITIES.filter((c) =>
    c.dominantCategories.includes(cat.slug)
  );

  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "Truck Categories", item: "https://www.naviqbharat.com/trucks" },
    { name: cat.title, item: `https://www.naviqbharat.com/trucks/${resolved.category}` },
    { name: "Rajasthan", item: `https://www.naviqbharat.com/trucks/${resolved.category}/${resolved.state}` },
  ];

  const stateCatFaqs = [
    {
      q: `Can I get doorstep fitment for ${cat.title} at mining pits or sawmills?`,
      a: `Yes. Our mobile technicians visit marble sawmills, sand river basins, quarry weighbridges, and transport yards across Rajasthan.`,
    },
  ];

  const waMessage = `Hi NViQ, I need AIS 140 fitment for ${cat.title} in Rajasthan. Please share quotation.`;

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle={`Rajasthan ${cat.title} AIS 140 VLTD Fitment`}
        description={`AIS 140 VLTD fitment for ${cat.title} across Rajasthan.`}
        url={`https://www.naviqbharat.com/trucks/${resolved.category}/${resolved.state}`}
        locationName="Rajasthan"
        faqs={stateCatFaqs}
        breadcrumbs={breadcrumbs}
      />

      <TruckPageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Truck Categories", href: "/trucks" },
          { name: cat.title, href: `/trucks/${resolved.category}` },
          { name: "Rajasthan" },
        ]}
        eyebrow="Rajasthan fleet passing"
        title={`Rajasthan ${cat.title} VLTD fitment`}
        highlight={cat.title}
        intro={`Doorstep AIS 140 VLTD fitment for ${cat.title} across Rajasthan. Tagged to your vehicle on Vahan.`}
        points={["1 emergency panic button", "Tagged on Vahan", "Technician comes to you"]}
        waMessage={waMessage}
        topic={`AIS 140 VLTD fitment for ${cat.title} (Rajasthan)`}
        source={`trucks_${cat.slug}_rajasthan`}
        track="trucks_state"
      />

      <TruckComplianceSection name={`Rajasthan ${cat.title}`} />

      <Section tone="grey" labelledBy="cities-title">
        <SectionHead
          id="cities-title"
          title={`Pick your city for ${cat.title} passing`}
          sub="Local transport nagars, fitment points and RTO codes for each city."
        />
        <div className="mt-10">
          <LinkRows
            cols={3}
            items={dominantCities.map((city) => ({
              href: `/trucks/${cat.slug}/${resolved.state}/${city.slug}`,
              name: `${city.name} ${cat.title}`,
              tag: Array.from(new Set(city.areas.map((a) => a.rtoCode))).join(", "),
            }))}
          />
        </div>
      </Section>


      <VltdExtras blocks={["checker", "included", "app"]} />

      <FaqSection faqs={stateCatFaqs} title={`Rajasthan ${cat.title} questions`} track="trucks_state_faq_call" />

      <FinalCta
        title={`Get your ${cat.title} passed in Rajasthan`}
        sub="Send your vehicle number on WhatsApp and we confirm the slot and price right away."
        whatsappMessage={waMessage}
        track="trucks_state_final"
      />

      <DirectoryBand title="Other truck categories">
        <LinkRows
          cols={4}
          items={TRUCK_CATEGORIES.map((c) => ({ href: `/trucks/${c.slug}`, name: c.title, tag: c.wheelAxle, current: c.slug === cat.slug }))}
        />
      </DirectoryBand>
    </KitPage>
  );
}
