// "Our services" block on the home pages: one big dark card (VLTD fitment) and four small cards with drawn illustrations.
// Illustrations are inline SVG, so there are no extra image requests. Links only go to pages that exist.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_UI } from "@/components/home/home-content";
import type { Lang } from "@/components/home/home-copy";

const NAVY = "#1a2233";
const BLUE = "#1d5bd8";

function Art({ k }: { k: string }) {
  const svg = { viewBox: "56 8 350 214", role: "presentation" as const, "aria-hidden": true, preserveAspectRatio: "xMidYMid meet" };
  if (k === "live")
    return (
      <svg {...svg}>
        <rect x="170" y="26" width="120" height="196" rx="22" fill="#fff" stroke={NAVY} strokeWidth="8" />
        <path d="M200 44v170M236 44v170M262 44v170M178 90h104M178 140h104" stroke="#dbe5f7" strokeWidth="6" />
        <path d="M200 190c22-6 24-40 34-62s22-34 34-52" fill="none" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
        <circle cx="200" cy="190" r="9" fill={BLUE} />
        <path d="M268 40c-13 0-20 9-20 19 0 14 20 32 20 32s20-18 20-32c0-10-7-19-20-19z" fill="#e5484d" />
        <circle cx="268" cy="59" r="7" fill="#fff" />
        <rect x="294" y="98" width="68" height="34" rx="17" fill="#fff" />
        <circle cx="312" cy="115" r="6" fill="#12b76a" />
        <text x="324" y="120" fontSize="14" fontWeight="600" fill={NAVY} fontFamily="Inter, sans-serif">Live</text>
      </svg>
    );
  if (k === "rto")
    return (
      <svg {...svg}>
        <rect x="104" y="42" width="116" height="156" rx="10" fill="#f0e2bd" transform="rotate(-6 162 120)" />
        <rect x="120" y="32" width="124" height="164" rx="10" fill="#fff" stroke="#e7dcc0" />
        <rect x="138" y="52" width="70" height="9" rx="4.5" fill={NAVY} />
        <rect x="138" y="76" width="88" height="6" rx="3" fill="#d6dbe6" />
        <rect x="138" y="94" width="88" height="6" rx="3" fill="#d6dbe6" />
        <circle cx="198" cy="164" r="26" fill="#fff" stroke="#12a150" strokeWidth="5" />
        <path d="M185 164l9 9 17-19" fill="none" stroke="#12a150" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="262" y="74" width="78" height="28" rx="14" fill="#fcc419" />
        <rect x="272" y="114" width="70" height="28" rx="14" fill="#fcc419" />
        <rect x="258" y="152" width="88" height="28" rx="14" fill="#fcc419" />
        <text x="277" y="93" fontSize="13" fontWeight="600" fill={NAVY} fontFamily="Inter, sans-serif">Fitness</text>
        <text x="285" y="133" fontSize="13" fontWeight="600" fill={NAVY} fontFamily="Inter, sans-serif">Permit</text>
        <text x="270" y="171" fontSize="13" fontWeight="600" fill={NAVY} fontFamily="Inter, sans-serif">RC · NOC</text>
      </svg>
    );
  if (k === "replace")
    return (
      <svg {...svg}>
        <rect x="72" y="84" width="104" height="68" rx="10" fill="#c3c8d4" />
        <rect x="88" y="104" width="48" height="8" rx="4" fill="#e7eaf0" />
        <circle cx="172" cy="84" r="17" fill="#e5484d" />
        <path d="M165 77l14 14M179 77l-14 14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <path d="M196 118h28" stroke={BLUE} strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
        <path d="M222 106l14 12-14 12" fill="none" stroke={BLUE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="254" y="84" width="106" height="68" rx="10" fill={NAVY} />
        <circle cx="272" cy="136" r="5" fill="#12b76a" />
        <circle cx="290" cy="136" r="5" fill="#4c8dff" />
        <circle cx="358" cy="84" r="17" fill="#12a150" />
        <path d="M350 84l6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg {...svg}>
      <path d="M84 84h160l32 32-32 32H84a8 8 0 0 1-8-8V92a8 8 0 0 1 8-8z" fill={BLUE} />
      <text x="106" y="128" fontSize="34" fontWeight="700" fill="#fff" fontFamily="Inter, sans-serif">₹</text>
      <circle cx="244" cy="116" r="8" fill="#fff" />
      <path d="M296 158l-12 44 24-12 22 16 0-52z" fill="#1d5bd8" />
      <circle cx="316" cy="124" r="44" fill="#fcc419" />
      <circle cx="316" cy="124" r="33" fill="#fff" />
      <path d="M316 102l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fcc419" />
    </svg>
  );
}

export default function ServicesSection({ lang = "en" }: { lang?: Lang }) {
  const s = HOME_UI[lang].services;
  return (
    <section className="hm-sec hm-svc" aria-labelledby="hm-svc-h">
      <div className="hm-in">
        <div className="hm-svc-head">
          <div>
            <p className="hm-svc-label">{s.label}</p>
            <h2 id="hm-svc-h" className="hm-h2 hm-svc-title">
              {s.title}
            </h2>
          </div>
          <Link href={s.allHref} className="hm-svc-all" data-track="home_services_all">
            {s.all}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="hm-svc-grid">
          <Link href={s.main.href} className="hm-svc-main" data-track="home_services_vltd">
            <p className="hm-svc-tag">{s.main.tag}</p>
            <h3>{s.main.title}</h3>
            <p className="hm-svc-text">{s.main.text}</p>
            <ul className="hm-svc-chips">
              {s.main.chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <span className="hm-svc-cta">
              {s.main.cta}
              <ArrowRight aria-hidden="true" />
            </span>
          </Link>
          {s.cards.map((c) => (
            <Link key={c.art} href={c.href} className="hm-svc-card" data-track={`home_services_${c.art}`}>
              <div className={`hm-svc-art hm-svc-art--${c.art}`}>
                <Art k={c.art} />
              </div>
              <div className="hm-svc-body">
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
                <span className="hm-svc-go" aria-hidden="true">
                  <ArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
