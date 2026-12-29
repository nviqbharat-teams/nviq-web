"use client";

// Home hero quote form: one row of four fields (name, vehicle no. [optional], vehicle
// count, WhatsApp no.) and the button, drawn like a travel-site search bar. Saves the
// inquiry, then opens WhatsApp with the request filled in, same flow as QuickLeadForm.
// Reports hero_form_start (first field touched) and hero_form_submit to analytics.
import React, { useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { Select } from "@/components/ui/select";
import { getRefCode, trackLead } from "@/lib/lead-attribution";
import { trackEvent } from "@/lib/track";
import { whatsappHref } from "@/lib/contact";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

const FLEET_OPTIONS = ["1", "2–5", "6–10", "11–50", "50+"];

export default function PlateLeadForm({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang].form;
  const [name, setName] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [fleet, setFleet] = useState("1");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("hero_form_start", { form: "home_hero" });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) {
      setError(t.invalid);
      return;
    }
    setError("");
    setLoading(true);
    const vehicles = fleet === "50+" ? 50 : Number(fleet.split("–").pop()) || 1;
    const vno = vehicleNo.trim();
    const who = name.trim();
    trackEvent("hero_form_submit", { form: "home_hero", vehicle_count: fleet, has_vehicle_no: !!vno });
    // Open WhatsApp inside the tap itself: phones block window.open() after an await.
    trackLead("whatsapp_click", "home_plate_form", "form");
    // Start the save first: on phones the page is suspended once WhatsApp opens.
    const saving = submitInquiry({
      inquiryType: "fleet_inquiry",
      fullName: who || "Website Visitor",
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: vehicles,
      message: `Home page price request${lang === "hi" ? " (Hindi)" : ""}. Vehicles: ${fleet}.${vno ? ` Vehicle no: ${vno}.` : ""}`,
      productOfInterest: "ais_140_vltd",
      sourceElement: lang === "hi" ? "hi_home_plate_form" : "home_plate_form",
    });
    window.open(
      whatsappHref(
        `${t.waIntro}${who ? `\nName: ${who}` : ""}\nVehicles: ${fleet}${vno ? `\nVehicle no: ${vno}` : ""}\nMy number: ${digits}\n(Ref: ${getRefCode()})`
      ),
      "_blank"
    );
    try {
      await saving;
    } catch {
      // WhatsApp is already open, so the lead is not lost if the API is down.
    } finally {
      setLoading(false);
      setDone(true);
    }
  };

  // Phone: 2×2 boxed tiles + full-width button. lg+: borderless segments of one bar.
  const cell =
    "flex min-w-0 flex-col justify-center border border-slate-200 bg-slate-50 px-3 py-2 text-left focus-within:border-[var(--hm-action)] focus-within:bg-white lg:border-0 lg:bg-transparent lg:px-5 lg:py-3 lg:hover:bg-slate-50";
  const divider = "lg:border-l lg:border-slate-200";
  const label = "text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 lg:text-[11px]";

  return (
    <div id="quick-lead" className="scroll-mt-24 w-full text-[var(--hm-ink)]">
      {done ? (
        <div className="bg-white p-5 text-left shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]" role="status">
          <p className="font-semibold text-emerald-800">{t.done}</p>
          <p className="mt-1 text-sm text-slate-600">
            {t.notOpen}{" "}
            <a className="font-semibold underline" href={whatsappHref(t.waIntro)} target="_blank" rel="noopener noreferrer">
              {t.tapHere}
            </a>
            .
          </p>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          onFocus={onStart}
          noValidate
          className="grid grid-cols-2 gap-1.5 bg-white p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:grid-cols-4 lg:grid-cols-[1fr_1.1fr_0.85fr_1.1fr_auto] lg:items-stretch lg:gap-0 lg:pl-3"
        >
          <label htmlFor="home-name" className={cell}>
            <span className={label}>{t.name}</span>
            <input
              id="home-name"
              type="text"
              autoComplete="name"
              maxLength={60}
              size={1}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.namePh}
              className="mt-0.5 w-full min-w-0 bg-transparent text-base font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
            />
          </label>
          <label htmlFor="home-vno" className={`${cell} ${divider}`}>
            <span className={label}>{t.vno}</span>
            <input
              id="home-vno"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={13}
              size={1}
              value={vehicleNo}
              onChange={(e) => setVehicleNo(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, ""))}
              placeholder="RJ 14 GA 1234"
              className="mt-0.5 w-full min-w-0 bg-transparent font-display text-base font-bold tracking-[0.04em] placeholder:font-semibold placeholder:text-slate-400 focus:outline-none sm:text-lg md:tracking-[0.06em]"
            />
          </label>
          <label htmlFor="home-fleet" className={`${cell} ${divider}`}>
            <span className={label}>{t.fleet}</span>
            <Select
              id="home-fleet"
              bare
              value={fleet}
              onValueChange={setFleet}
              options={FLEET_OPTIONS.map((opt) => ({ value: opt, label: `${opt} ${opt === "1" ? t.one : t.many}` }))}
              className="mt-0.5 text-base font-semibold"
            />
          </label>
          <label htmlFor="home-phone" className={`${cell} ${divider}`}>
            <span className={label}>{t.phone}</span>
            <span className="mt-0.5 flex items-baseline gap-1.5">
              <span className="text-base font-semibold text-slate-500">+91</span>
              <input
                id="home-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={14}
                size={1}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePh}
                aria-invalid={!!error}
                aria-describedby={error ? "home-phone-error" : undefined}
                className="w-full min-w-0 bg-transparent text-base font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
              />
            </span>
          </label>
          <button
            type="submit"
            disabled={loading}
            data-track="home_hero_submit"
            className="col-span-2 flex h-12 items-center justify-center gap-2 bg-[var(--hm-action)] px-7 text-base font-bold text-white transition-colors hover:bg-[var(--hm-action-hover)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-action)] disabled:opacity-70 sm:col-span-4 lg:col-span-1 lg:h-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {loading ? t.sending : t.submit}
          </button>
        </form>
      )}
      {error && (
        <p id="home-phone-error" className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
