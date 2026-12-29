// Home section 2, straight under the hero: the numbers and the government portals
// we are live on, in one dark band. Same facts as the old "Why NViQ" block.
import { ShieldCheck } from "lucide-react";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

export default function TrustBar({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang].trust;
  return (
    <section className="bg-[var(--hm-ink)] text-white" aria-label={t.label}>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14 lg:px-8 lg:py-10">
        <dl className="flex gap-10">
          {t.stats.map(([n, label]) => (
            <div key={label}>
              <dt className="font-display text-3xl font-bold text-[var(--hm-gold)] sm:text-4xl">{n}</dt>
              <dd className="mt-1 text-sm text-slate-300">{label}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:border-l lg:border-white/10 lg:pl-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--hm-gold)]">{t.portalsLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.portals.map((p) => (
              <li key={p} className="rounded-full px-3 py-1 text-sm font-semibold text-white ring-1 ring-inset ring-white/20">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            {t.approved}
          </p>
        </div>
      </div>
    </section>
  );
}
