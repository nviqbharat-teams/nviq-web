import Link from "next/link";
import QuickLeadForm from "@/components/quick-lead-form";
import { BASE_URL } from "@/components/landing/landing-shared";
import { KitPage, PageHero, Section, SectionHead, Steps, Callout, FaqSection, FinalCta, textLink } from "@/components/landing/kit";
import { GUIDE_SOURCES, getGuide, hasHindiGuide, type Guide } from "@/data/guides";

const T = {
  en: {
    home: "Home",
    hub: "VLTD Guides",
    hubHref: "/guides",
    answer: "Short answer",
    reviewed: "Last checked",
    sources: "Official sources",
    sourcesNote: "Rules and steps can differ by state. Confirm with your RTO when in doubt.",
    related: "Related guides",
    tools: "Check your vehicle with the free AIS 140 checker",
    other: "यह गाइड हिंदी में पढ़ें",
    otherHref: (slug: string) => `/hi/guides/${slug}`,
    faqTitle: "Questions people ask",
    ctaTitle: "Stuck at fitness? We fix the VLTD today.",
    ctaSub: "Approved AIS 140 device fitted at your location, certificate on Vahan in about 1 hour.",
  },
  hi: {
    home: "होम",
    hub: "VLTD गाइड",
    hubHref: "/guides",
    answer: "सीधा जवाब",
    reviewed: "आखिरी बार जांचा",
    sources: "आधिकारिक स्रोत",
    sourcesNote: "नियम और तरीका राज्य के हिसाब से अलग हो सकते हैं। शक हो तो अपने RTO से पुष्टि करें।",
    related: "और गाइड",
    tools: "मुफ्त AIS 140 चेकर से अपनी गाड़ी जांचें",
    other: "Read this guide in English",
    otherHref: (slug: string) => `/guides/${slug}`,
    faqTitle: "लोग ये भी पूछते हैं",
    ctaTitle: "फिटनेस रुकी है? VLTD आज ही ठीक करवाएं।",
    ctaSub: "आपकी जगह पर अप्रूव्ड AIS 140 डिवाइस, लगभग 1 घंटे में Vahan पर सर्टिफिकेट।",
  },
} as const;

export function guidePath(g: Pick<Guide, "slug" | "lang">) {
  return `${g.lang === "hi" ? "/hi" : ""}/guides/${g.slug}`;
}

export default function GuideView({ guide }: { guide: Guide }) {
  const t = T[guide.lang];
  const path = guidePath(guide);
  const url = `${BASE_URL}${path}`;
  const twin = guide.lang === "en" ? hasHindiGuide(guide.slug) : true;
  const related = guide.related.map((s) => getGuide(s, guide.lang)).filter((g): g is Guide => Boolean(g));
  const crumbs = [{ name: t.home, href: guide.lang === "hi" ? "/hi" : "/" }, { name: t.hub, href: t.hubHref }, { name: guide.title }];
  const waMessage =
    guide.lang === "hi"
      ? `नमस्ते NViQ, मुझे मदद चाहिए: ${guide.leadTopic}। मेरा गाड़ी नंबर: `
      : `Hi NViQ, I need help with: ${guide.leadTopic}. My vehicle number: `;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        inLanguage: guide.lang === "hi" ? "hi-IN" : "en-IN",
        url,
        mainEntityOfPage: url,
        datePublished: guide.reviewed,
        dateModified: guide.reviewed,
        author: { "@id": `${BASE_URL}/#organization` },
        publisher: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
          alternateName: "NViQ",
          url: BASE_URL,
          logo: `${BASE_URL}/logo.jpeg`,
        },
        about: ["AIS 140", "Vehicle Location Tracking Device", "Vahan"],
        citation: [...(guide.sources ?? []), ...GUIDE_SOURCES].map((s) => s.url),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${BASE_URL}${c.href ?? path}` })),
      },
    ],
  };

  const body = (
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={crumbs} eyebrow={guide.eyebrow} title={guide.title} intro={guide.answer} points={guide.points}>
        <QuickLeadForm variant="kit" lang={guide.lang} topic={guide.leadTopic} source={`guide_${guide.lang}_${guide.slug}`} />
      </PageHero>

      <Section>
        <div className="max-w-3xl">
          <Callout title={t.answer} tone="green">
            <p>{guide.answer}</p>
          </Callout>
          <p className="mt-4 text-sm text-slate-500">
            {t.reviewed}: <time dateTime={guide.reviewed}>{guide.reviewed}</time>
            {twin && (
              <>
                {" · "}
                <Link href={t.otherHref(guide.slug)} hrefLang={guide.lang === "en" ? "hi" : "en"} className={textLink}>
                  {t.other}
                </Link>
              </>
            )}
          </p>

          {guide.sections.map((s) => (
            <section key={s.h2} className="mt-14">
              <SectionHead title={s.h2} />
              {s.paras?.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-700">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {s.steps && (
                <div className="mt-6">
                  <Steps steps={s.steps} />
                </div>
              )}
            </section>
          ))}

          <p className="mt-12">
            <Link href="/tools/ais-140-checker" className={textLink}>
              {t.tools} →
            </Link>
          </p>
        </div>
      </Section>

      <FaqSection faqs={guide.faqs} title={t.faqTitle} track={`guide_${guide.slug}_faq_call`} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-semibold">{t.related}</h2>
              <ul className="mt-4 divide-y divide-[#D9DEE6] border-y border-[#D9DEE6]">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={guidePath(r)} className="block py-4 font-semibold text-[#1D5BD8] hover:underline">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="font-display text-2xl font-semibold">{t.sources}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.sourcesNote}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[...(guide.sources ?? []), ...GUIDE_SOURCES].map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" target="_blank" className={textLink}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FinalCta title={t.ctaTitle} sub={t.ctaSub} whatsappMessage={waMessage} track={`guide_${guide.slug}`} />
    </KitPage>
  );

  return guide.lang === "hi" ? <div lang="hi">{body}</div> : body;
}
