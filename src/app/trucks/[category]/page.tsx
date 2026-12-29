import { VltdExtras } from "@/components/vltd/vltd-extras";
import { Metadata } from "next";
import { localRobots } from "@/lib/seo-scope";
import { notFound } from "next/navigation";
import { getTruckCategoryBySlug, getAllTruckCategoryParams, RAJASTHAN_TRUCK_CITIES, TRUCK_CATEGORIES } from "@/data/rajasthan-trucks-master";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import { KitPage, Section, SectionHead, LinkRows, FaqSection, FinalCta, DirectoryBand } from "@/components/landing/kit";
import { TruckPageHero, TruckComplianceSection } from "@/components/trucks/truck-kit";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateStaticParams() {
  return getAllTruckCategoryParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  const cat = getTruckCategoryBySlug(resolved.category);

  if (!cat) {
    return {
      title: "Commercial Truck AIS 140 VLTD",
      description: "AIS 140 VLTD fitment for commercial vehicles.",
    };
  }

  const title = `${cat.title} AIS 140 VLTD: Fitment and Specs`;
  const description = `${cat.shortDesc} Fitted at your yard with 1 panic button and tagged on Vahan.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/trucks/${resolved.category}`,
      siteName: "NViQ Bharat",
      locale: "en_IN",
      type: "website",
    },
    // One template for eight truck types: noindex since the Dec 2026 manual action.
    robots: localRobots(false),
    alternates: {
      canonical: `https://www.naviqbharat.com/trucks/${resolved.category}`,
    },
  };
}

export default async function TruckCategoryDetailPage({ params }: Props) {
  const resolved = await params;
  const cat = getTruckCategoryBySlug(resolved.category);

  if (!cat) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "Truck Categories", item: "https://www.naviqbharat.com/trucks" },
    { name: cat.title, item: `https://www.naviqbharat.com/trucks/${resolved.category}` },
  ];

  const catFaqs = [
    {
      q: `Is AIS 140 VLTD compulsory for ${cat.title}?`,
      a: `Public service vehicles and goods vehicles with a national permit need an AIS 140 VLTD under CMVR Rule 125H. Some states ask more vehicles for one. Send your vehicle number and we check.`,
    },
  ];

  // Cities where this category is dominant
  const dominantCities = RAJASTHAN_TRUCK_CITIES.filter((c) =>
    c.dominantCategories.includes(cat.slug)
  );

  const waMessage = `Hi NViQ, I need AIS 140 VLTD fitment & certificate for ${cat.title}. Please share quotation.`;

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle={`${cat.title} AIS 140 VLTD Fitment`}
        description={cat.shortDesc}
        url={`https://www.naviqbharat.com/trucks/${resolved.category}`}
        locationName="India & Rajasthan Corridors"
        faqs={catFaqs}
        breadcrumbs={breadcrumbs}
      />

      <TruckPageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Truck Categories", href: "/trucks" },
          { name: cat.title },
        ]}
        eyebrow={cat.wheelAxle}
        title={`${cat.title} VLTD fitment & passing`}
        highlight={cat.title}
        intro={cat.shortDesc}
        points={["1 panic button", "Tagged on Vahan", "Technician comes to you"]}
        waMessage={waMessage}
        topic={`AIS 140 VLTD fitment for ${cat.title}`}
        source={`trucks_category_${cat.slug}`}
        track="trucks_category"
      />

      <TruckComplianceSection name={cat.title} />

      <Section tone="grey" labelledBy="specs-title">
        <SectionHead id="specs-title" title={`${cat.title}: models and routes we cover`} />
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="font-display text-xl font-semibold">Supported models and chassis</h3>
            <p className="mt-2 text-slate-600">Wiring for the major commercial brands.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cat.commonBrands.map((brand) => (
                <li key={brand} className="border border-[#C9D0DB] bg-white px-3.5 py-1.5 text-sm font-semibold">
                  {brand}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">Typical freight routes</h3>
            <p className="mt-2 text-slate-600">Where these vehicles usually run.</p>
            <ul className="mt-5 border-t border-[#D9DEE6]">
              {cat.typicalRoutes.map((route) => (
                <li key={route} className="border-b border-[#D9DEE6] py-3 font-medium">
                  {route}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {dominantCities.length > 0 && (
        <Section labelledBy="cities-title">
          <SectionHead
            id="cities-title"
            title={`Top Rajasthan cities for ${cat.title} fitment`}
            sub="Doorstep fitment and RTO passing details in each high-density hub."
          />
          <div className="mt-10">
            <LinkRows
              cols={3}
              items={dominantCities.map((city) => ({
                href: `/trucks/${cat.slug}/rajasthan/${city.slug}`,
                name: `${city.name} ${cat.title}`,
                tag: `${city.areas.length} yards`,
              }))}
            />
          </div>
        </Section>
      )}


      <VltdExtras blocks={["checker", "included", "app"]} />

      <FaqSection faqs={catFaqs} title={`${cat.title} questions`} track="trucks_category_faq_call" />

      <FinalCta
        title={`Get your ${cat.title} passed`}
        sub="Send your vehicle number on WhatsApp and we confirm the slot and price right away."
        whatsappMessage={waMessage}
        track="trucks_category_final"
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
