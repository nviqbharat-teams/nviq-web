"use client";

import { useId, useState } from "react";
import { AlertTriangle, Calendar, Check, CheckCircle2, ClipboardCheck, IndianRupee, Truck } from "lucide-react";

type VehicleCategory = "heavy" | "medium" | "lmv" | "three_wheeler";
type AgeBand = "under8" | "y8_10" | "y10_15" | "y15_20" | "over20";
type PermitKind = "psv" | "np" | "other";
type Tab = "fee" | "elv" | "checklist";
type Lang = "en" | "hi";

const T = {
  en: {
    ariaSection: "2026 FC & ATS Legal Reference Tool",
    eyebrow: "2026 FC & ATS tool",
    heading: "Check fee slab, 180-day ELV rule & readiness",
    ariaTabs: "Fitness tool tabs",
    tabFee: "Fee & Validity",
    tabElv: "180-Day ELV Clock",
    tabChecklist: (n: number) => `Checklist (${n}/10)`,
    categories: [
      { id: "heavy" as const, label: "Heavy (Truck / Bus)", sub: "Heavy goods / passenger" },
      { id: "medium" as const, label: "Medium Goods / Bus", sub: "Medium goods / passenger" },
      { id: "lmv" as const, label: "LMV (Taxi / Pickup)", sub: "Light motor vehicle" },
      { id: "three_wheeler" as const, label: "Three-Wheeler", sub: "Auto-rickshaw" },
    ],
    ageBands: [
      { id: "under8" as const, label: "Under 8 yrs" },
      { id: "y8_10" as const, label: "8–10 yrs" },
      { id: "y10_15" as const, label: "10–15 yrs" },
      { id: "y15_20" as const, label: "15–20 yrs" },
      { id: "over20" as const, label: "Over 20 yrs" },
    ],
    permitKinds: [
      { id: "psv" as const, label: "Public service (Bus, school bus, taxi, cab)" },
      { id: "np" as const, label: "National permit goods vehicle" },
      { id: "other" as const, label: "Other / State-permit goods vehicle" },
    ],
    fees: {
      heavy: {
        under8: "Check Vahan / ATS screen (below 10+ yr slab)",
        y8_10: "Check Vahan / ATS screen (below 10+ yr slab)",
        y10_15: "₹1,000",
        y15_20: "Confirm on ATS screen (₹1,500–₹12,500 reported)",
        over20: "₹25,000",
      },
      medium: {
        under8: "Check Vahan / ATS screen (below 10+ yr slab)",
        y8_10: "Check Vahan / ATS screen (below 10+ yr slab)",
        y10_15: "₹1,000",
        y15_20: "Confirm on ATS screen before paying",
        over20: "₹20,000",
      },
      lmv: {
        under8: "Check Vahan / ATS screen (below 10+ yr slab)",
        y8_10: "Check Vahan / ATS screen (below 10+ yr slab)",
        y10_15: "₹600",
        y15_20: "Confirm on ATS screen before paying",
        over20: "₹15,000",
      },
      three_wheeler: {
        under8: "Check Vahan / ATS screen (below 10+ yr slab)",
        y8_10: "Check Vahan / ATS screen (below 10+ yr slab)",
        y10_15: "₹600",
        y15_20: "Confirm on ATS screen before paying",
        over20: "₹7,000",
      },
    },
    step1: "1. Vehicle category",
    step2: "2. Age from first registration date on Vahan",
    step3: "3. Vehicle / permit type",
    feeLabel: "Rule 81 Test Fee",
    feeNote: "Test fee only (G.S.R. 850(E)). Certificate, ATS & state charges extra. Re-tests cost full fee.",
    validityLabel: "FC Validity",
    every2: "Every 2 years (up to 8 yrs)",
    every1: "Every 1 year (over 8 yrs)",
    validityNote: "Book ATS up to 60 days before expiry. Late fee ₹50/day where collected.",
    vltdLabel: "VLTD & Challan Rule",
    vltdStatus: {
      psv: "VLTD + panic button mandatory on Vahan",
      np: "VLTD checked for NP; confirm state rule",
      other: "VLTD depends on state / cargo rule",
    },
    vltdNote: {
      psv: "Supreme Court (13 May 2026): no FC or permit without verified VLTD. Unpaid e-challans also block FC (28 Sep 2026).",
      np: "National-permit vehicles require Rule 125H VLTD on Vahan. Unpaid e-challans block FC (SC, 28 Sep 2026).",
      other: "Check your state's Rule 125H / mining rules. Unpaid e-challans block FC in all states (SC, 28 Sep 2026).",
    },
    unfitLabel: "Date of first unfit result",
    expiryLabel: "Previous FC expiry date (if later than 180 days)",
    elvEmpty: "Enter the first unfit result date (and previous FC expiry if not yet expired) to calculate the ELV cutoff: 180 days from unfit result OR current FC expiry, whichever is later.",
    elvFuture: "The selected unfit date is in the future. Pick the date the test failed.",
    elvExpired: (dateStr: string, ago: number) =>
      `Cutoff passed on ${dateStr} (${ago} days ago). Vahan marks the vehicle End-of-Life (ELV) unless extended by the state in exceptional cases.`,
    elvToday: (dateStr: string) => `Today (${dateStr}) is the last day to be declared fit before ELV marking.`,
    elvLeft: (left: number, dateStr: string) => `${left} days left — vehicle must be declared fit by ${dateStr} to avoid ELV marking on Vahan.`,
    elvLegalNote: "Note: An unfit vehicle cannot ply on the road even before the 180-day limit ends. Only the state government may extend this limit in exceptional cases.",
    day0: "Day 0 (Unfit result)",
    day90: "Day 90",
    day180: "Day 180 / FC expiry",
    allDone: "All 10 checks ticked — ready to book ATS & attend test.",
    blockersLeft: (n: number) => `${n} portal/document check${n === 1 ? "" : "s"} still unticked before booking.`,
    workshopLeft: "Portal checks done. Complete the physical checks before test day.",
    reset: "Reset",
    tagPortal: "Portal check",
    tagIfApp: "If applicable",
    disclaimer: "For guidance only — not legal advice. Confirm exact fees, ELV status and state rules on parivahan.gov.in and with your RTO.",
    checklist: [
      { id: "challan", label: "Pending e-challans cleared on echallan.parivahan.gov.in", tag: "portal" as const },
      { id: "insurance", label: "Valid insurance reflecting live on Vahan", tag: "portal" as const },
      { id: "puc", label: "Valid PUC certificate reflecting live on Vahan", tag: "portal" as const },
      { id: "permit", label: "Valid permit (if permit vehicle) & road tax paid", tag: "portal" as const },
      { id: "vltd", label: "VLTD active on Vahan + panic buttons working (PSV / Rule 125H)", tag: "ifapp" as const },
      { id: "limiter", label: "Speed limiter certificate & reflective tape / rear marking plate", tag: "ifapp" as const },
      { id: "brakes", label: "Brakes, suspension, tyres & steering play pre-checked", tag: "none" as const },
      { id: "lights", label: "Headlamp aim & reflectors checked on aligner", tag: "none" as const },
      { id: "smoke", label: "Diesel smoke / emissions within limit, no oil/air leaks", tag: "none" as const },
      { id: "otp", label: "Owner mobile linked to Vahan (OTP) + original RC & Form 25 if due", tag: "none" as const },
    ],
  },
  hi: {
    ariaSection: "2026 FC और ATS कानूनी संदर्भ टूल",
    eyebrow: "2026 FC और ATS टूल",
    heading: "फीस स्लैब, 180-दिन ELV नियम और तैयारी जांचें",
    ariaTabs: "फिटनेस टूल टैब",
    tabFee: "फीस और वैधता",
    tabElv: "180-दिन ELV घड़ी",
    tabChecklist: (n: number) => `चेकलिस्ट (${n}/10)`,
    categories: [
      { id: "heavy" as const, label: "हैवी (ट्रक / बस)", sub: "हैवी गुड्स / पैसेंजर" },
      { id: "medium" as const, label: "मीडियम गुड्स / बस", sub: "मीडियम गुड्स / पैसेंजर" },
      { id: "lmv" as const, label: "LMV (टैक्सी / पिकअप)", sub: "लाइट मोटर व्हीकल" },
      { id: "three_wheeler" as const, label: "थ्री-व्हीलर", sub: "ऑटो-रिक्शा" },
    ],
    ageBands: [
      { id: "under8" as const, label: "8 साल से कम" },
      { id: "y8_10" as const, label: "8–10 साल" },
      { id: "y10_15" as const, label: "10–15 साल" },
      { id: "y15_20" as const, label: "15–20 साल" },
      { id: "over20" as const, label: "20 साल से ऊपर" },
    ],
    permitKinds: [
      { id: "psv" as const, label: "पब्लिक सर्विस (बस, स्कूल बस, टैक्सी, कैब)" },
      { id: "np" as const, label: "नेशनल परमिट मालवाहक गाड़ी" },
      { id: "other" as const, label: "अन्य / राज्य-परमिट मालवाहक गाड़ी" },
    ],
    fees: {
      heavy: {
        under8: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y8_10: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y10_15: "₹1,000",
        y15_20: "ATS स्क्रीन पर जांचें (₹1,500–₹12,500 रिपोर्ट)",
        over20: "₹25,000",
      },
      medium: {
        under8: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y8_10: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y10_15: "₹1,000",
        y15_20: "भुगतान से पहले ATS स्क्रीन देखें",
        over20: "₹20,000",
      },
      lmv: {
        under8: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y8_10: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y10_15: "₹600",
        y15_20: "भुगतान से पहले ATS स्क्रीन देखें",
        over20: "₹15,000",
      },
      three_wheeler: {
        under8: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y8_10: "Vahan / ATS स्क्रीन देखें (10+ साल स्लैब से नीचे)",
        y10_15: "₹600",
        y15_20: "भुगतान से पहले ATS स्क्रीन देखें",
        over20: "₹7,000",
      },
    },
    step1: "1. गाड़ी की श्रेणी",
    step2: "2. Vahan पर पहले रजिस्ट्रेशन से गाड़ी की उम्र",
    step3: "3. गाड़ी / परमिट का प्रकार",
    feeLabel: "नियम 81 टेस्ट फीस",
    feeNote: "सिर्फ टेस्ट फीस (G.S.R. 850(E))। सर्टिफिकेट, ATS व राज्य शुल्क अलग। मुफ्त री-टेस्ट नहीं।",
    validityLabel: "FC वैधता",
    every2: "हर 2 साल (8 साल तक)",
    every1: "हर 1 साल (8 साल के बाद)",
    validityNote: "एक्सपायरी से 60 दिन पहले तक ATS बुकिंग। देरी पर ₹50/दिन (जहां लागू हो)।",
    vltdLabel: "VLTD और चालान नियम",
    vltdStatus: {
      psv: "Vahan पर VLTD + पैनिक बटन अनिवार्य",
      np: "NP के लिए VLTD जांचा जाता है; राज्य नियम देखें",
      other: "VLTD राज्य / खनिज नियमों पर निर्भर",
    },
    vltdNote: {
      psv: "सुप्रीम कोर्ट (13 मई 2026): सत्यापित VLTD के बिना FC या परमिट नहीं। बकाया चालान पर भी FC बंद (28 सितंबर 2026)।",
      np: "नेशनल परमिट गाड़ियों के लिए Vahan पर नियम 125H VLTD ज़रूरी। बकाया चालान पर FC बंद (SC, 28 सितंबर 2026)।",
      other: "अपने राज्य के नियम 125H / माइनिंग नियम देखें। बकाया चालान सभी राज्यों में FC रोकते हैं (SC, 28 सितंबर 2026)।",
    },
    unfitLabel: "पहली बार अनफिट घोषित होने की तारीख",
    expiryLabel: "पिछली FC एक्सपायरी तारीख (अगर 180 दिन से बाद की हो)",
    elvEmpty: "ELV कट-ऑफ जानने के लिए पहले अनफिट रिजल्ट की तारीख (और यदि FC अभी वैध है तो उसकी एक्सपायरी तारीख) डालें: अनफिट तारीख से 180 दिन या मौजूदा FC एक्सपायरी, जो बाद में हो।",
    elvFuture: "चुनी गई अनफिट तारीख भविष्य की है। टेस्ट फेल होने की सही तारीख चुनें।",
    elvExpired: (dateStr: string, ago: number) =>
      `समय-सीमा ${dateStr} को खत्म हो गई (${ago} दिन पहले)। विशेष मामलों में राज्य की छूट न हो तो Vahan गाड़ी को End-of-Life (ELV) मार्क करता है।`,
    elvToday: (dateStr: string) => `ELV मार्किंग से बचने के लिए आज (${dateStr}) फिट घोषित होने का आखिरी दिन है।`,
    elvLeft: (left: number, dateStr: string) => `${left} दिन बाकी हैं — Vahan पर ELV मार्किंग से बचने के लिए ${dateStr} तक फिट होना ज़रूरी है।`,
    elvLegalNote: "नोट: अनफिट घोषित गाड़ी 180 दिन की अवधि के भीतर भी सड़क पर नहीं चल सकती। समय-सीमा सिर्फ विशेष मामलों में राज्य सरकार बढ़ा सकती है।",
    day0: "दिन 0 (अनफिट)",
    day90: "दिन 90",
    day180: "दिन 180 / FC एक्सपायरी",
    allDone: "सभी 10 जांच पूरी — ATS बुकिंग और टेस्ट के लिए तैयार।",
    blockersLeft: (n: number) => `बुकिंग से पहले ${n} पोर्टल/कागज़ जांच बाकी हैं।`,
    workshopLeft: "पोर्टल जांच पूरी। टेस्ट से पहले गाड़ी की भौतिक जांच पूरी करें।",
    reset: "रीसेट",
    tagPortal: "पोर्टल जांच",
    tagIfApp: "लागू होने पर",
    disclaimer: "सिर्फ जानकारी के लिए — कानूनी सलाह नहीं। सटीक फीस, ELV स्थिति और राज्य नियम parivahan.gov.in व अपने RTO से पुष्टि करें।",
    checklist: [
      { id: "challan", label: "echallan.parivahan.gov.in पर सभी बकाया ई-चालान चुकाएं", tag: "portal" as const },
      { id: "insurance", label: "वैध बीमा Vahan पर लाइव दिख रहा हो", tag: "portal" as const },
      { id: "puc", label: "वैध PUC सर्टिफिकेट Vahan पर लाइव दिख रहा हो", tag: "portal" as const },
      { id: "permit", label: "वैध परमिट (यदि लागू हो) और रोड टैक्स अप-टू-डेट हो", tag: "portal" as const },
      { id: "vltd", label: "Vahan पर VLTD सक्रिय + पैनिक बटन चालू (PSV / नियम 125H)", tag: "ifapp" as const },
      { id: "limiter", label: "स्पीड लिमिटर सर्टिफिकेट और रिफ्लेक्टिव टेप / रियर प्लेट", tag: "ifapp" as const },
      { id: "brakes", label: "ब्रेक, सस्पेंशन, टायर और स्टीयरिंग प्ले की प्री-चेक", tag: "none" as const },
      { id: "lights", label: "हेडलाइट एलाइनमेंट और रिफ्लेक्टर की जांच", tag: "none" as const },
      { id: "smoke", label: "डीज़ल धुआं सीमा में हो और तेल/एयर लीकेज न हो", tag: "none" as const },
      { id: "otp", label: "Vahan से जुड़ा मोबाइल (OTP) + मूल RC व लागू होने पर Form 25", tag: "none" as const },
    ],
  },
} as const;

const DAY = 86_400_000;
const ELV_DAYS = 180;
const pos = (day: number) => `${(Math.min(Math.max(day, 0), ELV_DAYS) / ELV_DAYS) * 100}%`;
const ring = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]";

export function FitnessPlanner({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang];
  const [tab, setTab] = useState<Tab>("fee");

  const [category, setCategory] = useState<VehicleCategory>("heavy");
  const [ageBand, setAgeBand] = useState<AgeBand>("y10_15");
  const [permitKind, setPermitKind] = useState<PermitKind>("psv");

  const estimatedFee = t.fees[category][ageBand];
  const validity = ageBand === "under8" ? t.every2 : t.every1;

  const [unfitDate, setUnfitDate] = useState<string>("");
  const [fcExpiryDate, setFcExpiryDate] = useState<string>("");
  const unfitId = useId();
  const expiryId = useId();

  const unfitMs = unfitDate ? Date.parse(`${unfitDate}T00:00:00Z`) : NaN;
  const expiryMs = fcExpiryDate ? Date.parse(`${fcExpiryDate}T00:00:00Z`) : NaN;
  const validUnfit = !Number.isNaN(unfitMs);

  let elapsed = 0;
  let deadlineMs = NaN;
  let daysLeft = 0;
  if (validUnfit) {
    const now = new Date();
    const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    elapsed = Math.round((todayUtc - unfitMs) / DAY);
    const elv180Ms = unfitMs + ELV_DAYS * DAY;
    deadlineMs = !Number.isNaN(expiryMs) && expiryMs > elv180Ms ? expiryMs : elv180Ms;
    daysLeft = Math.round((deadlineMs - todayUtc) / DAY);
  }

  const formatDate = (ms: number) =>
    new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(ms);

  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const toggleCheck = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const checkedCount = t.checklist.filter((item) => checked[item.id]).length;
  const portalRemaining = t.checklist.filter((item) => item.tag === "portal" && !checked[item.id]).length;

  return (
    <section
      aria-label={t.ariaSection}
      className="mt-8 rounded-[18px] border-[3px] border-[#18202E] bg-white p-5 text-[#18202E] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.eyebrow}</p>
          <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{t.heading}</h2>
        </div>
        <div role="tablist" aria-label={t.ariaTabs} className="flex flex-wrap gap-1.5 rounded-[12px] bg-[#F2F4F7] p-1">
          {[
            { id: "fee" as const, label: t.tabFee, icon: IndianRupee },
            { id: "elv" as const, label: t.tabElv, icon: Calendar },
            { id: "checklist" as const, label: t.tabChecklist(checkedCount), icon: ClipboardCheck },
          ].map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 rounded-[9px] px-3 py-2 text-sm font-semibold transition-colors ${ring} ${
                  active ? "bg-[#18202E] text-white" : "text-slate-700 hover:bg-white"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "fee" && (
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-sm font-semibold text-slate-700">{t.step1}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {t.categories.map((c) => {
                const selected = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`rounded-[12px] border-2 p-3 text-left transition-colors ${ring} ${
                      selected ? "border-[#18202E] bg-[#FFF3CC]" : "border-[#DDE2EA] bg-white hover:border-slate-400"
                    }`}
                  >
                    <p className="font-semibold leading-snug text-[#18202E]">{c.label}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{c.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-700">{t.step2}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {t.ageBands.map((b) => {
                  const selected = ageBand === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setAgeBand(b.id)}
                      className={`rounded-[10px] border-2 px-3 py-2 text-sm font-semibold transition-colors ${ring} ${
                        selected ? "border-[#18202E] bg-[#FFC61A] text-[#18202E]" : "border-[#DDE2EA] bg-white text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      {b.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">{t.step3}</p>
              <div className="mt-2 space-y-1.5">
                {t.permitKinds.map((p) => {
                  const selected = permitKind === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPermitKind(p.id)}
                      className={`block w-full rounded-[10px] border-2 px-3 py-2 text-left text-sm font-semibold transition-colors ${ring} ${
                        selected ? "border-[#18202E] bg-[#FFF3CC] text-[#18202E]" : "border-[#DDE2EA] bg-white text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-[14px] bg-[#F2F4F7] p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.feeLabel}</p>
              <p className="mt-1 font-display text-xl font-bold leading-snug text-[#18202E] sm:text-2xl">{estimatedFee}</p>
              <p className="mt-1 text-xs text-slate-600">{t.feeNote}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.validityLabel}</p>
              <p className="mt-1 font-display text-xl font-bold leading-snug text-[#18202E] sm:text-2xl">{validity}</p>
              <p className="mt-1 text-xs text-slate-600">{t.validityNote}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.vltdLabel}</p>
              <p className="mt-1 text-sm font-bold text-[#18202E]">{t.vltdStatus[permitKind]}</p>
              <p className="mt-1 text-xs text-slate-600">{t.vltdNote[permitKind]}</p>
            </div>
          </div>
        </div>
      )}

      {tab === "elv" && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={unfitId} className="block text-sm font-semibold text-slate-700">
                {t.unfitLabel}
              </label>
              <input
                id={unfitId}
                type="date"
                value={unfitDate}
                onChange={(e) => setUnfitDate(e.target.value)}
                className={`mt-1.5 h-11 w-full rounded-[10px] border-2 border-[#18202E] bg-white px-3 text-base font-semibold ${ring}`}
              />
            </div>
            <div>
              <label htmlFor={expiryId} className="block text-sm font-semibold text-slate-700">
                {t.expiryLabel}
              </label>
              <input
                id={expiryId}
                type="date"
                value={fcExpiryDate}
                onChange={(e) => setFcExpiryDate(e.target.value)}
                className={`mt-1.5 h-11 w-full rounded-[10px] border-2 border-[#DDE2EA] bg-white px-3 text-base font-semibold ${ring}`}
              />
            </div>
          </div>

          <div role="status" className="rounded-[12px] bg-[#F2F4F7] p-4 space-y-2">
            {!validUnfit ? (
              <p className="text-sm font-medium text-slate-700">{t.elvEmpty}</p>
            ) : elapsed < 0 ? (
              <p className="text-sm font-semibold text-[#18202E]">{t.elvFuture}</p>
            ) : daysLeft < 0 ? (
              <p className="flex items-start gap-2 text-base font-bold text-[#B3261E]">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.elvExpired(formatDate(deadlineMs), Math.abs(daysLeft))}</span>
              </p>
            ) : (
              <p className={`text-base font-bold ${daysLeft <= 30 ? "text-[#B3261E]" : "text-[#0F8A4B]"}`}>
                {daysLeft === 0 ? t.elvToday(formatDate(deadlineMs)) : t.elvLeft(daysLeft, formatDate(deadlineMs))}
              </p>
            )}
            <p className="text-xs text-slate-600">{t.elvLegalNote}</p>
          </div>

          <div className="pt-4">
            <div className="relative mt-4 h-8 rounded-[8px] bg-[#18202E]" aria-hidden="true">
              <span className="absolute inset-y-0 right-0 w-3 rounded-r-[8px] bg-[#B3261E]" />
              <span className="absolute inset-x-3 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#fff_0_14px,transparent_14px_26px)]" />
              <span
                className="absolute bottom-full mb-1 -translate-x-1/2 transition-[left] duration-500 ease-out"
                style={{ left: `clamp(14px, ${pos(validUnfit ? elapsed : 0)}, calc(100% - 14px))` }}
              >
                <Truck className="h-6 w-6 text-[#18202E]" strokeWidth={2} />
              </span>
            </div>
            <div className="mt-2 flex justify-between text-xs font-semibold text-slate-600">
              <span>{t.day0}</span>
              <span>{t.day90}</span>
              <span className="text-[#B3261E]">{t.day180}</span>
            </div>
          </div>
        </div>
      )}

      {tab === "checklist" && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-[#F2F4F7] px-4 py-3">
            <p className="text-sm font-semibold text-[#18202E]">
              {checkedCount === t.checklist.length ? (
                <span className="inline-flex items-center gap-1.5 text-[#0F8A4B]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {t.allDone}
                </span>
              ) : portalRemaining > 0 ? (
                t.blockersLeft(portalRemaining)
              ) : (
                t.workshopLeft
              )}
            </p>
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={() => setChecked({})}
                className={`text-xs font-semibold text-[#1D5BD8] hover:underline ${ring}`}
              >
                {t.reset}
              </button>
            )}
          </div>

          <ul className="grid gap-2 sm:grid-cols-2">
            {t.checklist.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    aria-pressed={isDone}
                    className={`flex w-full items-start gap-3 rounded-[10px] border-2 p-3 text-left text-sm transition-colors ${ring} ${
                      isDone
                        ? "border-[#0F8A4B] bg-[#ECFDF3] text-[#18202E]"
                        : "border-[#DDE2EA] bg-white text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border-2 ${
                        isDone ? "border-[#0F8A4B] bg-[#0F8A4B] text-white" : "border-slate-400 bg-white"
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span className={isDone ? "line-through opacity-75" : ""}>
                      {item.label}
                      {item.tag !== "none" && !isDone && (
                        <span className="ml-1.5 inline-block rounded bg-[#FFF3CC] px-1.5 py-0.5 text-[11px] font-bold text-[#18202E]">
                          {item.tag === "portal" ? t.tagPortal : t.tagIfApp}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="mt-5 border-t border-[#DDE2EA] pt-3 text-xs text-slate-500">{t.disclaimer}</p>
    </section>
  );
}
