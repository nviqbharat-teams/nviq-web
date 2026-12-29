// Site theme components: the home look (navy, white, pale blue, one blue button, big headings, thin
// rules, numbered lists) as building blocks for every page. Server components only.
// Styles: ./theme.css (all rules scoped to .hm). Wrap each page in <SitePage>.
// The headings use Barlow Semi Condensed and the text Inter, both loaded once in app/layout.tsx.
// Hindi pages pass lang="hi": that adds the Devanagari faces (the .hm:lang(hi) rules pick them up).
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { homeSerifHi, homeSansHi } from "@/lib/fonts";
import "./theme.css";

export type Lang = "en" | "hi";
export type Crumb = { name: string; href?: string };
export type Tone = "white" | "surface" | "sand" | "dark";

const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(" ");

/** Root wrapper for a page. Use <main> semantics: the layout already provides one <main>, so this is a div. */
export function SitePage({ lang = "en", children, className }: { lang?: Lang; children: ReactNode; className?: string }) {
  return (
    <div lang={lang === "hi" ? "hi" : undefined} className={cx("hm", lang === "hi" && `${homeSerifHi.variable} ${homeSansHi.variable}`, className)}>
      {children}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="hm-label">{children}</p>;
}

/** A page section: optional label, H2 and intro, then the content. */
export function Sec({
  tone = "white",
  id,
  label,
  title,
  sub,
  children,
  className,
  narrow = false,
}: {
  tone?: Tone;
  id?: string;
  label?: string;
  title?: string;
  sub?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Limit the content to a reading width (long text pages). */
  narrow?: boolean;
}) {
  const tid = id && title ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={tid} className={cx("hm-sec scroll-mt-16", tone === "dark" && "hm-dark", tone === "surface" && "hm-surface", tone === "sand" && "hm-sand", className)}>
      <div className={cx("hm-in", narrow && "hm-narrow")}>
        {label && <Label>{label}</Label>}
        {title && (
          <h2 id={tid} className="hm-h2">
            {title}
          </h2>
        )}
        {sub && <p className="hm-body">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("hm-crumbs", light && "hm-crumbs--light")}>
      <ol>
        {items.map((c, i) => (
          <li key={c.name}>
            {i > 0 && <ChevronRight aria-hidden="true" />}
            {c.href && i < items.length - 1 ? (
              <Link href={c.href}>{c.name}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined}>{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Page hero. Navy by default; tone="light" gives the pale-blue service-desk version.
 * `children` is the enquiry form or checker: it sits beside the text on desktop and below it on phones.
 */
export function PageHero({
  crumbs,
  label,
  title,
  intro,
  points,
  actions,
  notice,
  children,
  formId = "quick-lead",
  tone = "dark",
}: {
  crumbs?: Crumb[];
  label?: string;
  /** The H1. */
  title: string;
  intro?: ReactNode;
  points?: string[];
  actions?: ReactNode;
  /** Strip above the breadcrumbs, e.g. "Looking for X instead?" */
  notice?: ReactNode;
  children?: ReactNode;
  formId?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <section className={cx("hm-hero", light ? "hm-hero--light" : "hm-dark")}>
      <div className="hm-in">
        {notice && <div className="hm-hero-notice">{notice}</div>}
        {crumbs && <Breadcrumbs items={crumbs} light={light} />}
        <div className={cx("hm-hero-grid", !!children && "hm-hero-grid--form")}>
          <div>
            {label && <Label>{label}</Label>}
            <h1 className="hm-h1 hm-hero-title">{title}</h1>
            {intro && <p className="hm-body hm-hero-intro">{intro}</p>}
            {points && points.length > 0 && (
              <ul className="hm-points">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {actions && <div className="hm-actions">{actions}</div>}
          </div>
          {children && (
            <div id={formId} className="hm-hero-form scroll-mt-24">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Primary button as a link. variant="light" is for navy sections. */
export function BtnLink({ href, children, light = false, arrow = true, track, external = false }: { href: string; children: ReactNode; light?: boolean; arrow?: boolean; track?: string; external?: boolean }) {
  const cls = cx("hm-btn", light && "hm-btn--light");
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" />}
    </>
  );
  if (external || /^(https?:|tel:|mailto:|#)/.test(href))
    return (
      <a href={href} className={cls} data-track={track} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} data-track={track}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={cx("hm-link", light && "hm-link--light")}>
      {children}
    </Link>
  );
}

/** Numbered ruled list (01, 02 ...): the home "yearly plan" and "school plan" pattern. */
export function NumList({
  items,
  dark = false,
  twoCols = false,
  more,
}: {
  items: { title: string; text?: ReactNode; href?: string; tag?: string }[];
  dark?: boolean;
  /** Two columns from 900px up (long lists). */
  twoCols?: boolean;
  /** With `href` on items: label for the "see more" line that closes each row. */
  more?: string;
}) {
  return (
    <ol className={cx("hm-nl", dark && "hm-nl--dark", twoCols && "hm-nl--2")}>
      {items.map((p, i) => {
        const body = (
          <>
            <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              {p.tag && <span className="hm-nl-tag">{p.tag}</span>}
              <h3>{p.title}</h3>
              {p.text && <p>{p.text}</p>}
              {p.href && more && <span className="hm-nl-more">{more}</span>}
            </div>
          </>
        );
        return (
          <li key={p.title} className={p.href ? "hm-nl-link" : undefined}>
            {p.href ? <Link href={p.href}>{body}</Link> : body}
          </li>
        );
      })}
    </ol>
  );
}

/** Steps in columns on desktop: the home "three steps" pattern. */
export function Steps({ items }: { items: { title: string; text?: ReactNode; when?: string }[] }) {
  return (
    <ol className={cx("hm-steps", items.length >= 4 && "hm-steps--4", items.length === 2 && "hm-steps--2")}>
      {items.map((s, i) => (
        <li key={s.title} className="hm-step">
          <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            {s.when && <p className="hm-step-when">{s.when}</p>}
            <h3>{s.title}</h3>
            {s.text && <p>{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Ruled rows: heading and text, optionally a whole-row link with an arrow. */
export function Rows({ items, cols = 1 }: { items: { title: string; text?: ReactNode; href?: string; meta?: string }[]; cols?: 1 | 2 }) {
  return (
    <ul className={cx("hm-rows", cols === 2 && "hm-rows--2")}>
      {items.map((r) => {
        const body = (
          <>
            <div>
              <h3>{r.title}</h3>
              {r.text && <p>{r.text}</p>}
            </div>
            {r.meta && <span className="hm-row-meta">{r.meta}</span>}
            {r.href && <ArrowRight aria-hidden="true" />}
          </>
        );
        return <li key={r.title + (r.href ?? "")}>{r.href ? <Link href={r.href}>{body}</Link> : <div className="hm-row">{body}</div>}</li>;
      })}
    </ul>
  );
}

/** Small links in a wrapped row: states, cities, RTO codes. */
export function ChipLinks({ items }: { items: { href: string; name: string; current?: boolean }[] }) {
  return (
    <ul className="hm-chips">
      {items.map((c) => (
        <li key={c.href}>
          <Link href={c.href} aria-current={c.current ? "page" : undefined}>
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Row of facts (a figure or short heading, one line of text). */
export function FactStrip({ facts, label }: { facts: { head: string; text: string }[]; label?: string }) {
  return (
    <section className="hm-trust" aria-label={label}>
      <ul>
        {facts.map((f) => (
          <li key={f.head}>
            <b>{f.head}</b>
            <span>{f.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Highlighted note. */
export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="hm-callout">
      {title && <h3>{title}</h3>}
      <div>{children}</div>
    </aside>
  );
}

/** Table with the theme's thin rules. Wrap wide tables so they scroll on phones. */
export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="hm-table-wrap">{children}</div>;
}

/** FAQ as details/summary, same as the home page. Pair with <FaqJsonLd> from landing-shared where the page had one. */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="hm-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing section: text on the left, the enquiry form (children) on the right. */
export function FinalCta({ label, title, text, children, id = "enquiry" }: { label?: string; title: string; text?: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <section id={id} className="hm-sec hm-surface scroll-mt-16" aria-labelledby={`${id}-title`}>
      <div className="hm-in hm-final">
        <div>
          {label && <Label>{label}</Label>}
          <h2 id={`${id}-title`} className="hm-h2">
            {title}
          </h2>
          {text && <p className="hm-body">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Prose block for long text (legal pages, guides): readable width, theme headings. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="hm-prose">{children}</div>;
}
