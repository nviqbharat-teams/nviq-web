"use client";

// Partner application for RTO agents and consultants. Inquiry only: no WhatsApp or call
// buttons, the partner desk contacts the applicant from the saved lead.
// Question order:
//   1. State, then city (each city shows its RTO codes), then RTO office if the city
//      has several. Easy dropdowns about where they work.
//   2. "What work do you handle?" - one dropdown, tick all that apply.
//   3. Name, then mobile - asked last, once they have already invested a few taps.
// Location goes in state / city / primaryRtoCode, work types in `message`: the backend
// contract is unchanged.
import React, { useState } from "react";
import { submitRtoPartnerLead, trackEvent } from "@/lib/api";
import { CheckCircle2, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";
import { MultiSelect } from "@/components/ui/multi-select";
import RtoLocationFields, { describeLocation, useRtoPicker, type RtoLocation } from "@/components/rto/rto-location-fields";

export const PARTNER_WORK = [
  { value: "fitness", label: "Fitness / passing" },
  { value: "permit", label: "Permits (national, tourist, taxi, goods)" },
  { value: "registration", label: "New registration" },
  { value: "rc_transfer", label: "RC transfer" },
  { value: "noc", label: "NOC other state" },
  { value: "hypothecation", label: "Loan / hypothecation removal" },
  { value: "vltd", label: "AIS 140 VLTD / GPS fitment" },
  { value: "driving_licence", label: "Driving licence (Sarathi)" },
  { value: "insurance_puc", label: "Insurance / PUC" },
] as const;

interface RtoPartnerFormProps {
  /** Pre-picks the state dropdown on state pages, e.g. "rajasthan" */
  defaultStateSlug?: string;
  defaultCitySlug?: string;
  defaultRtoCode?: string;
  /** Used in the heading only, e.g. "Rajasthan" */
  defaultLocationName?: string;
  title?: string;
  subtitle?: string;
  /** "kit": square white card for the navy landing-page heroes */
  variant?: "card" | "kit";
}

export default function RtoPartnerForm({
  defaultStateSlug = "",
  defaultCitySlug = "",
  defaultRtoCode = "",
  defaultLocationName = "",
  title,
  subtitle,
  variant = "card",
}: RtoPartnerFormProps) {
  const K = variant === "kit";
  const input = K
    ? "w-full h-12 border border-slate-300 bg-white px-3 text-base text-[#18202E] placeholder-slate-400 focus:border-[#1D5BD8] focus:outline-none focus:ring-2 focus:ring-[#1D5BD8]/30"
    : "w-full rounded-xl bg-white border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors";
  // Dropdown triggers: same box as the inputs, without the rounded default
  const pick = K ? "h-12 rounded-none border-slate-300 px-3 text-base" : "";
  const picker = useRtoPicker();
  const [loc, setLoc] = useState<RtoLocation>({ stateSlug: defaultStateSlug, citySlug: defaultCitySlug, rtoCode: defaultRtoCode });
  const [work, setWork] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const where = describeLocation(picker, loc);
  const assignedRto = defaultRtoCode || defaultLocationName || "";

  const headingTitle = title || (assignedRto ? `Become an NViQ RTO partner in ${assignedRto}` : "Become an NViQ RTO partner");
  const headingSubtitle = subtitle || "Takes 30 seconds. No fees, no minimum order.";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!loc.stateSlug) return setErrorMsg("Choose your state.");
    if (!loc.citySlug) return setErrorMsg("Choose your city or district.");
    if (work.length === 0) return setErrorMsg("Choose at least one type of work you handle.");
    if (!name.trim()) return setErrorMsg("Please enter your name.");
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    if (cleanPhone.length !== 10) return setErrorMsg("Please enter a valid 10-digit mobile number.");

    setLoading(true);
    const labels = PARTNER_WORK.filter((w) => work.includes(w.value)).map((w) => w.label);
    const place = [where.city, where.state].filter(Boolean).join(", ");
    const codes = where.codes.join(", ");

    const res = await submitRtoPartnerLead({
      fullName: name.trim(),
      phone: cleanPhone,
      state: where.state,
      city: where.city,
      primaryRtoCode: loc.rtoCode || where.codes[0] || undefined,
      primaryRtoName: where.rtoName,
      message: [`Work handled: ${labels.join(", ")}`, `Area: ${place} (${loc.rtoCode ? codes : `RTO not picked; city RTOs ${codes}`})`].join(" | "),
      sourceElement: `rto-partner-landing-form_${work.join("+")}`,
      website,
    });

    setLoading(false);

    if (res.success) {
      setSubmitted(true);
      trackEvent("form_submit", "rto-partner-apply", `RTO application: ${name.trim()} (${cleanPhone}, ${place} ${codes}) [${work.join(", ")}]`);
    } else {
      setErrorMsg(res.message || "Could not send your application. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className={K ? "bg-white p-6 text-[#18202E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-8" : "rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 shadow-xs"}
      >
        <div className="flex h-12 w-12 items-center justify-center bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold">Application received, {name.trim().split(" ")[0]}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Our partner desk reviews it{where.city ? ` for ${where.city}` : ""} and contacts you on{" "}
          <strong className="text-[#18202E]">+91 {phone.replace(/\D/g, "").slice(-10)}</strong> within 2 working hours.
        </p>
        <ol className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
          {["We verify your details", "You get partner app login and dealer rates", "Start taking fitness and VLTD jobs"].map((s, i) => (
            <li key={s} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#18202E] text-xs font-bold text-white">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className={K ? "bg-white p-5 text-[#18202E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-7" : "rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-xs"}>
      <h2 className={K ? "font-display text-2xl font-semibold leading-tight" : "text-xl font-bold text-gray-900 tracking-tight"}>{headingTitle}</h2>
      <p className="mt-1 text-sm text-slate-600">{headingSubtitle}</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        <RtoLocationFields data={picker} value={loc} onChange={setLoc} fieldClass={pick} />

        <div className="block">
          <span className="text-sm font-semibold">
            What work do you handle? * <span className="font-normal text-slate-500">(choose all that apply)</span>
          </span>
          <div className="mt-1.5">
            <MultiSelect
              aria-label="What work do you handle?"
              options={PARTNER_WORK}
              value={work}
              onChange={setWork}
              placeholder="Choose work types"
              className={`${input} relative`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">Your name *</span>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rajesh Sharma"
              className={`${input} mt-1.5`}
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Mobile number *</span>
            <div className="relative mt-1.5">
              <span className={`absolute left-3 select-none text-sm font-medium text-slate-500 ${K ? "top-3.5" : "top-2.5"}`}>+91</span>
              <input
                type="tel"
                name="phone"
                inputMode="numeric"
                required
                maxLength={10}
                autoComplete="tel-national"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile"
                className={`${input} pl-11`}
              />
            </div>
          </label>
        </div>

        {/* Honeypot: hidden from people, filled by bots */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />

        {errorMsg && (
          <p className="text-sm font-medium text-red-700" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className={
            K
              ? "flex min-h-13 w-full items-center justify-center gap-2 bg-[#1D5BD8] px-6 py-3 text-base font-bold text-white hover:bg-[#164BB5] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#18202E] disabled:opacity-60"
              : "w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors text-sm sm:text-base cursor-pointer disabled:opacity-60"
          }
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send partner application
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          Free to join · No minimum order · Your details stay private
        </p>
      </form>
    </div>
  );
}
