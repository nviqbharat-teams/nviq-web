import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getStateBySlug, getAllStateParams, vltdHrefForCity } from "@/data/vltd-india";
import QuickLeadForm from "@/components/quick-lead-form";
import { vltdStateTitle } from "@/lib/vltd-titles";
import { stateApproval } from "@/lib/approvals";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import VltdStateRules from "@/components/vltd/vltd-state-rules";
import RajasthanHubExtras from "@/components/vltd/rajasthan-hub-extras";
import { VltdPriceSection, VltdProofSection } from "@/components/vltd/vltd-trust";
import { FactsSection, PlacesSection, SourcesSection, WhoNeedsTable } from "@/components/vltd/matrix-sections";
import { getMatrixState, nationalFacts, stateFacts, statusOf } from "@/data/vltd-matrix";
import { enAlternates } from "@/lib/hreflang";
import { KitPage, PageHero, Section, SectionHead, LinkRows, FaqSection, textLink } from "@/components/landing/kit";

type Props = {
  params: Promise<{
    state: string;
  }>;
};

export async function generateStaticParams() {
  return getAllStateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  const state = getStateBySlug(resolved.state);

  if (!state) {
    return {
      title: "State AIS 140 VLTD Portals",
      description: "AIS 140 VLTD rules and fitment, state by state.",
    };
  }

  const rtoCount = state.cities.reduce((n, c) => n + c.rtos.length, 0);
  const title = vltdStateTitle(state, rtoCount);
  const approval = stateApproval(state.slug);
  const description = `${approval ? `Approved vendor on ${approval.portal}. ` : ""}Which vehicles need an AIS 140 VLTD in ${state.name}, with sources, and fitment at your yard with Vahan tagging. Call or WhatsApp for the price.`;

  return {
    title,
    description,
    keywords: null,
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/vltd/${state.slug}`,
      siteName: "NViQ",
      locale: "en_IN",
      type: "website",
    },
    alternates: enAlternates(`/vltd/${state.slug}`, false),
  };
}

export default async function StateDetailPage({ params }: Props) {
  const resolved = await params;
  const state = getStateBySlug(resolved.state);

  if (!state) {
    notFound();
  }

  // The nine states with a vehicle × state rules matrix (src/data/vltd-matrix.ts).
  const matrix = getMatrixState(state.slug);
  const approval = stateApproval(state.slug);
  const rtoCount = state.cities.reduce((n, c) => n + c.rtos.length, 0);
  const intro = matrix
    ? `${matrix.summary} We fit AIS 140 VLTD with a panic button at your yard and tag it on Vahan.`
    : `AIS 140 VLTD with a panic button for buses, school vehicles, taxis and national-permit trucks in ${state.name}, fitted at your yard and tagged on Vahan.`;
  const waMessage = `Hi NViQ, I need an AIS 140 VLTD in ${state.name}. Please share the price.`;
  const national = nationalFacts().filter((f) => f.id !== "morth-ev-exemption");

  return (
    <KitPage>
      <JsonLdSchema
        pageTitle={`AIS 140 VLTD fitment in ${state.name}`}
        description={intro}
        url={`https://www.naviqbharat.com/vltd/${state.slug}`}
        locationName={state.name}
        faqs={state.stateFaqs}
        breadcrumbs={[
          { name: "Home", item: "https://www.naviqbharat.com" },
          { name: "VLTD Hub", item: "https://www.naviqbharat.com/vltd" },
          { name: state.name, item: `https://www.naviqbharat.com/vltd/${state.slug}` },
        ]}
      />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "AIS 140 VLTD", href: "/vltd" }, { name: state.name }]}
        eyebrow={approval ? `Approved vendor on ${approval.portal}` : `AIS 140 VLTD · ${state.name}`}
        title={`VLTD dealer and fitment in ${state.name}`}
        intro={intro}
        contact={{ message: waMessage, track: "vltd_state_hero" }}
      >
        <QuickLeadForm
          variant="kit"
          topic={`AIS 140 VLTD fitment (${state.name})`}
          source={`vltd_state_${state.slug}`}
          productOfInterest="ais_140_vltd"
        />
      </PageHero>

      {matrix ? (
        <>
          <WhoNeedsTable state={matrix} tone="grey" />
          <FactsSection title={`What's happening in ${state.name} (2026)`} facts={stateFacts(matrix)} />
          {matrix.code === "RJ" && <RajasthanHubExtras />}
          <PlacesSection state={matrix} showMining={statusOf("mining-truck", matrix.code) !== "no"} />
        </>
      ) : (
        <VltdStateRules stateSlug={state.slug} stateName={state.name} />
      )}

      <VltdPriceSection place={state.name} />
      <VltdProofSection stateSlug={state.slug} />

      <Section labelledBy="cities-title">
        <SectionHead id="cities-title" title={`Find your RTO in ${state.name}`} sub={`${rtoCount} RTO codes. Pick your city for the office details.`} />
        <div className="mt-10">
          <LinkRows
            cols={state.cities.length > 12 ? 4 : 3}
            items={state.cities.map((c) => ({
              href: vltdHrefForCity(state.slug, c.slug)!,
              name: c.name,
              tag: c.rtos.length > 3 ? `${c.rtos.slice(0, 3).map((r) => r.code).join(", ")} +${c.rtos.length - 3}` : c.rtos.map((r) => r.code).join(", "),
            }))}
          />
        </div>
        <p className="mt-8 text-slate-600">
          <Link href="/vltd#states" className={textLink}>
            VLTD rules in other states
          </Link>
          {" · "}
          <Link href="/guides" className={textLink}>
            Guides: certificate, renewal, Vahan problems
          </Link>
        </p>
      </Section>

      {state.stateFaqs.length > 0 && <FaqSection faqs={state.stateFaqs} title={`${state.name} VLTD questions`} track="vltd_state_faq" />}
      {matrix && <SourcesSection facts={[...stateFacts(matrix), ...national]} />}
    </KitPage>
  );
}
