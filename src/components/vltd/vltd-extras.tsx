// Blocks every VLTD-layout page shares: the "does my vehicle need it" checker, what the plan
// includes, the app, and where we fit. Pages pick the blocks they do not already have.
import Link from "next/link";
import { Check } from "lucide-react";
import { Section, SectionHead, textLink } from "@/components/landing/kit";
import AppPreview from "@/components/home/app-preview";
import GooglePlayBadge from "@/components/app/google-play-badge";
import { getAllStates } from "@/data/vltd-india";
import { canActivate } from "@/lib/approvals";
import VltdChecker from "./vltd-checker";

type Block = "checker" | "included" | "app" | "coverage";

// TODO(owner): once you confirm how long the SIM and data last, state the period here.
const INCLUDED = [
  "AIS 140 device with panic button (the quote states how many, by seats)",
  "SIM and data inside the device",
  "Tamper-proof fitting at your place",
  "Tagging and activation on Vahan",
  "NViQ app: live location, route history and alerts",
];

export function VltdExtras({
  blocks = ["checker", "included", "app", "coverage"],
  stateSlug,
  stateName,
}: {
  blocks?: Block[];
  stateSlug?: string;
  stateName?: string;
}) {
  const states = getAllStates().filter((s) => canActivate(s.slug));
  const show = (b: Block) => blocks.includes(b);
  return (
    <>
      {show("checker") && (
        <Section tone="grey" id="needs-vltd" labelledBy="needs-vltd-title">
          <SectionHead id="needs-vltd-title" title="Does my vehicle need a VLTD?" sub="Pick your vehicle and state. We show what the rules say." />
          <div className="mt-8 max-w-4xl">
            <VltdChecker states={states.map((s) => ({ slug: s.slug, name: s.name }))} defaultState={stateSlug ?? "rajasthan"} />
          </div>
        </Section>
      )}

      {show("included") && (
        <Section id="included" labelledBy="included-title">
          <SectionHead id="included-title" title="What is included" sub="One yearly plan. No separate bills." />
          <ul className="mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
            {INCLUDED.map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-[var(--radius-control)] border border-line bg-white p-4">
                <Check className="mt-0.5 size-5 flex-none text-success-600" aria-hidden="true" />
                <span className="text-slate-700">{t}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {show("app") && (
        <Section tone="grey" id="app-preview" labelledBy="app-preview-title">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
            <div>
              <SectionHead id="app-preview-title" title="See your vehicle live on your phone" sub="The NViQ app comes with the plan: live location, route history, overspeed and geofence alerts." />
              <div className="mt-6">
                <GooglePlayBadge placement={stateSlug ? `vltd_${stateSlug}` : "vltd_page"} />
              </div>
            </div>
            <AppPreview />
          </div>
        </Section>
      )}

      {show("coverage") && (
        <Section id="coverage" labelledBy="coverage-title">
          <SectionHead
            id="coverage-title"
            title={stateName ? `Where we fit, beyond ${stateName}` : "Where we fit"}
            sub="We fit at your place. Pick your state for its rules and details."
          />
          <ul className="mt-8 flex flex-wrap gap-2">
            {states.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/vltd/${s.slug}`}
                  aria-current={s.slug === stateSlug ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-brand-600 ${s.slug === stateSlug ? "border-brand-600 bg-brand-50 text-brand-700" : "border-line bg-white text-navy-900 hover:border-brand-600"}`}
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-slate-600">
            <Link href="/vltd" className={textLink}>All VLTD pages</Link>
          </p>
        </Section>
      )}
    </>
  );
}
