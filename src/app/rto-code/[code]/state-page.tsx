import { Metadata } from "next";
import Link from "next/link";
import { ALL_INDIA_STATES, type MasterState } from "@/data/india-rto-master";
import { getRtoOfficeDetails, type RtoOfficeDetails } from "@/data/rto-office-details";
import { formatFactDate, getMatrixState, stateFacts } from "@/data/vltd-matrix";
import { getStateRules } from "@/data/vltd-state-rules";
import { KitPage, PageHero, Section, SectionHead, textLink } from "@/components/landing/kit";
import { canActivate } from "@/lib/approvals";
import { UNCONFIRMED_CODES, cleanOfficeName, rtoCodeSlug, rtoStateHref, rtosInState, spokenCode } from "@/lib/rto-code";

const BASE = "https://www.naviqbharat.com";

/** Three states either side in A to Z order, so every state page is linked from a few others, not only the hub. */
function nearbyStates(state: MasterState) {
  const sorted = [...ALL_INDIA_STATES].sort((a, b) => a.name.localeCompare(b.name));
  const i = sorted.findIndex((x) => x.slug === state.slug);
  return sorted.filter((_, j) => j !== i && Math.abs(j - i) <= 3);
}

/** One page per state listing every code (Google manual action on /rto-code/, Dec 2026). */
function stateData(state: MasterState) {
  const rtos = rtosInState(state.slug).map((r) => ({ ...r, rtoName: cleanOfficeName(r.rtoName), office: getRtoOfficeDetails(r.code) }));
  const districts = new Set(rtos.map((r) => r.citySlug)).size;
  const checked = rtos.filter((r) => r.office && (r.office.address || r.office.phone || r.office.email || r.office.timings));
  const first = rtos[0];
  const last = rtos[rtos.length - 1];
  const area = state.type === "union-territory" ? "union territory" : "state";
  return { rtos, districts, checked, first, last, area };
}

/** Official sites behind the contact details, one entry per host. */
function officialSources(offices: { office?: RtoOfficeDetails }[]): { host: string; href: string }[] {
  const byHost = new Map<string, string>();
  for (const { office } of offices)
    for (const s of office?.sources ?? []) {
      const url = s.replace(/^https?:\/\//, "");
      const host = url.match(/^[a-z0-9.-]+\.[a-z]{2,}/i)?.[0];
      if (host && !byHost.has(host)) byHost.set(host, `https://${host}/`);
    }
  return [...byHost].map(([host, href]) => ({ host, href }));
}

/** What this state itself says about VLTDs, with sources. Nothing for states where we found no rule of their own. */
function stateVltd(slug: string): { lead: string; points: string[]; sources: { name: string; url: string }[] } | null {
  const matrix = getMatrixState(slug);
  if (matrix) {
    const facts = stateFacts(matrix).slice(0, 3);
    return {
      lead: matrix.summary,
      points: facts.map((f) => `${f.text} (${formatFactDate(f.date)})`),
      sources: [...new Map(facts.map((f) => [f.sourceUrl, { name: f.sourceName, url: f.sourceUrl }])).values()],
    };
  }
  const rules = getStateRules(slug);
  return rules ? { lead: rules.lead.en, points: rules.points.slice(0, 3).map((p) => p.en), sources: rules.sources } : null;
}

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function stateRtoMetadata(state: MasterState): Metadata {
  const { rtos, districts, first, last, area } = stateData(state);
  const fullTitle = `${state.name} RTO Codes: ${rtos.length} ${state.code} Codes and Districts`;
  // The layout adds " | NViQ" (7 characters); keep the whole title under 60.
  const title = fullTitle.length <= 53 ? fullTitle : `${state.name} RTO Codes: ${rtos.length} ${state.code} Codes`.length <= 53 ? `${state.name} RTO Codes: ${rtos.length} ${state.code} Codes` : `${state.name} RTO Codes`;
  const description = `List of ${rtos.length} RTO codes in ${state.name} (${spokenCode(first.code)} to ${spokenCode(last.code)}), with the RTO office and district for each, across ${districts} ${
    districts > 1 ? "districts" : "district"
  } of the ${area}.`;
  const url = `${BASE}${rtoStateHref(state.slug)}`;
  return {
    title,
    description,
    keywords: null,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "NViQ Bharat", locale: "en_IN", type: "article" },
  };
}

export function StateRtoCodes({ state }: { state: MasterState }) {
  const { rtos, districts, checked, first, last, area } = stateData(state);
  const formerRows = rtos.filter((r) => r.office?.formerCodes?.length);
  const vltd = stateVltd(state.slug);
  const unconfirmed = [...UNCONFIRMED_CODES].filter((c) => c.startsWith(`${state.code}-`)).map(spokenCode);
  const byDistrict = new Map<string, typeof rtos>();
  for (const r of rtos) byDistrict.set(r.cityName, [...(byDistrict.get(r.cityName) ?? []), r]);
  const shared = [...byDistrict].filter(([, list]) => list.length > 1).sort(([a], [b]) => a.localeCompare(b));
  const sources = officialSources(checked);
  const lastChecked = checked.map((r) => r.office!.checked).filter((d): d is string => Boolean(d)).sort().at(-1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "RTO Codes", item: `${BASE}/rto-code` },
      { "@type": "ListItem", position: 3, name: `${state.name} RTO codes`, item: `${BASE}${rtoStateHref(state.slug)}` },
    ],
  };

  return (
    <KitPage theme="rto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        tone="light"
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Codes", href: "/rto-code" }, { name: state.name }]}
        eyebrow={`${state.name} (${state.code})`}
        title={`${state.name} RTO codes`}
        highlight="RTO codes"
        intro={`The ${area} has ${rtos.length} RTO ${rtos.length > 1 ? `codes, from ${spokenCode(first.code)} to ${spokenCode(last.code)},` : `code, ${spokenCode(first.code)},`} across ${districts} ${
          districts > 1 ? "districts" : "district"
        }.${checked.length ? ` ${checked.length} ${checked.length === 1 ? "office has" : "offices have"} contact details from the official transport website.` : ""}`}
      />

      <Section labelledBy="codes-title">
        <SectionHead id="codes-title" title={`RTO codes in ${state.name}`} />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-t-2 border-[#18202E] text-left">
            <thead>
              <tr className="border-b border-[#D9DEE6] text-sm text-slate-500">
                <th scope="col" className="py-3 pr-6 font-semibold">Code</th>
                <th scope="col" className="py-3 pr-6 font-semibold">RTO office</th>
                <th scope="col" className="py-3 pr-6 font-semibold">{state.type === "union-territory" ? "District / area" : "District"}</th>
                {checked.length > 0 && <th scope="col" className="py-3 pr-6 font-semibold">Office contact</th>}
                {checked.length > 0 && <th scope="col" className="py-3 font-semibold">Last checked</th>}
              </tr>
            </thead>
            <tbody>
              {rtos.map((r) => {
                const d = r.office;
                const hasContact = Boolean(d && (d.address || d.phone || d.email || d.timings));
                return (
                  <tr key={r.code} id={rtoCodeSlug(r.code)} className="scroll-mt-24 border-b border-[#D9DEE6] align-top target:bg-[#EEF4FF]">
                    <th scope="row" className="whitespace-nowrap py-3.5 pr-6 font-display text-lg font-bold">{spokenCode(r.code)}</th>
                    <td className="py-3.5 pr-6 font-semibold">{r.rtoName}</td>
                    <td className="py-3.5 pr-6">{r.cityName}</td>
                    {checked.length > 0 && (
                      <td className="py-3.5 pr-6 text-sm leading-relaxed text-slate-700">
                        {d?.address && <span className="block">{`${d.address}${d.pincode ? ` ${d.pincode}` : ""}`}</span>}
                        {d?.phone && <span className="block">Phone {d.phone}</span>}
                        {d?.email && <span className="block break-all">{d.email}</span>}
                        {d?.timings && <span className="block">{d.timings}</span>}
                        {d?.mapsUrl && (
                          <a href={d.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                            Map
                          </a>
                        )}
                      </td>
                    )}
                    {checked.length > 0 && (
                      <td className="whitespace-nowrap py-3.5 text-sm text-slate-500">{hasContact && d?.checked ? day(d.checked) : ""}</td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {unconfirmed.length > 0 && (
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
            Not listed: {unconfirmed.join(", ")}. Published lists disagree on the district and we found no official table, so check these on parivahan.gov.in.
          </p>
        )}
        {sources.length > 0 && (
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            Source of the contact details:{" "}
            {sources.map((s, i) => (
              <span key={s.host}>
                {i > 0 && ", "}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                  {s.host}
                </a>
              </span>
            ))}
            {lastChecked && `, last checked ${day(lastChecked)}`}. A blank means the official site did not list it.
          </p>
        )}
      </Section>

      {formerRows.length > 0 && (
        <Section tone="grey" labelledBy="former-title">
          <SectionHead id="former-title" title={`Old RTO codes still seen in ${state.name}`} />
          <ul className="mt-8 border-t border-[#D9DEE6]">
            {formerRows.map((r) => (
              <li key={r.code} className="border-b border-[#D9DEE6] py-3.5">
                <span className="font-semibold">{r.office!.formerCodes!.join(", ")}</span> is now {spokenCode(r.code)} ({r.rtoName})
              </li>
            ))}
          </ul>
        </Section>
      )}

      {shared.length > 0 && (
        <Section labelledBy="shared-title">
          <SectionHead id="shared-title" title={`Districts of ${state.name} with more than one RTO code`} />
          <ul className="mt-8 grid border-t border-[#D9DEE6] sm:grid-cols-2 sm:gap-x-10">
            {shared.map(([district, list]) => (
              <li key={district} className="border-b border-[#D9DEE6] py-3.5">
                <span className="font-semibold">{district}:</span> {list.map((r) => spokenCode(r.code)).join(", ")}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {vltd && (
        <Section tone="grey" labelledBy="vltd-title">
          <SectionHead id="vltd-title" title={`Bus, taxi or truck registered in ${state.name}? The VLTD rule`} />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">{vltd.lead}</p>
          <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            {vltd.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600">
            Sources:{" "}
            {vltd.sources.map((src, i) => (
              <span key={src.url}>
                {i > 0 && "; "}
                <a href={src.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                  {src.name}
                </a>
              </span>
            ))}
          </p>
        </Section>
      )}

      <Section>
        <p className="mb-5">
          <Link href={`/vltd/${state.slug}`} className={textLink}>
            {canActivate(state.slug) ? "AIS 140 VLTD for vehicles" : "VLTD rules"} in {state.name}
          </Link>
        </p>
        <Link href="/rto-code" className={textLink}>
          RTO codes of other states, and how to read a number plate
        </Link>
        <p className="mt-4 text-sm text-slate-700">
          Other states:{" "}
          {nearbyStates(state).map((o, i) => (
            <span key={o.slug}>
              {i > 0 && ", "}
              <Link href={rtoStateHref(o.slug)} className={textLink}>
                {o.name} RTO codes
              </Link>
            </span>
          ))}
        </p>
        <p className="mt-5 max-w-3xl text-slate-600">
          NViQ is a private company that fits vehicle tracking devices. This is not a government website and we are not an RTO. For official work, use the office&rsquo;s own contact details or parivahan.gov.in.
        </p>
      </Section>
    </KitPage>
  );
}
