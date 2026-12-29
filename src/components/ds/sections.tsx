// Section wrapper, ServiceCard, Steps, TrustStrip, FAQ, RelatedLinks.
// Server components. Icons: Lucide only. One idea per section, plain language.
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  sub,
  tone = "white",
  children,
}: {
  id?: string;
  title?: string;
  sub?: string;
  tone?: "white" | "surface" | "navy";
  children: React.ReactNode;
}) {
  const navy = tone === "navy";
  return (
    <section
      id={id}
      aria-labelledby={id && title ? `${id}-title` : undefined}
      className={cn("py-12 md:py-16", tone === "surface" && "bg-surface", navy && "bg-navy-900 text-white")}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="mb-8 max-w-2xl">
            <h2 id={id ? `${id}-title` : undefined} className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
            {sub && <p className={cn("mt-2 text-lg", navy ? "text-white/80" : "text-ink-muted")}>{sub}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function ServiceCard({
  icon: Icon,
  title,
  text,
  href,
  cta = "See details",
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
  cta?: string;
}) {
  const body = (
    <>
      <span className="flex size-12 items-center justify-center rounded-[var(--radius-control)] bg-brand-50 text-brand-600">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-xl font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-ink-muted">{text}</p>
      {href && (
        <span className="mt-4 inline-flex items-center gap-1 font-semibold text-brand-600">
          {cta} <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </>
  );
  const cls = "flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card";
  return href ? (
    <Link href={href} className={cn(cls, "transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600")}>{body}</Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function CardGrid({ children, cols = 3 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 md:gap-6", cols === 3 && "lg:grid-cols-3", cols === 4 && "lg:grid-cols-4")}>{children}</div>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string; icon?: LucideIcon }[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card">
          <span className="flex size-10 items-center justify-center rounded-full bg-navy-900 text-lg font-bold text-white" aria-hidden="true">{i + 1}</span>
          <h3 className="mt-4 text-xl font-semibold text-navy-900">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </h3>
          <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
          {s.icon && <s.icon className="absolute right-6 top-6 size-6 text-brand-600" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

/** A row of short facts we can prove. Never put counts, ratings or partner names here without a source. */
export function TrustStrip({ items, tone = "light" }: { items: { icon: LucideIcon; label: string; sub?: string }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", dark ? "text-white" : "text-navy-900")}>
      {items.map(({ icon: Icon, label, sub }) => (
        <li key={label} className="flex items-start gap-3">
          <Icon className={cn("mt-0.5 size-6 flex-none", dark ? "text-amber-accent" : "text-brand-600")} aria-hidden="true" />
          <span>
            <span className="block font-semibold">{label}</span>
            {sub && <span className={cn("block text-sm", dark ? "text-white/80" : "text-ink-muted")}>{sub}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ faqs, title = "Questions people ask", id = "faq" }: { faqs: { q: string; a: string }[]; title?: string; id?: string }) {
  return (
    <Section id={id} title={title} tone="surface">
      <div className="max-w-3xl divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-navy-900 focus-visible:outline-2 focus-visible:outline-brand-600 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="text-2xl leading-none text-brand-600 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true">+</span>
            </summary>
            <p className="pb-5 leading-relaxed text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** Plain crawlable links to related pages. Keep the list short and relevant. */
export function RelatedLinks({ title = "Related", links }: { title?: string; links: { href: string; label: string; note?: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-2xl font-bold text-navy-900">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="flex min-h-12 items-center justify-between gap-3 rounded-[var(--radius-control)] border border-line bg-white px-4 py-3 font-semibold text-navy-900 hover:border-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              <span>
                {l.label}
                {l.note && <span className="block text-sm font-normal text-ink-muted">{l.note}</span>}
              </span>
              <ArrowRight className="size-4 flex-none text-brand-600" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
