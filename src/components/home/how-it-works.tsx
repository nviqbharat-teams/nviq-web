// Home section 5, "How it works": three stops on one rail (desktop horizontal, phone
// vertical), each with how long it takes. What the plan includes is not repeated here;
// that is the section above. Times are the ones already quoted elsewhere on the site.
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/contact";
import SectionHead, { CTA_CLASS } from "@/components/home/section-head";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

export default function HowItWorks({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang].steps;
  const wa = whatsappHref(
    lang === "hi" ? "नमस्ते NViQ, मुझे AIS 140 VLTD लगवाना है। मेरा गाड़ी नंबर है: " : "Hi NViQ, I want AIS 140 VLTD fitted. My vehicle number is: "
  );
  return (
    <section className="bg-[var(--hm-ink)] py-16 text-white sm:py-24" aria-labelledby="steps-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead id="steps-title" dark eyebrow={t.eyebrow} title={t.title} />
          <a href={wa} target="_blank" rel="noopener noreferrer" data-track="home_steps_whatsapp" className={`${CTA_CLASS} self-start lg:self-end`}>
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.cta}
          </a>
        </div>

        <ol className="relative mt-12 grid gap-0 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {/* the rail */}
          <span aria-hidden="true" className="absolute bottom-6 left-[15px] top-2 w-px bg-white/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[15px] lg:h-px lg:w-auto" />

          {t.items.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[32px_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0">
              <span
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-bold ring-4 ring-[var(--hm-ink)] ${
                  i === t.items.length - 1 ? "bg-[var(--hm-gold)] text-[var(--hm-ink)]" : "bg-white text-[var(--hm-ink)]"
                }`}
              >
                {i + 1}
              </span>
              <div className="lg:mt-7">
                <span className="font-display text-[15px] font-semibold uppercase tracking-wider text-[var(--hm-gold)]">{s.when}</span>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug sm:text-[22px]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
