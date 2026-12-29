// Home hero in the style of a travel site: a wide sunrise-over-the-highway
// scene, the H1, three proof pills and the 4-field quote bar. Everything that sells
// (H1, pills, form, price line) fits in the first 600px on phones and laptops: on short
// or narrow screens the block starts at the top instead of being centred. The
// scene is inline SVG so it costs no image download and stays sharp everywhere.
import { BadgeCheck } from "lucide-react";
import PlateLeadForm from "@/components/home/plate-lead-form";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";
import { STARTING_PRICE_INR, formatInr } from "@/lib/pricing";

// Side-view vehicles, all facing right, drawn to sit on the foreground road.
const wheel = (cx: number, cy: number, r = 11) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r={r} fill="#0B1020" />
    <circle cx={cx} cy={cy} r={r * 0.45} fill="#9AA3B5" />
  </g>
);

function Truck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 230 92" className={className} aria-hidden="true">
      <rect x="2" y="6" width="150" height="62" rx="4" fill="#F4F6FA" />
      <rect x="2" y="58" width="150" height="10" fill="#D5DAE3" />
      <text x="77" y="44" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1D5BD8" fontFamily="sans-serif">NViQ</text>
      <rect x="152" y="62" width="10" height="6" fill="#2A3352" />
      <path d="M160 24 H198 Q206 24 210 34 L222 52 V72 H160Z" fill="#1D5BD8" />
      <path d="M180 30 H198 Q202 30 205 36 L213 50 H180Z" fill="#BFDBFE" />
      <rect x="216" y="60" width="8" height="5" rx="1" fill="#FFE9A8" />
      <rect x="160" y="68" width="66" height="6" fill="#18202E" />
      {[wheel(32, 76), wheel(60, 76), wheel(124, 76), wheel(200, 76)]}
    </svg>
  );
}

function Bus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 92" className={className} aria-hidden="true">
      <rect x="2" y="8" width="202" height="64" rx="12" fill="#E5484D" />
      <rect x="2" y="54" width="202" height="6" fill="#FFFFFF" opacity="0.85" />
      {[14, 46, 78, 110, 142].map((x) => (
        <rect key={x} x={x} y="18" width="26" height="22" rx="3" fill="#CDE4FF" />
      ))}
      <path d="M176 18 H196 Q202 18 202 26 V44 H176Z" fill="#CDE4FF" />
      <rect x="196" y="62" width="8" height="5" rx="1" fill="#FFE9A8" />
      {[wheel(40, 76, 12), wheel(166, 76, 12)]}
    </svg>
  );
}

function Taxi({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 76" className={className} aria-hidden="true">
      <rect x="58" y="6" width="26" height="9" rx="2" fill="#18202E" />
      <text x="71" y="13.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFC83D" fontFamily="sans-serif">TAXI</text>
      <path d="M8 48 Q8 38 20 36 L40 34 L56 16 H98 Q106 16 112 24 L124 36 Q142 38 144 48 V58 H8Z" fill="#FFC83D" />
      <path d="M46 34 L60 21 H76 V34Z M82 21 H96 Q101 21 105 26 L112 34 H82Z" fill="#1F2A44" />
      <rect x="8" y="48" width="136" height="4" fill="#18202E" opacity="0.8" />
      <rect x="136" y="40" width="7" height="5" rx="1" fill="#FFF4D6" />
      {[wheel(36, 60, 11), wheel(116, 60, 11)]}
    </svg>
  );
}

function Tipper({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 92" className={className} aria-hidden="true">
      {/* tipping body with a load of stone */}
      <path d="M14 20 Q40 6 74 10 Q104 8 128 18 Z" fill="#B08968" />
      <path d="M6 20 H134 L128 64 H14Z" fill="#F59E0B" />
      <path d="M6 20 H134 L132 30 H8Z" fill="#D97706" />
      <text x="70" y="50" textAnchor="middle" fontSize="13" fontWeight="800" fill="#18202E" fontFamily="sans-serif">MINES</text>
      <rect x="128" y="58" width="12" height="8" fill="#2A3352" />
      <path d="M138 26 H172 Q180 26 184 36 L194 54 V72 H138Z" fill="#1F2A44" />
      <path d="M154 32 H172 Q176 32 179 38 L186 52 H154Z" fill="#BFDBFE" />
      <rect x="188" y="60" width="7" height="5" rx="1" fill="#FFE9A8" />
      <rect x="10" y="64" width="184" height="8" fill="#18202E" />
      {[wheel(36, 76, 12), wheel(66, 76, 12), wheel(168, 76, 12)]}
    </svg>
  );
}

function SchoolVan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 82" className={className} aria-hidden="true">
      <path d="M4 18 Q4 8 14 8 H112 Q122 8 130 18 L150 42 Q156 44 156 52 V64 H4Z" fill="#F59E0B" />
      {[12, 40, 68].map((x) => (
        <rect key={x} x={x} y="16" width="22" height="18" rx="3" fill="#FEF3C7" />
      ))}
      <path d="M98 16 H114 Q118 16 122 20 L136 38 H98Z" fill="#FEF3C7" />
      <text x="54" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#18202E" fontFamily="sans-serif">SCHOOL</text>
      <rect x="148" y="48" width="7" height="5" rx="1" fill="#FFF4D6" />
      {[wheel(34, 66, 11), wheel(126, 66, 11)]}
    </svg>
  );
}

// Every tag says the same thing on purpose: each vehicle has a live AIS 140 VLTD.
const FLEET = [
  { name: "Truck", Art: Truck, size: "w-[84px] sm:w-[170px] lg:w-[210px] short:lg:w-[164px]" },
  { name: "Mining tipper", Art: Tipper, size: "w-[78px] sm:w-[150px] lg:w-[184px] short:lg:w-[146px]" },
  { name: "Bus", Art: Bus, size: "w-[80px] sm:w-[156px] lg:w-[190px] short:lg:w-[150px]" },
  { name: "Taxi", Art: Taxi, size: "hidden sm:block sm:w-[110px] lg:w-[136px] short:lg:w-[110px]" },
  { name: "School van", Art: SchoolVan, size: "hidden lg:block lg:w-[148px] short:lg:w-[118px]" },
];

/** Foreground highway with the vehicles we track, each tagged live. */
function FleetRoad() {
  return (
    <div className="absolute inset-x-0 bottom-0" aria-hidden="true">
      <div className="relative mx-auto flex max-w-6xl items-end justify-around px-2">
        {FLEET.map(({ name, Art, size }) => (
          <div
            key={name}
            className={`flex flex-col items-center ${size.includes("hidden lg:") ? "hidden lg:flex" : size.includes("hidden") ? "hidden sm:flex" : ""}`}
          >
            <span className="mb-1.5 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] sm:mb-2 sm:px-2.5 sm:py-1 font-bold text-[var(--hm-ink)] shadow-lg sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {name}
              <span className="hidden font-semibold text-emerald-700 sm:inline">· VLTD live</span>
            </span>
            <span className="mb-1 h-2 w-px bg-white/60 sm:h-3" />
            <Art className={`${size.replace(/hidden (sm|lg):block /, "")} relative -mb-[6px] h-auto drop-shadow-[0_10px_12px_rgba(0,0,0,0.45)]`} />
          </div>
        ))}
      </div>
      {/* asphalt with a dashed centre line */}
      <div className="h-10 bg-[var(--hm-ink-deep)] sm:h-16">
        <div className="h-1 bg-[var(--hm-ink-deep)]" />
        <div className="mt-3.5 h-[3px] bg-[repeating-linear-gradient(90deg,#FFD27A_0_36px,transparent_36px_72px)] opacity-80 sm:mt-6" />
      </div>
    </div>
  );
}

function HighwayScene() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="th-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b0911" />
          <stop offset="0.45" stopColor="#6a1d2c" />
          <stop offset="0.72" stopColor="#c2482b" />
          <stop offset="0.86" stopColor="#e2a06a" />
        </linearGradient>
        <radialGradient id="th-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.35" stopColor="#FFD27A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFB45E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="th-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1624" />
          <stop offset="1" stopColor="#2b0911" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#th-sky)" />
      <circle cx="1060" cy="590" r="230" fill="url(#th-sun)" />
      <circle cx="1060" cy="590" r="58" fill="#FFF1CC" />

      {/* far, mid and near hills */}
      <path d="M0 640 L120 590 L230 615 L360 560 L470 600 L600 548 L720 596 L860 552 L980 600 L1110 560 L1240 604 L1340 572 L1440 600 V900 H0Z" fill="#7a3e4b" />
      <path d="M0 680 Q180 620 340 664 T660 650 T980 668 T1300 640 T1440 656 V900 H0Z" fill="#4a1624" />
      <path d="M0 720 Q240 684 480 708 T960 704 T1440 714 V900 H0Z" fill="#2b0911" />

    </svg>
  );
}

export default function TravelHero({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang].hero;
  return (
    <section className="relative isolate flex min-h-[540px] sm:h-[calc(100svh-57px)] sm:min-h-[600px] sm:max-h-[960px] xl:h-[100svh] flex-col overflow-hidden pt-16 text-white">
      <HighwayScene />
      <FleetRoad />
      {/* keeps the text readable over the brightest part of the sky */}
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(10,22,48,0.55),transparent_65%)]" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-start px-4 pb-[150px] pt-6 text-center sm:justify-center sm:px-6 sm:pb-[190px] lg:pb-[205px] short:justify-start short:pt-5 short:sm:pb-[150px]">
        <p className="hidden rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-white/90 ring-1 ring-inset ring-white/20 backdrop-blur-sm sm:block short:hidden">
          {t.badge}
        </p>

        <h1 className="text-balance font-display text-[26px] font-bold leading-[1.1] drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:mt-5 sm:text-[38px] lg:text-[50px] short:mt-0 short:lg:text-[42px]">
          {t.h1Lead} <span className="text-[var(--hm-gold)]">{t.h1Accent}</span>
        </h1>

        <ul className="mt-3 flex flex-wrap justify-center gap-1.5 sm:mt-4 sm:gap-2" aria-label={lang === "hi" ? "हमारी खूबियां" : "Why NViQ"}>
          {t.pills.map((p) => (
            <li
              key={p}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm sm:px-3 sm:text-sm"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-[var(--hm-gold)] sm:h-4 sm:w-4" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-4 w-full max-w-5xl sm:mt-6 short:mt-4">
          <PlateLeadForm lang={lang} />
        </div>

        {/* Price anchor: the real starting price once the owner sets it (src/lib/pricing.ts). */}
        <p className="mt-3 text-[13px] font-medium text-white/90 sm:text-sm">
          {STARTING_PRICE_INR ? (
            <span className="font-bold text-[var(--hm-gold)]">{t.priceFrom(formatInr(STARTING_PRICE_INR))}</span>
          ) : (
            <>
              <span className="sm:hidden">{t.priceNoneShort}</span>
              <span className="hidden sm:inline">{t.priceNone}</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
