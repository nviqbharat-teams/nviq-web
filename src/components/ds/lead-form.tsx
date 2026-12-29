"use client";

// The enquiry form. Two short steps. It saves the lead on our server and shows a result on
// the page: no WhatsApp redirect, no call buttons. Phase 4 adds the reference number, rate
// limiting and full tracking on the server and in analytics; the markup here is final.
import { useId, useState } from "react";
import { Lock } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { buttonClass } from "./button";
import { cn } from "@/lib/utils";

export type Option = { value: string; label: string };

const MOBILE = /^[6-9]\d{9}$/; // Indian mobile numbers: 10 digits, start with 6 to 9

const field =
  "mt-1 block min-h-12 w-full rounded-[var(--radius-control)] border border-line bg-white px-4 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-600 aria-[invalid=true]:border-danger-600";

export function LeadForm({
  title = "Get today's price",
  services,
  states,
  defaultService,
  defaultState,
  source,
  context,
  privacyHref = "/privacy-policy",
  className,
}: {
  title?: string;
  /** Step 1: vehicle type or service. */
  services: Option[];
  states: Option[];
  /** Prefilled from the current page. */
  defaultService?: string;
  defaultState?: string;
  /** Stored with the lead so we know which page and block it came from. */
  source: string;
  /** Extra facts from the page, e.g. { city: "Jaipur" }. */
  context?: Record<string, string>;
  privacyHref?: string;
  className?: string;
}) {
  const uid = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [service, setService] = useState(defaultService ?? "");
  const [state, setState] = useState(defaultState ?? "");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: real visitors never see or fill it
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; ref?: string } | null>(null);

  // TODO(owner): confirm the reply time before we state one in the success message.
  const label = (v: string, list: Option[]) => list.find((o) => o.value === v)?.label ?? v;

  function next(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!service) err.service = "Choose your vehicle or service.";
    if (!state) err.state = "Choose your state.";
    setErrors(err);
    if (!Object.keys(err).length) setStep(2);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = "Enter your name.";
    if (!MOBILE.test(digits)) err.mobile = "Enter a 10-digit mobile number that starts with 6, 7, 8 or 9.";
    setErrors(err);
    if (Object.keys(err).length) return;
    if (trap) {
      // Bot: pretend it worked, send nothing.
      setResult({ ok: true, message: "Thank you. We have your enquiry." });
      return;
    }
    setBusy(true);
    const extra = context ? ` Details: ${Object.entries(context).map(([k, v]) => `${k}: ${v}`).join(", ")}.` : "";
    const res = await submitInquiry({
      inquiryType: "fleet_inquiry",
      fullName: name.trim(),
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: 1,
      message: `${label(service, services)} in ${label(state, states)}.${vehicleNo ? ` Vehicle no: ${vehicleNo}.` : ""}${extra}`,
      productOfInterest: "ais_140_vltd",
      sourceElement: source,
    });
    setBusy(false);
    setResult({ ok: res.success, message: res.success ? "Thank you. We have your enquiry and will reply by phone." : res.message, ref: res.inquiryId });
  }

  const err = (k: string) => (errors[k] ? <p id={`${uid}-${k}-err`} role="alert" className="mt-1 text-sm font-medium text-danger-600">{errors[k]}</p> : null);
  const inv = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <div className={cn("rounded-[var(--radius-card)] bg-white p-6 text-ink shadow-card", className)} data-lead-source={source}>
      <h2 className="text-2xl font-bold text-navy-900">{title}</h2>

      {result ? (
        <div role="status" className={cn("mt-4 rounded-[var(--radius-control)] border p-4", result.ok ? "border-success-600 bg-success-50 text-success-700" : "border-danger-600 text-danger-600")}>
          <p className="font-semibold">{result.message}</p>
          {result.ok && result.ref && <p className="mt-1 text-sm">Reference: {result.ref}</p>}
        </div>
      ) : step === 1 ? (
        <form onSubmit={next} noValidate className="mt-4 grid gap-4">
          <p className="text-sm font-semibold text-ink-muted" aria-live="polite">Step 1 of 2</p>
          <label className="block font-semibold" htmlFor={`${uid}-service`}>
            Vehicle or service
            <select id={`${uid}-service`} className={field} value={service} onChange={(e) => setService(e.target.value)} {...inv("service")}>
              <option value="">Choose…</option>
              {services.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          {err("service")}
          <label className="block font-semibold" htmlFor={`${uid}-state`}>
            State
            <select id={`${uid}-state`} className={field} value={state} onChange={(e) => setState(e.target.value)} {...inv("state")}>
              <option value="">Choose…</option>
              {states.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          {err("state")}
          <button type="submit" className={buttonClass("primary", "w-full")}>Next</button>
        </form>
      ) : (
        <form onSubmit={submit} noValidate className="mt-4 grid gap-4">
          <p className="text-sm font-semibold text-ink-muted" aria-live="polite">Step 2 of 2: {label(service, services)}, {label(state, states)}</p>
          <label className="block font-semibold" htmlFor={`${uid}-name`}>
            Your name
            <input id={`${uid}-name`} className={field} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} {...inv("name")} />
          </label>
          {err("name")}
          <label className="block font-semibold" htmlFor={`${uid}-mobile`}>
            Mobile number
            <input id={`${uid}-mobile`} className={field} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={mobile} onChange={(e) => setMobile(e.target.value)} {...inv("mobile")} />
          </label>
          {err("mobile")}
          <label className="block font-semibold" htmlFor={`${uid}-vno`}>
            Vehicle number <span className="font-normal text-ink-muted">(optional)</span>
            <input id={`${uid}-vno`} className={field} autoCapitalize="characters" placeholder="RJ14GA1234" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value.toUpperCase())} />
          </label>
          {/* Honeypot: hidden from people and screen readers. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
          </div>
          <p className="text-sm text-ink-muted">
            By sending this you agree that NViQ may contact you about your enquiry. See our <a className="font-semibold text-brand-600 underline" href={privacyHref}>privacy policy</a>.
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className={buttonClass("secondary")}>Back</button>
            <button type="submit" disabled={busy} className={buttonClass("primary", "flex-1")}>
              <Lock className="size-4" aria-hidden="true" /> {busy ? "Sending…" : "Send enquiry"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
