// Page body for /services/<slug> and /hi/services/<slug> (road tax, challans,
// insurance): hero with the 2-field form, what we do, steps, documents, FAQ, related
// links and one closing WhatsApp band. Built from the site's landing kit.
import Link from "next/link";
import ServiceLeadForm from "@/components/vehicle-help/service-lead-form";
import { KitPage, PageHero, Section, SectionHead, Steps, TickList, Callout, FaqSection, FinalCta, WhatsAppButton, textLink } from "@/components/landing/kit";
import { SALES_PHONE_E164 } from "@/lib/contact";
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

  return (
    <KitPage>
      <div lang={hi ? "hi" : undefined}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PageHero
          crumbs={[{ name: hi ? "होम" : "Home", href: prefix || "/" }, { name: hi ? "सेवाएं" : "Services", href: "/services" }, { name: c.short }]}
          eyebrow={c.eyebrow}
          title={c.h1}
          intro={c.intro}
          points={c.points}
        >
          <ServiceLeadForm slug={svc.slug} label={svc.en.short} heading={c.formHeading} sub={c.formSub} waIntro={c.waIntro} lang={lang} />
        </PageHero>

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

        <FaqSection faqs={c.faqs} title={hi ? "सवाल-जवाब" : "Questions people ask us"} track={`service_${svc.slug}_faq`} showContact={!hi} />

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
