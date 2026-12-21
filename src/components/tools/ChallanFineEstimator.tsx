"use client";

import React, { useMemo, useState } from "react";
import QuickLeadForm from "@/components/quick-lead-form";

type VehicleId = "truck" | "pickup" | "bus" | "taxi" | "tanker";

interface VehicleOption {
  id: VehicleId;
  label: string;
  sub: string;
  isLmv: boolean;
}

const VEHICLES: VehicleOption[] = [
  { id: "truck", label: "Truck / Trailer / Dumper", sub: "Medium / Heavy goods", isLmv: false },
  { id: "pickup", label: "Pickup / Tempo", sub: "GVW ≤ 7.5 t (LMV)", isLmv: true },
  { id: "bus", label: "Bus / Mini-bus", sub: "Passenger transport", isLmv: false },
  { id: "taxi", label: "Taxi / Cab", sub: "LMV passenger", isLmv: true },
  { id: "tanker", label: "Tanker (hazardous)", sub: "Dangerous goods", isLmv: false },
];

type OffenceId =
  | "194_1"
  | "194_1A"
  | "194_2"
  | "194A"
  | "192A"
  | "192"
  | "196"
  | "181"
  | "180"
  | "183_1"
  | "184"
  | "185"
  | "194B"
  | "190_2"
  | "190_1"
  | "190_3"
  | "194E"
  | "182A_4"
  | "182B"
  | "179"
  | "194F"
  | "177A"
  | "177"
  | "VLTD";

interface OffenceDef {
  id: OffenceId;
  section: string;
  label: string;
  hint: string;
  vehicles: VehicleId[];
  hasRepeatToggle: boolean;
}

const ALL_VEHICLES: VehicleId[] = ["truck", "pickup", "bus", "taxi", "tanker"];
const GOODS_VEHICLES: VehicleId[] = ["truck", "pickup", "tanker"];
const PASSENGER_VEHICLES: VehicleId[] = ["bus", "taxi"];
const HAZ_VEHICLES: VehicleId[] = ["tanker", "truck"];

const OFFENCES: OffenceDef[] = [
  {
    id: "194_1",
    section: "s.194(1)",
    label: "Overloading (excess weight)",
    hint: "₹20,000 + ₹2,000 per excess tonne + unloading",
    vehicles: GOODS_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194_1A",
    section: "s.194(1A)",
    label: "Load projecting / over height",
    hint: "₹20,000 + unloading charges",
    vehicles: GOODS_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194_2",
    section: "s.194(2)",
    label: "Refusing weighment",
    hint: "₹40,000",
    vehicles: GOODS_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194A",
    section: "s.194A",
    label: "Extra passengers",
    hint: "₹200 × extra passengers",
    vehicles: PASSENGER_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "192A",
    section: "s.192A",
    label: "No permit / breaking a permit condition",
    hint: "₹10,000 first time · ₹20,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "192",
    section: "s.192",
    label: "No registration (incl. expired fitness via s.56)",
    hint: "₹2,000–₹5,000 first time · ₹5,000–₹10,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "196",
    section: "s.196",
    label: "No insurance",
    hint: "Higher of 3× premium or ₹5,000 (5× or ₹10,000 repeat)",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "181",
    section: "s.181",
    label: "Driver without licence",
    hint: "₹5,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "180",
    section: "s.180",
    label: "Owner allowing unlicensed driver",
    hint: "₹5,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "183_1",
    section: "s.183(1)",
    label: "Over-speeding",
    hint: "LMV ₹1,000–₹2,000 · Medium/Heavy ₹2,000–₹4,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "184",
    section: "s.184",
    label: "Dangerous driving / red light / phone",
    hint: "₹1,000–₹5,000 first time · ₹10,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "185",
    section: "s.185",
    label: "Drunk driving",
    hint: "₹10,000 first time · ₹15,000 repeat (court only)",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194B",
    section: "s.194B",
    label: "No seat belt",
    hint: "₹1,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "190_2",
    section: "s.190(2)",
    label: "Pollution / safety standards (e.g. PUC)",
    hint: "Up to ₹10,000 + DL disqualification",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "190_1",
    section: "s.190(1)",
    label: "Unsafe vehicle",
    hint: "₹5,000 first time · up to ₹10,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "190_3",
    section: "s.190(3)",
    label: "Hazardous goods rules",
    hint: "₹10,000 first time · ₹20,000 repeat",
    vehicles: HAZ_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194E",
    section: "s.194E",
    label: "Not giving way to emergency vehicle",
    hint: "₹10,000 first time · up to ₹10,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "182A_4",
    section: "s.182A(4)",
    label: "Unauthorised alteration",
    hint: "₹5,000 per alteration",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "182B",
    section: "s.182B",
    label: "Oversized vehicle",
    hint: "₹5,000–₹10,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "179",
    section: "s.179",
    label: "Not stopping / refusing information",
    hint: "₹500–₹2,000",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "194F",
    section: "s.194F",
    label: "Pressure horn / silencer / silence zone",
    hint: "Written warning first time · ₹1,000–₹2,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "177A",
    section: "s.177A",
    label: "Road rules (lane, parking, signs)",
    hint: "Written warning first time · ₹500–₹1,000 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "177",
    section: "s.177",
    label: "Other rule with no specific fine",
    hint: "Written warning first time · ₹500–₹1,500 repeat",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: true,
  },
  {
    id: "VLTD",
    section: "CMVR r.125H",
    label: "AIS-140 VLTD missing or not working",
    hint: "No fixed central fine · blocks fitness & permit",
    vehicles: ALL_VEHICLES,
    hasRepeatToggle: false,
  },
];

interface OffenceLineResult {
  id: OffenceId;
  section: string;
  label: string;
  isRepeat: boolean;
  hasRepeatToggle: boolean;
  amountText: string;
  min: number;
  max: number;
  includeInTotal: boolean;
  openEnded: boolean;
  waitingMessage?: string;
  consequences: string[];
  extraNote?: string;
}

function formatInr(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

function isPositiveWhole(raw: string, max: number): { valid: boolean; value: number; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, value: 0 };
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false, value: 0, error: "Enter a whole number (no decimals or negatives)." };
  }
  const n = Number(trimmed);
  if (n < 1 || n > max) {
    return { valid: false, value: 0, error: `Enter a whole number between 1 and ${max}.` };
  }
  return { valid: true, value: n };
}

function isValidDecimal(raw: string, max: number): { valid: boolean; value: number; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, value: 0 };
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n <= 0) {
    return { valid: false, value: 0, error: "Must be greater than 0." };
  }
  if (n > max) {
    return { valid: false, value: 0, error: `Must be ${max} or less.` };
  }
  return { valid: true, value: n };
}

export default function ChallanFineEstimator({ ctaHref = "/contact" }: { ctaHref?: string }) {
  const [vehicle, setVehicle] = useState<VehicleId>("truck");
  const [selected, setSelected] = useState<OffenceId[]>([]);
  const [repeatMap, setRepeatMap] = useState<Partial<Record<OffenceId, boolean>>>({});

  // Conditional inputs
  const [gvwRaw, setGvwRaw] = useState("");
  const [weightRaw, setWeightRaw] = useState("");
  const [extraPaxRaw, setExtraPaxRaw] = useState("");
  const [premiumRaw, setPremiumRaw] = useState("");
  const [alterationsRaw, setAlterationsRaw] = useState("");

  const currentVehicle = VEHICLES.find((v) => v.id === vehicle) ?? VEHICLES[0];
  const availableOffences = useMemo(
    () => OFFENCES.filter((o) => o.vehicles.includes(vehicle)),
    [vehicle],
  );

  function handleVehicleChange(next: VehicleId) {
    setVehicle(next);
    const allowed = new Set(OFFENCES.filter((o) => o.vehicles.includes(next)).map((o) => o.id));
    setSelected((prev) => prev.filter((id) => allowed.has(id)));
  }

  function toggleOffence(id: OffenceId) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function setRepeat(id: OffenceId, isRepeat: boolean) {
    setRepeatMap((prev) => ({ ...prev, [id]: isRepeat }));
  }

  const gvwCheck = useMemo(() => isValidDecimal(gvwRaw, 100), [gvwRaw]);
  const weightCheck = useMemo(() => isValidDecimal(weightRaw, 150), [weightRaw]);
  const paxCheck = useMemo(() => isPositiveWhole(extraPaxRaw, 100), [extraPaxRaw]);
  const altCheck = useMemo(() => isPositiveWhole(alterationsRaw, 20), [alterationsRaw]);
  const premiumCheck = useMemo(() => {
    const t = premiumRaw.trim();
    if (!t) return { blank: true, valid: true, value: 0 };
    if (!/^\d+$/.test(t)) return { blank: false, valid: false, value: 0, error: "Enter a whole rupee amount." };
    const n = Number(t);
    if (n <= 0 || n > 500000) {
      return { blank: false, valid: false, value: 0, error: "Enter an amount between ₹1 and ₹5,00,000." };
    }
    return { blank: false, valid: true, value: n };
  }, [premiumRaw]);

  const lines: OffenceLineResult[] = useMemo(() => {
    return selected.map((id) => {
      const def = OFFENCES.find((o) => o.id === id)!;
      const isRepeat = def.hasRepeatToggle ? Boolean(repeatMap[id]) : false;
      const base = {
        id,
        section: def.section,
        label: def.label,
        isRepeat,
        hasRepeatToggle: def.hasRepeatToggle,
      };

      switch (id) {
        case "194_1": {
          if (!gvwCheck.valid || !weightCheck.valid) {
            return {
              ...base,
              amountText: "Enter GVW & weighbridge weight",
              min: 0,
              max: 0,
              includeInTotal: false,
              openEnded: false,
              waitingMessage: "Enter valid GVW and weighbridge weight to calculate the overloading fine.",
              consequences: ["Unloading charges for excess goods apply; vehicle may be detained until offloaded."],
            };
          }
          if (weightCheck.value <= gvwCheck.value) {
            return {
              ...base,
              amountText: "No overload (₹0)",
              min: 0,
              max: 0,
              includeInTotal: true,
              openEnded: false,
              extraNote: "Weighbridge weight does not exceed permitted GVW.",
              consequences: [],
            };
          }
          const excess = weightCheck.value - gvwCheck.value;
          const floorT = Math.floor(excess);
          const ceilT = Math.ceil(excess);
          const minFine = 20000 + 2000 * floorT;
          const maxFine = 20000 + 2000 * ceilT;
          const pct = (excess / gvwCheck.value) * 100;
          const slab =
            pct <= 10
              ? "Up to 10% overload → No extra NH FASTag fee"
              : pct <= 40
                ? "10–40% overload → 2× base NH toll (since 15 Apr 2026)"
                : "Above 40% overload → 4× base NH toll (since 15 Apr 2026)";
          const amountText = minFine === maxFine ? formatInr(minFine) : `${formatInr(minFine)} – ${formatInr(maxFine)}`;
          return {
            ...base,
            amountText,
            min: minFine,
            max: maxFine,
            includeInTotal: true,
            openEnded: false,
            extraNote: `Excess: ${excess.toFixed(2).replace(/\.?0+$/, "")} t (${pct.toFixed(1)}% overload). ${slab}.`,
            consequences: ["Plus unloading charges for the excess goods; vehicle may be detained until offloaded."],
          };
        }
        case "194_1A":
          return {
            ...base,
            amountText: formatInr(20000),
            min: 20000,
            max: 20000,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Plus unloading / rectification charges."],
          };
        case "194_2":
          return {
            ...base,
            amountText: formatInr(40000),
            min: 40000,
            max: 40000,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Vehicle may be detained for mandatory weighment."],
          };
        case "194A": {
          if (!paxCheck.valid) {
            return {
              ...base,
              amountText: "Enter extra passengers",
              min: 0,
              max: 0,
              includeInTotal: false,
              openEnded: false,
              waitingMessage: "Enter whole number of extra passengers (1–100) to calculate.",
              consequences: ["Vehicle can be held until extra passengers alight."],
            };
          }
          const fine = 200 * paxCheck.value;
          return {
            ...base,
            amountText: `${formatInr(fine)} (${paxCheck.value} × ₹200)`,
            min: fine,
            max: fine,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Vehicle can be held until extra passengers alight."],
          };
        }
        case "192A": {
          const fine = isRepeat ? 20000 : 10000;
          return {
            ...base,
            amountText: formatInr(fine),
            min: fine,
            max: fine,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Vehicle detention / seizure possible; permit can be suspended."],
          };
        }
        case "192":
          return isRepeat
            ? {
                ...base,
                amountText: "₹5,000 – ₹10,000",
                min: 5000,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Imprisonment up to 1 year possible; vehicle detention."],
              }
            : {
                ...base,
                amountText: "₹2,000 – ₹5,000",
                min: 2000,
                max: 5000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Vehicle may be detained; expired fitness is treated as no registration under s.56."],
              };
        case "196": {
          const floor = isRepeat ? 10000 : 5000;
          const mult = isRepeat ? 5 : 3;
          if (premiumCheck.blank) {
            return {
              ...base,
              amountText: `At least ${formatInr(floor)} (${mult}× base premium or ${formatInr(floor)})`,
              min: floor,
              max: floor,
              includeInTotal: true,
              openEnded: true,
              consequences: ["Up to 3 months jail and/or community service possible; vehicle detention."],
            };
          }
          if (!premiumCheck.valid) {
            return {
              ...base,
              amountText: "Enter valid premium",
              min: 0,
              max: 0,
              includeInTotal: false,
              openEnded: false,
              waitingMessage: "Fix the annual base premium or leave it blank.",
              consequences: ["Up to 3 months jail and/or community service possible; vehicle detention."],
            };
          }
          const fine = Math.max(mult * premiumCheck.value, floor);
          return {
            ...base,
            amountText: formatInr(fine),
            min: fine,
            max: fine,
            includeInTotal: true,
            openEnded: false,
            extraNote: `Higher of ${mult}× ₹${premiumCheck.value.toLocaleString("en-IN")} (${formatInr(mult * premiumCheck.value)}) or ${formatInr(floor)}.`,
            consequences: ["Up to 3 months jail and/or community service possible; vehicle detention."],
          };
        }
        case "181":
          return {
            ...base,
            amountText: formatInr(5000),
            min: 5000,
            max: 5000,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Up to 3 months jail or community service possible."],
          };
        case "180":
          return {
            ...base,
            amountText: formatInr(5000),
            min: 5000,
            max: 5000,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Up to 3 months jail possible for the vehicle owner."],
          };
        case "183_1": {
          const min = currentVehicle.isLmv ? 1000 : 2000;
          const max = currentVehicle.isLmv ? 2000 : 4000;
          return {
            ...base,
            amountText: `${formatInr(min)} – ${formatInr(max)}`,
            min,
            max,
            includeInTotal: true,
            openEnded: false,
            extraNote: currentVehicle.isLmv ? "LMV rate (GVW ≤ 7,500 kg)." : "Medium / Heavy vehicle rate.",
            consequences: isRepeat
              ? ["Driving licence (DL) impounded on repeat offence."]
              : ["Speed governor / Vahan compliance may be checked."],
          };
        }
        case "184":
          return isRepeat
            ? {
                ...base,
                amountText: formatInr(10000),
                min: 10000,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Up to 2 years jail possible; DL seizure."],
              }
            : {
                ...base,
                amountText: "₹1,000 – ₹5,000",
                min: 1000,
                max: 5000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["6 months to 1 year jail possible."],
              };
        case "185":
          return isRepeat
            ? {
                ...base,
                amountText: "₹15,000 (court only)",
                min: 15000,
                max: 15000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Court only — cannot be paid online. Up to 2 years jail possible; DL cancellation."],
              }
            : {
                ...base,
                amountText: "₹10,000 (court only)",
                min: 10000,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Court only — cannot be paid online. Up to 6 months jail possible."],
              };
        case "194B":
          return {
            ...base,
            amountText: formatInr(1000),
            min: 1000,
            max: 1000,
            includeInTotal: true,
            openEnded: false,
            consequences: [],
          };
        case "190_2":
          return {
            ...base,
            amountText: "Up to ₹10,000",
            min: 0,
            max: 10000,
            includeInTotal: true,
            openEnded: false,
            consequences: isRepeat
              ? ["6-month DL disqualification; up to 6 months jail possible."]
              : ["3-month DL disqualification; up to 3 months jail possible."],
          };
        case "190_1":
          return isRepeat
            ? {
                ...base,
                amountText: "Up to ₹10,000",
                min: 0,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Up to 1 year jail possible."],
              }
            : {
                ...base,
                amountText: formatInr(5000),
                min: 5000,
                max: 5000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Vehicle may be stopped until defect is fixed."],
              };
        case "190_3":
          return isRepeat
            ? {
                ...base,
                amountText: formatInr(20000),
                min: 20000,
                max: 20000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Up to 3 years jail possible."],
              }
            : {
                ...base,
                amountText: formatInr(10000),
                min: 10000,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["3-month DL disqualification; up to 1 year jail possible."],
              };
        case "194E":
          return isRepeat
            ? {
                ...base,
                amountText: "Up to ₹10,000",
                min: 0,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: ["Up to 6 months jail possible."],
              }
            : {
                ...base,
                amountText: formatInr(10000),
                min: 10000,
                max: 10000,
                includeInTotal: true,
                openEnded: false,
                consequences: [],
              };
        case "182A_4": {
          if (!altCheck.valid) {
            return {
              ...base,
              amountText: "Enter number of alterations",
              min: 0,
              max: 0,
              includeInTotal: false,
              openEnded: false,
              waitingMessage: "Enter whole number of alterations (1–20) to calculate.",
              consequences: ["Vehicle fitness / registration can be suspended until restored."],
            };
          }
          const fine = 5000 * altCheck.value;
          return {
            ...base,
            amountText: `${formatInr(fine)} (${altCheck.value} × ₹5,000)`,
            min: fine,
            max: fine,
            includeInTotal: true,
            openEnded: false,
            consequences: ["Vehicle fitness / registration can be suspended until restored."],
          };
        }
        case "182B":
          return {
            ...base,
            amountText: "₹5,000 – ₹10,000",
            min: 5000,
            max: 10000,
            includeInTotal: true,
            openEnded: false,
            consequences: [],
          };
        case "179":
          return {
            ...base,
            amountText: "₹500 – ₹2,000",
            min: 500,
            max: 2000,
            includeInTotal: true,
            openEnded: false,
            consequences: [],
          };
        case "194F":
          return isRepeat
            ? {
                ...base,
                amountText: "₹1,000 – ₹2,000",
                min: 1000,
                max: 2000,
                includeInTotal: true,
                openEnded: false,
                consequences: [],
              }
            : {
                ...base,
                amountText: "Written warning (no fine)",
                min: 0,
                max: 0,
                includeInTotal: true,
                openEnded: false,
                extraNote: "Jan Vishwas Act 2026: first-time offence carries a written warning (₹0).",
                consequences: [],
              };
        case "177A":
          return isRepeat
            ? {
                ...base,
                amountText: "₹500 – ₹1,000",
                min: 500,
                max: 1000,
                includeInTotal: true,
                openEnded: false,
                consequences: [],
              }
            : {
                ...base,
                amountText: "Written warning (no fine)",
                min: 0,
                max: 0,
                includeInTotal: true,
                openEnded: false,
                extraNote: "Jan Vishwas Act 2026: first-time offence carries a written warning (₹0).",
                consequences: [],
              };
        case "177":
          return isRepeat
            ? {
                ...base,
                amountText: "₹500 – ₹1,500",
                min: 500,
                max: 1500,
                includeInTotal: true,
                openEnded: false,
                consequences: [],
              }
            : {
                ...base,
                amountText: "Written warning (no fine)",
                min: 0,
                max: 0,
                includeInTotal: true,
                openEnded: false,
                extraNote: "Jan Vishwas Act 2026: first-time offence carries a written warning (₹0).",
                consequences: [],
              };
        case "VLTD":
          return {
            ...base,
            amountText: "No fixed central fine",
            min: 0,
            max: 0,
            includeInTotal: false,
            openEnded: false,
            extraNote:
              "Fitness and permit renewals stay blocked on Vahan until an approved AIS-140 VLTD is fitted, active and tagged. Check your state transport portal, as some states book it under a general or permit-condition section.",
            consequences: ["Blocks fitness certificate, national permit & AITP renewals on Vahan."],
          };
      }
    });
  }, [selected, repeatMap, gvwCheck, weightCheck, paxCheck, altCheck, premiumCheck, currentVehicle.isLmv]);

  const totals = useMemo(() => {
    const active = lines.filter((l) => l.includeInTotal);
    const min = active.reduce((s, l) => s + l.min, 0);
    const max = active.reduce((s, l) => s + l.max, 0);
    const hasOpenEnded = active.some((l) => l.openEnded);
    const hasWaiting = lines.some((l) => Boolean(l.waitingMessage));
    const hasCourtOnly = selected.includes("185");
    return { count: active.length, min, max, hasOpenEnded, hasWaiting, hasCourtOnly };
  }, [lines, selected]);

  const totalDisplay = useMemo(() => {
    if (totals.count === 0) return null;
    if (totals.hasOpenEnded) return `${formatInr(totals.min)}+`;
    if (totals.min === totals.max) return formatInr(totals.min);
    return `${formatInr(totals.min)} – ${formatInr(totals.max)}`;
  }, [totals]);

  const isExternalCta = ctaHref.startsWith("http");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-7">
      {/* Step 1: Vehicle type */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-bold uppercase tracking-wide text-slate-700">1. Select vehicle type</span>
          <span className="text-xs text-slate-500">Rate applied: {currentVehicle.isLmv ? "LMV (≤ 7,500 kg)" : "Medium / Heavy"}</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {VEHICLES.map((v) => {
            const active = v.id === vehicle;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => handleVehicleChange(v.id)}
                aria-pressed={active}
                className={`flex min-h-12 flex-col justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  active
                    ? "border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700"
                    : "border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50"
                }`}
              >
                <span className="text-sm font-bold leading-snug">{v.label}</span>
                <span className="text-xs text-slate-600">{v.sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Offences */}
      <div className="mt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-bold uppercase tracking-wide text-slate-700">
            2. Tick offence(s) on the challan
          </span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => setSelected([])}
              className="text-xs font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              Clear all ({selected.length})
            </button>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {availableOffences.map((o) => {
            const checked = selected.includes(o.id);
            const isRepeat = Boolean(repeatMap[o.id]);
            return (
              <div
                key={o.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  checked ? "border-blue-600 bg-blue-50/40" : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleOffence(o.id)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-400 text-blue-700 focus:ring-blue-600"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{o.label}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {o.section}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-600">{o.hint}</span>
                  </span>
                </label>

                {checked && o.hasRepeatToggle && (
                  <div className="mt-3 flex items-center gap-2 pl-7" role="radiogroup" aria-label={`Offence frequency for ${o.label}`}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={!isRepeat}
                      onClick={() => setRepeat(o.id, false)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        !isRepeat
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      First time
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isRepeat}
                      onClick={() => setRepeat(o.id, true)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isRepeat
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Repeat
                    </button>
                  </div>
                )}

                {/* Conditional inline inputs */}
                {checked && o.id === "194_1" && (
                  <div className="mt-3 grid grid-cols-1 gap-2.5 pl-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="challan-gvw" className="block text-xs font-semibold text-slate-700">
                        Permitted GVW (tonnes)
                      </label>
                      <input
                        id="challan-gvw"
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="100"
                        placeholder="e.g. 28.5"
                        value={gvwRaw}
                        onChange={(e) => setGvwRaw(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                      {gvwCheck.error && <p className="mt-1 text-xs text-red-600">{gvwCheck.error}</p>}
                    </div>
                    <div>
                      <label htmlFor="challan-weight" className="block text-xs font-semibold text-slate-700">
                        Weighbridge weight (tonnes)
                      </label>
                      <input
                        id="challan-weight"
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="150"
                        placeholder="e.g. 33.2"
                        value={weightRaw}
                        onChange={(e) => setWeightRaw(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                      {weightCheck.error && <p className="mt-1 text-xs text-red-600">{weightCheck.error}</p>}
                    </div>
                  </div>
                )}

                {checked && o.id === "194A" && (
                  <div className="mt-3 pl-7">
                    <label htmlFor="challan-pax" className="block text-xs font-semibold text-slate-700">
                      Extra passengers (1–100)
                    </label>
                    <input
                      id="challan-pax"
                      type="number"
                      step="1"
                      min="1"
                      max="100"
                      placeholder="e.g. 5"
                      value={extraPaxRaw}
                      onChange={(e) => setExtraPaxRaw(e.target.value)}
                      className="mt-1 w-full max-w-[180px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                    {paxCheck.error && <p className="mt-1 text-xs text-red-600">{paxCheck.error}</p>}
                  </div>
                )}

                {checked && o.id === "196" && (
                  <div className="mt-3 pl-7">
                    <label htmlFor="challan-premium" className="block text-xs font-semibold text-slate-700">
                      Annual base insurance premium (₹, optional)
                    </label>
                    <input
                      id="challan-premium"
                      type="number"
                      step="1"
                      min="1"
                      max="500000"
                      placeholder="Leave blank if unknown"
                      value={premiumRaw}
                      onChange={(e) => setPremiumRaw(e.target.value)}
                      className="mt-1 w-full max-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                    {premiumCheck.error && <p className="mt-1 text-xs text-red-600">{premiumCheck.error}</p>}
                  </div>
                )}

                {checked && o.id === "182A_4" && (
                  <div className="mt-3 pl-7">
                    <label htmlFor="challan-alt" className="block text-xs font-semibold text-slate-700">
                      Number of alterations (1–20)
                    </label>
                    <input
                      id="challan-alt"
                      type="number"
                      step="1"
                      min="1"
                      max="20"
                      placeholder="e.g. 1"
                      value={alterationsRaw}
                      onChange={(e) => setAlterationsRaw(e.target.value)}
                      className="mt-1 w-full max-w-[180px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                    {altCheck.error && <p className="mt-1 text-xs text-red-600">{altCheck.error}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5" aria-live="polite">
        {selected.length === 0 ? (
          <p className="text-sm font-medium text-slate-600">
            Select one or more offences above to see the estimated Motor Vehicles Act fine, consequences, and NH toll slab.
          </p>
        ) : (
          <>
            {totals.hasCourtOnly && (
              <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
                <strong className="font-bold">Court-only offence selected:</strong> Drunk driving (s.185) cannot be paid online on e-Challan and must be settled in court.
              </div>
            )}

            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">Estimated total fine</div>
                <div className="mt-1 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                  {totalDisplay ?? "Waiting for input"}
                </div>
                {totals.hasWaiting && (
                  <p className="mt-1 text-xs text-slate-600">
                    Offences still waiting for a weight or count input are excluded from the total above.
                  </p>
                )}
              </div>
              <div className="text-xs font-medium text-slate-600">
                {currentVehicle.label} · {selected.length} offence{selected.length > 1 ? "s" : ""} selected
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {lines.map((line) => (
                <div key={line.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900">{line.label}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700">
                          {line.section}
                        </span>
                        {line.hasRepeatToggle && (
                          <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-800">
                            {line.isRepeat ? "Repeat offence" : "First time"}
                          </span>
                        )}
                      </div>
                      {line.waitingMessage && <p className="mt-1 text-xs font-medium text-amber-800">{line.waitingMessage}</p>}
                      {line.extraNote && <p className="mt-1 text-xs text-slate-700">{line.extraNote}</p>}
                      {line.consequences.length > 0 && (
                        <ul className="mt-1.5 list-disc pl-4 text-xs text-slate-700">
                          {line.consequences.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="text-right text-base font-extrabold text-slate-900">{line.amountText}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800">
              <p>
                Challan pending? It can block fitness, permit and RC transfer. Need help clearing it or getting your AIS-140 VLTD linked on Vahan?{" "}
                <a
                  href={ctaHref}
                  target={isExternalCta ? "_blank" : undefined}
                  rel={isExternalCta ? "noopener noreferrer" : undefined}
                  className="font-bold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                >
                  → Talk to NaviqBharat on WhatsApp
                </a>
              </p>
            </div>

            <div className="mt-5">
              <QuickLeadForm
                topic={`Pending challan help for ${currentVehicle.label}`}
                source="tool_challan_estimator"
                productOfInterest="general"
                context={{
                  vehicleCategory: currentVehicle.label,
                  offences: lines.map((l) => l.label).join("; "),
                  estimatedFine: totalDisplay ?? "",
                }}
                heading="Send this result to our team on WhatsApp"
                subheading="Share your number and vehicle. We check the challan on Vahan and tell you the steps and the cost to clear it."
              />
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <span>
          Data last verified: 17 December 2026. State compounding amounts (s.200) and notifications vary — confirm on your state transport portal.
        </span>
        <a
          href="https://echallan.parivahan.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
        >
          echallan.parivahan.gov.in
        </a>
      </div>
    </div>
  );
}
