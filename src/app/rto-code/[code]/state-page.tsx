import { Metadata } from "next";
import Link from "next/link";
import type { MasterState } from "@/data/india-rto-master";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { KitPage, PageHero, Section, SectionHead, textLink } from "@/components/landing/kit";
import { hasOfficePage, rtoCodeSlug, rtoStateHref, rtosInState, spokenCode } from "@/lib/rto-code";

const BASE = "https://www.naviqbharat.com";

/**
 * One page per state listing every code, instead of one thin page per code
 * (Google manual action on /rto-code/, Dec 2026). Codes without checked office
 * details live only here, as a row with id = code slug.
 */
function stateData(state: MasterState) {
  const rtos = rtosInState(state.slug);
  const districts = new Set(rtos.map((r) => r.citySlug)).size;
  const withPage = rtos.filter((r) => hasOfficePage(r.code));
  const first = rtos[0];
  const last = rtos[rtos.length - 1];
  const area = state.type === "union-territory" ? "union territory" : "state";
  return { rtos, districts, withPage, first, last, area };
}

export function stateRtoMetadata(state: MasterState): Metadata {
  const { rtos, districts, first, last, area } = stateData(state);
  const title = `${state.name} RTO Codes: All ${rtos.length} ${state.code} Codes and Districts`;
  const description = `List of all ${rtos.length} RTO codes in ${state.name} (${spokenCode(first.code)} to ${spokenCode(last.code)}), with the RTO office and district for each, across ${districts} ${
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
  const { rtos, districts, withPage, first, last, area } = stateData(state);
  const formerRows = rtos
    .map((r) => ({ r, former: getRtoOfficeDetails(r.code)?.formerCodes ?? [] }))
    .filter((x) => x.former.length);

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
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Codes", href: "/rto-code" }, { name: state.name }]}
        eyebrow={`${state.name} (${state.code})`}
        title={`${state.name} RTO codes`}
        highlight="RTO codes"
        intro={`Number plates registered in ${state.name} start with ${state.code}, followed by the number of the RTO office. The ${area} has ${rtos.length} RTO ${
          rtos.length > 1 ? "codes" : "code"
        }, from ${spokenCode(first.code)} to ${spokenCode(last.code)}, across ${districts} ${districts > 1 ? "districts" : "district"}. Find a code in the table to see its office and district.`}
        points={[
          `${rtos.length} RTO ${rtos.length > 1 ? "codes" : "code"}`,
          `${districts} ${districts > 1 ? "districts" : "district"}`,
          `${withPage.length} ${withPage.length === 1 ? "office" : "offices"} with checked address`,
        ]}
      />

      <Section labelledBy="codes-title">
        <SectionHead
          id="codes-title"
          title={`All RTO codes in ${state.name}`}
          sub="Office addresses and phone numbers appear only where we have checked them against the state transport department or Parivahan."
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-t-2 border-[#18202E] text-left">
            <thead>
              <tr className="border-b border-[#D9DEE6] text-sm text-slate-500">
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Code
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  RTO office
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  {state.type === "union-territory" ? "District / area" : "District"}
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Office contact
                </th>
              </tr>
            </thead>
            <tbody>
              {rtos.map((r) => {
                const d = getRtoOfficeDetails(r.code);
                const page = hasOfficePage(r.code);
                return (
                  <tr key={r.code} id={rtoCodeSlug(r.code)} className="scroll-mt-24 border-b border-[#D9DEE6] align-top target:bg-[#EEF4FF]">
                    <th scope="row" className="whitespace-nowrap py-3.5 pr-6 font-display text-lg font-bold">
                      {spokenCode(r.code)}
                    </th>
                    <td className="py-3.5 pr-6 font-semibold">
                      {page ? (
                        <Link href={`/rto-code/${rtoCodeSlug(r.code)}`} className={textLink}>
                          {r.rtoName}
                        </Link>
                      ) : (
                        r.rtoName
                      )}
                      {d?.formerCodes?.length ? <span className="block text-sm font-normal text-slate-500">Old code: {d.formerCodes.join(", ")}</span> : null}
                    </td>
                    <td className="py-3.5 pr-6">{r.cityName}</td>
                    <td className="py-3.5 text-sm text-slate-600">
                      {d?.address ? `${d.address}${d.pincode ? ` ${d.pincode}` : ""}` : ""}
                      {d?.phone ? <span className="block">Phone {d.phone}</span> : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {formerRows.length > 0 && (
        <Section tone="grey" labelledBy="former-title">
          <SectionHead
            id="former-title"
            title={`Old RTO codes still seen in ${state.name}`}
            sub="Vehicles registered before the current codes were given out keep their old number plates."
          />
          <ul className="mt-8 border-t border-[#D9DEE6]">
            {formerRows.map(({ r, former }) => (
              <li key={r.code} className="border-b border-[#D9DEE6] py-3.5">
                <span className="font-semibold">{former.join(", ")}</span> is now {spokenCode(r.code)} ({r.rtoName})
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section labelledBy="read-title">
        <SectionHead id="read-title" title="How to read a number plate" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">
          In {spokenCode(first.code)} AB 1234, &ldquo;{state.code}&rdquo; is {state.name} and &ldquo;{first.code.split("-")[1]}&rdquo; is the RTO office
          where the vehicle was first registered. The letters after it are the series and the last four digits are the vehicle&rsquo;s own number.
          A vehicle keeps its code when it moves within the state; it gets a new one only if it is re-registered elsewhere.
        </p>
        <p className="mt-6">
          <Link href="/rto-code" className={textLink}>
            RTO codes of other states
          </Link>
        </p>
      </Section>
    </KitPage>
  );
}
