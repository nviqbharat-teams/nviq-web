// Home section 7: the six objections that stop people from booking. The same six
// questions are marked up as FAQPage in the home schema (home-schema.ts).
import { ContactLine } from "@/components/contact-line";
import SectionHead from "@/components/home/section-head";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

const link =
  "font-semibold text-[var(--hm-action)] underline decoration-[var(--hm-action)]/30 underline-offset-4 hover:decoration-[var(--hm-action)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-action)]";

export default function HomeFaq({ lang = "en", faqs, waHref }: { lang?: Lang; faqs: { q: string; a: string }[]; waHref: string }) {
  const t = HOME_COPY[lang].faq;
  return (
    <section id="faq" className="scroll-mt-20 bg-[var(--hm-surface)] py-16 sm:py-24" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8">
        <div>
          <SectionHead id="faq-title" eyebrow={t.eyebrow} title={t.title} />
          <p className="mt-4 leading-relaxed text-slate-600">
            {t.still}{" "}
            <a href={waHref} target="_blank" rel="noopener noreferrer" data-track="home_faq_whatsapp" className={link}>
              {t.wa}
            </a>
            {t.hours}
          </p>
          <ContactLine lang={lang} className="mt-4 text-slate-600" />
        </div>
        <div className="border-t border-[var(--hm-line)]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-[var(--hm-line)]">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-semibold text-[var(--hm-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hm-action)] [&::-webkit-details-marker]:hidden">
                <span className="text-[17px] leading-snug">{f.q}</span>
                <span className="mt-0.5 font-display text-2xl leading-none text-[var(--hm-action)] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-slate-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
