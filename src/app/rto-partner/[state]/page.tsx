import { Metadata } from "next";
import Link from "next/link";
import { canActivate } from "@/lib/approvals";
import { notFound, redirect } from "next/navigation";
import { getAllStateParams, getStateBySlug } from "@/data/india-rto-master";
import RtoPartnerForm from "@/components/rto/rto-partner-form";
import { KitPage, PageHero, Section, textLink } from "@/components/landing/kit";
import { localRobots } from "@/lib/seo-scope";

type Props = { params: Promise<{ state: string }> };

export const dynamicParams = true;
export const revalidate = 604800;

export async function generateStaticParams() {
  return getAllStateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = getStateBySlug((await params).state);
  if (!state) return { title: "RTO partner programme" };
  return {
    title: `VLTD Dealer Program in ${state.name}`,
    description: `Apply to become an NViQ VLTD dealer or RTO partner in ${state.name}.`,
    keywords: null,
    alternates: { canonical: `https://www.naviqbharat.com/rto-partner/${state.slug}` },
    // The programme is the same in every state, so only /rto-partner is indexed. This
    // page exists to open the form with the state filled in.
    robots: localRobots(false),
  };
}

export default async function StatePartnerPage({ params }: Props) {
  const state = getStateBySlug((await params).state);
  if (!state) notFound();
  if (!canActivate(state.slug)) redirect("/rto-partner");
  return (
    <KitPage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Partner", href: "/rto-partner" }, { name: state.name }]}
        eyebrow={`For RTO agents and dealers · ${state.name}`}
        title={`Become a VLTD dealer in ${state.name}`}
        intro={`Tell us your town and the RTOs you work at in ${state.name}. We call back with how the programme works there.`}
        formId="apply"
      >
        <RtoPartnerForm variant="kit" defaultLocationName={state.name} defaultStateSlug={state.slug} />
      </PageHero>
      <Section>
        <Link href="/rto-partner" className={textLink}>
          How the NViQ partner programme works
        </Link>
      </Section>
    </KitPage>
  );
}
