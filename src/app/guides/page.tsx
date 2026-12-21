import { Metadata } from "next";
import Link from "next/link";
import { BASE_URL, BreadcrumbJsonLd } from "@/components/landing/landing-shared";
import { KitPage, PageHero, Section, SectionHead } from "@/components/landing/kit";
import QuickLeadForm from "@/components/quick-lead-form";
import { guidePath } from "@/components/guides/guide-view";
import { GUIDES, GUIDES_HI } from "@/data/guides";

const title = "VLTD Help Guides: Vahan, Certificate, Renewal, Fitness";
const description =
  "Plain answers for vehicle owners and RTO agents: VLTD not showing in Vahan, how to get the VLTD certificate, renewal, approved devices, which vehicles need VLTD, what the RTO checks at fitness and how to pay or contest an e-challan. English and Hindi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE_URL}/guides` },
  openGraph: { title, description, url: `${BASE_URL}/guides`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

export default function GuidesHub() {
  return (
    <KitPage>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "VLTD Guides", href: "/guides" }]} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "VLTD Guides" }]}
        eyebrow="Free help · English & हिंदी"
        title="VLTD help guides for fitness, Vahan and renewal"
        intro="Stuck at fitness, waiting for a VLTD certificate, not sure which device to buy, or holding an e-challan? Start with the guide that matches your problem."
        contact={{ message: "Hi NViQ, I need help with my VLTD. My vehicle number: ", track: "guides_hub_hero" }}
      >
        <QuickLeadForm variant="kit" topic="VLTD help (guides hub)" source="guides_hub" />
      </PageHero>
      <Section>
        <SectionHead title="Guides in English" />
        <ul className="mt-6 divide-y divide-[#D9DEE6] border-y border-[#D9DEE6]">
          {GUIDES.map((g) => (
            <li key={g.slug} className="py-5">
              <Link href={guidePath(g)} className="font-display text-xl font-semibold text-[#1D5BD8] hover:underline">
                {g.title}
              </Link>
              <p className="mt-1 max-w-3xl text-slate-600">{g.metaDescription}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="grey">
        <div lang="hi">
          <SectionHead title="हिंदी में गाइड" />
          <ul className="mt-6 divide-y divide-[#C9D0DB] border-y border-[#C9D0DB]">
            {GUIDES_HI.map((g) => (
              <li key={g.slug} className="py-5">
                <Link href={guidePath(g)} className="font-display text-xl font-semibold text-[#1D5BD8] hover:underline">
                  {g.title}
                </Link>
                <p className="mt-1 max-w-3xl text-slate-600">{g.metaDescription}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </KitPage>
  );
}
