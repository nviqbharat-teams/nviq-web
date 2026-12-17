"use client";

// "How many panic buttons does my vehicle need?" The rules and sources are in
// src/data/panic-buttons.ts. Accepts ?vehicle=&state=&seats= like the other tools.
import { useEffect, useState, useSyncExternalStore } from "react";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import QuickLeadForm from "@/components/quick-lead-form";
import { NoActivationNotice } from "@/components/vltd/no-activation-notice";
import { Select } from "@/components/ui/select";
import { BUTTON_VEHICLES, MAX_SEATS, panicButtonsFor } from "@/data/panic-buttons";
import { canActivate } from "@/lib/approvals";
import { trackEvent } from "@/lib/track";
import type { ToolState } from "./vltd-tools";

const field =
  "mt-1 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
const digits = (v: string) => v.replace(/\D/g, "").slice(0, 3);
const noopSubscribe = () => () => {};

export function PanicButtonCalculator({ states, defaultState }: { states: ToolState[]; defaultState: string }) {
  const [vehicle, setVehicle] = useState("");
  const [stateSlug, setStateSlug] = useState(defaultState);
  const [seats, setSeats] = useState("");
  const [fitted, setFitted] = useState("");
  // Same pre-fill pattern as vltd-tools.tsx: the static page has no query string until the client reads it.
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
  const isGoods = v?.group === "goods";
  const result = panicButtonsFor(vehicle, Number(seats), st.slug, st.name);
  const seatsWrong = !isGoods && seats !== "" && (Number(seats) < 2 || Number(seats) > MAX_SEATS);
  const missing = result && fitted !== "" ? result.total - Number(fitted) : null;

  const total = result?.total;
  useEffect(() => {
    if (!total) return;
    // Wait until typing stops, so "49" is not also counted as "4".
    const t = setTimeout(
      () => trackEvent("panic_button_check", { vehicle_category: vehicle, state: st.slug, seats: isGoods ? undefined : Number(seats), buttons: total }),
      1000,
    );
    return () => clearTimeout(t);
  }, [total, vehicle, st.slug, seats, isGoods]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-gray-700">Vehicle type</span>
          <Select
            aria-label="Vehicle type"
            placeholder="Select vehicle…"
            value={vehicle}
            onValueChange={setVehicle}
            options={BUTTON_VEHICLES.map((x) => ({ value: x.id, label: x.label }))}
            className={field}
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-gray-700">State</span>
          <Select
            aria-label="State"
            value={stateSlug}
            onValueChange={setStateSlug}
            options={states.map((s) => ({ value: s.slug, label: s.name }))}
            searchPlaceholder="Search state…"
            className={field}
          />
        </label>
        {!isGoods && (
          <label className="block">
            <span className="text-xs font-semibold text-gray-700">Seating capacity on the RC</span>
            <input
              inputMode="numeric"
              value={seats}
              onChange={(e) => setSeats(digits(e.target.value))}
              placeholder="For example 26"
              aria-invalid={seatsWrong}
              aria-describedby={seatsWrong ? "seats-error" : undefined}
              className={field}
            />
            {seatsWrong && (
              <span id="seats-error" className="mt-1 block text-xs font-semibold text-red-700">
                Enter a number from 2 to {MAX_SEATS}.
              </span>
            )}
          </label>
        )}
        <label className="block">
          <span className="text-xs font-semibold text-gray-700">Buttons fitted now (optional)</span>
          <input inputMode="numeric" value={fitted} onChange={(e) => setFitted(digits(e.target.value))} placeholder="For example 1" className={field} />
        </label>
      </div>

      <div role="status" aria-live="polite">
        {result && v && (
          <div className="rounded-2xl border border-blue-300 bg-blue-50 p-6">
            <h2 className="text-xl font-black text-gray-900">
              {isGoods ? "1 panic button" : `At least ${result.total} panic buttons`}
            </h2>
            <p className="mt-2 text-gray-800">
              1 for the driver{result.passenger > 0 && ` and ${result.passenger} for passengers`}.
            </p>
            {result.where && <p className="mt-2 text-sm text-gray-800">Passenger {result.passenger > 1 ? "buttons" : "button"}: {result.where.charAt(0).toLowerCase() + result.where.slice(1)}.</p>}
            {missing !== null && (
              <p className="mt-4 flex items-start gap-2 font-bold text-gray-900">
                {missing > 0 ? <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" /> : <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />}
                {missing > 0 ? `You have ${Number(fitted)}. Add at least ${missing} more.` : "Your button count meets this number. Check that each one works."}
              </p>
            )}
            {!isGoods && <p className="mt-4 text-sm text-gray-800">Rows reserved for women can need their own button on top of this.</p>}
            <p className="mt-2 text-sm text-gray-800">
              {result.note}{" "}
              <a href={result.source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-2">
                Source: {result.source.name}
              </a>
            </p>
          </div>
        )}
      </div>

      {result && v && (canActivate(st.slug) ? (
        <QuickLeadForm
          topic={`AIS 140 VLTD with ${result.total} panic button${result.total > 1 ? "s" : ""} for ${v.label}${isGoods ? "" : `, ${seats} seats,`} in ${st.name}`}
          source={`tool_panic_buttons_${vehicle}`}
          context={{ vehicleCategory: v.label, state: st.name, seats: isGoods ? "" : seats, buttonsNeeded: String(result.total), buttonsFitted: fitted }}
          heading="Get a price with the right number of buttons"
          subheading="Share your number. We reply on WhatsApp with a quote that says how many buttons it includes."
        />
      ) : (
        <NoActivationNotice stateName={st.name} />
      ))}
    </div>
  );
}
