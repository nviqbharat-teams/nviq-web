"use client";

// Short lead form (name, mobile, vehicle count, vehicle number). Saves the inquiry, then opens
// WhatsApp with the request so sales can reply with the price immediately.
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { getRefCode, trackLead } from "@/lib/lead-attribution";
import { whatsappHref } from "@/lib/contact";

interface QuickLeadFormProps {
  /** What the visitor wants, e.g. "School Bus GPS in Rajasthan" or "Fitness Certificate in Jaipur" */
  topic: string;
  /** Stored as sourceElement on the inquiry */
  source: string;
  productOfInterest?: "ais_140_vltd" | "gps_fleet_tracking" | "general";
  heading?: string;
  subheading?: string;
  /** Hindi labels for /hi pages */
  lang?: "en" | "hi";
  /** Kept so existing callers still compile; every variant renders the site theme form (same look as the home form). */
  variant?: "card" | "kit" | "hm";
  /**
   * What the visitor already told a free tool (vehicleCategory, state, permitType...).
   * Sent with the inquiry and in the WhatsApp message, so sales does not ask again.
   */
  context?: Record<string, string>;
  /** "check": the visitor has a device with a problem and wants it looked up, not a price. */
  intent?: "price" | "check";
}

const LABELS = {
  en: {
    heading: "Get the price on WhatsApp",
    sub: "We reply on WhatsApp, Monday to Saturday, 9 am to 7 pm.",
    name: "Your name",
    namePh: "Your name",
    phone: "Mobile / WhatsApp number *",
    phonePh: "10-digit mobile",
    fleet: "How many vehicles?",
    one: "vehicle",
    many: "vehicles",
    vno: "Vehicle number (optional)",
    submit: "Get my price on WhatsApp",
    sending: "Sending…",
    done: "✓ Request received and saved. WhatsApp is opening: send the message. Our team will connect with you shortly.",
    invalid: "Please enter a valid 10-digit mobile number",
  },
  hi: {
    heading: "आज का रेट WhatsApp पर पाएं",
    sub: "हम WhatsApp पर जवाब देते हैं, सोमवार से शनिवार, सुबह 9 से शाम 7 बजे।",
    name: "आपका नाम",
    namePh: "आपका नाम",
    phone: "मोबाइल / WhatsApp नंबर *",
    phonePh: "10 अंकों का मोबाइल नंबर",
    fleet: "कितनी गाड़ियां?",
    one: "गाड़ी",
    many: "गाड़ियां",
    vno: "गाड़ी नंबर (वैकल्पिक)",
    submit: "WhatsApp पर मेरा रेट पाएं",
    sending: "भेज रहे हैं…",
    done: "✓ रिक्वेस्ट मिल गई और सेव हो गई। WhatsApp खुल रहा है: मैसेज भेजें। हमारी टीम जल्द आपसे संपर्क करेगी।",
    invalid: "कृपया सही 10 अंकों का मोबाइल नंबर डालें",
  },
} as const;

const CHECK_LABELS = {
  en: {
    heading: "Send us your vehicle number",
    sub: "We tell you what to fix and who can fix it. Monday to Saturday, 9 am to 7 pm.",
    vno: "Vehicle number",
    submit: "Check my vehicle on WhatsApp",
    done: "✓ Request received. WhatsApp is opening: send the message and add a photo of the device label. Our team will connect with you shortly.",
  },
  hi: {
    heading: "अपना गाड़ी नंबर भेजें",
    sub: "हम बताएंगे कि क्या ठीक करना है और कौन करेगा। सोमवार से शनिवार, सुबह 9 से शाम 7 बजे।",
    vno: "गाड़ी नंबर",
    submit: "WhatsApp पर गाड़ी चेक कराएं",
    done: "✓ रिक्वेस्ट मिल गई। WhatsApp खुल रहा है: मैसेज भेजें और डिवाइस के लेबल की फोटो जोड़ें। हमारी टीम जल्द आपसे संपर्क करेगी।",
  },
} as const;

const FLEET_OPTIONS = ["1", "2–5", "6–10", "11–50", "50+"];

export default function QuickLeadForm({
  topic,
  source,
  productOfInterest = "ais_140_vltd",
  heading,
  subheading,
  lang = "en",
  context,
  intent = "price",
}: QuickLeadFormProps) {
  const contextLine = context
    ? Object.entries(context)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ")
    : "";
  const L = { ...LABELS[lang], ...(intent === "check" ? CHECK_LABELS[lang] : {}) };
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fleet, setFleet] = useState("1");
  const [vehicleNo, setVehicleNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) {
      setError(L.invalid);
      return;
    }
    setError("");
    setLoading(true);
    const vehicles = fleet === "50+" ? 50 : Number(fleet.split("–").pop()) || 1;
    // Open WhatsApp inside the tap itself: phones block window.open() once an
    // await has run, which left visitors on "WhatsApp is opening…" with no chat.
    trackLead("whatsapp_click", `${source}_form`, "form");
    // Start the save first: on phones the page is suspended once WhatsApp opens.
    const saving = submitInquiry({
      inquiryType: "fleet_inquiry",
      fullName: name.trim() || "Website Visitor",
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: vehicles,
      message: `${topic}. Vehicles: ${fleet}.${vehicleNo ? ` Vehicle no: ${vehicleNo}.` : ""}${contextLine ? ` Details: ${contextLine}.` : ""}`,
      productOfInterest,
      sourceElement: source,
    });
    window.open(
      whatsappHref(
        `${intent === "check" ? `Hi NViQ, please check my vehicle: ${topic}.` : `Hi NViQ, please send today's price for ${topic}.`}${name.trim() ? `\nName: ${name.trim()}` : ""}\nVehicles: ${fleet}${vehicleNo ? `\nVehicle no: ${vehicleNo}` : ""}${contextLine ? `\nDetails: ${contextLine}` : ""}\nMy number: ${digits}\n(Ref: ${getRefCode()})`
      ),
      "_blank"
    );
    try {
      await saving;
    } finally {
      setLoading(false);
      setDone(true);
    }
  };

  return (
    <div data-boilerplate="lead-form" className="hm-form hm-form--stack">
      <h2 className="hm-form-heading">{heading ?? L.heading}</h2>
      <p className="hm-form-sub">{subheading ?? L.sub}</p>
      {done ? (
        <p className="hm-form-done" role="status">
          {L.done}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="hm-form-grid" noValidate>
          <div className="hm-field">
            <label htmlFor={`${source}-name`}>{L.name}</label>
            <input id={`${source}-name`} type="text" autoComplete="name" maxLength={60} placeholder={L.namePh} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="hm-field">
            <label htmlFor={`${source}-phone`}>{L.phone}</label>
            <input id={`${source}-phone`} type="tel" inputMode="numeric" required autoComplete="tel" placeholder={L.phonePh} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!error} />
          </div>
          <div className="hm-field">
            <label htmlFor={`${source}-fleet`}>{L.fleet}</label>
            <select id={`${source}-fleet`} value={fleet} onChange={(e) => setFleet(e.target.value)}>
              {FLEET_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o} {o === "1" ? L.one : L.many}
                </option>
              ))}
            </select>
          </div>
          <div className="hm-field">
            <label htmlFor={`${source}-vno`}>{L.vno}</label>
            <input id={`${source}-vno`} type="text" autoCapitalize="characters" spellCheck={false} placeholder="e.g. RJ14 AB 1234" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value.toUpperCase())} />
          </div>
          {error && (
            <p className="hm-form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} aria-busy={loading} className="hm-btn hm-form-submit">
            {loading ? L.sending : L.submit}
            <ArrowRight aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
