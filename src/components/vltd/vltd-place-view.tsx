// Body of the VLTD city hub and RTO pages. It shows only what is true of this place: the
// RTO offices (official contact details with a source), our own work there when we have it
// (src/data/rto-local.ts) and the price. Generic copy (how fitting works, "why us", common
// FAQs) lives once, on /vltd and in the guides. Do not add template paragraphs here.
import { VltdExtras } from "@/components/vltd/vltd-extras";
import Link from "next/link";
import QuickLeadForm from "@/components/quick-lead-form";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import RtoLocalSection from "@/components/vltd/rto-local-section";
import { VltdPriceSection, VltdProofSection } from "@/components/vltd/vltd-trust";
import { FitmentSteps, RelatedRtoWork } from "@/components/vltd/vltd-sections";
import { FaqSection, KitPage, PageHero, Section, SectionHead, textLink } from "@/components/landing/kit";
import type { CityData, RtoOffice, StateData } from "@/data/vltd-india";
import { getRtoLocal } from "@/data/rto-local";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { stateApproval } from "@/lib/approvals";
import { rtoCodeHref } from "@/lib/rto-code";

const BASE = "https://www.naviqbharat.com";

export function VltdPlaceView({ state, city, rto }: { state: StateData; city: CityData; rto?: RtoOffice }) {
  const rtos = rto ? [rto] : city.rtos;
  const codes = rtos.map((r) => r.code).join(", ");
  const cityPath = `/vltd/${state.slug}/${city.slug}`;
  const path = rto ? `${cityPath}/${rto.slug}` : cityPath;
  const approval = stateApproval(state.slug);
  const locals = rtos.flatMap((r) => {
    const local = getRtoLocal(r.code);
    return local ? [{ rto: r, local }] : [];
  });
  const faqs = locals.flatMap(({ local }) => local.localFaqs ?? []);
  const title = `VLTD fitment in ${city.name}${rto ? ` (${rto.code})` : ""}`;
  const intro = `AIS 140 VLTD with a panic button, fitted at your yard or depot in ${city.name} and tagged to your vehicle on Vahan for fitness or permit work at ${codes}.`;
  const wa = `Hi NViQ, I need an AIS 140 VLTD in ${city.name} (${codes}). Please share the price.`;

  return (
    <KitPage theme="vltd">
      <JsonLdSchema
        pageTitle={title}
        description={intro}
        url={`${BASE}${path}`}
        locationName={`${city.name}, ${state.name}`}
        faqs={faqs}
        breadcrumbs={[
          { name: "Home", item: BASE },
          { name: "AIS 140 VLTD", item: `${BASE}/vltd` },
          { name: state.name, item: `${BASE}/vltd/${state.slug}` },
          ...(rto && city.rtos.length > 1 ? [{ name: city.name, item: `${BASE}${cityPath}` }] : []),
          { name: rto ? rto.code : city.name, item: `${BASE}${path}` },
        ]}
      />
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "AIS 140 VLTD", href: "/vltd" },
          { name: state.name, href: `/vltd/${state.slug}` },
          ...(rto && city.rtos.length > 1 ? [{ name: city.name, href: cityPath }] : []),
          { name: rto ? rto.code : city.name },
        ]}
        eyebrow={approval ? `Approved vendor on ${approval.portal}` : `${city.name}, ${state.name}`}
        title={title}
        intro={intro}
        contact={{ message: wa, track: rto ? "vltd_rto_hero" : "vltd_city_hero" }}
      >
        <QuickLeadForm
          variant="kit"
          topic={`AIS 140 VLTD fitment (${codes}, ${city.name})`}
          source={rto ? `vltd_rto_${rto.slug}` : `vltd_city_${state.slug}_${city.slug}`}
          productOfInterest="ais_140_vltd"
        />
      </PageHero>

      <Section labelledBy="office-title">
        <SectionHead id="office-title" title={rtos.length > 1 ? `RTO offices in ${city.name}` : `The RTO office: ${rtos[0].name}`} />
        <ul className="mt-8 border-t border-[#D9DEE6]">
          {rtos.map((r) => {
            const d = getRtoOfficeDetails(r.code);
            const source = d?.sources?.[0]?.replace(/^https?:\/\//, "").match(/^[a-z0-9.-]+\.[a-z]{2,}/i)?.[0];
            return (
              <li key={r.code} className="border-b border-[#D9DEE6] py-5 leading-relaxed">
                <p className="font-semibold">
                  {r.code}: {r.name}
                </p>
                {d?.address && <p className="text-slate-700">{`${d.address}${d.pincode ? ` ${d.pincode}` : ""}`}</p>}
                {d?.phone && <p className="text-slate-700">Office phone: {d.phone}</p>}
                {d?.email && <p className="text-slate-700">Email: {d.email}</p>}
                {d?.checked && source && (
                  <p className="mt-1 text-sm text-slate-500">
                    From {source}, last checked {d.checked}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-slate-600">
          <Link href={rto ? rtoCodeHref({ code: rto.code, stateSlug: state.slug }) : `/rto-code/${state.slug}`} className={textLink}>
            All RTO codes in {state.name}
          </Link>
          {" · "}
          <Link href={`/vltd/${state.slug}`} className={textLink}>
            VLTD rules in {state.name}
          </Link>
        </p>
      </Section>

      {locals.map(({ rto: r, local }) => (
        <RtoLocalSection key={r.code} local={local} rtoCode={r.code} cityName={city.name} />
      ))}
      <VltdPriceSection place={city.name} />
      <FitmentSteps tone="grey" />
      <VltdProofSection stateSlug={state.slug} />
      <VltdExtras blocks={["checker", "app", "coverage"]} stateSlug={state.slug} stateName={state.name} />
      {faqs.length > 0 && <FaqSection faqs={faqs} title={`Questions from ${city.name} customers`} track="vltd_place_faq" />}
      <RelatedRtoWork stateSlug={state.slug} stateName={state.name} tone={faqs.length > 0 ? "white" : "grey"} />
    </KitPage>
  );
}
