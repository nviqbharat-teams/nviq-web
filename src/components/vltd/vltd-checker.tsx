"use client";

// "Does my vehicle need it?" on the VLTD layout. Two native selects (best on phones) and a
// button that opens the free checker with both already chosen. Nothing is saved here.
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { VEHICLE_TYPES } from "@/data/vltd-rules";
import { trackEvent } from "@/lib/track";
import { buttonClass } from "@/components/ds/button";

const field =
  "mt-1 block min-h-12 w-full rounded-[var(--radius-control)] border border-line bg-white px-4 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-600";

export default function VltdChecker({ states, defaultState = "rajasthan", defaultVehicle = "" }: { states: { slug: string; name: string }[]; defaultState?: string; defaultVehicle?: string }) {
  const id = useId();
  const router = useRouter();
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [state, setState] = useState(defaultState);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams({ state });
    if (vehicle) q.set("vehicle", vehicle);
    trackEvent("cta_click", { location: "vltd_checker", type: "button", vehicle_category: vehicle || "none", state });
    router.push(`/tools/ais-140-checker?${q.toString()}`);
  }

  return (
    <form onSubmit={go} className="grid gap-4 md:grid-cols-[1.4fr_1fr_auto] md:items-end">
      <label htmlFor={`${id}-v`} className="block font-semibold text-navy-900">
        Your vehicle
        <select id={`${id}-v`} className={field} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
          <option value="">Choose…</option>
          {VEHICLE_TYPES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
        </select>
      </label>
      <label htmlFor={`${id}-s`} className="block font-semibold text-navy-900">
        State
        <select id={`${id}-s`} className={field} value={state} onChange={(e) => setState(e.target.value)}>
          {states.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
      </label>
      <button type="submit" className={buttonClass("primary")}>
        Check now <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
