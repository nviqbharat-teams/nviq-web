// Home section 6: one split for the two kinds of buyer. Left, a single vehicle owner
// finds their vehicle (each links to its own VLTD page, never the generic hub). Right,
// fleet and mining operators (10–500+) see what bulk fitment gives them. Replaces the
// old "Made for your kind of vehicle" list and the separate bulk-fleets section.
import { ArrowRight, Check, MessageCircle, Truck, User } from "lucide-react";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";
import { whatsappHref } from "@/lib/contact";
import SectionHead, { CTA_CLASS } from "@/components/home/section-head";
import SegmentLink from "@/components/home/segment-link";
import { HOME_COPY, type Lang } from "@/components/home/home-copy";

const SEGMENT_HI: Record<string, string> = {
  "taxi-cab": "टैक्सी और कैब",
  "school-bus": "स्कूल बस और वैन",
  "college-bus": "कॉलेज और यूनिवर्सिटी बस",
  "bus-operator": "बस ऑपरेटर",
  "truck-transporter": "ट्रक ट्रांसपोर्टर",
  "vehicle-dealer": "वाहन डीलर",
  ambulance: "एम्बुलेंस",
  tanker: "टैंकर",
  "staff-transport": "स्टाफ ट्रांसपोर्ट",
  "mining-tipper": "माइनिंग डंपर और टिपर",
};

export default function SegmentSplit({ lang = "en" }: { lang?: Lang }) {
  const t = HOME_COPY[lang].segments;
  const waFleet = whatsappHref(
    lang === "hi"
      ? "नमस्ते NViQ, मेरा फ्लीट है। कई गाड़ियों में AIS 140 VLTD लगवाना है, रेट बताइए।"
      : "Hi NViQ, I run a fleet and need AIS 140 VLTD for several vehicles. Please share a fleet quote."
  );
  // Dealers buy for many vehicles, so they sit with the fleet side.
  const singles = SEGMENTS.filter((s) => s.slug !== "vehicle-dealer");

  return (
    <section id="who" className="scroll-mt-20 py-16 sm:py-24" aria-labelledby="segments-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead id="segments-title" eyebrow={t.eyebrow} title={t.title} />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* SINGLE VEHICLE */}
          <div className="border border-[var(--hm-line)] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--hm-tint)] text-[var(--hm-action)]">
                <User className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-semibold text-[var(--hm-ink)]">{t.singleTitle}</h3>
            </div>
            <p className="mt-2 text-slate-600">{t.singleSub}</p>
            <ul className="mt-6 border-t border-[var(--hm-line)]">
              {singles.map((s) => (
                <li key={s.slug} className="border-b border-[var(--hm-line)]">
                  <SegmentLink
                    href={segmentVltdHref(s.slug)}
                    segment={s.slug}
                    kind="single"
                    className="group flex items-center justify-between gap-4 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hm-action)]"
                  >
                    <span className="font-semibold text-[var(--hm-ink)] group-hover:text-[var(--hm-action)] group-hover:underline group-hover:underline-offset-4">
                      {lang === "hi" ? SEGMENT_HI[s.slug] || s.name : s.name}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        s.needsVltd === "mandatory" ? "bg-[var(--hm-action)] text-white" : "bg-white text-slate-600 ring-1 ring-inset ring-[var(--hm-line)]"
                      }`}
                    >
                      {t.labels[s.needsVltd]}
                    </span>
                  </SegmentLink>
                </li>
              ))}
            </ul>
          </div>

          {/* FLEET / MINING */}
          <div className="flex flex-col bg-[var(--hm-ink)] p-6 text-white sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[var(--hm-gold)]">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-semibold">{t.fleetTitle}</h3>
            </div>
            <p className="mt-2 text-slate-300">{t.fleetSub}</p>
            <ul className="mt-6 space-y-4">
              {t.fleetPoints.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span className="leading-relaxed text-slate-200">{p}</span>
                </li>
              ))}
            </ul>
            <SegmentLink
              href={segmentVltdHref("vehicle-dealer")}
              segment="vehicle-dealer"
              kind="fleet"
              className="mt-6 inline-flex items-center gap-1.5 self-start font-semibold text-[var(--hm-gold)] underline-offset-4 hover:underline"
            >
              {lang === "hi" ? "वाहन डीलर: रजिस्ट्रेशन से पहले VLTD" : "Vehicle dealers: VLTD before registration"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SegmentLink>
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <SegmentLink href="/vltd/fleet" segment="fleet" kind="fleet" className={CTA_CLASS}>
                {t.fleetCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SegmentLink>
              <SegmentLink
                href={waFleet}
                external
                segment="fleet_whatsapp"
                kind="fleet"
                className="inline-flex h-12 items-center justify-center gap-2 px-6 font-bold text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t.fleetWa}
              </SegmentLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
