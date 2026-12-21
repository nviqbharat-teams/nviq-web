// Layout of every guide. Commercial vehicles in India carry yellow plates with black text;
// the hero takes that colour and everything below it stays quiet. VLTD guides open with the
// answer and the lead form; a guide with a `topic` (e-challan) opens with its own tool and
// has the form at the end. One form per page.
import Image from "next/image";
import Link from "next/link";
import { Anek_Devanagari } from "next/font/google";
import { Check, ChevronDown, MessageCircle, Phone } from "lucide-react";
import QuickLeadForm from "@/components/quick-lead-form";
import { ContactLine } from "@/components/contact-line";
import { ChallanDeadline } from "@/components/guides/challan-deadline";
import { FitnessPlanner } from "@/components/guides/fitness-planner";
import { KitPage, wrap, textLink, type Crumb } from "@/components/landing/kit";
import { SALES_PHONE_DISPLAY, SALES_TEL_HREF, whatsappHref } from "@/lib/contact";
import type { Guide, GuideSection } from "@/data/guides";

// Same variable as the Latin display face, so `font-display` picks it up on Hindi pages.
const displayHi = Anek_Devanagari({ subsets: ["devanagari", "latin"], axes: ["wdth"], variable: "--font-display-face", preload: false });

const T = {
  en: { toc: "On this page", faq: "Questions people ask", call: "Call", whatsapp: "WhatsApp us", checked: "Checked on", help: "Want us to check your vehicle?", panic: "Panic buttons by seats" },
  hi: { toc: "इस पेज पर", faq: "लोग ये भी पूछते हैं", call: "कॉल करें", whatsapp: "WhatsApp करें", checked: "जांच की तारीख:", help: "गाड़ी के चालान हमसे चेक कराएं?", panic: "सीटों के हिसाब से पैनिक बटन" },
} as const;

const ring = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";
const h2 = "font-display text-[28px] font-bold leading-[1.2] text-balance sm:text-4xl sm:leading-[1.15]";

function Table({ head, rows, label }: { head: string[]; rows: string[][]; label: string }) {
  const three = head.length > 2;
  return (
    // Phones: each row becomes a block, so nothing scrolls sideways.
    <table aria-label={label} className="mt-7 block w-full text-left sm:table sm:border-separate sm:border-spacing-0">
      <thead className="hidden sm:table-header-group">
        <tr>
          {head.map((h, i) => (
            <th key={i} scope="col" className="bg-[#18202E] px-4 py-3 text-sm font-semibold text-white first:rounded-l-[10px] last:rounded-r-[10px]">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {rows.map((r) => (
          <tr key={r[0]} className="block border-b border-[#DDE2EA] py-4 sm:table-row sm:py-0">
            {r.map((c, i) =>
              i === 0 ? (
                <th key={i} scope="row" className={`block font-semibold text-[#18202E] sm:table-cell sm:border-b sm:border-[#DDE2EA] sm:px-4 sm:py-4 sm:align-top ${three ? "sm:w-[36%]" : "sm:w-[30%]"}`}>
                  {c}
                </th>
              ) : (
                <td key={i} className="mt-1 block leading-relaxed text-slate-700 sm:table-cell sm:border-b sm:border-[#DDE2EA] sm:px-4 sm:py-4 sm:align-top">
                  {three && i === 1 && <span className="sm:hidden">{head[i]} </span>}
                  {c}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Body({ s }: { s: GuideSection }) {
  return (
    <>
      {s.paras?.map((p) => (
        <p key={p} className="mt-4 max-w-[68ch] text-[17px] leading-[1.75] text-slate-700">
          {p}
        </p>
      ))}
      {s.list && (
        <ul className="mt-5 max-w-[68ch] list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-slate-700 marker:text-[#18202E]">
          {s.list.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
      {s.table && <Table {...s.table} label={s.h2} />}
      {s.steps &&
        // Quoted portal messages are separate items, not a sequence.
        (s.unordered || s.steps.every((st) => /^["“]/.test(st.title)) ? (
          <dl className="mt-7 space-y-6">
            {s.steps.map((st) => (
              <div key={st.title} className="sm:grid sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-8">
                <dt className="font-semibold leading-snug">{st.title}</dt>
                <dd className="mt-1 leading-relaxed text-slate-700 sm:mt-0">{st.text}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ol className="mt-7">
            {s.steps.map((st, i) => (
              <li key={st.title} className="group relative flex gap-5 pb-8 last:pb-0">
                <span className="absolute bottom-0 left-[19px] top-10 w-[2px] bg-[#18202E]/15 group-last:hidden" aria-hidden="true" />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-2 border-[#18202E] bg-[#FFC61A] font-display text-lg font-bold" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="min-w-0 pt-1.5">
                  <h3 className="text-lg font-semibold leading-snug">{st.title.replace(/^\d+\.\s+/, "")}</h3>
                  <p className="mt-1.5 max-w-[62ch] leading-relaxed text-slate-700 [overflow-wrap:anywhere]">{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        ))}
      {s.images?.map((img) => (
        <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} className="mt-6 h-auto w-full rounded-[12px] border border-[#DDE2EA]" />
      ))}
    </>
  );
}

export interface GuideArticleProps {
  guide: Guide;
  crumbs: Crumb[];
  related: { href: string; title: string }[];
  sources: { name: string; url: string }[];
  twin: { href: string; label: string } | null;
  labels: { related: string; sources: string; sourcesNote: string; tools: string; ctaTitle: string; ctaSub: string };
  /** "check" when readers already have a device that is not working. */
  intent: "price" | "check";
  waMessage: string;
  jsonLd: object;
}

export function GuideArticle({ guide, crumbs, related, sources, twin, labels, waMessage, jsonLd, intent }: GuideArticleProps) {
  const { lang, topic } = guide;
  const t = T[lang];
  const toc = [...guide.sections.map((s, i) => ({ id: `part-${i + 1}`, name: s.h2 })), { id: "faq", name: t.faq }];
  const checked = new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(guide.reviewed));
  const buttons = (
    <div className="mt-7 flex flex-wrap gap-3">
      <a href={whatsappHref(waMessage)} target="_blank" rel="noopener noreferrer" data-track={`guide_${guide.slug}_hero_whatsapp`} className={`flex h-12 items-center gap-2 rounded-[10px] bg-[#0F8A4B] px-5 font-semibold text-white hover:bg-[#0B7440] ${ring}`}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        {t.whatsapp}
      </a>
      <a href={SALES_TEL_HREF} data-track={`guide_${guide.slug}_hero_call`} aria-label={`${t.call} ${SALES_PHONE_DISPLAY}`} className={`flex h-12 items-center gap-2 rounded-[10px] border-2 border-[#18202E] px-5 font-semibold bg-white hover:bg-[#F2F4F7] ${ring}`}>
        <Phone className="h-5 w-5" aria-hidden="true" />
        {SALES_PHONE_DISPLAY}
      </a>
    </div>
  );
  const form = (
    <div id="quick-lead" className={`scroll-mt-24 self-start overflow-hidden rounded-[18px] bg-white ${topic ? "" : "border-[3px] border-[#18202E]"}`}>
      <QuickLeadForm variant="kit" lang={lang} topic={guide.leadTopic} source={`guide_${lang}_${guide.slug}`} productOfInterest={topic ? "general" : undefined} intent={intent} heading={topic ? t.help : undefined} />
    </div>
  );
  const tocLinks = (
    <ul className="space-y-0.5">
      {toc.map((x) => (
        <li key={x.id}>
          <a href={`#${x.id}`} className={`block rounded-[8px] px-3 py-1.5 text-sm leading-snug text-slate-700 hover:bg-[#FFF3CC] hover:text-[#18202E] ${ring}`}>
            {x.name}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div lang={lang} className={lang === "hi" ? displayHi.variable : undefined} style={lang === "hi" ? { fontStretch: "85%" } : undefined}>
        <header className="bg-[#FFC61A] pt-16 text-[#18202E]">
          <div className={`${wrap} pb-12 pt-6 sm:pb-16`}>
            <nav aria-label="Breadcrumb" className="text-sm">
              <ol className="flex flex-wrap gap-x-2">
                {crumbs.slice(0, -1).map((c) => (
                  <li key={c.name} className="after:ml-2 after:content-['/'] last:after:hidden">
                    <Link href={c.href ?? "/"} className={`underline-offset-4 hover:underline ${ring}`}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className={`max-w-[22ch] font-display text-[38px] font-bold text-balance sm:text-6xl lg:text-7xl ${lang === "hi" ? "mt-9 leading-[1.2] sm:leading-[1.15] lg:leading-[1.12]" : "mt-6 leading-[1.02] sm:leading-none lg:leading-[0.98]"}`}>
              {guide.title}
            </h1>
            <div className="mt-8 sm:mt-10">
              {topic ? (
                <ChallanDeadline lang={lang} />
              ) : (
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
                  <div>
                    <p className="max-w-[60ch] text-lg font-medium leading-[1.65]">{guide.answer}</p>
                    <ul className="mt-5 space-y-2 font-semibold">
                      {guide.points.map((x) => (
                        <li key={x} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                    {buttons}
                    <ContactLine lang={lang} className="mt-5 max-w-[56ch] text-sm" />
                  </div>
                  {form}
                </div>
              )}
            </div>
          </div>
        </header>

        <div className={`${wrap} py-12 sm:py-16 lg:grid lg:grid-cols-[15rem_minmax(0,46rem)] lg:gap-16 xl:grid-cols-[17rem_minmax(0,48rem)] xl:gap-24`}>
          <aside>
            <details className="group mb-10 rounded-[12px] border-2 border-[#18202E] lg:hidden">
              <summary className={`flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${ring}`}>
                {t.toc}
                <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <nav aria-label={t.toc} className="px-1 pb-3">
                {tocLinks}
              </nav>
            </details>
            <nav aria-label={t.toc} className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block">
              <p className="mb-2 px-3 font-display text-lg font-bold">{t.toc}</p>
              {tocLinks}
            </nav>
          </aside>

          <article className="min-w-0 text-[#18202E]">
            {topic && <p className="text-lg font-medium leading-[1.7] sm:text-xl sm:leading-[1.65]">{guide.answer}</p>}
            {topic && buttons}
            <p className={`text-sm text-slate-600 ${topic ? "mt-6" : ""}`}>
              {t.checked} <time dateTime={guide.reviewed}>{checked}</time>.{" "}
              {twin && (
                <Link href={twin.href} hrefLang={lang === "en" ? "hi" : "en"} className={textLink}>
                  {twin.label}
                </Link>
              )}
            </p>

            {guide.slug === "fitness-certificate-renewal-ats-2026" && <FitnessPlanner lang={lang} />}

            {guide.sections.map((s, i) => (
              <section key={s.h2} id={`part-${i + 1}`} className={`scroll-mt-24 ${i === 0 && !topic ? "mt-8" : "mt-16 sm:mt-20"}`}>
                <h2 className={h2}>{s.h2}</h2>
                <Body s={s} />
              </section>
            ))}
            {lang === "en" && guide.slug === "rajasthan-vltd-rules" && (
              <p className="mt-8 max-w-[65ch] rounded-[12px] bg-[#F2F4F7] p-5 leading-relaxed text-slate-800">
                Got stopped at a Rajasthan check-post for overloading or a permit issue? Work out the amount before you pay with our free{" "}
                <Link href="/tools/challan-fine-estimator" className={textLink}>
                  truck &amp; bus challan fine calculator
                </Link>
                . It shows the MV Act figure for first-time and repeat offences.
              </p>
            )}
            {lang === "en" && guide.slug === "vltd-not-showing-in-vahan" && (
              <p className="mt-8 max-w-[65ch] rounded-[12px] bg-[#F2F4F7] p-5 leading-relaxed text-slate-800">
                While your VLTD tagging is pending, clear any old challans too. RTOs usually won&apos;t renew fitness with challans pending. Check what each one should cost with the{" "}
                <Link href="/tools/challan-fine-estimator" className={textLink}>
                  commercial vehicle challan fine estimator
                </Link>
                .
              </p>
            )}
            <ul className="mt-8 space-y-3">
              {(topic ? [topic.link] : [{ href: "/tools/ais-140-checker", label: labels.tools }, { href: "/tools/panic-button-calculator", label: t.panic }]).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={textLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <section id="faq" className="mt-16 scroll-mt-24 sm:mt-20">
              <h2 className={h2}>{t.faq}</h2>
              <div className="mt-6 space-y-2.5">
                {guide.faqs.map((f) => (
                  <details key={f.q} className="group rounded-[12px] bg-[#F2F4F7] open:bg-[#FFF3CC]">
                    <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 rounded-[12px] px-5 py-4 text-[17px] font-semibold leading-snug [&::-webkit-details-marker]:hidden ${ring}`}>
                      {f.q}
                      <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <p className="max-w-[68ch] px-5 pb-5 leading-relaxed text-slate-800">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {related.length > 0 && (
              <section className="mt-16 sm:mt-20">
                <h2 className="font-display text-2xl font-bold">{labels.related}</h2>
                <ul className="mt-4 space-y-3">
                  {related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className={textLink}>
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section className="mt-12">
              <h2 className="font-display text-2xl font-bold">{labels.sources}</h2>
              <p className="mt-2 text-sm text-slate-600">{labels.sourcesNote}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank" className={textLink}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>

        <section aria-labelledby="help-title" className="bg-[#18202E] py-14 text-white sm:py-20">
          <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16`}>
            <div>
              <h2 id="help-title" className="max-w-[18ch] font-display text-4xl font-bold leading-[1.15] text-balance sm:text-5xl sm:leading-[1.1]">
                {topic?.ctaTitle ?? labels.ctaTitle}
              </h2>
              <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-slate-200">{topic?.ctaSub ?? labels.ctaSub}</p>
              {topic && <ContactLine lang={lang} className="mt-6 max-w-[52ch] text-sm text-slate-300" />}
            </div>
            {topic ? (
              form
            ) : (
              <a href={whatsappHref(waMessage)} target="_blank" rel="noopener noreferrer" data-track={`guide_${guide.slug}_whatsapp`} className={`flex h-14 items-center justify-center gap-2 rounded-[10px] bg-[#0F8A4B] px-8 text-lg font-bold text-white hover:bg-[#0B7440] lg:justify-self-end ${ring}`}>
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t.whatsapp}
              </a>
            )}
          </div>
        </section>
      </div>
    </KitPage>
  );
}
