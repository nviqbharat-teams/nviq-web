import { MessageCircle } from "lucide-react";
import GooglePlayBadge from "@/components/app/google-play-badge";
import SectionHead, { CTA_CLASS, CTA_LABEL } from "@/components/home/section-head";

// "One price covers all of it": shown as the quotation a buyer would get from us, line by line,
// next to a drawing of the kit that actually arrives. Same claims as before (vltd-price tool,
// truck kit, services page); no prices here, those are sent on WhatsApp.
// Group 03 is the only place the home page lists the app features, with the Play badge under it.

const INCLUDED: { group: string; items: [string, string][] }[] = [
  {
    group: "The device",
    items: [
      ["ARAI / ICAT certified AIS 140 tracker", "The VLTD the RTO accepts."],
      ["1 emergency panic button", "Wired in the cabin; an alert goes to the state emergency server."],
      ["Internal battery backup", "Keeps tracking when the vehicle battery is cut."],
      ["SIM and data for 1 year", "Already inside the device. No SIM to buy or recharge."],
    ],
  },
  {
    group: "Fitting and paperwork",
    items: [
      ["Fitting at your place", "A trained technician comes to you. No trip to a workshop."],
      ["Tamper-proof wiring", "Neat, hidden wiring with the ignition connection done right."],
      ["Vahan activation and certificate", "Device tagged to your chassis and the fitment certificate updated on Vahan."],
      ["State mining portal link", "Where your vehicle needs it for e-Ravanna or transit passes."],
    ],
  },
  {
    group: "The NViQ VLTD app",
    items: [
      ["Live location every 5 seconds", "See every vehicle on your phone, even on highways and in mines."],
      ["Route history and trip reports", "Every stop, halt and idle time, and daily km for billing and fuel checks."],
      ["Overspeed, geofence and ignition alerts", "Know at once when something is wrong."],
      ["Engine cut-off and live share link", "Stop a stolen vehicle; send a customer or family a live link."],
    ],
  },
  {
    group: "Plan and support",
    items: [
      ["Yearly plan", "Runs for one year and renews every year."],
      ["Renewal reminder", "We remind you before the plan is due, so tracking never stops."],
      ["Help if it goes offline", "Send your vehicle number; we check it remotely and help get it back online."],
      ["One place for help", "WhatsApp us for anything, before or after fitting."],
    ],
  },
];

const NOT_NEEDED = [
  "Stand in RTO queues to get the certificate updated",
  "Find a dealer, then a mechanic, then someone for Vahan",
  "Buy a new device when the old one fails",
];

const APP_GROUP = "The NViQ VLTD app";

const COUNT = INCLUDED.reduce((n, g) => n + g.items.length, 0);

export default function IncludedQuote({ waHref }: { waHref: string }) {
  return (
    <section className="relative overflow-x-clip bg-[#F2F4F7] py-16 sm:py-24" aria-labelledby="included-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
        {/* LEFT: heading, the kit, and the chores you skip */}
        <div>
        <div className="lg:sticky lg:top-24">
          <SectionHead
            id="included-title"
            eyebrow="What the yearly plan includes"
            title="One price covers all of it"
            sub="No separate bills for the device, the fitting and the Vahan work. This is the full list you get from us, line by line."
          />

          <KitDrawing />

          <div className="mt-8 max-w-md">
            <p className="text-sm font-bold text-[#18202E]">Off your to-do list</p>
            <ul className="mt-3 space-y-2.5">
              {NOT_NEEDED.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-slate-500">
                  <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 border-[#0F8A4B] bg-[#0F8A4B] text-white">
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                      <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="line-through decoration-slate-400 decoration-[1.5px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>

        {/* RIGHT: the quotation */}
        <div className="relative">
          <div
            className="relative bg-white shadow-[0_1px_0_rgba(24,32,46,0.04),0_24px_48px_-28px_rgba(24,32,46,0.35)]"
            style={{
              // torn-receipt bottom edge
              WebkitMaskImage: "radial-gradient(circle at 8px 100%, transparent 6px, #000 6.5px)",
              WebkitMaskSize: "16px 100%",
              WebkitMaskPosition: "0 0",
              maskImage: "radial-gradient(circle at 8px 100%, transparent 6px, #000 6.5px)",
              maskSize: "16px 100%",
            }}
          >
            {/* Header strip */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#18202E] px-6 pb-4 pt-6 sm:px-9 sm:pt-8">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-[#18202E]">
                  NV<span className="text-[#1D5BD8]">i</span>Q <span className="font-semibold text-slate-400">/</span> Quotation
                </p>
                <p className="mt-1 text-sm text-slate-500">AIS 140 VLTD &middot; per vehicle &middot; 1 year</p>
              </div>
              <p className="shrink-0 rounded-full bg-[#18202E] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                {COUNT} items
              </p>
            </div>

            {/* Line items */}
            <div className="px-6 sm:px-9">
              {INCLUDED.map(({ group, items }, gi) => (
                <div key={group} className="border-b border-dashed border-slate-300 py-6 last:border-b-0">
                  <h3 className="flex items-baseline gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    <span className="font-mono text-[#1D5BD8]">{String(gi + 1).padStart(2, "0")}</span>
                    {group}
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {items.map(([title, text]) => (
                      <li key={title}>
                        <div className="flex items-baseline gap-2">
                          <span className="font-semibold leading-snug text-[#18202E]">{title}</span>
                          <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-3px] border-b-2 border-dotted border-slate-300" />
                          <span className="shrink-0 font-mono text-[12px] font-semibold uppercase tracking-wide text-[#0F8A4B]">Included</span>
                        </div>
                        <p className="mt-0.5 max-w-[46ch] text-[14px] leading-relaxed text-slate-500">{text}</p>
                      </li>
                    ))}
                  </ul>
                  {group === APP_GROUP && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                      <GooglePlayBadge placement="home_included_app" size="sm" />
                      <p className="text-[14px] text-slate-500">Free on Android, included with your yearly plan.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="bg-[#F8FAFC] px-6 pb-12 pt-6 sm:px-9">
              <div className="flex items-baseline justify-between gap-4 border-t-2 border-[#18202E] pt-4">
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#18202E]">Total</span>
                <span className="font-display text-2xl font-bold text-[#18202E] sm:text-3xl">One yearly price</span>
              </div>
              <p className="mt-1 text-right text-sm text-slate-500">Renews every year. No extra bill for fitting or Vahan.</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track="home_included_whatsapp"
                className={`${CTA_CLASS} mt-6 w-full`}
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {CTA_LABEL}
              </a>
            </div>
          </div>

          {/* Certification stamp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[118px] left-[24%] hidden h-28 w-28 rotate-[-14deg] items-center justify-center rounded-full border-[3px] border-double border-[#1D5BD8]/70 text-center text-[#1D5BD8]/80 sm:flex"
          >
            <span className="flex flex-col items-center leading-none">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">ARAI / ICAT</span>
              <span className="mt-1 font-display text-lg font-bold uppercase">Certified</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em]">AIS 140</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Flat-lay drawing of what arrives: tracker, panic button, SIM, and the app on a phone. */
function KitDrawing() {
  const label = "rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#18202E] shadow-sm ring-1 ring-black/5";
  return (
    <figure className="relative mt-8 max-w-md overflow-hidden rounded-2xl border border-[#E3E7EE] bg-white p-5" aria-label="The NViQ kit: AIS 140 tracker, panic button, SIM with data, and the app">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(#D9DEE6_1px,transparent_1px)] [background-size:14px_14px]" aria-hidden="true" />
      <svg viewBox="0 0 400 250" className="relative w-full" aria-hidden="true">
        {/* tracker box */}
        <g transform="translate(28 46)">
          <rect x="6" y="10" width="170" height="104" rx="10" fill="#0E1420" opacity="0.18" />
          <rect width="170" height="104" rx="10" fill="#1B2333" />
          <rect x="10" y="10" width="150" height="84" rx="6" fill="#232D40" />
          <text x="22" y="40" fill="#FFFFFF" fontSize="17" fontWeight="700" fontFamily="sans-serif">NViQ</text>
          <text x="22" y="58" fill="#93A3BF" fontSize="10" fontFamily="sans-serif">AIS 140 VLTD</text>
          <circle cx="132" cy="30" r="4" fill="#22C55E" />
          <circle cx="146" cy="30" r="4" fill="#3B82F6" />
          <rect x="22" y="70" width="70" height="4" rx="2" fill="#3A465C" />
          <rect x="22" y="78" width="48" height="4" rx="2" fill="#3A465C" />
          {/* harness */}
          <path d="M170 74 C200 74 200 150 232 150" stroke="#1B2333" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M60 104 C60 150 110 170 150 176" stroke="#C2410C" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        {/* panic button */}
        <g transform="translate(176 196)">
          <ellipse cx="22" cy="10" rx="26" ry="10" fill="#0E1420" opacity="0.15" />
          <rect x="-4" y="-20" width="52" height="34" rx="8" fill="#F3F4F6" stroke="#D1D5DB" />
          <circle cx="22" cy="-3" r="12" fill="#DC2626" />
          <circle cx="22" cy="-5" r="9" fill="#EF4444" />
        </g>
        {/* SIM card */}
        <g transform="translate(268 160) rotate(-8)">
          <path d="M0 0 H52 L62 10 V70 H0 Z" fill="#FFFFFF" stroke="#D6D3CC" />
          <rect x="14" y="22" width="32" height="26" rx="4" fill="#E2B33C" />
          <path d="M14 35 H46 M30 22 V48" stroke="#B8891F" strokeWidth="1.5" />
        </g>
        {/* phone with app */}
        <g transform="translate(268 18) rotate(6)">
          <rect x="4" y="6" width="96" height="150" rx="16" fill="#0E1420" opacity="0.15" />
          <rect width="96" height="150" rx="16" fill="#18202E" />
          <rect x="6" y="8" width="84" height="134" rx="11" fill="#EEF1EC" />
          <path d="M6 50 H90 M6 100 H90 M36 8 V142 M66 8 V142" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M16 126 C30 118 40 128 52 102 S70 60 78 54" stroke="#1D5BD8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="78" cy="54" r="5" fill="#1D5BD8" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="12" y="16" width="44" height="12" rx="2" fill="#1D5BD8" />
        </g>
      </svg>
      <figcaption className="relative mt-1 flex flex-wrap gap-2">
        <span className={label}>AIS 140 tracker</span>
        <span className={label}>Panic button</span>
        <span className={label}>SIM + 1 yr data</span>
        <span className={label}>Live app</span>
      </figcaption>
    </figure>
  );
}
