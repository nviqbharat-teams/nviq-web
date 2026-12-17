"use client";

// Deadline checker for the e-challan guide. Rule 167: day 45 is the last day to pay or
// contest, day 75 the last day to pay (or for the authority to decide a contest).
import { useId, useState } from "react";
import { Truck } from "lucide-react";

const DAY = 86_400_000;
const SPAN = 120; // days drawn on the road
const pos = (day: number) => `${(Math.min(Math.max(day, 0), SPAN) / SPAN) * 100}%`;

const T = {
  en: {
    title: "Find your last date",
    label: "Date the challan was issued",
    start: "Challan issued",
    startText: "The count starts on this day, not when you see the SMS.",
    day: (n: number) => `Day ${n}`,
    first: "Last day to pay or contest",
    second: "Last day to pay if you did nothing. If you contested and have no decision by now, the challan ceases to have effect.",
    blocked: "Still unpaid after this",
    blockedText: "The vehicle can be flagged \"Not to be Transacted\" until you pay.",
    empty: "Enter the issue date printed on the challan.",
    future: "This date is in the future. Check the issue date on the challan.",
    left45: (n: number) => (n === 0 ? "Today is the last day to pay or contest." : `${n} ${n === 1 ? "day" : "days"} left to pay or contest.`),
    left75: (n: number) => (n === 0 ? "Day 45 has passed. Today is the last day to pay." : `Day 45 has passed. ${n} ${n === 1 ? "day" : "days"} left to pay.`),
    over: "Both dates have passed. If you did not contest it, pay the challan to clear the vehicle.",
    note: "Counted under Rule 167. If your challan shows a different date, follow the challan.",
  },
  hi: {
    title: "अपनी आखिरी तारीख जानें",
    label: "चालान जारी होने की तारीख",
    start: "चालान जारी",
    startText: "गिनती इसी दिन से शुरू होती है, SMS देखने के दिन से नहीं।",
    day: (n: number) => `दिन ${n}`,
    first: "भरने या चुनौती देने का आखिरी दिन",
    second: "कुछ नहीं किया तो भरने का आखिरी दिन। चुनौती दी है और तब तक फैसला नहीं आया, तो चालान का असर खत्म हो जाता है।",
    blocked: "इसके बाद भी बकाया",
    blockedText: "चालान भरने तक गाड़ी पर \"Not to be Transacted\" लग सकता है।",
    empty: "चालान पर छपी जारी होने की तारीख डालें।",
    future: "यह तारीख आगे की है। चालान पर जारी होने की तारीख फिर से देखें।",
    left45: (n: number) => (n === 0 ? "भरने या चुनौती देने का आज आखिरी दिन है।" : `भरने या चुनौती देने के लिए ${n} दिन बाकी हैं।`),
    left75: (n: number) => (n === 0 ? "45 दिन निकल गए हैं। भरने का आज आखिरी दिन है।" : `45 दिन निकल गए हैं। भरने के लिए ${n} दिन बाकी हैं।`),
    over: "दोनों तारीखें निकल गई हैं। चुनौती नहीं दी थी तो गाड़ी का काम चलाने के लिए चालान भरें।",
    note: "गिनती नियम 167 के अनुसार है। चालान पर अलग तारीख लिखी हो तो उसी को मानें।",
  },
} as const;

export function ChallanDeadline({ lang }: { lang: "en" | "hi" }) {
  const t = T[lang];
  const id = useId();
  const [value, setValue] = useState("");

  const issued = value ? Date.parse(`${value}T00:00:00Z`) : NaN;
  const valid = !Number.isNaN(issued);
  let elapsed = 0;
  if (valid) {
    const now = new Date();
    elapsed = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - issued) / DAY);
  }
  const date = (n: number) =>
    new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(issued + n * DAY);

  const status = !valid ? t.empty : elapsed < 0 ? t.future : elapsed <= 45 ? t.left45(45 - elapsed) : elapsed <= 75 ? t.left75(75 - elapsed) : t.over;
  const late = valid && elapsed > 45;

  return (
    <div className="rounded-[18px] border-[3px] border-[#18202E] bg-white p-5 text-[#18202E] sm:p-8">
      <div className="grid gap-5 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-end md:gap-10">
        <div>
          <h2 className="font-display text-2xl font-bold leading-tight">{t.title}</h2>
          <label htmlFor={id} className="mt-3 block text-sm font-medium text-slate-700">
            {t.label}
          </label>
          <input
            id={id}
            type="date"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="mt-1.5 h-12 w-full rounded-[10px] border-2 border-[#18202E] bg-white px-3 text-base font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]"
          />
        </div>
        <p role="status" className={`font-display text-2xl font-bold leading-tight sm:text-3xl ${late ? "text-[#B3261E]" : ""}`}>
          {status}
        </p>
      </div>

      {/* The road: 120 days from left to right, with the truck at today. */}
      <div className="relative mt-12 h-9 rounded-[8px] bg-[#18202E]" aria-hidden="true">
        <span className="absolute inset-x-3 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#fff_0_16px,transparent_16px_30px)]" />
        <span className="absolute inset-y-0 right-0 rounded-r-[8px] bg-[#B3261E]" style={{ left: pos(75) }} />
        {[45, 75].map((d) => (
          <span key={d} className="absolute -bottom-2 -top-2 w-[5px] -translate-x-1/2 rounded-full bg-[#FFC61A] ring-2 ring-[#18202E]" style={{ left: pos(d) }} />
        ))}
        <span
          className="absolute bottom-full mb-1 -translate-x-1/2 transition-[left] duration-700 ease-out motion-reduce:transition-none"
          style={{ left: `clamp(14px, ${pos(valid ? elapsed : 0)}, calc(100% - 14px))` }}
        >
          <Truck className="h-7 w-7" strokeWidth={2} />
        </span>
      </div>

      {/* Column widths match the road, so each label starts under its marker. */}
      <ol className="mt-5 grid gap-5 md:grid-cols-[37.5fr_25fr_19.5fr_18fr] md:gap-0 md:[&>li]:pr-5">
        {[
          { day: t.start, n: 0, text: t.startText },
          { day: t.day(45), n: 45, text: t.first },
          { day: t.day(75), n: 75, text: t.second },
        ].map((s) => (
          <li key={s.n}>
            <p className="font-display text-xl font-bold leading-tight">{valid ? date(s.n) : s.day}</p>
            <p className="mt-1 max-w-[34ch] text-sm leading-relaxed text-slate-700">
              {valid && <span className="font-semibold">{s.day}. </span>}
              {s.text}
            </p>
          </li>
        ))}
        <li>
          <p className="font-display text-xl font-bold leading-tight text-[#B3261E]">{t.blocked}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">{t.blockedText}</p>
        </li>
      </ol>
      <p className="mt-5 text-sm text-slate-600">{t.note}</p>
    </div>
  );
}
