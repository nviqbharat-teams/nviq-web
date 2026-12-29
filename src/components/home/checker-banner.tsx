"use client";

// Home section 3 call-out: "Check if your vehicle needs VLTD". The visitor picks a
// vehicle (and state) here, and the free checker opens with both already chosen
// (/tools/ais-140-checker?vehicle=…&state=…), so the answer is one tap away.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldQuestion } from "lucide-react";
import { Select } from "@/components/ui/select";
import { VEHICLE_TYPES } from "@/data/vltd-rules";
import { trackEvent } from "@/lib/track";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

const VEHICLE_HI: Record<string, string> = {
  school_bus: "स्कूल बस / स्कूल वैन",
  bus: "बस (स्टेज / कॉन्ट्रैक्ट / टूरिस्ट)",
  college_bus: "कॉलेज / स्टाफ बस",
  taxi: "टैक्सी / कैब (पीली प्लेट)",
  tourist_taxi: "टूरिस्ट टैक्सी / टेम्पो ट्रैवलर",
  truck: "ट्रक / ट्रेलर (माल)",
  tanker: "टैंकर (तेल, गैस, पानी, केमिकल)",
  tipper: "माइनिंग डंपर / टिपर / रेत ट्रक",
  ambulance: "एम्बुलेंस",
  auto: "ऑटो-रिक्शा / थ्री-व्हीलर",
  erickshaw: "ई-रिक्शा",
  two_wheeler: "दोपहिया",
  private_car: "प्राइवेट कार (सफ़ेद प्लेट)",
};

export default function CheckerBanner({ lang = "en", states }: { lang?: Lang; states: { slug: string; name: string }[] }) {
  const t = HOME_COPY[lang].checker;
  const router = useRouter();
  const [vehicle, setVehicle] = useState("");
  const [state, setState] = useState("rajasthan");

  const go = () => {
    const q = new URLSearchParams({ state });
    if (vehicle) q.set("vehicle", vehicle);
    trackEvent("cta_click", { location: "home_checker_banner", type: "button", vehicle_category: vehicle || "none", state });
    router.push(`/tools/ais-140-checker?${q.toString()}#quick-lead`);
  };

  const field = "flex min-w-0 flex-col border border-white/15 bg-white px-3 py-2 text-left text-[var(--hm-ink)]";
  const label = "text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500";

  return (
    <div className="mt-3 grid gap-5 bg-[var(--hm-action)] p-5 text-white sm:mt-5 sm:p-7 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-10">
      <div className="flex items-start gap-4">
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 sm:flex">
          <ShieldQuestion className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--hm-gold)]">{t.tag}</p>
          <h3 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-[28px]">{t.title}</h3>
          <p className="mt-1.5 text-sm text-white/80 sm:text-base">{t.sub}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-[1.4fr_1fr_auto]">
        <label className={`${field} col-span-2 sm:col-span-1`}>
          <span className={label}>{t.vehicle}</span>
          <Select
            bare
            searchable={false}
            aria-label={t.vehicle}
            placeholder={t.vehiclePh}
            value={vehicle}
            onValueChange={setVehicle}
            options={VEHICLE_TYPES.map((v) => ({ value: v.id, label: lang === "hi" ? VEHICLE_HI[v.id] || v.label : v.label }))}
            className="mt-0.5 text-base font-semibold"
          />
        </label>
        <label className={field}>
          <span className={label}>{t.state}</span>
          <Select
            bare
            searchable={false}
            aria-label={t.state}
            value={state}
            onValueChange={setState}
            options={states.map((s) => ({ value: s.slug, label: s.name }))}
            className="mt-0.5 text-base font-semibold"
          />
        </label>
        <button
          type="button"
          onClick={go}
          className="flex h-full min-h-12 items-center justify-center gap-2 bg-[var(--hm-gold)] px-6 font-bold text-[var(--hm-ink)] transition-colors hover:bg-[var(--hm-gold-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
