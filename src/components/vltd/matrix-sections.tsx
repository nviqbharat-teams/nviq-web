// Sections built from src/data/vltd-matrix.ts: the status pill, "who needs VLTD in
// <state>", dated state facts, cities and mining belts, the 9-state table for a
// vehicle, the "Updated" line and the sources list. Used by the state hubs, vehicle
// pages and state × vehicle pages (English and Hindi).
import Link from "next/link";
import { Section, SectionHead, textLink } from "@/components/landing/kit";
import {
  MATRIX_STATES,
  RULES_AS_OF,
  STATUS_TEXT,
  VEHICLES,
  formatFactDate,
  isStateVehiclePage,
  statusOf,
  VEHICLE_PAGE_SLUGS,
  type Fact,
  type Place,
  type StateMatrixData,
  type Status,
  type Vehicle,
} from "@/data/vltd-matrix";
import { vltdHrefForCity } from "@/data/vltd-india";

type Lang = "en" | "hi";

export const vehicleHref = (v: Vehicle) => `/vltd/vehicle/${v.slug}`;
export const stateVehicleHref = (s: StateMatrixData, v: Vehicle) => `/vltd/${s.slug}/${v.slug}`;

/** Best page for a vehicle in a state: the state × vehicle page, else the vehicle page, else none. */
export function vehicleLinkFor(s: StateMatrixData, v: Vehicle): string | undefined {
  if (isStateVehiclePage(s.code, v.slug)) return stateVehicleHref(s, v);
  if (VEHICLE_PAGE_SLUGS.includes(v.slug)) return vehicleHref(v);
  return undefined;
}

const PILL: Record<Status, string> = {
  enforced: "bg-[#0F8A4B] text-white",
  yes: "bg-[#1D5BD8] text-white",
  relaxed: "bg-amber-100 text-amber-900",
  check: "bg-slate-200 text-slate-800",
  no: "bg-white text-slate-600 ring-1 ring-inset ring-slate-300",
};

export function StatusPill({ status, lang = "en" }: { status: Status; lang?: Lang }) {
  const t = STATUS_TEXT[status];
  return (
    <span className={`inline-block whitespace-nowrap px-2 py-0.5 text-xs font-bold ${PILL[status]}`} title={lang === "hi" ? t.meaningHi : t.meaning}>
      {lang === "hi" ? t.labelHi : t.label}
    </span>
  );
}

export function UpdatedLine({ lang = "en" }: { lang?: Lang }) {
  return (
    <p className="text-sm text-slate-500">
      {lang === "hi" ? `नियम अपडेट: ${formatFactDate(RULES_AS_OF, "hi")}` : `Rules updated ${formatFactDate(RULES_AS_OF)}`}
    </p>
  );
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Link to our existing VLTD district page when there is one; plain text otherwise. */
function PlaceChip({ state, place }: { state: StateMatrixData; place: Place }) {
  const href = vltdHrefForCity(state.slug, slugify(place.name));
  const cls = "border border-[#D9DEE6] bg-white px-3 py-1.5 text-[15px] font-semibold";
  return href ? (
    <Link href={href} className={`${cls} text-[#1D5BD8] hover:border-[#1D5BD8]`}>
      {place.name}
    </Link>
  ) : (
    <span className={cls}>{place.name}</span>
  );
}

/** "Who needs VLTD in <State>": one row per vehicle type; "no" rows fold away. */
export function WhoNeedsTable({ state, lang = "en", tone = "white" }: { state: StateMatrixData; lang?: Lang; tone?: "white" | "grey" }) {
  const hi = lang === "hi";
  const order = { P1: 0, P2: 1, P3: 2 } as const;
  const rows = [...VEHICLES].sort((a, b) => order[a.priority] - order[b.priority]).map((v) => ({ v, st: statusOf(v.slug, state.code) }));
  const needed = rows.filter((r) => r.st !== "no");
  const notNeeded = rows.filter((r) => r.st === "no");
  const name = hi ? state.nameHi : state.name;
  const Row = ({ v, st }: { v: Vehicle; st: Status }) => {
    const href = hi ? undefined : vehicleLinkFor(state, v);
    return (
      <tr className="block border-b border-[#D9DEE6] py-3 align-top sm:table-row sm:py-0">
        <td className="block py-0.5 font-semibold sm:table-cell sm:py-3 sm:pr-4">
          {href ? (
            <Link href={href} className={textLink}>
              {hi ? v.nameHi : v.name}
            </Link>
          ) : hi ? (
            v.nameHi
          ) : (
            v.name
          )}
        </td>
        <td className="block py-1 sm:table-cell sm:py-3 sm:pr-4">
          <StatusPill status={st} lang={lang} />
        </td>
        <td className="block py-0.5 text-[15px] leading-relaxed text-slate-700 sm:table-cell sm:py-3">
          {st === "check" ? (hi ? "साफ नहीं है: फिट कराने से पहले अपने RTO से पुष्टि करें।" : "Not clear: confirm with your RTO before fitting.") : hi ? STATUS_TEXT[st].meaningHi : v.why}
        </td>
      </tr>
    );
  };
  const head = (
    <thead className="hidden sm:table-header-group">
      <tr className="border-b-2 border-[#18202E] text-left text-[13px] text-slate-500">
        <th className="py-2 pr-4 font-semibold">{hi ? "वाहन" : "Vehicle"}</th>
        <th className="py-2 pr-4 font-semibold">{hi ? "स्थिति" : "Status"}</th>
        <th className="py-2 font-semibold">{hi ? "क्यों" : "Why"}</th>
      </tr>
    </thead>
  );
  return (
    <Section tone={tone} labelledBy="who-needs-title">
      <div lang={lang}>
        <SectionHead
          id="who-needs-title"
          title={hi ? `${name} में किसे VLTD चाहिए` : `Who needs VLTD in ${name}`}
          sub={hi ? "हर तरह के वाहन के लिए स्थिति और कारण।" : "The status for each kind of vehicle, and the rule behind it."}
        />
        <div className="mt-3">
          <UpdatedLine lang={lang} />
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="block w-full border-collapse sm:table sm:min-w-[560px]">
            {head}
            <tbody className="block sm:table-row-group">
              {needed.map((r) => (
                <Row key={r.v.slug} {...r} />
              ))}
            </tbody>
          </table>
        </div>
        {notNeeded.length > 0 && (
          <details className="mt-6 border border-[#D9DEE6] bg-white p-4">
            <summary className="cursor-pointer font-semibold">
              {hi ? `ज़रूरी नहीं (${notNeeded.length})` : `Not required (${notNeeded.length})`}
            </summary>
            <div className="mt-3 overflow-x-auto">
              <table className="block w-full border-collapse sm:table sm:min-w-[560px]">
                <tbody className="block sm:table-row-group">
                  {notNeeded.map((r) => (
                    <Row key={r.v.slug} {...r} />
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
        <p className="mt-5 text-sm text-slate-600">
          {hi
            ? "“ज़रूरी, जांच चल रही” का मतलब: 2026 में राज्य सक्रिय रूप से जांच रहा है। “पुष्टि करें” वाले मामलों में फिट कराने से पहले अपने RTO से पूछें।"
            : "“Required, being checked” means the state is actively checking it in 2026. Where it says “Confirm with your RTO”, ask your RTO before fitting."}
        </p>
      </div>
    </Section>
  );
}

/** Dated facts, each with its source. */
export function FactsSection({
  title,
  facts,
  lang = "en",
  tone = "white",
  id = "facts-title",
}: {
  title: string;
  facts: Fact[];
  lang?: Lang;
  tone?: "white" | "grey";
  id?: string;
}) {
  const shown = facts.filter((f) => lang === "en" || f.textHi);
  if (shown.length === 0) return null;
  return (
    <Section tone={tone} labelledBy={id}>
      <div lang={lang}>
        <SectionHead id={id} title={title} />
        <ul className="mt-6 border-t border-[#D9DEE6]">
          {shown.map((f) => (
            <li key={f.id} className="grid gap-1 border-b border-[#D9DEE6] py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <span className="whitespace-nowrap text-sm font-semibold text-slate-500">{formatFactDate(f.date, lang)}</span>
              <span className="leading-relaxed text-slate-700">
                {lang === "hi" ? f.textHi : f.text}{" "}
                <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#1D5BD8] underline-offset-2 hover:underline">
                  ({lang === "hi" ? "स्रोत" : "source"})
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Cities and mining belts. Estimated places are worded as where we serve, never as rules. */
export function PlacesSection({
  state,
  showMining,
  showCities = true,
  lang = "en",
  tone = "white",
}: {
  state: StateMatrixData;
  showMining: boolean;
  showCities?: boolean;
  lang?: Lang;
  tone?: "white" | "grey";
}) {
  const hi = lang === "hi";
  const belts = showMining ? state.miningBelts : [];
  if (!showCities && belts.length === 0) return null;
  const name = hi ? state.nameHi : state.name;
  return (
    <Section tone={tone} labelledBy="places-title">
      <div lang={lang}>
        <SectionHead
          id="places-title"
          title={hi ? `${name} में हम कहां फिट करते हैं` : `Where we fit in ${name}`}
          sub={hi ? "टेक्नीशियन आपके यार्ड, डिपो या ट्रांसपोर्ट नगर में आता है।" : "Our technician comes to your yard, depot or transport nagar."}
        />
        {showCities && (
          <>
            <h3 className="mt-6 font-semibold">{hi ? "मुख्य शहर" : "Main cities"}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.cities.map((p) => (
                <PlaceChip key={p.name} state={state} place={p} />
              ))}
            </div>
          </>
        )}
        {belts.length > 0 && (
          <>
            <h3 className="mt-8 font-semibold">{hi ? "खनन क्षेत्र" : "Mining belts"}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {belts.map((p) => (
                <PlaceChip key={p.name} state={state} place={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </Section>
  );
}

/** The 9-state table for one vehicle. */
export function StateStatusTable({ vehicle, tone = "white" }: { vehicle: Vehicle; tone?: "white" | "grey" }) {
  return (
    <Section tone={tone} labelledBy="states-title">
      <SectionHead id="states-title" title={`${vehicle.name}: state by state`} sub="Where it is required, eased or unclear, in the states we cover." />
      <div className="mt-3">
        <UpdatedLine />
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse">
          <thead>
            <tr className="border-b-2 border-[#18202E] text-left text-[13px] text-slate-500">
              <th className="py-2 pr-4 font-semibold">State</th>
              <th className="py-2 pr-4 font-semibold">Status</th>
              <th className="py-2 font-semibold">Details</th>
            </tr>
          </thead>
          <tbody>
            {MATRIX_STATES.map((s) => {
              const st = statusOf(vehicle.slug, s.code);
              const page = isStateVehiclePage(s.code, vehicle.slug) ? stateVehicleHref(s, vehicle) : `/vltd/${s.slug}`;
              return (
                <tr key={s.code} className="border-b border-[#D9DEE6]">
                  <td className="py-3 pr-4 font-semibold">{s.name}</td>
                  <td className="py-3 pr-4">
                    <StatusPill status={st} />
                  </td>
                  <td className="py-3 text-[15px]">
                    <Link href={page} className={textLink}>
                      {st === "check" ? "Confirm with your RTO" : `${vehicle.name.split(" (")[0]} in ${s.name}`}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/** Sources at the bottom of a page, built from the facts it used. */
export function SourcesSection({ facts, lang = "en", extra = [] }: { facts: Fact[]; lang?: Lang; extra?: { name: string; url: string }[] }) {
  const seen = new Map<string, string>();
  for (const f of facts) if (!seen.has(f.sourceUrl)) seen.set(f.sourceUrl, f.sourceName);
  for (const x of extra) if (!seen.has(x.url)) seen.set(x.url, x.name);
  if (seen.size === 0) return null;
  return (
    <Section labelledBy="sources-title">
      <div lang={lang}>
        <h2 id="sources-title" className="font-display text-2xl font-semibold">
          {lang === "hi" ? "स्रोत" : "Sources"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {lang === "hi"
            ? `नियम ${formatFactDate(RULES_AS_OF, "hi")} तक जांचे गए। शक हो तो अपने RTO से पुष्टि करें।`
            : `Rules checked as of ${formatFactDate(RULES_AS_OF)}. Confirm with your RTO when in doubt.`}
        </p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {[...seen].map(([url, name]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#1D5BD8] underline-offset-2 hover:underline">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/**
 * On district and RTO pages: the state hub plus the P1 vehicles that need a VLTD in this
 * state, each to its state × vehicle page (or the vehicle page). Nothing outside matrix states.
 */
export function StateVehicleLinks({ stateSlug, place }: { stateSlug: string; place: string }) {
  const state = MATRIX_STATES.find((s) => s.slug === stateSlug);
  if (!state) return null;
  const items = VEHICLES.filter((v) => v.priority === "P1" && statusOf(v.slug, state.code) !== "no")
    .map((v) => ({ v, href: vehicleLinkFor(state, v) }))
    .filter((x): x is { v: Vehicle; href: string } => Boolean(x.href));
  return (
    <Section tone="grey" labelledBy="by-vehicle-title">
      <SectionHead
        id="by-vehicle-title"
        title={`VLTD rules by vehicle in ${state.name}`}
        sub={`For vehicles registered at ${place}: what ${state.name} requires for each kind of vehicle.`}
      />
      <ul className="mt-6 flex flex-wrap gap-2">
        {items.map(({ v, href }) => (
          <li key={v.slug}>
            <Link href={href} className="flex items-center gap-2 border border-[#D9DEE6] bg-white px-3 py-2 text-[15px] font-semibold hover:border-[#1D5BD8]">
              {v.short}
              <StatusPill status={statusOf(v.slug, state.code)} />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <Link href={`/vltd/${state.slug}`} className={textLink}>
          Who needs VLTD in {state.name}: the full table
        </Link>
      </p>
    </Section>
  );
}
