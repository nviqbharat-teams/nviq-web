import { VltdExtras } from "@/components/vltd/vltd-extras";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { FitmentSteps, RelatedRtoWork } from "@/components/vltd/vltd-sections";
import Link from "next/link";
import { getStateBySlug, getAllStateParams, vltdHrefForCity } from "@/data/vltd-india";
import QuickLeadForm from "@/components/quick-lead-form";
import { vltdStateTitle } from "@/lib/vltd-titles";
import { canActivate, stateApproval } from "@/lib/approvals";
import { getStateRules } from "@/data/vltd-state-rules";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import VltdStateRules from "@/components/vltd/vltd-state-rules";
import RajasthanHubExtras from "@/components/vltd/rajasthan-hub-extras";
import { VltdPriceSection, VltdProofSection } from "@/components/vltd/vltd-trust";
import { FactsSection, PlacesSection, SourcesSection, WhoNeedsTable } from "@/components/vltd/matrix-sections";
import { getMatrixState, nationalFacts, stateFacts, statusOf } from "@/data/vltd-matrix";
import { ContactLine } from "@/components/contact-line";
import { NoActivationNotice } from "@/components/vltd/no-activation-notice";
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
  const active = canActivate(state.slug);
  const title = active ? vltdStateTitle(state, rtoCount) : `VLTD Rules in ${state.name}: Vahan Update and Sources`;
  const approval = stateApproval(state.slug);
  const rules = getStateRules(state.slug);
  const description = rules ? `${rules.lead.en} Rules with sources${active ? `, and VLTD help in ${state.name}` : ""}.` : `${approval ? `Approved vendor on ${approval.portal}. ` : ""}Which vehicles need an AIS 140 VLTD in ${state.name}, with sources, and fitment at your yard with Vahan tagging. Call or WhatsApp for the price.`;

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
  const intro = !canActivate(state.slug)
    ? `What bus, taxi, school vehicle and truck owners in ${state.name} need to know about the VLTD rule, with sources. We cannot activate devices in ${state.name} at present, so we take no fitting orders there.`
    : matrix
    ? `${matrix.summary} We fit AIS 140 VLTD with a panic button at your yard and tag it on Vahan.`
    : `AIS 140 VLTD with a panic button for buses, school vehicles, taxis and national-permit trucks in ${state.name}, fitted at your yard and tagged on Vahan.`;
  const active = canActivate(state.slug);
  const waMessage = `Hi NViQ, I need an AIS 140 VLTD in ${state.name}. Please share the price.`;
  const national = nationalFacts().filter((f) => f.id !== "morth-ev-exemption");

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle={`AIS 140 VLTD fitment in ${state.name}`}
        service={active}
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
        title={active ? `VLTD dealer and fitment in ${state.name}` : `VLTD rules in ${state.name}`}
        intro={intro}
        contact={active ? { message: waMessage, track: "vltd_state_hero" } : undefined}
      >
        {active ? (
          <QuickLeadForm
            variant="kit"
            topic={`AIS 140 VLTD fitment (${state.name})`}
            source={`vltd_state_${state.slug}`}
            productOfInterest="ais_140_vltd"
          />
        ) : (
          <NoActivationNotice stateName={state.name} />
        )}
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

      {active && <VltdPriceSection place={state.name} />}
      {active && <FitmentSteps tone="white" />}
      {active && <VltdProofSection stateSlug={state.slug} tone="grey" />}

      <Section labelledBy="cities-title">
        {!active && (
          <>
            <SectionHead id="cities-title" title={`Find your transport office in ${state.name}`} />
            <p className="mt-6">
              <Link href={`/rto-code/${state.slug}`} className={textLink}>
                RTO codes and offices in {state.name}
              </Link>
            </p>
            <p className="mt-6 text-slate-700">Is your vehicle registered in another state?</p>
            <ContactLine className="mt-1 text-slate-700" />
          </>
        )}
        {active && <SectionHead id="cities-title" title={`Find your RTO in ${state.name}`} sub={`${rtoCount} RTO codes. Pick your city for the office details.`} />}
        {active && <div className="mt-10">
          <LinkRows
            cols={state.cities.length > 12 ? 4 : 3}
            items={state.cities.map((c) => ({
              href: vltdHrefForCity(state.slug, c.slug)!,
              name: c.name,
              tag: c.rtos.length > 3 ? `${c.rtos.slice(0, 3).map((r) => r.code).join(", ")} +${c.rtos.length - 3}` : c.rtos.map((r) => r.code).join(", "),
            }))}
          />
        </div>}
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

      {active && <VltdExtras blocks={["checker", "app", "coverage"]} stateSlug={state.slug} stateName={state.name} />}

      {state.stateFaqs.length > 0 && <FaqSection faqs={state.stateFaqs} title={`${state.name} VLTD questions`} track="vltd_state_faq" />}
      {active && <RelatedRtoWork stateSlug={state.slug} stateName={state.name} tone="grey" />}
      {matrix && <SourcesSection facts={[...stateFacts(matrix), ...national]} />}
    </KitPage>
  );
}
