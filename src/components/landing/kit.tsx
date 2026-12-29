// Page kit for the product landing pages (VLTD, RTO services, RTO partner, trucks, guides, tools).
// It now renders the site theme (the home look, see src/components/theme and theme.css): navy hero,
// big headings, thin rules, one blue button, pale-blue and white bands. The function names and props
// are unchanged, so every page that imports from here moved to the new look at once. Server components only.
import Link from "next/link";
import { barlow } from "@/lib/fonts";
import { MessageCircle, Phone } from "lucide-react";
import { SALES_PHONE_DISPLAY, SALES_TEL_HREF, whatsappHref } from "@/lib/contact";
import { ContactLine } from "@/components/contact-line";
import { SitePage, Breadcrumbs as ThemeCrumbs } from "@/components/theme";

export const display = barlow;

export const wrap = "mx-auto max-w-[1500px] px-[var(--px)]";
export const textLink = "hm-link";

const cx = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(" ");

/** Root wrapper: the themed page. `theme` is kept as a data attribute for older CSS hooks. */
export function KitPage({ children, theme }: { children: React.ReactNode; theme?: "vltd" | "rto" }) {
  return (
    <SitePage className={display.variable}>
      <div data-theme={theme}>{children}</div>
    </SitePage>
  );
}

export function SectionHead({ title, sub, dark = false, id }: { title: string; sub?: string; dark?: boolean; id?: string }) {
  return (
    <div className="hm-head">
      <h2 id={id} className="hm-h2 hm-h2--page">
        {title}
      </h2>
      {sub && <p className={cx("hm-body", dark && "hm-body--dark")}>{sub}</p>}
    </div>
  );
}

const TONES = {
  white: "",
  grey: "hm-surface",
  dark: "hm-dark",
} as const;

export function Section({
  tone = "white",
  id,
  children,
  className = "",
  labelledBy,
}: {
  tone?: keyof typeof TONES;
  id?: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("hm-sec hm-sec--page scroll-mt-16", TONES[tone], className)}>
      <div className="hm-in">{children}</div>
    </section>
  );
}

export type Crumb = { name: string; href?: string };

/** Hero: plain promise on the left, the lead form (children) on the right. Navy, or pale blue with tone="light". */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  points,
  actions,
  children,
  formId = "quick-lead",
  notice,
  contact,
  tone = "dark",
}: {
  /** Tap-to-call and WhatsApp buttons right under the intro, with the contact line below them. */
  contact?: { message: string; track: string; lang?: "en" | "hi" };
  /** Optional strip above the breadcrumbs, e.g. "Looking for X instead?" */
  notice?: React.ReactNode;
  crumbs?: Crumb[];
  eyebrow: string;
  title: string;
  /** Kept for old callers; the new look does not colour part of the headline. */
  highlight?: string;
  intro: string;
  points?: string[];
  actions?: React.ReactNode;
  children?: React.ReactNode;
  formId?: string;
  /** "light": the RTO service-desk hero (pale blue background, dark text). */
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <section className={cx("hm-hero", light ? "hm-hero--light" : "hm-dark")}>
      <div className="hm-in">
        {notice && <div className="hm-hero-notice">{notice}</div>}
        {crumbs && <ThemeCrumbs items={crumbs} light={light} />}
        <div className={cx("hm-hero-grid", !!children && "hm-hero-grid--form")}>
          <div>
            <p className="hm-label">{eyebrow}</p>
            <h1 className="hm-h1 hm-hero-title">{title}</h1>
            <p className="hm-body hm-hero-intro">{intro}</p>
            {contact && (
              <div className="hm-actions">
                <a href={SALES_TEL_HREF} data-track={`${contact.track}_call`} aria-label={`Call NViQ on ${SALES_PHONE_DISPLAY}`} className="hm-btn hm-btn--ghost">
                  <Phone aria-hidden="true" />
                  <span className="hm-call-short">{contact.lang === "hi" ? "अभी कॉल करें" : "Call now"}</span>
                  <span className="hm-call-full">{SALES_PHONE_DISPLAY}</span>
                </a>
                <WhatsAppButton message={contact.message} label="WhatsApp" track={`${contact.track}_whatsapp`} ghost />
              </div>
            )}
            {contact && <ContactLine lang={contact.lang} className="hm-contact" />}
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

/** WhatsApp link styled as the theme button. `ghost` = outlined (inside heroes); `cta` = the closing band's button. */
export function WhatsAppButton({ message, label = "WhatsApp us", track, cta = false, ghost = false }: { message: string; label?: string; track?: string; cta?: boolean; ghost?: boolean }) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-track={track}
      className={cx("hm-btn", ghost && "hm-btn--ghost", cta && "hm-btn--cta")}
    >
      <MessageCircle aria-hidden="true" />
      {label}
    </a>
  );
}

export function AnchorButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="hm-btn">
      {children}
    </a>
  );
}

/** Numbered steps: columns on desktop, a ruled list on phones. */
export function Steps({ steps }: { steps: { title: string; text?: string }[] }) {
  return (
    <ol className={cx("hm-steps", steps.length >= 4 && "hm-steps--4", steps.length === 2 && "hm-steps--2")}>
      {steps.map((s, i) => (
        <li key={s.title} className="hm-step">
          <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{s.title}</h3>
            {s.text && <p>{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Ruled list of items with a short explanation each (was a ticked list). */
export function TickList({ items, cols = 2 }: { items: { title: string; text: string }[]; cols?: 1 | 2 }) {
  return (
    <ul className={cx("hm-rows", cols === 2 && "hm-rows--2")}>
      {items.map((it) => (
        <li key={it.title}>
          <div className="hm-row">
            <div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Left-ruled callout box, e.g. "Is VLTD mandatory?". */
export function Callout({ title, children, tone = "blue" }: { title: string; children: React.ReactNode; tone?: "blue" | "green" }) {
  return (
    <div className={cx("hm-callout", tone === "green" && "hm-callout--green")}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

/** Ruled list of links with an optional tag on the right (vehicle types, services, states). */
export function LinkRows({
  items,
  cols = 3,
  more,
}: {
  items: { href: string; name: string; tag?: string; strong?: boolean; text?: string; current?: boolean }[];
  cols?: 2 | 3 | 4;
  /** Label for a "see more" line under each description (the whole row is already the link). */
  more?: string;
}) {
  return (
    <ul className={cx("hm-lr", `hm-lr--${cols}`)}>
      {items.map((it) => (
        <li key={it.href} className={it.text ? "hm-lr-stack" : undefined}>
          <Link href={it.href} aria-current={it.current ? "page" : undefined}>
            <span className="hm-lr-body">
              <span className="hm-lr-name">{it.name}</span>
              {it.text && <span className="hm-lr-text">{it.text}</span>}
              {it.text && more && <span className="hm-lr-more">{more}</span>}
            </span>
            {it.tag && <span className={cx("hm-lr-tag", it.strong && "hm-lr-tag--strong")}>{it.tag}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Inline row of links (states, cities, related pages). */
export function ChipLinks({ items }: { items: { href: string; name: string; current?: boolean }[] }) {
  return (
    <ul className="hm-chips">
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} aria-current={it.current ? "page" : undefined}>
            {it.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Big numbers / facts, for navy sections. */
export function FactGrid({ facts }: { facts: { value: string; text: string; big?: boolean }[] }) {
  return (
    <dl className="hm-facts">
      {facts.map((f) => (
        <div key={f.value}>
          <dt className={f.big === false ? "hm-fact-small" : undefined}>{f.value}</dt>
          <dd>{f.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqSection({
  faqs,
  title = "Questions people ask us",
  track = "faq_whatsapp",
  tone = "grey",
  showContact = true,
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  track?: string;
  tone?: "white" | "grey";
  /** false on inquiry-only pages (RTO services, RTO partner): no WhatsApp line shown */
  showContact?: boolean;
}) {
  return (
    <Section tone={tone} id="faq" labelledBy="faq-title">
      <SectionHead id="faq-title" title={title} />
      <div className="hm-faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      {showContact && (
        <p className="hm-still">
          Still unsure?{" "}
          <a href={whatsappHref("Hi NViQ, I have a question.")} target="_blank" rel="noopener noreferrer" data-track={track} className="hm-link">
            Message us on WhatsApp
          </a>
          , Monday to Saturday, 9 am to 7 pm.
        </p>
      )}
    </Section>
  );
}

/** Closing band with one clear next step. */
export function FinalCta({
  title,
  sub,
  whatsappMessage,
  track = "final",
  primary,
}: {
  title: string;
  sub: string;
  whatsappMessage?: string;
  track?: string;
  /** Optional replacement for the WhatsApp button, e.g. an "Apply" anchor. */
  primary?: React.ReactNode;
}) {
  return (
    <section data-boilerplate="cta" className="hm-sec hm-sec--page hm-dark hm-cta">
      <div className="hm-in hm-cta-in">
        <div>
          <h2 className="hm-h2 hm-h2--page">{title}</h2>
          <p className="hm-body">{sub}</p>
        </div>
        <div className="hm-cta-actions">{primary ?? (whatsappMessage && <WhatsAppButton cta message={whatsappMessage} track={`${track}_whatsapp`} />)}</div>
      </div>
    </section>
  );
}

/** "Find us near you" directory band at the very bottom. */
export function DirectoryBand({ title, sub, children }: { title: string; sub?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="hm-sec hm-sec--page hm-sand" aria-labelledby="directory-title">
      <div className="hm-in">
        <h2 id="directory-title" className="hm-h2 hm-h2--page">
          {title}
        </h2>
        {sub && <p className="hm-body">{sub}</p>}
        <div className="hm-directory">{children}</div>
      </div>
    </section>
  );
}
