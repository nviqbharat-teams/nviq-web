// "How it works" on the home page. Same picture-first idea as the needs grid:
// each step is a small drawing plus a time chip, so a visitor on a phone can
// follow the day at a glance and only read the line if they want to.
// Illustrations are inline SVG in the same flat style as the hero.
// Times are the ones already quoted elsewhere on the site.
import type { ReactNode } from "react";

/* ---------- illustrations ---------- */

function MessageArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <rect x="44" y="6" width="72" height="110" rx="13" fill="#18202E" />
      <rect x="50" y="14" width="60" height="94" rx="8" fill="#FFFFFF" />
      {/* outgoing bubble: number plate */}
      <rect x="62" y="24" width="42" height="24" rx="8" fill="#DCF8C6" />
      <rect x="67" y="29" width="32" height="14" rx="3" fill="#FFC83D" stroke="#18202E" strokeWidth="1.5" />
      <rect x="71" y="34.5" width="24" height="3" rx="1.5" fill="#18202E" />
      {/* reply bubble */}
      <rect x="56" y="56" width="44" height="26" rx="8" fill="#F2F4F7" />
      <rect x="62" y="63" width="26" height="4" rx="2" fill="#9AA3B5" />
      <text x="62" y="77" fontSize="10" fontWeight="800" fill="#0F8A4B" fontFamily="sans-serif">₹ price</text>
      {/* chat badge */}
      <circle cx="122" cy="96" r="16" fill="#25D366" />
      <path d="M114 96 q0 -8 8 -8 q8 0 8 8 q0 8 -8 8 l-6 2 2 -5 q-4 -2 -4 -5z" fill="#FFFFFF" />
    </svg>
  );
}

function FitterArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      {/* truck cab */}
      <rect x="18" y="34" width="72" height="56" rx="8" fill="#1D5BD8" />
      <rect x="28" y="42" width="34" height="22" rx="4" fill="#BFD3FA" />
      <rect x="8" y="80" width="92" height="10" rx="4" fill="#18202E" />
      <circle cx="36" cy="94" r="11" fill="#18202E" />
      <circle cx="36" cy="94" r="4" fill="#C5CBD6" />
      <circle cx="78" cy="94" r="11" fill="#18202E" />
      <circle cx="78" cy="94" r="4" fill="#C5CBD6" />
      {/* tracker box going in */}
      <rect x="104" y="40" width="38" height="28" rx="6" fill="#2A3352" />
      <circle cx="114" cy="60" r="3" fill="#34D399" />
      <circle cx="124" cy="60" r="3" fill="#60A5FA" />
      {/* panic button */}
      <circle cx="123" cy="88" r="11" fill="#E5484D" />
      <circle cx="123" cy="88" r="5" fill="#FFB4B6" />
      {/* wrench */}
      <path d="M96 22 l14 14" stroke="#18202E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="94" cy="20" r="7" fill="none" stroke="#18202E" strokeWidth="4" />
    </svg>
  );
}

function VahanArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      {/* certificate */}
      <rect x="34" y="10" width="78" height="100" rx="8" fill="#FFFFFF" stroke="#E6D9B5" strokeWidth="2" />
      <rect x="46" y="22" width="40" height="6" rx="3" fill="#18202E" />
      <rect x="46" y="36" width="54" height="4" rx="2" fill="#D9DEE6" />
      <rect x="46" y="46" width="48" height="4" rx="2" fill="#D9DEE6" />
      <rect x="46" y="56" width="52" height="4" rx="2" fill="#D9DEE6" />
      <text x="46" y="80" fontSize="11" fontWeight="800" fill="#1D5BD8" fontFamily="sans-serif">VAHAN</text>
      {/* green tick seal */}
      <circle cx="112" cy="86" r="20" fill="#0F8A4B" />
      <path d="M102 86 l7 7 13 -14" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* signal arcs */}
      <path d="M126 22 a14 14 0 0 1 14 14 M126 12 a24 24 0 0 1 24 24" stroke="#1D5BD8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="126" cy="36" r="3.5" fill="#1D5BD8" />
    </svg>
  );
}

function LiveArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <rect x="44" y="4" width="72" height="112" rx="13" fill="#18202E" />
      <rect x="50" y="12" width="60" height="96" rx="8" fill="#EAF1FE" />
      <path d="M50 42 H110 M50 76 H110 M70 12 V108 M92 12 V108" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M58 100 C58 78 82 80 82 60 S100 34 100 24" stroke="#1D5BD8" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="58" cy="100" r="4.5" fill="#1D5BD8" />
      <path d="M100 12 c-6 0 -10 4.5 -10 9 c0 7 10 14 10 14 s10 -7 10 -14 c0 -4.5 -4 -9 -10 -9z" fill="#E5484D" />
      <circle cx="100" cy="21" r="3.5" fill="#FFFFFF" />
      <rect x="112" y="52" width="44" height="20" rx="10" fill="#FFFFFF" />
      <circle cx="122" cy="62" r="3.5" fill="#10B981" />
      <text x="140" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18202E" fontFamily="sans-serif">Live</text>
    </svg>
  );
}

/* ---------- steps ---------- */

type Step = { when: string; title: string; text: string; tint: string; Art: () => ReactNode };

const STEPS: Step[] = [
  {
    when: "Today",
    title: "Send your vehicle number",
    text: "On WhatsApp or the form above. We reply with today's price and a time that suits you.",
    tint: "bg-[#E7F8EE]",
    Art: MessageArt,
  },
  {
    when: "30–45 min",
    title: "Technician comes to you",
    text: "At your home, yard, school or transport nagar. Tracker and 2 panic buttons fitted.",
    tint: "bg-[#EAF1FE]",
    Art: FitterArt,
  },
  {
    when: "About 1 hr",
    title: "Vahan is updated",
    text: "We activate the device and push it to Vahan. Your certificate is ready.",
    tint: "bg-[#FFF4D6]",
    Art: VahanArt,
  },
  {
    when: "Same day",
    title: "Track from your phone",
    text: "Log in to the NViQ app and see your vehicle live.",
    tint: "bg-[#EEF0FB]",
    Art: LiveArt,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F2F4F7] py-16 sm:py-24" aria-labelledby="steps-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="steps-title" className="font-display text-3xl font-semibold leading-[1.1] text-[#18202E] sm:text-[40px]">
            How it works
          </h2>
          <p className="text-slate-500 sm:text-lg">Usually done the same day. No RTO visit for the tracker.</p>
        </div>

        <ol className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const { Art } = s;
            return (
              <li
                key={s.title}
                className="grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-3xl border border-[#E3E7EE] bg-white sm:flex sm:flex-col"
              >
                <div className={`${s.tint} relative flex items-center justify-center p-2 sm:h-40 sm:p-3`}>
                  <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#18202E] font-display text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="h-24 w-full max-w-[180px] sm:h-full">
                    <Art />
                  </div>
                </div>
                <div className="flex flex-col p-4 sm:p-5 lg:p-6">
                  <span className="self-start rounded-full bg-[#18202E] px-2.5 py-0.5 text-xs font-semibold text-[#FFC83D]">{s.when}</span>
                  <h3 className="mt-2 font-display text-[17px] font-semibold leading-tight text-[#18202E] sm:text-xl">{s.title}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-slate-600 sm:text-sm sm:leading-relaxed">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
