import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import logoImg from "@/app/logo.jpeg";
import {
  BROCHURE_PATH,
  COMPANY_DETAILS,
  CONTACT,
  COVER,
  HOW,
  IMAGES,
  NEXT,
  PLAY_URL,
  PROMISE,
  SERVE,
  SERVICES,
  SUPPORT,
  TECH,
  WHO,
  WHY,
} from "@/data/company-profile";
import "./profile.css";

// Private page: out of the sitemap and the navigation, and noindex.
export const metadata: Metadata = {
  title: "Company profile",
  description: "NViQ Bharat company profile.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

const heading = Source_Serif_4({
  variable: "--nf-head",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
const body = Source_Sans_3({
  variable: "--nf-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

function Photo({ img, className = "", pos }: { img: { file: string; alt: string }; className?: string; pos?: string }) {
  return (
    <div className={`pf-photo ${className}`}>
      <Image src={img.file} alt={img.alt} fill unoptimized loading="eager" sizes="100vw" style={pos ? { objectPosition: pos } : undefined} />
    </div>
  );
}

function Label({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`pf-label${light ? " pf-label--light" : ""}`}>{children}</p>;
}

export default async function ProfilePage() {
  const qr = await QRCode.toString(CONTACT.whatsapp, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#3D0F1A", light: "#F5F3F0" },
  });

  const playQr = await QRCode.toString(PLAY_URL, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#3D0F1A", light: "#F5F3F0" },
  });

  return (
    <div className={`${heading.variable} ${body.variable} pf`}>
      {/* Screen only: slim bar with the PDF button. Never printed. */}
      <header className="pf-bar pf-noprint">
        <Link href="/profile" className="pf-bar-logo" aria-label="NViQ company profile">
          <Image src={logoImg} alt="" width={30} height={30} />
          <span>NViQ</span>
        </Link>
        <a href={BROCHURE_PATH} download className="pf-btn">
          <Download aria-hidden="true" /> Download brochure (PDF)
        </a>
      </header>

      {/* 1. COVER */}
      <section className="pf-sheet pf-cover" aria-labelledby="pf-t-cover">
        <Photo img={IMAGES.cover} className="pf-cover-photo" pos="50% 62%" />
        <div className="pf-cover-text">
          <div className="pf-brand">
            <Image src={logoImg} alt="NViQ" width={56} height={56} unoptimized />
            <span>
              NViQ <small>Bharat</small>
            </span>
          </div>
          <h1 id="pf-t-cover" className="pf-display">
            {COVER.headline.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h1>
          <p className="pf-cover-sub">{COVER.sub}</p>
          <p className="pf-cover-tag">{COVER.tag}</p>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="pf-sheet pf-who" aria-labelledby="pf-t-who">
        <Photo img={IMAGES.who} className="pf-who-photo" pos="88% 60%" />
        <div className="pf-who-text">
          <Label>{WHO.label}</Label>
          <h2 id="pf-t-who" className="pf-h2">
            {WHO.title}
          </h2>
          {WHO.body.map((p) => (
            <p key={p} className="pf-body">
              {p}
            </p>
          ))}
          <ul className="pf-rules">
            {WHO.facts.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. PROMISE */}
      <section className="pf-sheet pf-promise" aria-labelledby="pf-t-promise">
        <div className="pf-promise-in">
          <Label light>{PROMISE.label}</Label>
          <h2 id="pf-t-promise" className="pf-h1">
            {PROMISE.title}
          </h2>
          <ol className="pf-promise-list">
            {PROMISE.points.map(([t, d], i) => (
              <li key={t}>
                <span className="pf-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. EVERYTHING WE DO */}
      <section className="pf-sheet pf-services" aria-labelledby="pf-t-services">
        <div className="pf-services-in">
          <Label>{SERVICES.label}</Label>
          <h2 id="pf-t-services" className="pf-h2">
            {SERVICES.title}
          </h2>
          <div className="pf-groups">
            {SERVICES.groups.map((g) => (
              <div key={g.name} className="pf-group">
                <h3>{g.name}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY: a plain "what it is" slide */}
      <section className="pf-sheet pf-tech" aria-labelledby="pf-t-tech">
        <div className="pf-tech-in">
          <div className="pf-tech-head">
            <Label>{TECH.label}</Label>
            <h2 id="pf-t-tech" className="pf-h1">
              {TECH.title}
            </h2>
            <p className="pf-tech-sub">{TECH.sub}</p>
          </div>
          <div className="pf-tech-cols">
            {[TECH.app].map((c) => (
              <div key={c.name} className="pf-tech-col">
                <p className="pf-tech-tag">{c.tag}</p>
                <h3>{c.name}</h3>
                <ul>
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="pf-play">
          <div className="pf-play-text">
            <h3>{TECH.play.title}</h3>
            <p>{TECH.play.text}</p>
            <a href={PLAY_URL} className="pf-play-btn" target="_blank" rel="noopener noreferrer">
              {TECH.play.button}
            </a>
            <a href={PLAY_URL} className="pf-play-url" target="_blank" rel="noopener noreferrer">
              play.google.com/store/apps/details?id=com.nviqbharat.nviqapp
            </a>
          </div>
          <a className="pf-qr pf-qr--play" href={PLAY_URL} aria-label="Open the NViQ VLTD app on Google Play">
            <span className="pf-qr-code" dangerouslySetInnerHTML={{ __html: playQr }} />
            <span className="pf-qr-cap">{TECH.play.qrCaption}</span>
          </a>
        </div>
      </section>

      {/* 6. WHO WE SERVE */}
      <section className="pf-sheet pf-serve" aria-labelledby="pf-t-serve">
        <Photo img={IMAGES.serve} className="pf-serve-photo" pos="50% 70%" />
        <div className="pf-serve-text">
          <Label>{SERVE.label}</Label>
          <h2 id="pf-t-serve" className="pf-h2">
            {SERVE.title}
          </h2>
          <ul className="pf-rules">
            {SERVE.items.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. HOW WE WORK */}
      <section className="pf-sheet pf-how" aria-labelledby="pf-t-how">
        <div className="pf-how-in">
          <Label light>{HOW.label}</Label>
          <h2 id="pf-t-how" className="pf-h1">
            {HOW.title}
          </h2>
          <ol className="pf-steps">
            {HOW.steps.map(([t, d], i) => (
              <li key={t}>
                <span className="pf-step-num">{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. WHY NViQ + SUPPORT */}
      <section className="pf-sheet pf-why" aria-labelledby="pf-t-why">
        <div className="pf-why-top">
          <Label>{WHY.label}</Label>
          <h2 id="pf-t-why" className="pf-h2">
            {WHY.title}
          </h2>
          <ul className="pf-rules">
            {WHY.items.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <Photo img={IMAGES.support} className="pf-why-photo" pos="50% 45%" />
        <div className="pf-why-bottom">
          <Label>{SUPPORT.label}</Label>
          <h2 id="pf-t-support" className="pf-h3">
            {SUPPORT.title}
          </h2>
          <ul className="pf-rules pf-rules--cols">
            {SUPPORT.items.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section className="pf-sheet pf-contact" aria-labelledby="pf-t-next">
        <div className="pf-contact-text">
          <Label light>{NEXT.label}</Label>
          <h2 id="pf-t-next" className="pf-h1">
            {NEXT.title}
          </h2>
          <p className="pf-body pf-body--light">{NEXT.sub}</p>
          <dl className="pf-contact-list">
            <div>
              <dt>Phone and WhatsApp</dt>
              <dd>
                <a href={CONTACT.tel}>{CONTACT.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                <a href={CONTACT.siteUrl}>{CONTACT.site}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{CONTACT.hours}</dd>
            </div>
            <div>
              <dt>Existing customers</dt>
              <dd>
                <a href={CONTACT.supportTel}>{CONTACT.support}</a>
              </dd>
            </div>
          </dl>
          <dl className="pf-company">
            {COMPANY_DETAILS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a className="pf-qr" href={CONTACT.whatsapp} aria-label="Message NViQ on WhatsApp">
            <span className="pf-qr-code" dangerouslySetInnerHTML={{ __html: qr }} />
            <span className="pf-qr-cap">{NEXT.qrCaption}</span>
          </a>
          <a href={BROCHURE_PATH} download className="pf-btn pf-btn--light pf-noprint">
            <Download aria-hidden="true" /> Download brochure (PDF)
          </a>
        </div>
        <Photo img={IMAGES.contact} className="pf-contact-photo" pos="50% 60%" />
      </section>
    </div>
  );
}
