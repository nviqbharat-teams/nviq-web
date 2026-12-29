// Home section 4: the all-inclusive yearly plan in four scannable cards (it replaced a
// 16-line quotation). The fourth card is the home page's only app section, so the
// Google Play badge lives here (and in the footer), not in the sticky bar.
import { Cpu, Smartphone, CardSim, Wrench, MessageCircle, type LucideIcon } from "lucide-react";
import GooglePlayBadge from "@/components/app/google-play-badge";
import SectionHead, { CTA_CLASS } from "@/components/home/section-head";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

const ICONS: LucideIcon[] = [Cpu, CardSim, Wrench, Smartphone];

export default function PlanPillars({ lang = "en", waHref }: { lang?: Lang; waHref: string }) {
  const t = HOME_COPY[lang].plan;
  return (
    <section id="plan" className="scroll-mt-20 bg-[var(--hm-surface)] py-16 sm:py-24" aria-labelledby="plan-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead id="plan-title" eyebrow={t.eyebrow} title={t.title} sub={t.sub} />

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {t.pillars.map((p, i) => {
            const Icon = ICONS[i];
            const isApp = i === ICONS.length - 1;
            return (
              <li key={p.title} className="flex flex-col border border-[var(--hm-line)] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--hm-tint)] text-[var(--hm-action)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-400">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-[var(--hm-ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
                {isApp && (
                  <div className="mt-auto pt-5">
                    <GooglePlayBadge placement="home_plan" hindi={lang === "hi"} size="sm" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-slate-600">{t.renew}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" data-track="home_plan_whatsapp" className={CTA_CLASS}>
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
