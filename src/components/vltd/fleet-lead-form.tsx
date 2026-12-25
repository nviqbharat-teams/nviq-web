"use client";

// Fleet quote form (/vltd/fleet): fleet size, vehicle mix and states. Same flow as the
// other lead forms: WhatsApp opens inside the tap (phones block it after an await),
// then the inquiry is saved, so the lead survives an API outage.
import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { getRefCode, trackLead } from "@/lib/lead-attribution";
import { whatsappHref } from "@/lib/contact";

const SIZES = ["10–25", "26–50", "51–100", "100+"];
const MIX = ["Buses", "School buses / vans", "Taxis & maxi cabs", "National-permit trucks", "Mining trucks", "Other"];
const STATES = ["Rajasthan", "Uttar Pradesh", "Delhi", "Haryana", "Bihar", "Madhya Pradesh", "Maharashtra", "Punjab", "Gujarat", "Other"];

function toggle(list: string[], item: string) {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export default function FleetLeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [size, setSize] = useState(SIZES[0]);
  const [mix, setMix] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) {
      setError("Enter a 10-digit mobile number so we can send the fleet price.");
      return;
    }
    setError("");
    setLoading(true);
    const summary = `Fleet size: ${size}\nVehicles: ${mix.join(", ") || "not given"}\nStates: ${states.join(", ") || "not given"}`;
    trackLead("whatsapp_click", "fleet_form", "form");
    // Start the save first: on phones the page is suspended once WhatsApp opens.
    const saving = submitInquiry({
      inquiryType: "fleet_inquiry",
      fullName: name.trim() || "Website Visitor",
      email: "",
      phoneNumber: digits,
      businessName: "N/A",
      numberOfVehicles: size === "100+" ? 100 : Number(size.split("–").pop()) || 10,
      fleetSize: size === "100+" ? 100 : Number(size.split("–").pop()) || 10,
      message: `Fleet page request. ${summary.replace(/\n/g, ". ")}.`,
      productOfInterest: "ais_140_vltd",
      sourceElement: "fleet_form",
    });
    window.open(whatsappHref(`Hi NViQ, I need a fleet quote for AIS 140 VLTD.\n${summary}\nMy number: ${digits}\n(Ref: ${getRefCode()})`), "_blank");
    try {
      await saving;
    } catch {
      // WhatsApp is already open, so the lead is not lost.
    } finally {
      setLoading(false);
      setDone(true);
    }
  };

  const chip = (on: boolean) =>
    `cursor-pointer border px-3 py-2 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#1D5BD8] ${
      on ? "border-[#18202E] bg-[#18202E] text-white" : "border-slate-300 bg-white text-slate-700 hover:border-[#1D5BD8]"
    }`;

  return (
    <div id="quick-lead" data-boilerplate="lead-form" className="scroll-mt-24 bg-white p-5 text-[#18202E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-7">
      <h2 className="font-display text-2xl font-semibold leading-tight">Get a fleet quote</h2>
      <p className="mt-1 text-sm text-slate-600">Fleet price per vehicle, on request. One visit, one invoice.</p>
      {done ? (
        <div className="mt-5 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 text-sm text-emerald-950" role="status">
          <p className="font-semibold">Request saved. WhatsApp is opening with your fleet details. Our fleet team will connect with you shortly.</p>
          <p className="mt-1">
            If it did not open,{" "}
            <a className="font-semibold underline" href={whatsappHref("Hi NViQ, I want a fleet quote.")} target="_blank" rel="noopener noreferrer">
              tap here to open WhatsApp
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-5">
          <fieldset>
            <legend className="text-sm font-semibold">How many vehicles?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <label key={s} className={chip(size === s)}>
                  <input type="radio" name="fleet-size" className="sr-only" checked={size === s} onChange={() => setSize(s)} />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Which vehicles?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {MIX.map((m) => (
                <label key={m} className={chip(mix.includes(m))}>
                  <input type="checkbox" className="sr-only" checked={mix.includes(m)} onChange={() => setMix(toggle(mix, m))} />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Registered in which states?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {STATES.map((m) => (
                <label key={m} className={chip(states.includes(m))}>
                  <input type="checkbox" className="sr-only" checked={states.includes(m)} onChange={() => setStates(toggle(states, m))} />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fleet-name" className="text-sm font-semibold">
                Company or your name <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <input id="fleet-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 h-12 w-full border border-slate-300 px-3 text-base focus:border-[#1D5BD8] focus:outline-none" />
            </div>
            <div>
              <label htmlFor="fleet-phone" className="text-sm font-semibold">
                Mobile / WhatsApp number *
              </label>
              <input
                id="fleet-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile"
                aria-invalid={!!error}
                aria-describedby={error ? "fleet-phone-error" : undefined}
                className="mt-2 h-12 w-full border border-slate-300 px-3 text-base focus:border-[#1D5BD8] focus:outline-none"
              />
            </div>
          </div>
          {error && (
            <p id="fleet-phone-error" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex h-13 w-full items-center justify-center gap-2 bg-[#0F8A4B] px-5 text-base font-bold text-white hover:bg-[#0B7440] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8] disabled:opacity-70"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {loading ? "Sending…" : "Send fleet details on WhatsApp"}
          </button>
        </form>
      )}
    </div>
  );
}
