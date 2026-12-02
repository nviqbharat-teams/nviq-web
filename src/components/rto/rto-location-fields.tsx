"use client";

// State -> City -> RTO office dropdowns for the inquiry forms.
// Data: src/data/rto-picker.json (generated from india-rto-master.ts by
// scripts/build-rto-picker.ts), loaded on demand so the 540 KB master never ships.
// Each city is labelled with its RTO codes, so typing "RJ-14" finds Jaipur.
// The RTO office dropdown only appears when the city has more than one RTO.
import { useEffect, useMemo, useState } from "react";
import { Select } from "@/components/ui/select";

type PickerRto = [code: string, name: string];
type PickerCity = [name: string, slug: string, rtos: PickerRto[]];
type PickerState = [name: string, slug: string, cities: PickerCity[]];

let cache: Promise<PickerState[]> | null = null;
function loadPicker(): Promise<PickerState[]> {
  cache ??= import("@/data/rto-picker.json").then((m) => (m.default ?? m) as unknown as PickerState[]);
  return cache;
}

export type RtoLocation = {
  stateSlug: string;
  citySlug: string;
  /** "" = not sure / not picked */
  rtoCode: string;
};

export type RtoLocationResolved = {
  state?: string;
  city?: string;
  /** codes of the picked RTO, or every RTO in the city when none is picked */
  codes: string[];
  rtoName?: string;
};

/** Names and codes for a picked location, used in the lead message. */
export function describeLocation(data: PickerState[] | null, v: RtoLocation): RtoLocationResolved {
  const st = data?.find((s) => s[1] === v.stateSlug);
  const ct = st?.[2].find((c) => c[1] === v.citySlug);
  const rto = ct?.[2].find((r) => r[0] === v.rtoCode);
  return {
    state: st?.[0],
    city: ct?.[0],
    codes: rto ? [rto[0]] : ct ? ct[2].map((r) => r[0]) : [],
    rtoName: rto?.[1],
  };
}

const T = {
  en: {
    state: "Your state *",
    statePh: "Choose state",
    stateSearch: "Type state name",
    city: "Your city / district *",
    cityPh: "Choose city",
    cityWait: "Choose state first",
    citySearch: "Type city or RTO code, e.g. RJ-14",
    rto: "Your RTO office",
    notSure: "Not sure",
    loading: "Loading…",
  },
  hi: {
    state: "आपका राज्य *",
    statePh: "राज्य चुनें",
    stateSearch: "राज्य का नाम लिखें",
    city: "आपका शहर / ज़िला *",
    cityPh: "शहर चुनें",
    cityWait: "पहले राज्य चुनें",
    citySearch: "शहर या RTO कोड लिखें, जैसे RJ-14",
    rto: "आपका RTO ऑफिस",
    notSure: "पता नहीं",
    loading: "लोड हो रहा है…",
  },
};

export function useRtoPicker(): PickerState[] | null {
  const [data, setData] = useState<PickerState[] | null>(null);
  useEffect(() => {
    let live = true;
    loadPicker().then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, []);
  return data;
}

export default function RtoLocationFields({
  data,
  value,
  onChange,
  lang = "en",
  fieldClass,
  labelClass = "text-sm font-semibold",
}: {
  data: PickerState[] | null;
  value: RtoLocation;
  onChange: (v: RtoLocation) => void;
  lang?: "en" | "hi";
  fieldClass: string;
  labelClass?: string;
}) {
  const L = T[lang];
  const state = data?.find((s) => s[1] === value.stateSlug);
  const city = state?.[2].find((c) => c[1] === value.citySlug);

  const stateOptions = useMemo(() => (data ?? []).map((s) => ({ value: s[1], label: s[0] })), [data]);
  const cityOptions = useMemo(
    () =>
      (state?.[2] ?? []).map((c) => ({
        value: c[1],
        label: `${c[0]} · ${c[2].map((r) => r[0]).join(", ")}`,
      })),
    [state]
  );
  const rtoOptions = useMemo(
    () => [{ value: "", label: L.notSure }, ...(city?.[2] ?? []).map((r) => ({ value: r[0], label: `${r[0]} · ${r[1]}` }))],
    [city, L.notSure]
  );

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="block">
          <span className={labelClass}>{L.state}</span>
          <div className="mt-1.5">
            <Select
              aria-label={L.state}
              options={stateOptions}
              value={value.stateSlug}
              onValueChange={(s) => onChange({ stateSlug: s, citySlug: "", rtoCode: "" })}
              placeholder={data ? L.statePh : L.loading}
              searchPlaceholder={L.stateSearch}
              searchable
              disabled={!data}
              className={fieldClass}
            />
          </div>
        </div>
        <div className="block">
          <span className={labelClass}>{L.city}</span>
          <div className="mt-1.5">
            <Select
              aria-label={L.city}
              options={cityOptions}
              value={value.citySlug}
              onValueChange={(c) => {
                const rtos = state?.[2].find((x) => x[1] === c)?.[2] ?? [];
                onChange({ ...value, citySlug: c, rtoCode: rtos.length === 1 ? rtos[0][0] : "" });
              }}
              placeholder={state ? L.cityPh : L.cityWait}
              searchPlaceholder={L.citySearch}
              searchable
              disabled={!state}
              className={fieldClass}
            />
          </div>
        </div>
      </div>
      {city && city[2].length > 1 && (
        <div className="block">
          <span className={labelClass}>{L.rto}</span>
          <div className="mt-1.5">
            <Select
              aria-label={L.rto}
              options={rtoOptions}
              value={value.rtoCode}
              onValueChange={(r) => onChange({ ...value, rtoCode: r })}
              searchable={false}
              className={fieldClass}
            />
          </div>
        </div>
      )}
    </div>
  );
}
