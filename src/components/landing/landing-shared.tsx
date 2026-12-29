import Link from "next/link";
import { canActivate } from "@/lib/approvals";
import { rtoLabel } from "@/lib/rto-label";
import { MessageCircle } from "lucide-react";
import { ORGANIZATION_LD, whatsappHref } from "@/lib/contact";
import {
  getAllStates,
  getStateCode,
  MAIN_STATE_CODES,
  FOCUS_STATE_CODES,
  type StateData,
} from "@/data/vltd-india";
import { Breadcrumbs as ThemeCrumbs, PageHero as ThemeHero } from "@/components/theme";

export const BASE_URL = "https://www.naviqbharat.com";

/** Rajasthan first, then UP, GJ, DL, HR, PB, BR. */
export function getPriorityStates(): StateData[] {
  const order = [...MAIN_STATE_CODES, ...FOCUS_STATE_CODES];
  return order
    .map((code) => getAllStates().find((s) => getStateCode(s.slug) === code))
    .filter((s): s is StateData => Boolean(s));
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <div className="hm-crumbbar">
      <ThemeCrumbs items={items} light />
    </div>
  );
}

export function LandingHero({
  badge,
  title,
  intro,
  whatsappMessage,
  children,
  whatsappLabel,
}: {
  badge: string;
  title: string;
  intro: string;
  /** Omit on inquiry-only pages: then no WhatsApp button is shown */
  whatsappMessage?: string;
  children?: React.ReactNode;
  /** Button label, e.g. Hindi on /hi pages */
  whatsappLabel?: string;
}) {
  return (
    <ThemeHero
      label={badge}
      title={title}
      intro={intro}
      actions={
        whatsappMessage ? (
          <a href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn--ghost">
            <MessageCircle aria-hidden="true" /> {whatsappLabel ?? "WhatsApp for Price"}
          </a>
        ) : undefined
      }
    >
      {children}
    </ThemeHero>
  );
}

export function StateLinks({
  title,
  hrefFor,
  currentSlug,
}: {
  title: string;
  hrefFor: (stateSlug: string) => string;
  currentSlug?: string;
}) {
  return (
    <section className="hm-block">
      <h2 className="hm-block-h">{title}</h2>
      <ul className="hm-chips">
        {getPriorityStates().map((s) => (
          <li key={s.slug}>
            <Link href={hrefFor(s.slug)} aria-current={s.slug === currentSlug ? "page" : undefined}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StateRtoLinks({ state, limit = 16 }: { state: StateData; limit?: number }) {
  if (!canActivate(state.slug)) return null; // those RTO pages redirect to the state page
  const rtos = state.cities.flatMap((c) => c.rtos.map((r) => ({ c, r }))).slice(0, limit);
  const total = state.cities.reduce((n, c) => n + c.rtos.length, 0);
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-semibold text-[#18202E] sm:text-3xl">VLTD fitment at RTOs in {state.name}</h2>
      <p className="mt-2 mb-6 text-slate-600">
        We cover all {total} RTOs in {state.name}.{" "}
        <Link href={`/vltd/${state.slug}`} className="font-semibold text-[#1D5BD8] underline decoration-[#1D5BD8]/30 underline-offset-4 hover:decoration-[#1D5BD8]">
          See all {state.name} RTOs →
        </Link>
      </p>
      <div className="grid grid-cols-2 border-l border-t border-[#D9DEE6] sm:grid-cols-4 lg:grid-cols-8">
        {rtos.map(({ c, r }) => (
          <Link
            key={r.code}
            href={`/vltd/${state.slug}/${c.slug}/${r.slug}`}
            className="border-b border-r border-[#D9DEE6] bg-white px-3 py-2.5 hover:bg-[#F2F4F7]"
          >
            <div className="font-display text-base font-bold text-[#1D5BD8]">{r.code}</div>
            <div className="truncate text-xs font-semibold text-[#18202E]">{rtoLabel(r, c.name)}</div>
            {!rtoLabel(r, c.name).includes(c.name) && (
              <div className="truncate text-xs text-slate-500">{c.name}</div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FaqList({ faqs, title = "Frequently asked questions" }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="hm-block">
      <h2 className="hm-block-h">{title}</h2>
      <div className="hm-faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** BreadcrumbList JSON-LD for pages that show a breadcrumb but have no FAQ block. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${BASE_URL}${b.href}` })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqJsonLd({
  faqs,
  breadcrumbs,
  service,
}: {
  faqs: { q: string; a: string }[];
  breadcrumbs: { name: string; item: string }[];
  /** The service this page describes. No price: we publish none for RTO work. */
  service?: { name: string; description: string; url: string; areaServed?: string };
}) {
  const data = [
    ...(service
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: service.url,
            serviceType: service.name,
            provider: ORGANIZATION_LD,
            areaServed: service.areaServed ? { "@type": "AdministrativeArea", name: service.areaServed } : { "@type": "Country", name: "India" },
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      publisher: ORGANIZATION_LD,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: b.item })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
