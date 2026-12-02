// /vltd/vehicle/[slug] (one vehicle, nine states) and /vltd/[state]/[vehicle] (one
// vehicle in one state). Everything regulatory comes from src/data/vltd-matrix.ts;
// "what gets checked" and "documents" below are grouped by kind of vehicle and only
// restate those facts.
import Link from "next/link";
import type { Metadata } from "next";
import QuickLeadForm from "@/components/quick-lead-form";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import {
  KitPage,
  PageHero,
  Section,
  SectionHead,
  TickList,
  ChipLinks,
  FaqSection,
  FinalCta,
  textLink,
} from "@/components/landing/kit";
import {
  FactsSection,
  PlacesSection,
  SourcesSection,
  StateStatusTable,
  StatusPill,
  UpdatedLine,
  stateVehicleHref,
  vehicleHref,
  vehicleLinkFor,
} from "@/components/vltd/matrix-sections";
import {
  MATRIX_STATES,
  RULES_AS_OF,
  STATUS_TEXT,
  VEHICLES,
  formatFactDate,
  nationalFacts,
  stateFacts,
  statusOf,
  type Fact,
  type StateMatrixData,
  type Status,
  type Vehicle,
} from "@/data/vltd-matrix";
import { stateApproval } from "@/lib/approvals";
import { fitTitle } from "@/lib/vltd-titles";

const BASE = "https://www.naviqbharat.com";

type Kind = "psv" | "np" | "mining" | "ev" | "conversion";

function kindOf(v: Vehicle): Kind {
  if (v.slug === "national-permit-truck") return "np";
  if (v.slug === "mining-truck") return "mining";
  if (v.slug === "ev-permit-exempt") return "ev";
  if (v.slug === "private-as-taxi") return "conversion";
  return "psv";
}

// When the VLTD gets checked, by kind of vehicle. Each line restates a sourced fact.
const CHECKS: Record<Kind, { title: string; text: string }[]> = {
  psv: [
    { title: "Fitness certificate", text: "No fitness certificate (Section 56) without a verified VLTD and emergency buttons shown on Vahan, under the Supreme Court order of 13 May 2026." },
    { title: "Permit issue and renewal", text: "The same order bars a permit (Section 66) for a public service vehicle without a working VLTD on Vahan." },
    { title: "Registration, renewal and transfer (UP)", text: "Uttar Pradesh announced Vahan checks at new registration, registration renewal and ownership transfer from 1 January 2026, and at fitness and PUC from 1 April 2026." },
  ],
  np: [
    { title: "National permit issue and renewal", text: "Some states check the VLTD before issuing or renewing the national permit. Rajasthan does; Maharashtra has eased it; elsewhere, confirm with your RTO." },
    { title: "Fitness", text: "Ask your RTO whether the VLTD is checked at fitness for your permit type in your state." },
  ],
  mining: [
    { title: "Transit pass (rawanna)", text: "The mines department checks the tracker, not the RTO. In Rajasthan no rawanna is issued without a tracking device." },
    { title: "Vehicle registration with the mines department", text: "Bihar and Punjab require a tracker to register a vehicle for mineral transport; UP fits AIS-140 devices under its tracking system." },
  ],
  ev: [
    { title: "Using the permit exemption", text: "Battery-electric, ethanol, methanol and hydrogen commercial vehicles skip the permit for 7 years only if they carry an AIS-140 VLTD (MoRTH, July 2026)." },
    { title: "Passenger EVs", text: "An electric bus or cab that is a public service vehicle also falls under the Supreme Court order on fitness and permits." },
  ],
  conversion: [
    { title: "While it is a private car", text: "A white-plate car is not a public service vehicle, so Rule 125H does not ask for a VLTD." },
    { title: "After conversion to a yellow plate", text: "Once registered as a taxi it is a public service vehicle, so the VLTD is checked at fitness and permit like any taxi." },
  ],
};

const DOCS_BASE = ["RC (registration certificate)", "Insurance and PUC", "The owner's mobile number, for the OTP during tagging"];
const DOCS: Record<Kind, string[]> = {
  psv: [...DOCS_BASE, "Permit and the last fitness certificate", "VLTD fitment certificate (we provide it after fitting)"],
  np: [...DOCS_BASE, "National permit / authorisation details", "VLTD fitment certificate (we provide it after fitting)"],
  mining: [...DOCS_BASE, "Mines department vehicle registration, if the vehicle already has one", "VLTD fitment certificate (we provide it after fitting)"],
  ev: [...DOCS_BASE, "RC showing the fuel type (battery, ethanol, methanol or hydrogen)", "VLTD fitment certificate (we provide it after fitting)"],
  conversion: [...DOCS_BASE, "Taxi permit application or the converted (yellow plate) RC", "VLTD fitment certificate (we provide it after fitting)"],
};

/** Facts about one vehicle across every matrix state, each prefixed with the state name. */
function vehicleStateFacts(v: Vehicle): Fact[] {
  return MATRIX_STATES.flatMap((s) =>
    s.facts.filter((f) => f.vehicles.includes(v.slug)).map((f) => ({ ...f, text: `${s.name}: ${f.text}` })),
  ).sort((a, b) => b.date.localeCompare(a.date));
}

function statesWith(v: Vehicle, wanted: Status[]) {
  return MATRIX_STATES.filter((s) => wanted.includes(statusOf(v.slug, s.code)));
}

// ── Vehicle page ────────────────────────────────────────────────────────────

export function vehicleMeta(v: Vehicle): Metadata {
  const required = statesWith(v, ["enforced", "yes"]).length;
  const title = fitTitle(`VLTD for ${v.short}: Rules in 9 States & Fitment`, `VLTD for ${v.short}: Rules & Fitment`, `${v.short} VLTD Rules`);
  const description = `Does a ${v.short.toLowerCase()} need an AIS 140 VLTD? ${v.why} Required in ${required} of ${MATRIX_STATES.length} states we cover; state-by-state status, what gets checked and documents. Updated ${formatFactDate(RULES_AS_OF)}.`;
  const url = `${BASE}${vehicleHref(v)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "NViQ", locale: "en_IN", type: "article" },
  };
}

export function VehicleView({ v }: { v: Vehicle }) {
  const kind = kindOf(v);
  const required = statesWith(v, ["enforced", "yes"]);
  const enforced = statesWith(v, ["enforced"]);
  const unclear = statesWith(v, ["check", "relaxed"]);
  const national = nationalFacts(v.slug);
  const stateLevel = vehicleStateFacts(v);
  const answer =
    required.length === MATRIX_STATES.length
      ? `Yes, in every state we cover. ${v.why}`
      : required.length === 0
        ? `It depends on the state. ${v.why} Confirm with your RTO before fitting.`
        : `In ${required.map((s) => s.name).join(", ")}, yes. ${unclear.length ? `In ${unclear.map((s) => s.name).join(", ")} the rule is eased or unclear, so confirm with your RTO. ` : ""}${v.why}`;
  const faqs = [
    { q: `Does a ${v.short.toLowerCase()} need a VLTD?`, a: answer },
    enforced.length
      ? { q: `Which states are actively checking it in 2026?`, a: `${enforced.map((s) => s.name).join(", ")}. Owners there should fit before the next fitness, permit or pass date.` }
      : { q: `Is any state checking it strictly?`, a: `We have not found a state actively checking it in 2026. Confirm the rule for your case with your RTO.` },
    { q: `What gets checked, and when?`, a: CHECKS[kind].map((c) => `${c.title}: ${c.text}`).join(" ") },
    { q: `How long does fitting take?`, a: "About 30–45 minutes at your yard or depot. The certificate is updated on Vahan in about an hour once the device reports." },
  ];
  const url = `${BASE}${vehicleHref(v)}`;
  const crumbs = [
    { name: "Home", item: BASE },
    { name: "VLTD", item: `${BASE}/vltd` },
    { name: v.name, item: url },
  ];

  return (
    <KitPage>
      <JsonLdSchema pageTitle={`VLTD for ${v.name}`} description={answer} url={url} locationName="India" faqs={faqs} breadcrumbs={crumbs} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "AIS 140 VLTD", href: "/vltd" }, { name: v.short }]}
        eyebrow={`Who needs VLTD · Updated ${formatFactDate(RULES_AS_OF)}`}
        title={`VLTD for ${v.name.toLowerCase()}`}
        intro={`${v.examples}. ${answer}`}
        points={[`Required in ${required.length} of ${MATRIX_STATES.length} states`, "Fitted at your yard", "Vahan update in ~1 hour"]}
      >
        <QuickLeadForm variant="kit" topic={`AIS 140 VLTD for ${v.name}`} source={`vltd_vehicle_${v.slug}`} productOfInterest="ais_140_vltd" />
      </PageHero>

      <StateStatusTable vehicle={v} tone="grey" />

      <Section labelledBy="checks-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead id="checks-title" title="What gets checked, and when" sub={`For ${v.name.toLowerCase()}.`} />
          <TickList cols={1} items={CHECKS[kind]} />
        </div>
      </Section>

      <Section tone="grey" labelledBy="docs-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead id="docs-title" title="Documents to keep ready" sub="Share them on WhatsApp before the visit so fitting and tagging go in one go." />
          <ul className="border-t border-[#D9DEE6]">
            {DOCS[kind].map((d) => (
              <li key={d} className="border-b border-[#D9DEE6] py-3 leading-relaxed text-slate-700">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FactsSection title={`Recent rules for ${v.name.toLowerCase()}`} facts={[...national, ...stateLevel]} />

      <FaqSection faqs={faqs} title={`${v.short} VLTD questions`} track="vltd_vehicle_faq_call" />

      <Section tone="grey" labelledBy="state-hubs-title">
        <SectionHead id="state-hubs-title" title="VLTD rules by state" />
        <div className="mt-6">
          <ChipLinks items={MATRIX_STATES.map((s) => ({ href: `/vltd/${s.slug}`, name: s.name }))} />
        </div>
        <p className="mt-6 text-slate-600">
          Ten or more vehicles?{" "}
          <Link href="/vltd/fleet" className={textLink}>
            Fleet fitment in one visit
          </Link>
          .
        </p>
      </Section>

      <SourcesSection facts={[...national, ...stateLevel]} />

      <FinalCta
        title={`Need a VLTD for your ${v.short.toLowerCase()}?`}
        sub="Approved AIS 140 device with panic buttons, fitted at your place, updated on Vahan the same day."
        whatsappMessage={`Hi NViQ, I need an AIS 140 VLTD for my ${v.short.toLowerCase()}. Please share today's price.`}
        track="vltd_vehicle_final"
      />
    </KitPage>
  );
}

// ── State × vehicle page ────────────────────────────────────────────────────

export function stateVehicleMeta(s: StateMatrixData, v: Vehicle): Metadata {
  const st = statusOf(v.slug, s.code);
  const title = fitTitle(
    `VLTD for ${v.short} in ${s.name}: Rules & Fitment`,
    `${v.short} VLTD in ${s.name}: Rules & Fitment`,
    `${v.short} VLTD in ${s.name}`,
  );
  const latest = stateFacts(s, v.slug)[0];
  const description = `${STATUS_TEXT[st].label}: ${v.short.toLowerCase()} in ${s.name} need an AIS 140 VLTD. ${
    latest ? `${latest.text.slice(0, 90).replace(/\s\S*$/, "")}…` : v.why
  } Fitment across ${s.cities.slice(0, 3).map((c) => c.name).join(", ")}.`;
  const url = `${BASE}${stateVehicleHref(s, v)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "NViQ", locale: "en_IN", type: "article" },
  };
}

export function StateVehicleView({ s, v }: { s: StateMatrixData; v: Vehicle }) {
  const kind = kindOf(v);
  const st = statusOf(v.slug, s.code);
  const own = stateFacts(s, v.slug);
  const national = nationalFacts(v.slug);
  const approval = stateApproval(s.slug);
  const places = kind === "mining" && s.miningBelts.length ? s.miningBelts : s.cities;
  const latest = own.find((f) => f.vehicles.includes(v.slug)) ?? own[0];
  const others = VEHICLES.filter((o) => o.slug !== v.slug && statusOf(o.slug, s.code) !== "no")
    .map((o) => ({ o, href: vehicleLinkFor(s, o) }))
    .filter((x): x is { o: Vehicle; href: string } => Boolean(x.href));

  const faqs = [
    {
      q: `Is a VLTD required for ${v.name.toLowerCase()} in ${s.name}?`,
      a: `${STATUS_TEXT[st].meaning} ${v.why}`,
    },
    latest
      ? { q: `What has ${s.name} changed recently?`, a: `${formatFactDate(latest.date)}: ${latest.text}` }
      : { q: `Has ${s.name} added its own rule?`, a: `We found no ${s.name}-specific rule beyond the national one. ${s.summary}` },
    {
      q: `Where in ${s.name} do you fit it?`,
      a: `We fit at your yard, depot or ${kind === "mining" ? "mine or crusher" : "transport nagar"}, including ${places.map((p) => p.name).join(", ")}.`,
    },
    ...(approval ? [{ q: `Are you approved in ${s.name}?`, a: approval.en }] : []),
  ];
  const url = `${BASE}${stateVehicleHref(s, v)}`;
  const crumbs = [
    { name: "Home", item: BASE },
    { name: "VLTD", item: `${BASE}/vltd` },
    { name: s.name, item: `${BASE}/vltd/${s.slug}` },
    { name: v.short, item: url },
  ];

  return (
    <KitPage>
      <JsonLdSchema pageTitle={`VLTD for ${v.name} in ${s.name}`} description={faqs[0].a} url={url} locationName={s.name} faqs={faqs} breadcrumbs={crumbs} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "AIS 140 VLTD", href: "/vltd" }, { name: s.name, href: `/vltd/${s.slug}` }, { name: v.short }]}
        eyebrow={`${s.name} · ${STATUS_TEXT[st].label}`}
        title={`VLTD for ${v.short.toLowerCase()} in ${s.name}`}
        intro={`${v.examples}. ${STATUS_TEXT[st].meaning} ${s.summary}`}
        points={[STATUS_TEXT[st].label, `Fitted across ${s.name}`, "Vahan update in ~1 hour"]}
      >
        <QuickLeadForm variant="kit" topic={`AIS 140 VLTD for ${v.name} (${s.name})`} source={`vltd_${s.code.toLowerCase()}_${v.slug}`} productOfInterest="ais_140_vltd" />
      </PageHero>

      <Section tone="grey" labelledBy="status-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHead id="status-title" title={`${v.short} in ${s.name}: the rule`} />
            <p className="mt-4">
              <StatusPill status={st} />
            </p>
            <div className="mt-3">
              <UpdatedLine />
            </div>
          </div>
          <div className="leading-relaxed text-slate-700">
            <p>
              {STATUS_TEXT[st].meaning} {v.why}
            </p>
            {approval && <p className="mt-4 border-l-4 border-[#0F8A4B] bg-emerald-50 p-4 font-semibold text-emerald-950">{approval.en}</p>}
          </div>
        </div>
      </Section>

      <FactsSection title={`What ${s.name} has done`} facts={own} />

      <Section tone="grey" labelledBy="checks-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead id="checks-title" title="What gets checked, and when" />
          <TickList cols={1} items={CHECKS[kind]} />
        </div>
      </Section>

      <FactsSection title="The national rule" facts={national} id="national-title" />

      <PlacesSection state={s} showMining={kind === "mining"} showCities={kind !== "mining" || s.miningBelts.length === 0} tone="grey" />

      <FaqSection faqs={faqs} title={`${v.short} VLTD in ${s.name}: questions`} track="vltd_state_vehicle_faq_call" />

      <Section tone="grey" labelledBy="more-title">
        <SectionHead id="more-title" title={`More on VLTD in ${s.name}`} />
        <p className="mt-5 leading-relaxed text-slate-700">
          <Link href={`/vltd/${s.slug}`} className={textLink}>
            All VLTD rules in {s.name}
          </Link>{" "}
          ·{" "}
          <Link href={vehicleHref(v)} className={textLink}>
            {v.short} rules in other states
          </Link>
        </p>
        {others.length > 0 && (
          <div className="mt-6">
            <ChipLinks items={others.map(({ o, href }) => ({ href, name: o.short }))} />
          </div>
        )}
      </Section>

      <SourcesSection facts={[...own, ...national]} />

      <FinalCta
        title={`${v.short} in ${s.name}? Get the VLTD fitted this week.`}
        sub="Approved AIS 140 device with panic buttons, fitted at your place, updated on Vahan the same day."
        whatsappMessage={`Hi NViQ, I need an AIS 140 VLTD for my ${v.short.toLowerCase()} in ${s.name}. Please share today's price.`}
        track="vltd_state_vehicle_final"
      />
    </KitPage>
  );
}
