import Link from "next/link";
import { Check } from "lucide-react";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { RTO_SERVICES, type RtoService } from "@/data/rto-services";
import { SERVICE_DETAILS } from "@/data/rto-service-details";
import { GuideSections } from "@/components/guides/guide-sections";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";
import { rtoWorkOptions } from "@/data/rto-works";
import type { StateData } from "@/data/vltd-india";
import { BASE_URL, FaqJsonLd, StateRtoLinks, getPriorityStates } from "./landing-shared";
import { canActivate } from "@/lib/approvals";
import { KitPage, PageHero, Section, SectionHead, Callout, Steps, ChipLinks, LinkRows, textLink, FaqSection, FinalCta, AnchorButton, wrap } from "./kit";

/** Service choices for the inquiry form, shortest labels first-class. */
export const SERVICE_OPTIONS = rtoWorkOptions("en");

export function serviceUrl(service: string, state?: string) {
  return `/rto-services/${service}${state ? `/${state}` : ""}`;
}

export function serviceFaqs(svc: RtoService, state?: StateData) {
  const base = [
    ...svc.faqs,
    ...(state ? [] : (SERVICE_DETAILS[svc.slug]?.faqs ?? [])),
    {
      q: `How do I start my ${svc.short.toLowerCase()} work with NViQ?`,
      a: `Fill the short inquiry form on this page with the work, your name and mobile number. You can add your vehicle number and documents now or later. Our RTO desk checks the vehicle on Vahan, tells you exactly which documents are pending and the total cost, and handles the work${svc.vltdNeeded ? " with VLTD fitment in the same visit" : ""}.`,
    },
  ];
  if (!state) return base;
  return [
    ...base,
    {
      q: `Do you handle ${svc.short.toLowerCase()} at every RTO in ${state.name}?`,
      a: `Yes. We work across ${(() => { const n = state.cities.reduce((t, c) => t + c.rtos.length, 0); return n === 1 ? "the 1 RTO" : `all ${n} RTOs`; })()} in ${state.name} through our RTO partner network. Send an inquiry with your vehicle number and RTO and we confirm the timeline.`,
    },
  ];
}

export default function RtoServiceView({ svc, state }: { svc: RtoService; state?: StateData }) {
  const details = state ? undefined : SERVICE_DETAILS[svc.slug];
  const where = state ? ` in ${state.name}` : "";
  const faqs = serviceFaqs(svc, state);
  const segments = SEGMENTS.filter((s) => svc.relatedSegments.includes(s.slug));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "RTO Services", href: "/rto-services" },
    ...(state ? [{ name: svc.short, href: serviceUrl(svc.slug) }, { name: state.name }] : [{ name: svc.short }]),
  ];

  const steps = svc.steps.map((st) => ({ title: st }));

  // Where a VLTD is needed for this work: the VLTD page for the state (or all India) and the
  // vehicle pages that match this service. Nothing for work that does not need a VLTD, and
  // nothing in states where we cannot activate.
  const vltdLinks: { href: string; name: string; text?: string }[] = [];
  if (svc.vltdNeeded && (!state || canActivate(state.slug))) {
    vltdLinks.push({
      href: state ? `/vltd/${state.slug}` : "/vltd",
      name: state ? `AIS 140 VLTD in ${state.name}` : "AIS 140 VLTD: rules, price and fitment",
      text: "Who needs a VLTD, what the state checks and how we fit it.",
    });
    for (const s of segments) {
      const href = segmentVltdHref(s.slug, state?.slug);
      if (!vltdLinks.some((l) => l.href === href)) vltdLinks.push({ href, name: `VLTD for ${s.name}${where}` });
    }
  }

  return (
    <KitPage theme="rto">
      <FaqJsonLd
        service={{ name: `${svc.name}${where}`, description: svc.metaDescription, url: `${BASE_URL}${serviceUrl(svc.slug, state?.slug)}`, areaServed: state?.name }}
        faqs={faqs}
        breadcrumbs={crumbs.map((c) => ({ name: c.name, item: `${BASE_URL}${c.href ?? serviceUrl(svc.slug, state?.slug)}` }))}
      />

      <PageHero
        tone="light"
        crumbs={crumbs}
        eyebrow={svc.vltdNeeded ? "VLTD fitment included when needed" : "Commercial vehicle RTO work"}
        title={`${svc.name}${where}`}
        intro={svc.intro}
        points={["Vahan checked before you pay", "Exact cost upfront", ...(svc.vltdNeeded ? ["VLTD fitted in the same visit"] : []), "Handled by our RTO partner network"]}
      >
        <RtoServiceInquiryForm
          services={SERVICE_OPTIONS}
          defaultService={svc.slug}
          defaultStateSlug={state?.slug}
          source={`rto_service_${svc.slug}${state ? `_${state.slug}` : ""}`}
          heading={`Get ${svc.short} done${where}`}
        />
      </PageHero>

      {/* VLTD NOTE + DOCUMENTS */}
      <Section labelledBy="docs-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Callout title={svc.vltdNeeded ? "VLTD is required for this work" : "Do I need VLTD for this?"}>
              <p>{svc.vltdNote}</p>
            </Callout>
            <h3 className="mt-10 font-display text-xl font-semibold">Who needs it</h3>
            <ul className="mt-4 space-y-2.5">
              {svc.whoNeeds.map((w) => (
                <li key={w} className="flex items-start gap-2.5 text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
            {segments.length > 0 && (
              <div className="mt-6">
                <ChipLinks
                  items={segments.map((s) => ({
                    href: segmentVltdHref(s.slug, state?.slug),
                    name: `VLTD for ${s.name}${where}`,
                  }))}
                />
              </div>
            )}
          </div>
          <div>
            <h2 id="docs-title" className="font-display text-2xl font-semibold sm:text-3xl">
              Documents needed
            </h2>
            <ul className="mt-6 border-t border-[#D9DEE6]">
              {svc.documents.map((d) => (
                <li key={d} className="flex items-start gap-3 border-b border-[#D9DEE6] py-4 leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0F8A4B]" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-500">Exact list and fees vary by state and vehicle. We confirm after checking Vahan.</p>
            {svc.slug === "fitness-certificate" && (
              <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                Pending challans can stop your fitness file.{" "}
                <Link href="/tools/challan-fine-estimator" className={textLink}>
                  Estimate your challan amount for free
                </Link>
                , pay it on Parivahan, then book your fitness slot.
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone="grey" labelledBy="steps-title">
        <SectionHead id="steps-title" title="How it works" sub="You know the cost and the pending papers before anything is filed." />
        <Steps steps={steps} />
      </Section>

      {details && (
        <Section>
          <div className="max-w-3xl [&>section:first-child]:mt-0">
            <GuideSections sections={details.sections} />
            <h2 className="mt-14 font-display text-xl font-semibold">Sources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {details.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className={textLink}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {state && (
        <Section>
          <StateRtoLinks state={state} />
        </Section>
      )}

      {/* PERMIT: the header's Permit link lands here. Link the other permit pages that really exist. */}
      {svc.slug === "goods-permit" && !state && (
        <Section tone="grey" id="permit-types" labelledBy="permit-types-title">
          <SectionHead id="permit-types-title" title="Other permit types" sub="National and tourist permits need an AIS 140 VLTD on Vahan first, so they are handled on the VLTD pages." />
          <div className="mt-10">
            <LinkRows
              items={[
                { href: "/vltd/vehicle/national-permit-truck", name: "National permit trucks", text: "VLTD rules and fitment for national-permit goods vehicles." },
                { href: "/vltd/vehicle/tourist-bus", name: "Tourist permit buses", text: "VLTD for tourist and staff buses." },
                { href: "/vltd/vehicle/taxi", name: "Taxi and tourist cabs", text: "VLTD for taxis and tourist cabs." },
              ]}
              cols={3}
            />
          </div>
          <p className="mt-6 text-slate-600">This page covers the state goods carriage permit.</p>
        </Section>
      )}

      <FaqSection faqs={faqs} showContact={false} tone={state ? "grey" : "white"} />

      {vltdLinks.length > 0 && (
        <Section tone="white" id="vltd-requirement" labelledBy="vltd-req-title">
          <SectionHead id="vltd-req-title" title={`VLTD requirement for ${svc.short.toLowerCase()}${where}`} sub={svc.vltdNote} />
          <div className="mt-10">
            <LinkRows items={vltdLinks} cols={3} />
          </div>
        </Section>
      )}

      <FinalCta
        title={`Get your ${svc.short.toLowerCase()} done${where}.`}
        sub="Send a 20-second inquiry. You get the exact cost and document list before any work starts."
        primary={<AnchorButton href="#quick-lead">Send RTO inquiry</AnchorButton>}
      />

      {/* MORE */}
      <section className="border-t border-[#D9DEE6] py-14">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <div>
            <h2 className="font-display text-2xl font-semibold">{svc.short} by state</h2>
            <div className="mt-5">
              <ChipLinks
                items={getPriorityStates().map((s) => ({ href: serviceUrl(svc.slug, s.slug), name: s.name, current: s.slug === state?.slug }))}
              />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Other RTO services</h2>
            <div className="mt-5">
              <ChipLinks
                items={RTO_SERVICES.filter((s) => s.slug !== svc.slug).map((s) => ({ href: serviceUrl(s.slug, state?.slug), name: s.short }))}
              />
            </div>
          </div>
        </div>
      </section>
    </KitPage>
  );
}
