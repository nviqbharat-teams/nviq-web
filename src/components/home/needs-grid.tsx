// "What do you need help with?" on the home page. Picture-first: a visitor on a
// phone should recognise their situation from the drawing and a few words, then
// tap. The main service (VLTD for fitness/permit) is a plain, text-led card that
// says what happens and how long it takes.
// Illustrations are inline SVG in the same flat style as the hero (no downloads).
// Only claims already made elsewhere on the site.
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

const focus = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";

/* ---------- illustrations ---------- */

function ReplaceArt() {
  return (
    <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
      <rect x="14" y="34" width="70" height="50" rx="10" fill="#C5CBD6" />
      <rect x="26" y="50" width="30" height="5" rx="2.5" fill="#9AA3B5" />
      <circle cx="80" cy="34" r="12" fill="#E5484D" />
      <path d="M75 29 l10 10 M85 29 l-10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M96 60 H124" stroke="#1D5BD8" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
      <path d="M120 52 l10 8 -10 8" stroke="#1D5BD8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="138" y="34" width="70" height="50" rx="10" fill="#2A3352" />
      <circle cx="152" cy="72" r="3.5" fill="#34D399" />
      <circle cx="164" cy="72" r="3.5" fill="#60A5FA" />
      <circle cx="204" cy="34" r="12" fill="#0F8A4B" />
      <path d="M198 34 l4 4 8 -8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function TrackArt() {
  return (
    <svg viewBox="0 0 220 136" className="h-full w-full" aria-hidden="true">
      {/* phone */}
      <rect x="70" y="4" width="80" height="128" rx="14" fill="#18202E" />
      <rect x="76" y="12" width="68" height="114" rx="9" fill="#EAF1FE" />
      {/* streets */}
      <path d="M76 46 H144 M76 84 H144 M98 12 V126 M124 12 V126" stroke="#FFFFFF" strokeWidth="6" />
      {/* route */}
      <path d="M86 116 C86 90 112 92 112 70 S134 40 134 26" stroke="#1D5BD8" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="86" cy="116" r="5" fill="#1D5BD8" />
      <path d="M134 14 c-7 0 -11 5 -11 10 c0 8 11 16 11 16 s11 -8 11 -16 c0 -5 -4 -10 -11 -10z" fill="#E5484D" />
      <circle cx="134" cy="24" r="4" fill="#fff" />
      {/* live chip */}
      <rect x="152" y="54" width="58" height="22" rx="11" fill="#FFFFFF" />
      <circle cx="164" cy="65" r="4" fill="#10B981" />
      <text x="190" y="69.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18202E" fontFamily="sans-serif">Live</text>
    </svg>
  );
}

function PapersArt() {
  return (
    <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
      <rect x="62" y="22" width="78" height="96" rx="8" fill="#E2D6B8" transform="rotate(-8 101 70)" />
      <rect x="72" y="16" width="78" height="96" rx="8" fill="#FFFFFF" stroke="#E6D9B5" strokeWidth="2" />
      <rect x="84" y="30" width="44" height="6" rx="3" fill="#18202E" />
      <rect x="84" y="44" width="54" height="4" rx="2" fill="#D9DEE6" />
      <rect x="84" y="54" width="48" height="4" rx="2" fill="#D9DEE6" />
      <rect x="84" y="64" width="52" height="4" rx="2" fill="#D9DEE6" />
      {/* stamp */}
      <circle cx="128" cy="92" r="17" fill="none" stroke="#0F8A4B" strokeWidth="3" />
      <path d="M120 92 l6 6 10 -11" stroke="#0F8A4B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* tags */}
      {[
        ["Fitness", 162, 30],
        ["Permit", 166, 58],
        ["RC · NOC", 160, 86],
      ].map(([t, x, y]) => (
        <g key={t as string}>
          <rect x={(x as number) - 4} y={y as number} width="56" height="20" rx="10" fill="#FFC83D" />
          <text x={(x as number) + 24} y={(y as number) + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill="#18202E" fontFamily="sans-serif">{t}</text>
        </g>
      ))}
    </svg>
  );
}

function PartnerArt() {
  return (
    <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
      {/* price tag */}
      <path d="M40 30 H116 L144 60 L116 90 H40 Q30 90 30 80 V40 Q30 30 40 30Z" fill="#1D5BD8" />
      <circle cx="122" cy="60" r="6" fill="#EEF0FB" />
      <text x="76" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">₹</text>
      {/* partner badge */}
      <circle cx="170" cy="62" r="30" fill="#FFC83D" />
      <circle cx="170" cy="62" r="22" fill="#FFFFFF" />
      <path d="M170 48 l4.2 8.6 9.4 1.4 -6.8 6.6 1.6 9.4 -8.4 -4.4 -8.4 4.4 1.6 -9.4 -6.8 -6.6 9.4 -1.4z" fill="#FFC83D" />
      <path d="M156 88 l-6 22 12 -6 8 10 4 -22z M184 88 l6 22 -12 -6 -8 10 -4 -22z" fill="#1D5BD8" />
    </svg>
  );
}

/* ---------- tiles ---------- */

type Need = { title: string; hint: string; href: string; tint: string; Art: () => ReactNode };

const NEEDS: Need[] = [
  { title: "Old VLTD stopped working", hint: "New device, Vahan same day", href: "/guides/vltd-replacement", tint: "bg-[#FDECEC]", Art: ReplaceArt },
  { title: "Track my vehicles live", hint: "Live map, theft alerts", href: "/gps-tracking", tint: "bg-[#EAF1FE]", Art: TrackArt },
  { title: "Fitness, permit, RC, NOC", hint: "We handle the RTO work", href: "/rto-services", tint: "bg-[#FFF4D6]", Art: PapersArt },
  { title: "I'm an RTO agent", hint: "Wholesale partner rates", href: "/rto-partner", tint: "bg-[#EEF0FB]", Art: PartnerArt },
];

// What actually happens, in order, with the times we already quote elsewhere.
const VLTD_STEPS = [
  { when: "30–45 min", what: "Technician fits the AIS 140 tracker and 2 panic buttons at your yard, depot or home." },
  { when: "About 1 hr", what: "Device is activated and the fitment is updated on Vahan. Certificate is ready." },
  { when: "Same day", what: "Take the vehicle for fitness or file the permit." },
];

function MainTile() {
  return (
    <Link
      href="/vltd"
      data-track="home_need_vltd"
      className={`group flex flex-col rounded-3xl bg-[#18202E] p-6 text-white sm:col-span-2 sm:p-8 lg:row-span-2 ${focus}`}
    >
      <p className="text-sm font-semibold text-[#FFC83D]">AIS 140 VLTD fitment</p>
      <h3 className="mt-2 font-display text-[30px] font-bold leading-[1.05] sm:text-[40px]">VLTD for fitness or permit</h3>
      <p className="mt-3 max-w-md leading-relaxed text-white/75 sm:text-lg">
        The RTO won&rsquo;t pass fitness or issue a permit until a certified tracker shows on Vahan. Here&rsquo;s how it goes with us.
      </p>

      <ol className="mt-6 border-t border-white/15 sm:mt-8">
        {VLTD_STEPS.map((s) => (
          <li key={s.when} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-white/15 py-3.5 sm:grid-cols-[8rem_1fr] sm:py-4">
            <span className="font-display text-lg font-semibold text-[#FFC83D]">{s.when}</span>
            <span className="leading-snug text-white/85">{s.what}</span>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-sm text-white/60">Trucks, buses, taxis, school vans. ARAI / ICAT certified device.</p>

      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-white underline decoration-[#FFC83D] decoration-2 underline-offset-4">
        See price and details
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
      </span>
    </Link>
  );
}

function Tile({ need }: { need: Need }) {
  const { Art } = need;
  return (
    <Link
      href={need.href}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-[#E3E7EE] bg-white transition-shadow duration-200 hover:shadow-[0_18px_40px_-20px_rgba(24,32,46,0.45)] motion-reduce:transition-none ${focus}`}
    >
      <div className={`${need.tint} flex h-28 items-center justify-center px-3 pt-3 sm:h-36`}>
        <div className="h-full w-full max-w-[220px] transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none">
          <Art />
        </div>
      </div>
      <div className="flex flex-1 items-end justify-between gap-2 p-4 sm:p-5 lg:p-6">
        <div>
          <h3 className="font-display text-[17px] font-semibold leading-tight text-[#18202E] sm:text-xl">{need.title}</h3>
          <p className="mt-1 text-[13px] text-slate-500 sm:text-sm">{need.hint}</p>
        </div>
        <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#18202E] transition-colors group-hover:bg-[#1D5BD8] group-hover:text-white sm:flex">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function NeedsGrid() {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="needs-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="needs-title" className="font-display text-3xl font-semibold leading-[1.1] text-[#18202E] sm:text-[40px]">
            What do you need help with?
          </h2>
          <p className="text-slate-500 sm:text-lg">Tap the one that sounds like you.</p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4 lg:grid-rows-2">
          <li className="col-span-2 flex lg:row-span-2 [&>a]:flex-1">
            <MainTile />
          </li>
          {NEEDS.map((n) => (
            <li key={n.href} className="flex [&>a]:flex-1">
              <Tile need={n} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
