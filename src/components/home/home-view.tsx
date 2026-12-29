// The home page body for / and /hi, in the site theme (navy, white and blue) with the /profile layout (big headings, thin
// rules, numbered lists). One component renders both languages so the two pages cannot drift.
// Order: 1 hero + form · 2 trust strip · 3 two photo choices · 4 yearly plan · 5 three steps
//        6 vehicle types · 7 apps · 8 other RTO services · 9 FAQ, coverage links, final form.
// Enquiry goes through the website form only: no Call or WhatsApp buttons on these pages.
//
// TODO(owner): photos still needed (the five in public/profile are stock, not NViQ jobs):
//   a VLTD device on its own, the panic button, a technician fitting a device, and screenshots
//   of the NViQ Live app and of the RTO Partner app.
// TODO(owner): RTO Partner app has no store link on the site yet; the card links to /rto-partner.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import GooglePlayBadge from "@/components/app/google-play-badge";
import ServicesSection from "@/components/home/services-section";
import HomeLeadForm from "@/components/home/home-lead-form";
import HomeHero from "@/components/home/home-hero";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";
import { HOME_UI } from "@/components/home/home-content";
import { HOME_REVIEWS } from "@/components/home/home-reviews";
import "@/components/theme/theme.css";
import "./home.css";

const PHOTO = {
  truck: { src: "/profile/truck-dusk.jpg", alt: "A decorated goods truck on an Indian highway at dusk" },
  tipper: { src: "/profile/tipper-dusk.jpg", alt: "A tipper truck at a yard under a dusk sky" },
  bus: { src: "/profile/bus-red.jpg", alt: "A bus on an Indian road in morning light" },
  buses: { src: "/profile/buses-sunset.jpg", alt: "Two buses parked in a field at sunset" },
  taxi: { src: "/profile/taxi-evening.jpg", alt: "A taxi on a palm-lined road in the evening" },
} as const;
type PhotoKey = keyof typeof PHOTO;

function Photo({ k, sizes, pos, priority = false }: { k: PhotoKey; sizes: string; pos: string; priority?: boolean }) {
  return <Image src={PHOTO[k].src} alt={PHOTO[k].alt} fill sizes={sizes} priority={priority} style={{ objectPosition: pos }} />;
}

function Label({ children }: { children: ReactNode }) {
  return <p className="hm-label">{children}</p>;
}

export default function HomeView({
  lang = "en",
  faqs,
  coverage,
  coverageNote,
}: {
  lang?: Lang;
  faqs: { q: string; a: string }[];
  /** Coverage link groups (.hm-cover-group blocks), different on / and /hi. */
  coverage: ReactNode;
  coverageNote?: ReactNode;
}) {
  const c = HOME_COPY[lang];
  const u = HOME_UI[lang];

  return (
    <>
      {/* 1. HERO: animated banner (logo, H1, one form row, drifting cards). See home-hero.tsx. */}
      <HomeHero lang={lang} />

      {/* 2. TRUST STRIP: facts already on the site, nothing new */}
      <section className="hm-trust" aria-label={u.trustLabel}>
        <ul>
          {u.trust.map(([head, text]) => (
            <li key={head}>
              <b>{head}</b>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2b. OUR SERVICES */}
      <ServicesSection lang={lang} />

      {/* 3. TWO LARGE PHOTO CHOICES */}
      <section className="hm-sec" aria-labelledby="hm-choices">
        <div className="hm-in">
          <Label>{u.choices.label}</Label>
          <h2 id="hm-choices" className="hm-h2">
            {u.choices.title}
          </h2>
          <div className="hm-choices">
            {u.choices.items.map((it, i) => (
              <Link key={it.title} href={it.href} className="hm-choice" data-track={i === 0 ? "home_choice_vltd" : "home_choice_permit"}>
                <div className="hm-photo">
                  <Photo k={i === 0 ? "tipper" : "bus"} sizes="(min-width: 800px) 50vw, 100vw" pos={i === 0 ? "50% 68%" : "45% 55%"} />
                </div>
                <span className="hm-choice-shade" aria-hidden="true" />
                <div className="hm-choice-text">
                  <h3 className="hm-h3">{it.title}</h3>
                  <p>{it.text}</p>
                  <span className="hm-choice-cta">
                    {it.cta}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT THE YEARLY PLAN INCLUDES (numbered 01-04) */}
      <section id="plan" className="hm-sec hm-dark scroll-mt-16" aria-labelledby="hm-plan">
        <div className="hm-in">
          <Label>{u.planLabel}</Label>
          <h2 id="hm-plan" className="hm-h1">
            {c.plan.title}
          </h2>
          <p className="hm-body">{c.plan.sub}</p>
          <ol className="hm-plan">
            {c.plan.pillars.map((p, i) => (
              <li key={p.title}>
                <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="hm-plan-foot">
            <p>{c.plan.renew}</p>
            <a href="#quick-lead" className="hm-btn hm-btn--light" data-track="home_plan_price">
              {u.form.submit}
            </a>
          </div>
        </div>
      </section>

      {/* 5. THREE STEPS, ENQUIRY TO VAHAN. Timings come from home-copy; the wording says "form" only. */}
      <section className="hm-sec hm-surface" aria-labelledby="hm-steps">
        <div className="hm-in">
          <Label>{u.stepsLabel}</Label>
          <h2 id="hm-steps" className="hm-h2">
            {u.stepsTitle}
          </h2>
          <ol className="hm-steps">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="hm-step">
                <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="hm-step-when">{s.when}</p>
                  <h3>{s.title}</h3>
                  <p>{u.stepsText[i]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. VEHICLE TYPES, with photos */}
      <section className="hm-sec" aria-labelledby="hm-vehicles">
        <div className="hm-in">
          <Label>{u.vehicles.label}</Label>
          <h2 id="hm-vehicles" className="hm-h2">
            {u.vehicles.title}
          </h2>
          <ul className="hm-vehicles">
            {u.vehicles.items.map((v) => (
              <li key={v.slug}>
                <Link href={`/vltd/vehicle/${v.slug}`} className="hm-veh" data-track={`home_vehicle_${v.slug}`}>
                  <div className="hm-photo">
                    <Photo k={v.img as PhotoKey} sizes="(min-width: 960px) 24vw, 50vw" pos={v.pos} />
                  </div>
                  <h3>
                    {v.title}
                    <ArrowRight aria-hidden="true" />
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
          <p className="hm-photo-note">{u.vehicles.photoNote}</p>
          <p className="hm-more">
            {u.vehicles.more.map(([label, href]) => (
              <Link key={href} href={href} className="hm-link">
                {label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* 6b. BULK DEALS: facts from /vltd/fleet only; no fleet price is shown */}
      <section className="hm-sec hm-dark" aria-labelledby="hm-bulk">
        <div className="hm-in">
          <Label>{u.bulk.label}</Label>
          <h2 id="hm-bulk" className="hm-h2">
            {u.bulk.title}
          </h2>
          <p className="hm-body">{u.bulk.text}</p>
          <ul className="hm-bulk">
            {u.bulk.points.map(([head, text]) => (
              <li key={head}>
                <h3>{head}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="hm-bulk-foot">
            <Link href={u.bulk.href} className="hm-btn hm-btn--light" data-track="home_bulk">
              {u.bulk.cta}
              <ArrowRight aria-hidden="true" />
            </Link>
            <a href="#quick-lead" className="hm-link hm-link--light" data-track="home_bulk_form">
              {u.form.submit}
            </a>
          </div>
        </div>
      </section>

      {/* 6c. SCHOOL PLAN: software plan for schools, priced separately. No price number shown. */}
      <section className="hm-sec hm-sand" aria-labelledby="hm-school">
        <div className="hm-in hm-school">
          <div>
            <Label>{u.school.label}</Label>
            <h2 id="hm-school" className="hm-h2">
              {u.school.title}
            </h2>
            <p className="hm-body">{u.school.text}</p>
            <p className="hm-school-price">{u.school.priceNote}</p>
            <a href={u.school.href} className="hm-btn" data-track="home_school">
              {u.school.cta}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <ul className="hm-school-list">
            {u.school.points.map(([head, text], i) => (
              <li key={head}>
                <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{head}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. APPS: only what exists. NViQ Live has a Play listing; the partner app has none yet. */}
      <section className="hm-sec hm-surface" aria-labelledby="hm-apps">
        <div className="hm-in">
          <Label>{u.apps.label}</Label>
          <h2 id="hm-apps" className="hm-h2">
            {u.apps.title}
          </h2>
          <div className="hm-apps">
            <div className="hm-app">
              <p className="hm-app-tag">{u.apps.live.tag}</p>
              <h3 className="hm-h3">{u.apps.live.name}</h3>
              <p>{u.apps.live.text}</p>
              <GooglePlayBadge placement="home_apps" hindi={lang === "hi"} className="hm-play" />
            </div>
            <div className="hm-app">
              <p className="hm-app-tag">{u.apps.partner.tag}</p>
              <h3 className="hm-h3">{u.apps.partner.name}</h3>
              <p>{u.apps.partner.text}</p>
              <Link href={u.apps.partner.href} className="hm-btn" data-track="home_partner">
                {u.apps.partner.cta}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OTHER RTO SERVICES: one section, one button */}
      <section className="hm-sec hm-sand" aria-labelledby="hm-rto">
        <div className="hm-in hm-rto">
          <div>
            <Label>{u.rto.label}</Label>
            <h2 id="hm-rto" className="hm-h2">
              {u.rto.title}
            </h2>
          </div>
          <div>
            <p>{u.rto.text}</p>
            <Link href={u.rto.href} className="hm-btn" style={{ marginTop: "1.6rem" }} data-track="home_rto_services">
              {u.rto.cta}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8b. VLTD GUIDES: links to existing guides */}
      <section className="hm-sec" aria-labelledby="hm-guides">
        <div className="hm-in">
          <Label>{u.guides.label}</Label>
          <h2 id="hm-guides" className="hm-h2">
            {u.guides.title}
          </h2>
          <ul className="hm-guides">
            {u.guides.items.map(([title, href], i) => (
              <li key={href}>
                <Link href={href} data-track={`home_guide_${i + 1}`}>
                  <span className="hm-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hm-guide-t">{title}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href={u.guides.allHref} className="hm-link" data-track="home_guides_all">
            {u.guides.all}
          </Link>
        </div>
      </section>

      {/* 8c. CUSTOMER REVIEWS: shown only when real reviews exist in home-reviews.ts */}
      {HOME_REVIEWS.length > 0 && (
        <section className="hm-sec hm-surface" aria-labelledby="hm-reviews">
          <div className="hm-in">
            <Label>{u.reviews.label}</Label>
            <h2 id="hm-reviews" className="hm-h2">
              {u.reviews.title}
            </h2>
            <ul className="hm-reviews">
              {HOME_REVIEWS.map((r) => (
                <li key={r.name + r.quote.slice(0, 12)}>
                  <blockquote>{lang === "hi" && r.quoteHi ? r.quoteHi : r.quote}</blockquote>
                  <p className="hm-rev-by">
                    <b>{r.name}</b>
                    <span>{r.role}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 9. FAQ, coverage links, final form */}
      <section id="faq" className="hm-sec hm-surface scroll-mt-16" aria-labelledby="hm-faq">
        <div className="hm-in">
          <Label>{u.faqLabel}</Label>
          <h2 id="hm-faq" className="hm-h2">
            {u.faqTitle}
          </h2>
          <div className="hm-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="hm-still">{u.faqStill}</p>

          <div style={{ marginTop: "clamp(4rem, 9vw, 8rem)" }}>
            <Label>{u.coverageLabel}</Label>
            <h2 id="hm-coverage" className="hm-h2">
              {u.coverageTitle}
            </h2>
            <div className="hm-cover">{coverage}</div>
            {coverageNote}
          </div>
        </div>
      </section>

      <section id="enquiry" className="hm-sec hm-surface scroll-mt-16" aria-labelledby="hm-final">
        <div className="hm-in hm-final">
          <div>
            <Label>{u.finalLabel}</Label>
            <h2 id="hm-final" className="hm-h2">
              {u.finalTitle}
            </h2>
            <p className="hm-body">{u.finalText}</p>
          </div>
          <HomeLeadForm lang={lang} where="final" anchorId="home-final-form" />
        </div>
      </section>
    </>
  );
}

/** One row of coverage links: a heading on the left, the links on the right. */
export function CoverageGroup({ title, sub, links, className = "" }: { title: string; sub?: string; links: [string, string][]; className?: string }) {
  return (
    <div className="hm-cover-group">
      <h3>{title}</h3>
      <div>
        {sub && <p className="hm-sub">{sub}</p>}
        <ul className={className}>
          {links.map(([name, href]) => (
            <li key={href}>
              <Link href={href}>{name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
