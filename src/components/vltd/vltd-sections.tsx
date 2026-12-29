// Sections used by the VLTD product layout: the 3-step fitment and the RTO work that
// goes with a VLTD. Copy for the steps is the same as on the home page (home-copy.ts).
import { Section, SectionHead, Steps, LinkRows } from "@/components/landing/kit";
import { HOME_COPY } from "@/components/home/home-copy";
import { getRtoService } from "@/data/rto-services";

export function FitmentSteps({ tone = "white" }: { tone?: "white" | "grey" }) {
  const t = HOME_COPY.en.steps;
  return (
    <Section tone={tone} id="fitment" labelledBy="fitment-title">
      <SectionHead id="fitment-title" title="Fitment in three steps" />
      <Steps steps={t.items.map((s) => ({ title: s.title, text: `${s.when}. ${s.text}` }))} />
    </Section>
  );
}

/** Services whose RTO work is done with a VLTD: fitness, state permit and RC papers. */
const RELATED = ["fitness-certificate", "goods-permit", "rc-transfer"] as const;

/**
 * Links from a VLTD page to the matching RTO service pages. The permit services for
 * buses, taxis and national-permit trucks live on the VLTD vehicle pages already.
 */
export function RelatedRtoWork({ stateSlug, stateName, tone = "grey" }: { stateSlug?: string; stateName?: string; tone?: "white" | "grey" }) {
  const items = RELATED.flatMap((slug) => {
    const svc = getRtoService(slug);
    if (!svc) return [];
    return [
      {
        href: `/rto-services/${svc.slug}${stateSlug ? `/${stateSlug}` : ""}`,
        name: stateName ? `${svc.name} in ${stateName}` : svc.name,
        tag: svc.vltdNeeded ? "Needs a working VLTD" : undefined,
      },
    ];
  });
  return (
    <Section tone={tone} id="rto-work" labelledBy="rto-work-title">
      <SectionHead
        id="rto-work-title"
        title="RTO work that goes with your VLTD"
        sub="Documents, steps and help at the RTO for fitness, permit and RC papers."
      />
      <div className="mt-10">
        <LinkRows items={items} cols={3} />
      </div>
    </Section>
  );
}
