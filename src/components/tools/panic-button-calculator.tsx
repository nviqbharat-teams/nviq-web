"use client";

// "How many panic buttons does my vehicle need?" The rules and sources are in
// src/data/panic-buttons.ts. Accepts ?vehicle=&state=&seats= like the other tools.
import { useEffect, useState, useSyncExternalStore } from "react";
import { ExternalLink } from "lucide-react";
import QuickLeadForm from "@/components/quick-lead-form";
import { PanicButtonDiagram } from "@/components/tools/panic-button-diagram";
import { NoActivationNotice } from "@/components/vltd/no-activation-notice";
import { Select } from "@/components/ui/select";
import { BUTTON_VEHICLES, MAX_SEATS, panicButtonsFor } from "@/data/panic-buttons";
import { canActivate } from "@/lib/approvals";
import { trackEvent } from "@/lib/track";
import type { ToolState } from "./vltd-tools";

const digits = (v: string) => v.replace(/\D/g, "").slice(0, 3);
const noopSubscribe = () => () => {};

const VEHICLE_LABELS_HI: Record<string, string> = {
  school_bus: "स्कूल बस / स्कूल वैन",
  bus: "बस (स्टेज / कॉन्ट्रैक्ट / टूरिस्ट)",
  college_bus: "कॉलेज / स्टाफ बस",
  taxi: "टैक्सी / कैब (पीली नंबर प्लेट)",
  tourist_taxi: "टूरिस्ट टैक्सी / टेम्पो ट्रैवलर",
  truck: "ट्रक / ट्रेलर (मालवाहक)",
  tanker: "टैंकर (तेल, गैस, पानी, केमिकल)",
  tipper: "माइनिंग डम्पर / टिपर / रेत ट्रक",
};

const T = {
  en: {
    vehicleType: "Vehicle type",
    vehiclePlaceholder: "Select vehicle…",
    state: "State",
    stateSearch: "Search state…",
    seating: "Seating capacity (on RC)",
    seatsSliderAria: "Seating capacity slider",
    seatsError: `Enter a number from 2 to ${MAX_SEATS}.`,
    ticks: ["5 (Taxi)", "12 (Tempo)", "20 (Minibus)", "35 (Bus)", "50+ (Coach)"],
    recommended: "Recommended setup",
    totalLabel: (n: number) => (n === 1 ? "1 panic button" : `${n} panic buttons`),
    driver: "Driver",
    leftSide: "Left side",
    rightSide: "Right side",
    passengerRows: "Passenger rows",
    womenNote: "Rows reserved for women must have direct access to a button on that side.",
    quoteHeading: "Get a price with the right number of buttons",
    quoteSub: "Share your number. We reply on WhatsApp with a quote that says how many buttons it includes.",
  },
  hi: {
    vehicleType: "गाड़ी का प्रकार",
    vehiclePlaceholder: "गाड़ी चुनें…",
    state: "राज्य",
    stateSearch: "राज्य खोजें…",
    seating: "बैठने की क्षमता (RC पर)",
    seatsSliderAria: "बैठने की क्षमता स्लाइडर",
    seatsError: `2 से ${MAX_SEATS} के बीच संख्या डालें।`,
    ticks: ["5 (टैक्सी)", "12 (टेम्पो)", "20 (मिनीबस)", "35 (बस)", "50+ (कोच)"],
    recommended: "सुझाया गया सेटअप",
    totalLabel: (n: number) => `${n} पैनिक बटन`,
    driver: "ड्राइवर",
    leftSide: "बायां हिस्सा",
    rightSide: "दायां हिस्सा",
    passengerRows: "सवारी पंक्तियां",
    womenNote: "महिलाओं के लिए आरक्षित सीटों की पंक्ति में भी उस तरफ सीधी पहुंच वाला पैनिक बटन होना चाहिए।",
    quoteHeading: "सही पैनिक बटन की संख्या के साथ कीमत जानें",
    quoteSub: "अपना नंबर भेजें। हम WhatsApp पर कोटेशन भेजेंगे जिसमें शामिल बटनों की संख्या लिखी होगी।",
  },
} as const;

export function PanicButtonCalculator({
  states,
  defaultState,
  lang = "en",
}: {
  states: ToolState[];
  defaultState: string;
  lang?: "en" | "hi";
}) {
  const t = T[lang];
  const [vehicle, setVehicle] = useState("bus");
  const [stateSlug, setStateSlug] = useState(defaultState);
  const [seats, setSeats] = useState("32");

  const search = useSyncExternalStore(noopSubscribe, () => window.location.search, () => "");
  const [appliedSearch, setAppliedSearch] = useState("");
  if (search !== appliedSearch) {
    setAppliedSearch(search);
    const q = new URLSearchParams(search);
    const v = q.get("vehicle");
    const s = q.get("state");
    if (v && BUTTON_VEHICLES.some((x) => x.id === v)) setVehicle(v);
    if (s && states.some((x) => x.slug === s)) setStateSlug(s);
    if (q.get("seats")) setSeats(digits(q.get("seats")!));
  }

  const st = states.find((s) => s.slug === stateSlug) ?? states[0];
  const v = BUTTON_VEHICLES.find((x) => x.id === vehicle);
  const vehicleLabel = v ? (lang === "hi" ? VEHICLE_LABELS_HI[v.id] ?? v.label : v.label) : "";
  const isGoods = v?.group === "goods";
  const seatCount = Math.min(Math.max(Number(seats) || 0, 0), MAX_SEATS);
  const result = panicButtonsFor(vehicle, seatCount, st.slug, st.name);
  const seatsWrong = !isGoods && seats !== "" && (Number(seats) < 2 || Number(seats) > MAX_SEATS);

  const total = result?.total;
  useEffect(() => {
    if (!total) return;
    const timer = setTimeout(
      () => trackEvent("panic_button_check", { vehicle_category: vehicle, state: st.slug, seats: isGoods ? undefined : seatCount, buttons: total }),
      1000,
    );
    return () => clearTimeout(timer);
  }, [total, vehicle, st.slug, seatCount, isGoods]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
        <div>
          <span className="text-sm font-semibold text-[#18202E]">{t.vehicleType}</span>
          <div className="mt-1.5">
            <Select
              aria-label={t.vehicleType}
              placeholder={t.vehiclePlaceholder}
              value={vehicle}
              onValueChange={setVehicle}
              options={BUTTON_VEHICLES.map((x) => ({
                value: x.id,
                label: lang === "hi" ? VEHICLE_LABELS_HI[x.id] ?? x.label : x.label,
              }))}
            />
          </div>
        </div>
        <div>
          <span className="text-sm font-semibold text-[#18202E]">{t.state}</span>
          <div className="mt-1.5">
            <Select
              aria-label={t.state}
              value={stateSlug}
              onValueChange={setStateSlug}
              options={states.map((s) => ({ value: s.slug, label: s.name }))}
              searchPlaceholder={t.stateSearch}
            />
          </div>
        </div>

        {!isGoods && (
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="seat-number" className="text-sm font-semibold text-[#18202E]">
                {t.seating}
              </label>
              <input
                id="seat-number"
                inputMode="numeric"
                value={seats}
                onChange={(e) => setSeats(digits(e.target.value))}
                aria-invalid={seatsWrong}
                className="h-9 w-20 rounded-[8px] border border-[#D1D5DB] bg-[#F8FAFC] px-2.5 text-center font-display text-base font-bold text-[#18202E] focus:border-[#18202E] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label={t.seatsSliderAria}
              min={2}
              max={60}
              value={Math.min(Math.max(Number(seats) || 2, 2), 60)}
              onChange={(e) => setSeats(e.target.value)}
              className="mt-3 h-2 w-full cursor-pointer accent-[#18202E]"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              {t.ticks.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
            {seatsWrong && <p className="mt-1.5 text-xs font-semibold text-red-700">{t.seatsError}</p>}
          </div>
        )}
      </div>

      <div role="status" aria-live="polite">
        {result && v && (
          <div className="space-y-5 rounded-[16px] border-2 border-[#18202E] bg-white p-5 sm:p-7">
            <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[#18202E] font-display text-2xl font-bold text-[#FFC61A]">
                  {result.total}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.recommended}</p>
                  <h2 className="font-display text-2xl font-bold leading-tight text-[#18202E] sm:text-3xl">
                    {t.totalLabel(result.total)}
                  </h2>
                </div>
              </div>

              <div className="inline-flex flex-wrap items-center divide-x divide-[#E2E8F0] rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] py-2">
                <div className="flex items-center gap-2 px-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#18202E] ring-2 ring-[#FFC61A]" />
                  <span className="text-xs font-medium text-slate-600">{t.driver}</span>
                  <span className="font-display text-base font-bold text-[#18202E]">1</span>
                </div>
                {!isGoods && seatCount > 7 && (
                  <>
                    <div className="flex items-center gap-2 px-3.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                      <span className="text-xs font-medium text-slate-600">{t.leftSide}</span>
                      <span className="font-display text-base font-bold text-[#18202E]">{result.leftSide}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                      <span className="text-xs font-medium text-slate-600">{t.rightSide}</span>
                      <span className="font-display text-base font-bold text-[#18202E]">{result.rightSide}</span>
                    </div>
                  </>
                )}
                {!isGoods && seatCount <= 7 && (
                  <div className="flex items-center gap-2 px-3.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                    <span className="text-xs font-medium text-slate-600">{t.passengerRows}</span>
                    <span className="font-display text-base font-bold text-[#18202E]">{result.passenger}</span>
                  </div>
                )}
              </div>
            </div>

            <PanicButtonDiagram
              vehicleId={vehicle}
              isGoods={Boolean(isGoods)}
              vehicleLabel={vehicleLabel}
              seats={seatCount}
              passengerButtons={result.passenger}
              leftSide={result.leftSide}
              rightSide={result.rightSide}
              totalButtons={result.total}
              lang={lang}
            />

            <div className="space-y-1.5 text-sm leading-relaxed text-slate-700">
              {lang === "en" && result.where && <p>{result.where}.</p>}
              {!isGoods && <p>{t.womenNote}</p>}
              {lang === "en" && (
                <p className="text-slate-600">
                  {result.note}{" "}
                  <a
                    href={result.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1D5BD8] underline underline-offset-2"
                  >
                    {result.source.name}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {result &&
        v &&
        (canActivate(st.slug) ? (
          <QuickLeadForm
            lang={lang}
            topic={`AIS 140 VLTD with ${result.total} panic button${result.total > 1 ? "s" : ""} for ${v.label}${isGoods ? "" : `, ${seats} seats,`} in ${st.name}`}
            source={`tool_panic_buttons_${lang}_${vehicle}`}
            context={{ vehicleCategory: v.label, state: st.name, seats: isGoods ? "" : seats, buttonsNeeded: String(result.total), buttonsFitted: "" }}
            heading={t.quoteHeading}
            subheading={t.quoteSub}
          />
        ) : (
          <NoActivationNotice stateName={st.name} />
        ))}
    </div>
  );
}
