import Link from "next/link";
import { SitePage } from "@/components/theme";
import { getAllStates, hasMiningIntegration } from "@/data/vltd-india";
import { BASE_URL, Breadcrumbs, FaqJsonLd, FaqList } from "@/components/landing/landing-shared";
import { ContactLine } from "@/components/contact-line";
import { GuideSections } from "@/components/guides/guide-sections";
import type { GuideSection } from "@/data/guides";
import type { ToolState } from "./vltd-tools";

/** All states, priority order (RJ first), trimmed to what the client tools need. */
export function toolStates(): ToolState[] {
  return getAllStates().map((s) => ({ slug: s.slug, name: s.name, hasMining: hasMiningIntegration(s) }));
}

export const TOOLS = [
  { href: "/tools/ais-140-checker", name: "Does my vehicle need AIS 140 VLTD?", text: "Pick vehicle, state and permit. Get a clear yes / no / depends with the reason." },
  { href: "/tools/panic-button-calculator", name: "How many panic buttons do I need?", text: "Enter your seating capacity. See the number of buttons and where they go." },
  { href: "/tools/fitness-checklist", name: "Fitness document checklist", text: "Every document and fitting your vehicle needs before the fitness inspection." },
  { href: "/tools/vltd-price", name: "VLTD price for your fleet", text: "What the price covers, and a quote for your vehicle count." },
  { href: "/tools/challan-fine-estimator", name: "Challan fine estimator", text: "Estimate 2026 MV Act fines for overloading, no permit, insurance, speeding & more." },
];

export default function ToolPage({
  path,
  name,
  h1,
  intro,
  faqs,
  lang = "en",
  twin,
  notes,
  children,
}: {
  path: string;
  name: string;
  h1: string;
  intro: string;
  faqs: { q: string; a: string }[];
  lang?: "en" | "hi";
  twin?: { href: string; label: string };
  /** Long-form explanation under the tool: how to read the result, the rules behind it. */
  notes?: GuideSection[];
  children: React.ReactNode;
}) {
  const crumbs =
    lang === "hi"
      ? [{ name: "होम", href: "/hi" }, { name: "मुफ्त टूल", href: "/tools" }, { name }]
      : [{ name: "Home", href: "/" }, { name: "Free Tools", href: "/tools" }, { name }];
  return (
    <SitePage lang={lang}>
      <FaqJsonLd faqs={faqs} breadcrumbs={crumbs.map((c) => ({ name: c.name, item: `${BASE_URL}${c.href ?? path}` }))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: h1,
            url: `${BASE_URL}${path}`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          }),
        }}
      />
      <Breadcrumbs items={crumbs} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            {lang === "hi" ? "मुफ्त टूल · बिना लॉगिन" : "Free tool · No sign-up"}
          </span>
          {twin && (
            <Link href={twin.href} hrefLang={lang === "en" ? "hi" : "en"} className="text-sm font-semibold text-[#1D5BD8] underline underline-offset-4">
              {twin.label}
            </Link>
          )}
        </div>
        <h1 className="hm-h1 hm-page-title">{h1}</h1>
        <p className="mt-3 text-gray-700">{intro}</p>
        <div id="quick-lead" className="mt-8 scroll-mt-24">
          {children}
        </div>
        {notes && notes.length > 0 && (
          <div className="mt-12 max-w-3xl [&>section:first-child]:mt-0">
            <GuideSections sections={notes} />
          </div>
        )}
        <FaqList faqs={faqs} />
        <ContactLine lang={lang} className="mt-6 text-gray-700" />
        <section className="mt-12">
          <h2 className="text-lg font-black mb-3">{lang === "hi" ? "और मुफ्त टूल" : "More free tools"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TOOLS.filter((t) => t.href !== path).map((t) => (
              <Link key={t.href} href={t.href} className="rounded-xl border border-gray-200 p-4 hover:border-blue-400">
                <div className="font-bold text-gray-900">{t.name}</div>
                <div className="mt-1 text-xs text-gray-600">{t.text}</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SitePage>
  );
}
