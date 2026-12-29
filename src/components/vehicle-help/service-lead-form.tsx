"use client";

// Two-field lead form (vehicle number + WhatsApp number) for the small paperwork
// services. The inquiry request is sent first (keepalive, so it survives the switch),
// then WhatsApp opens in the same tap (phones block window.open() after an await).
import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { getRefCode, trackLead } from "@/lib/lead-attribution";
import { trackEvent } from "@/lib/track";
import { whatsappHref } from "@/lib/contact";

const L = {
  en: {
    vno: "Vehicle number",
    phone: "WhatsApp number",
    phonePh: "10-digit mobile",
    submit: "Send on WhatsApp",
    sending: "Sending…",
    done: "Request saved. WhatsApp is opening with your details. The respective team will connect with you shortly.",
    retry: "If it did not open, tap here to open WhatsApp.",
    badVno: "Enter the vehicle number, e.g. RJ 14 GA 1234.",
    badPhone: "Enter a 10-digit mobile number.",
  },
  hi: {
    vno: "गाड़ी नंबर",
    phone: "WhatsApp नंबर",
    phonePh: "10 अंकों का मोबाइल",
    submit: "WhatsApp पर भेजें",
    sending: "भेज रहे हैं…",
    done: "रिक्वेस्ट सेव हो गई। WhatsApp आपकी जानकारी के साथ खुल रहा है। संबंधित टीम जल्द आपसे संपर्क करेगी।",
    retry: "अगर नहीं खुला तो यहां टैप करके WhatsApp खोलें।",
    badVno: "गाड़ी नंबर डालें, जैसे RJ 14 GA 1234।",
    badPhone: "10 अंकों का मोबाइल नंबर डालें।",
  },
} as const;

export default function ServiceLeadForm({
  slug,
  label,
  heading,
  sub,
  waIntro,
  lang = "en",
}: {
  slug: string;
  label: string;
  heading: string;
  sub: string;
  waIntro: string;
  lang?: "en" | "hi";
}) {
  const t = L[lang];
  const [vehicleNo, setVehicleNo] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<"" | "vno" | "phone">("");
  const [done, setDone] = useState(false);
  const [waLink, setWaLink] = useState(whatsappHref(waIntro));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vno = vehicleNo.trim();
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (vno.replace(/\s/g, "").length < 6) return setError("vno");
    if (digits.length !== 10) return setError("phone");
    setError("");

    const source = `${lang === "hi" ? "hi_" : ""}service_${slug}`;
    // 1. Save the lead (request leaves now; keepalive lets it finish after the switch).
    void submitInquiry({
      inquiryType: "product_inquiry",
      fullName: "Website Visitor",
      email: "",
      phoneNumber: digits,
      numberOfVehicles: 1,
      message: `${label}. Vehicle no: ${vno}.`,
      productOfInterest: "general",
      sourceElement: source,
      rtoWork: { slug, label, group: "vehicle" },
    }).catch(() => {});
    trackEvent("service_form_submit", { service: slug });
    trackLead("whatsapp_click", source, "form");

    // 2. Open WhatsApp with the request filled in.
    const href = whatsappHref(`${waIntro}\nVehicle no: ${vno}\nMy number: ${digits}\n(Ref: ${getRefCode()})`);
    setWaLink(href);
    window.open(href, "_blank");
    setDone(true);
  };

  return (
    <div className="bg-white p-5 text-[#18202E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-7">
      <h2 className="font-display text-2xl font-semibold leading-tight">{heading}</h2>
      <p className="mt-1 text-sm text-slate-600">{sub}</p>
      {done ? (
        <div className="mt-5 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 text-sm text-emerald-950" role="status">
          <p className="font-semibold">{t.done}</p>
          <a className="mt-1 inline-block font-semibold underline" href={waLink} target="_blank" rel="noopener noreferrer">
            {t.retry}
          </a>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor={`svc-vno-${slug}`} className="text-sm font-semibold">
              {t.vno}
            </label>
            <input
              id={`svc-vno-${slug}`}
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={13}
              value={vehicleNo}
              onChange={(e) => setVehicleNo(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, ""))}
              placeholder="RJ 14 GA 1234"
              aria-invalid={error === "vno"}
              aria-describedby={error === "vno" ? `svc-err-${slug}` : undefined}
              className="mt-2 h-12 w-full border border-slate-300 px-3 font-display text-lg font-bold tracking-[0.06em] placeholder:font-semibold placeholder:text-slate-400 focus:border-[#1D5BD8] focus:outline-none focus:ring-2 focus:ring-[#1D5BD8]/30"
            />
          </div>
          <div>
            <label htmlFor={`svc-phone-${slug}`} className="text-sm font-semibold">
              {t.phone}
            </label>
            <div className="mt-2 flex h-12 border border-slate-300 focus-within:border-[#1D5BD8] focus-within:ring-2 focus-within:ring-[#1D5BD8]/30">
              <span className="flex items-center border-r border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-600">+91</span>
              <input
                id={`svc-phone-${slug}`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={14}
                size={1}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePh}
                aria-invalid={error === "phone"}
                aria-describedby={error === "phone" ? `svc-err-${slug}` : undefined}
                className="min-w-0 flex-1 px-3 text-base focus:outline-none"
              />
            </div>
          </div>
          {error && (
            <p id={`svc-err-${slug}`} className="text-sm font-medium text-red-700">
              {error === "vno" ? t.badVno : t.badPhone}
            </p>
          )}
          <button
            type="submit"
            data-track={`service_${slug}_submit`}
            className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--k-submit)] px-5 text-base font-bold text-[var(--k-submit-ink)] transition-colors hover:bg-[var(--k-submit-hover)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.submit}
          </button>
        </form>
      )}
    </div>
  );
}
