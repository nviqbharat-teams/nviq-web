import { BASE_URL } from "@/components/landing/landing-shared";
import { ORGANIZATION_LD } from "@/lib/contact";
import { GuideArticle } from "@/components/guides/guide-article";
import { GUIDE_AUTHOR, GUIDE_SOURCES, getGuide, hasHindiGuide, type Guide } from "@/data/guides";

// Readers of these guides already have a device that is not working: offer a check, not a price.
const CHECK_GUIDES = new Set(["vltd-status-check", "vltd-not-showing-in-vahan", "vltd-vahan-errors", "vltd-vahan-tagging", "vltd-device-offline"]);

const T = {
  en: {
    home: "Home",
    hub: "VLTD Guides",
    hubHref: "/guides",
    sources: "Official sources",
    sourcesNote: "Rules and steps can differ by state. Confirm with your RTO when in doubt.",
    related: "Related guides",
    tools: "Check your vehicle with the free AIS 140 checker",
    other: "यह गाइड हिंदी में पढ़ें",
    otherHref: (slug: string) => `/hi/guides/${slug}`,
    ctaTitle: "Stuck at fitness over the VLTD?",
    ctaSub: "Send your vehicle number. We check what is missing on Vahan and tell you what to do.",
  },
  hi: {
    home: "होम",
    hub: "VLTD गाइड",
    hubHref: "/guides",
    sources: "आधिकारिक स्रोत",
    sourcesNote: "नियम और तरीका राज्य के हिसाब से अलग हो सकते हैं। शक हो तो अपने RTO से पुष्टि करें।",
    related: "और गाइड",
    tools: "मुफ्त AIS 140 चेकर से अपनी गाड़ी जांचें",
    other: "Read this guide in English",
    otherHref: (slug: string) => `/guides/${slug}`,
    ctaTitle: "VLTD की वजह से फिटनेस रुकी है?",
    ctaSub: "अपना गाड़ी नंबर भेजें। हम Vahan पर देखकर बताते हैं कि क्या बाकी है।",
  },
} as const;

export function guidePath(g: Pick<Guide, "slug" | "lang">) {
  return `${g.lang === "hi" ? "/hi" : ""}/guides/${g.slug}`;
}

export default function GuideView({ guide }: { guide: Guide }) {
  const t = T[guide.lang];
  const path = guidePath(guide);
  const url = `${BASE_URL}${path}`;
  // A Hindi-only guide (no English page with the same slug) must not link to an English twin: that URL is a 404.
  const twin = guide.lang === "en" ? hasHindiGuide(guide.slug) : Boolean(getGuide(guide.slug, "en"));
  const related = guide.related.map((s) => getGuide(s, guide.lang)).filter((g): g is Guide => Boolean(g));
  const crumbs = [{ name: t.home, href: guide.lang === "hi" ? "/hi" : "/" }, { name: t.hub, href: t.hubHref }, { name: guide.title }];
  const sources = guide.topic ? (guide.sources ?? []) : [...(guide.sources ?? []), ...GUIDE_SOURCES];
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
        dateModified: guide.reviewed,
        author: GUIDE_AUTHOR ? { "@type": "Person", name: GUIDE_AUTHOR.name, jobTitle: GUIDE_AUTHOR.role } : { "@id": `${BASE_URL}/#organization` },
        publisher: ORGANIZATION_LD,
        about: guide.topic?.about ?? ["AIS 140", "Vehicle Location Tracking Device", "Vahan"],
        citation: sources.map((s) => s.url),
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

  return (
    <GuideArticle
      guide={guide}
      crumbs={crumbs}
      related={related.map((r) => ({ href: guidePath(r), title: r.title }))}
      sources={sources}
      twin={twin ? { href: t.otherHref(guide.slug), label: t.other } : null}
      labels={t}
      waMessage={waMessage}
      jsonLd={jsonLd}
      intent={guide.topic || CHECK_GUIDES.has(guide.slug) ? "check" : "price"}
    />
  );
}
