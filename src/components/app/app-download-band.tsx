"use client";

// Site-wide "Get the NViQ VLTD app" band, rendered above the footer on every page.
// Not shown inside the app webview, on live-share links, on RTO / partner pages (they are
// for agents, not vehicle owners) or on the home page (it has its own app section).
import { usePathname } from "next/navigation";
import { BellRing, MapPin, Power, Route, Share2, Shapes } from "lucide-react";
import { useIsApp } from "@/context/is-app-context";
import { isHindiPath, isInquiryOnlyPath } from "@/lib/nav-context";
import AppPreview from "@/components/home/app-preview";
import GooglePlayBadge, { PlayLogo } from "./google-play-badge";

const COPY = {
  en: {
    eyebrow: "Free with every NViQ VLTD",
    title: "Your vehicle, live on your phone",
    sub: "Download the NViQ VLTD app and see where every truck, bus or car is, right now. Get an alert the moment something goes wrong.",
    features: [
      [MapPin, "Live location every 5 sec"],
      [Route, "Route history & km reports"],
      [BellRing, "Overspeed & ignition alerts"],
      [Power, "Engine cut-off on theft"],
      [Share2, "Share a live link"],
      [Shapes, "Geofence alerts for yards & routes"],
    ] as const,
    note: "Free on Android · Included with your NViQ VLTD yearly plan",
    floatA: "Ignition on",
    floatAsub: "RJ 14 GA 1234 · 9:02 am",
    floatB: "186 km today",
    floatBsub: "6 trips · 2 halts",
  },
  hi: {
    eyebrow: "हर NViQ VLTD के साथ मुफ़्त",
    title: "आपकी गाड़ी, आपके फ़ोन पर लाइव",
    sub: "NViQ VLTD ऐप डाउनलोड करें और देखें आपका ट्रक, बस या कार अभी कहाँ है। कुछ गड़बड़ हो तो तुरंत अलर्ट पाएं।",
    features: [
      [MapPin, "हर 5 सेकंड में लाइव लोकेशन"],
      [Route, "रूट हिस्ट्री और किमी रिपोर्ट"],
      [BellRing, "ओवरस्पीड और इग्निशन अलर्ट"],
      [Power, "चोरी पर इंजन बंद"],
      [Share2, "लाइव लिंक शेयर करें"],
      [Shapes, "यार्ड और रूट के लिए जियोफ़ेंस अलर्ट"],
    ] as const,
    note: "Android पर मुफ़्त · आपके NViQ VLTD सालाना प्लान में शामिल",
    floatA: "इग्निशन ऑन",
    floatAsub: "RJ 14 GA 1234 · सुबह 9:02",
    floatB: "आज 186 किमी",
    floatBsub: "6 ट्रिप · 2 हॉल्ट",
  },
};

export default function AppDownloadBand() {
  const pathname = usePathname() || "/";
  const isApp = useIsApp();
  if (isApp || pathname === "/" || pathname.startsWith("/live/") || isInquiryOnlyPath(pathname)) return null;

  const hindi = isHindiPath(pathname);
  const t = hindi ? COPY.hi : COPY.en;

  return (
    <section
      data-app-hide="true"
      aria-labelledby="app-band-title"
      className="relative overflow-hidden bg-[#0B1220] text-white"
    >
      {/* Soft glows and a faint map grid behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#1D5BD8]/35 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-[#0F8A4B]/25 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
            <PlayLogo className="h-3.5 w-3.5" />
            {t.eyebrow}
          </p>
          <h2 id="app-band-title" className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">{t.sub}</p>

          <ul className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
            {t.features.map(([Icon, label]) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D5BD8]/25 text-[#93C5FD]">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium text-slate-100">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <GooglePlayBadge placement="site_band" hindi={hindi} size="lg" onDark />
          </div>
          <p className="mt-4 text-sm text-slate-400">{t.note}</p>
        </div>

        {/* Phone mockup with floating notification cards */}
        <div className="relative mx-auto w-full max-w-[340px] pb-4 lg:max-w-[360px]" aria-hidden="true">
          <div className="absolute inset-x-6 bottom-0 top-10 rounded-full bg-[#1D5BD8]/30 blur-3xl" />
          <div className="relative">
            <AppPreview />
          </div>
          <div className="absolute -left-4 top-24 hidden rounded-xl bg-white px-3 py-2 text-[#18202E] shadow-xl sm:block motion-safe:animate-[float_6s_ease-in-out_infinite]">
            <p className="flex items-center gap-1.5 text-sm font-bold">
              <span className="h-2 w-2 rounded-full bg-[#0F8A4B]" />
              {t.floatA}
            </p>
            <p className="text-[11px] text-slate-500">{t.floatAsub}</p>
          </div>
          <div className="absolute -right-4 bottom-24 hidden rounded-xl bg-white px-3 py-2 text-[#18202E] shadow-xl sm:block motion-safe:animate-[float_6s_ease-in-out_3s_infinite]">
            <p className="text-sm font-bold">{t.floatB}</p>
            <p className="text-[11px] text-slate-500">{t.floatBsub}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
