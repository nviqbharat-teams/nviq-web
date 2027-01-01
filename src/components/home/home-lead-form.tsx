"use client";

// Enquiry form for the home pages (/ and /hi). It saves the lead through submitInquiry and
// shows a confirmation on the page. It never opens WhatsApp or a call. If the save fails it says
// so and keeps what the visitor typed, so a lead is never reported as saved when it was not.
// Used twice per page (hero and final section), so every id comes from useId().
import React, { useId, useRef, useState } from "react";
import { FileText } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { trackEvent } from "@/lib/track";
import { HOME_UI } from "@/components/home/home-content";
import type { Lang } from "@/components/home/home-copy";

const VEHICLE_COUNTS = ["1", "2–5", "6–10", "11–50", "50+"];

// variant "banner": the compact one-row form inside the animated hero (name, mobile, vehicles, button).
// It only changes what is shown (no title, no optional vehicle number, no note); the submit code is the same.
export default function HomeLeadForm({ lang = "en", where, anchorId, variant }: { lang?: Lang; where: "hero" | "final"; anchorId: string; variant?: "banner" }) {
  const t = HOME_UI[lang].form;
  const uid = useId();
  const [name, setName] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [count, setCount] = useState("1");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("hero_form_start", { form: `home_${where}` });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) {
      setError(t.invalid);
      return;
    }
    setError("");
    setLoading(true);
    const vno = vehicleNo.trim();
    const who = name.trim();
    trackEvent("hero_form_submit", { form: `home_${where}`, vehicle_count: count, has_vehicle_no: !!vno });
    const vehicles = count === "50+" ? 50 : Number(count.split("–").pop()) || 1;
    const res = await submitInquiry({
      inquiryType: "fleet_inquiry",
      fullName: who || "Website Visitor",
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: vehicles,
      message: `Home page price request${lang === "hi" ? " (Hindi)" : ""}. Vehicles: ${count}.${vno ? ` Vehicle no: ${vno}.` : ""}`,
      productOfInterest: "ais_140_vltd",
      sourceElement: `${lang === "hi" ? "hi_" : ""}home_${where}_form`,
    });
    setLoading(false);
    if (res.success) {
      setDone(true);
    } else {
      setError(t.failed);
    }
  };

  if (done) {
    return (
      <div id={anchorId} className="hm-form hm-form--done scroll-mt-24" role="status">
        <p className="hm-form-done-title">{t.doneTitle}</p>
        <p>{t.doneText}</p>
      </div>
    );
  }

  const id = (k: string) => `${uid}-${k}`;
  const hero = where === "hero";
  const banner = variant === "banner";
  return (
    <form id={anchorId} className={`hm-form scroll-mt-24${hero ? " hm-form--hero" : ""}${banner ? " hm-form--banner" : ""}`} onSubmit={onSubmit} onFocus={onStart} noValidate aria-label={hero ? t.heroTitle : t.title}>
      {hero && !banner && <p className="hm-form-title">{t.heroTitle}</p>}
      <div className="hm-field">
        <label htmlFor={id("name")}>{t.name}</label>
        <input id={id("name")} type="text" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} />
      </div>
      <div className="hm-field">
        <label htmlFor={id("phone")}>{t.phone}</label>
        <input
          id={id("phone")}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={14}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t.phonePh}
          aria-invalid={!!error}
          aria-describedby={error ? id("err") : undefined}
        />
      </div>
      <div className="hm-field">
        <label htmlFor={id("count")}>{t.vehicles}</label>
        <select id={id("count")} value={count} onChange={(e) => setCount(e.target.value)}>
          {VEHICLE_COUNTS.map((c) => (
            <option key={c} value={c}>
              {c} {c === "1" ? t.one : t.many}
            </option>
          ))}
        </select>
      </div>
      {!banner && (
      <div className="hm-field">
        <label htmlFor={id("vno")}>{t.vno}</label>
        <input
          id={id("vno")}
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={13}
          value={vehicleNo}
          onChange={(e) => setVehicleNo(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, ""))}
          placeholder={t.vnoPh}
        />
      </div>
      )}
      <button type="submit" disabled={loading} aria-busy={loading} data-track={`home_${where}_submit`} className="hm-btn hm-form-submit">
        {!hero && <FileText aria-hidden="true" />}
        {loading ? t.sending : t.submit}
      </button>
      {error && (
        <p id={id("err")} className="hm-form-error" role="alert">
          {error}
        </p>
      )}
      {!banner && <p className="hm-form-note">{hero ? t.heroNote : t.note}</p>}
    </form>
  );
}
