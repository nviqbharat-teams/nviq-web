import Link from "next/link";
import { Check, X } from "lucide-react";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { RTO_SERVICES, VLTD_PERMIT_SERVICES, getRtoService, type RtoService } from "@/data/rto-services";
import { RTO_EXTRAS } from "@/data/rto-service-extras";
import { SERVICE_DETAILS } from "@/data/rto-service-details";
import { GuideSections } from "@/components/guides/guide-sections";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";
import { rtoWorkOptions } from "@/data/rto-works";
import type { StateData } from "@/data/vltd-india";
import { BASE_URL, FaqJsonLd, StateRtoLinks, getPriorityStates } from "./landing-shared";
import { canActivate } from "@/lib/approvals";
import { KitPage, PageHero, Section, SectionHead, Callout, Steps, ChipLinks, LinkRows, textLink, FaqSection, FinalCta, AnchorButton } from "./kit";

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
  const extras = RTO_EXTRAS[svc.slug];
  const related = (extras?.related ?? []).map((slug) => getRtoService(slug)).filter((r): r is RtoService => !!r);
  const isPermitPage = !!VLTD_PERMIT_SERVICES[svc.slug];
  // Alternate the section backgrounds whatever sections a service has.
  let band = 0;
  const tone = () => (band++ % 2 === 0 ? ("white" as const) : ("grey" as const));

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

      {/* WHO NEEDS IT + VLTD NOTE */}
      <Section tone={tone()} labelledBy="who-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 id="who-title" className="font-display text-2xl font-semibold sm:text-3xl">
              Who needs it
            </h2>
            <ul className="mt-6 space-y-2.5">
              {svc.whoNeeds.map((w) => (
                <li key={w} className="flex items-start gap-2.5 text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
            {segments.length > 0 && (
              <div className="mt-6">
                <ChipLinks items={segments.map((s) => ({ href: segmentVltdHref(s.slug, state?.slug), name: `VLTD for ${s.name}${where}` }))} />
              </div>
            )}
          </div>
          <div>
            <Callout title={svc.vltdNeeded ? "VLTD is required for this work" : "Do I need VLTD for this?"}>
              <p>{svc.vltdNote}</p>
            </Callout>
            {isPermitPage && !state && (
              <p className="mt-4 text-slate-600">
                We fit the AIS 140 VLTD and update Vahan in the same visit as the permit work.{" "}
                <Link href={svc.slug === "national-permit" ? "/vltd/vehicle/national-permit-truck" : svc.slug === "bus-permit" ? "/vltd/vehicle/private-bus" : "/vltd/vehicle/taxi"} className={textLink}>
                  See the VLTD rules for these vehicles
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* DOCUMENTS AND FORMS */}
      <Section tone={tone()} labelledBy="docs-title">
        <div className={`grid gap-12 ${extras?.forms ? "lg:grid-cols-2 lg:gap-16" : ""}`}>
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
          {extras?.forms && (
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Forms</h2>
              <div className="hm-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Form</th>
                      <th scope="col">What it is for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extras.forms.map((f) => (
                      <tr key={f.form}>
                        <th scope="row">{f.form}</th>
                        <td>{f.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-slate-500">Form numbers are from the Central Motor Vehicles Rules, 1989. Some states print their own version.</p>
            </div>
          )}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone={tone()} labelledBy="steps-title">
        <SectionHead id="steps-title" title="How it works" sub="You know the cost and the pending papers before anything is filed." />
        <Steps steps={steps} />
      </Section>

      {details && (
        <Section tone={tone()}>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            <div className="min-w-0 max-w-3xl [&>section:first-child]:mt-0">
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
            <aside className="hidden lg:block">
              <div className="sticky top-24 border border-[#D9DEE6] bg-white p-6">
                <p className="font-display text-xl font-semibold">Need {svc.short.toLowerCase()} done?</p>
                <ul className="mt-4 space-y-2 text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
                    Vahan checked before you pay
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
                    Exact cost upfront
                  </li>
                </ul>
                <div className="mt-5">
                  <AnchorButton href="#quick-lead">Send RTO inquiry</AnchorButton>
                </div>
              </div>
            </aside>
          </div>
        </Section>
      )}

      {/* FEES AND TIME */}
      {extras && (
        <Section tone={tone()} labelledBy="fees-title">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="fees-title" className="font-display text-2xl font-semibold sm:text-3xl">
                What decides the fee and the time
              </h2>
              <ul className="mt-6 space-y-3">
                {extras.factors.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-slate-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 id="reject-title" className="font-display text-2xl font-semibold sm:text-3xl">
                Why files get sent back
              </h2>
              <ul className="mt-6 space-y-3">
                {extras.rejections.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-slate-700">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">We check each of these on Vahan before filing.</p>
            </div>
          </div>
          {!details && extras.sources.length > 0 && (
            <div className="mt-10">
              <h3 className="font-display text-lg font-semibold">Sources</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {extras.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className={textLink}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {/* STATE LINKS */}
      {state ? (
        <Section tone={tone()}>
          <StateRtoLinks state={state} />
        </Section>
      ) : (
        <Section tone={tone()} labelledBy="by-state-title">
          <SectionHead id="by-state-title" title={`${svc.short} by state`} sub={isPermitPage ? "Permit work follows the rules of the state where the vehicle runs." : "Documents, fees and the RTOs we work with, state by state."} />
          <div className="mt-8">
            {isPermitPage ? (
              <p className="text-slate-700">
                Permit work follows the VLTD rules of your state. See <Link href="/vltd#states" className={textLink}>VLTD by state and RTO</Link> for what your state checks.
              </p>
            ) : (
              <ChipLinks items={getPriorityStates().map((s) => ({ href: serviceUrl(svc.slug, s.slug), name: s.name }))} />
            )}
          </div>
        </Section>
      )}

      <FaqSection faqs={faqs} showContact={false} tone={tone()} />

      {/* RELATED SERVICES */}
      <Section tone={tone()} labelledBy="related-title">
        <div className={`grid gap-12 ${vltdLinks.length > 0 ? "lg:grid-cols-2 lg:gap-16" : ""}`}>
          <div>
            <h2 id="related-title" className="font-display text-2xl font-semibold sm:text-3xl">
              Related RTO services
            </h2>
            <div className="mt-5">
              <ChipLinks
                items={(related.length ? related : RTO_SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 6)).map((s) => ({ href: serviceUrl(s.slug, state && !VLTD_PERMIT_SERVICES[s.slug] ? state.slug : undefined), name: s.short }))}
              />
            </div>
            <p className="mt-4">
              <Link href="/rto-services" className={textLink}>
                All RTO services
              </Link>
            </p>
          </div>
          {vltdLinks.length > 0 && (
            <div>
              <h2 id="vltd-req-title" className="font-display text-2xl font-semibold sm:text-3xl">
                VLTD for {svc.short.toLowerCase()}
                {where}
              </h2>
              <div className="mt-5">
                <LinkRows items={vltdLinks} cols={2} />
              </div>
            </div>
          )}
        </div>
      </Section>

      <FinalCta
        title={`Get your ${svc.short.toLowerCase()} done${where}.`}
        sub="Send a 20-second inquiry. You get the exact cost and document list before any work starts."
        primary={<AnchorButton href="#quick-lead">Send RTO inquiry</AnchorButton>}
      />
    </KitPage>
  );
}
