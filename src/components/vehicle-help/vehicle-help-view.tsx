// Page body for /services/<slug> and /hi/services/<slug> (road tax, challans,
// insurance): hero with the 2-field form, what we do, steps, documents, FAQ, related
// links and one closing WhatsApp band. Built from the site's landing kit.
import Link from "next/link";
import ServiceLeadForm from "@/components/vehicle-help/service-lead-form";
import ChallanFineEstimator from "@/components/tools/ChallanFineEstimator";
import { KitPage, PageHero, Section, SectionHead, Steps, TickList, Callout, FaqSection, FinalCta, WhatsAppButton, textLink } from "@/components/landing/kit";
import { SALES_PHONE_E164, whatsappHref } from "@/lib/contact";
import { VEHICLE_HELP, type VehicleHelp } from "@/data/vehicle-help";

const SITE = "https://www.naviqbharat.com";

export default function VehicleHelpView({ svc, lang }: { svc: VehicleHelp; lang: "en" | "hi" }) {
  const c = svc[lang];
  const hi = lang === "hi";
  const prefix = hi ? "/hi" : "";
  const url = `${SITE}${prefix}/services/${svc.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: hi ? "होम" : "Home", item: `${SITE}${prefix || "/"}` },
          { "@type": "ListItem", position: 2, name: hi ? "सेवाएं" : "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: c.short, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.title,
        serviceType: c.short,
        description: c.description,
        url,
        inLanguage: hi ? "hi-IN" : "en-IN",
        areaServed: { "@type": "Country", name: "India" },
        provider: {
          "@type": "Organization",
          "@id": `${SITE}/#organization`,
          name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
          alternateName: "NViQ",
          url: SITE,
          telephone: SALES_PHONE_E164,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const others = VEHICLE_HELP.filter((v) => v.slug !== svc.slug);
  const isEnChallanHelp = svc.slug === "challan-help" && lang === "en";

  return (
    <KitPage theme="rto">
      <div lang={hi ? "hi" : undefined}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <PageHero
          tone="light"
          crumbs={[{ name: hi ? "होम" : "Home", href: prefix || "/" }, { name: hi ? "सेवाएं" : "Services", href: "/services" }, { name: c.short }]}
          eyebrow={c.eyebrow}
          title={c.h1}
          intro={c.intro}
          points={isEnChallanHelp ? undefined : c.points}
        >
          {!isEnChallanHelp && (
            <ServiceLeadForm slug={svc.slug} label={svc.en.short} heading={c.formHeading} sub={c.formSub} waIntro={c.waIntro} lang={lang} />
          )}
        </PageHero>

        {isEnChallanHelp && (
          <>
            <Section id="challan-calculator" labelledBy="calc-title">
              <SectionHead
                id="calc-title"
                title="Free Challan Fine Calculator for Commercial Vehicles"
                sub="Select your vehicle type and tick the offences on the challan to see the 2026 Motor Vehicles Act amount."
              />
              <div className="mt-6">
                <ChallanFineEstimator ctaHref={whatsappHref(c.waIntro)} />
              </div>
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-700">
                A challan is often only half the problem. If your bus, taxi or national-permit truck has no working{" "}
                <Link href="/vltd" className={textLink}>
                  AIS-140 VLTD with panic button
                </Link>
                , the RTO will hold back fitness and permit renewal until the device is fitted and tagged on Vahan. Not sure your vehicle needs one? Use the free{" "}
                <Link href="/tools/ais-140-checker" className={textLink}>
                  AIS-140 checker
                </Link>
                .
              </p>
            </Section>

            <Section tone="grey" id="quick-lead" labelledBy="check-challans-title">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
                <div>
                  <SectionHead
                    id="check-challans-title"
                    title="Need us to check and clear your pending challans?"
                    sub="Send your vehicle number and we list every pending e-challan, pay online ones on Parivahan, and guide you on court challans."
                  />
                  <ul className="mt-6 space-y-2 text-sm font-medium text-slate-700">
                    {c.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
                <ServiceLeadForm slug={svc.slug} label={svc.en.short} heading={c.formHeading} sub={c.formSub} waIntro={c.waIntro} lang={lang} />
              </div>
            </Section>

            <Section labelledBy="challan-list-title">
              <div className="max-w-3xl space-y-8">
                <SectionHead
                  id="challan-list-title"
                  title="Commercial Vehicle Challan List 2026 (MV Act + Jan Vishwas Changes)"
                  sub="Key penalty amounts for trucks, buses, taxis and tankers, including the Jan Vishwas Act 2026 civil-penalty updates and April 2026 NH toll rules."
                />
                <div className="space-y-6 text-base leading-relaxed text-slate-700">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18202E]">
                      Overloading Fine: ₹20,000 + ₹2,000 per Extra Tonne
                    </h3>
                    <p className="mt-2">
                      Under Section 194(1), overloading carries a base fine of ₹20,000 plus ₹2,000 for every excess tonne, along with unloading charges for the extra goods. Since 15 April 2026, National Highway FASTag plazas also charge 2× the base toll for 10–40% overload and 4× above 40%.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18202E]">
                      No Permit or Permit-Condition Challan (Section 192A)
                    </h3>
                    <p className="mt-2">
                      Running a commercial vehicle without a valid permit or breaking a route, area or purpose condition on the permit attracts ₹10,000 for a first offence and ₹20,000 for a repeat offence under Section 192A.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18202E]">
                      No Insurance Penalty After Jan Vishwas Act 2026
                    </h3>
                    <p className="mt-2">
                      Under the amended Section 196, driving without valid insurance carries a penalty equal to the higher of 3× the annual base insurance premium or ₹5,000 on a first offence, and the higher of 5× the base premium or ₹10,000 on a repeat offence.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18202E]">
                      Extra Passengers in Bus or Taxi (Section 194A)
                    </h3>
                    <p className="mt-2">
                      Carrying passengers beyond the permitted seating capacity attracts ₹200 per extra passenger under Section 194A, and authorities can detain the vehicle until the excess passengers alight.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18202E]">
                      Offences That Now Get a Warning First (177, 177A, 194F)
                    </h3>
                    <p className="mt-2">
                      Under the Jan Vishwas Act 2026 changes, first-time offences under Section 177 (general rules), Section 177A (road regulations like lane/parking) and Section 194F (pressure horn / silence zone) carry a written warning with ₹0 fine, with monetary penalties applying on repeat offences.
                    </p>
                  </div>
                </div>
              </div>
            </Section>

            <Section tone="grey" labelledBy="block-rto-title">
              <div className="max-w-3xl">
                <SectionHead
                  id="block-rto-title"
                  title="Can Challans Block Fitness, Permit or RC Transfer?"
                  sub="Yes. Most RTOs hold back fitness certificate renewals, RC transfers, permit renewals and NOCs until pending e-challans are cleared on echallan.parivahan.gov.in."
                />
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  Before booking your{" "}
                  <Link href="/rto-services/fitness-certificate" className={textLink}>
                    fitness certificate
                  </Link>{" "}
                  or{" "}
                  <Link href="/rto-services/rc-transfer" className={textLink}>
                    RC transfer
                  </Link>{" "}
                  slot, check and settle pending challans and verify that your{" "}
                  <Link href="/tools/ais-140-checker" className={textLink}>
                    AIS-140 VLTD
                  </Link>{" "}
                  is active on Vahan.
                </p>
              </div>
            </Section>
          </>
        )}

        <Section labelledBy="what-title">
          <SectionHead id="what-title" title={c.whatTitle} />
          <div className="mt-8">
            <TickList items={c.what} />
          </div>
          {c.note && (
            <div className="mt-8 max-w-3xl">
              <Callout title={hi ? "साफ़ बात" : "To be clear"}>{c.note}</Callout>
            </div>
          )}
        </Section>

        <Section tone="grey" labelledBy="steps-title">
          <SectionHead id="steps-title" title={c.stepsTitle} />
          <Steps steps={c.steps} />
        </Section>

        <Section labelledBy="docs-title">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <SectionHead id="docs-title" title={c.docsTitle} />
            <TickList cols={1} items={c.docs} />
          </div>
        </Section>

        <FaqSection faqs={c.faqs} title={isEnChallanHelp ? "Challan FAQs for Truck and Bus Owners" : hi ? "सवाल-जवाब" : "Questions people ask us"} track={`service_${svc.slug}_faq`} showContact={!hi} />

        <Section labelledBy="related-title">
          <h2 id="related-title" className="font-display text-2xl font-semibold text-[#18202E]">
            {hi ? "और काम जिनमें हम मदद करते हैं" : "More we help with"}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`${prefix}/services/${o.slug}`} className={textLink}>
                  {o[lang].short}
                </Link>
              </li>
            ))}
            {svc.related.map((r) => (
              <li key={r.href}>
                <Link href={(hi && r.hrefHi) || r.href} className={textLink}>
                  {hi ? r.hi : r.en}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            {hi ? (
              <Link href={`/services/${svc.slug}`} lang="en" className={textLink}>
                Read in English
              </Link>
            ) : (
              <Link href={`/hi/services/${svc.slug}`} lang="hi" className={textLink}>
                हिंदी में पढ़ें
              </Link>
            )}
          </p>
        </Section>

        <FinalCta
          title={c.finalTitle}
          sub={c.finalSub}
          primary={<WhatsAppButton message={c.waIntro} label={hi ? "WhatsApp करें" : "WhatsApp us"} track={`service_${svc.slug}_final_whatsapp`} />}
        />
      </div>
    </KitPage>
  );
}
