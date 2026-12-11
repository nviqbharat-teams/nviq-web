import { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { vltdHrefForCode } from "@/data/vltd-india";
import { rtoAgentHref } from "@/lib/rto-agent";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import {
  KitPage,
  PageHero,
  Section,
  SectionHead,
  LinkRows,
  FaqSection,
  FinalCta,
  textLink,
} from "@/components/landing/kit";
import {
  findRtoByCodeParam,
  rtoCodeSlug,
  spokenCode,
  rtosInDistrict,
  rtosInState,
  partnerHref,
  officeName,
  officeLocality,
  officeTitle,
  compactCode,
  officePlace,
  findRtoByPlaceParam,
  findStateBySlug,
  hasOfficePage,
  rtoCodeHref,
  rtoStateHref,
} from "@/lib/rto-code";
import { StateRtoCodes, stateRtoMetadata } from "./state-page";

const BASE = "https://www.naviqbharat.com";

type Props = { params: Promise<{ code: string }> };

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const state = findStateBySlug(code);
  if (state) return stateRtoMetadata(state);
  const rto = findRtoByCodeParam(code);
  if (!rto || !hasOfficePage(rto.code)) return { title: "RTO code not found" };

  const spoken = spokenCode(rto.code);
  const area = rto.isUt ? "union territory" : "district";
  const details = getRtoOfficeDetails(rto.code);
  const locality = officeLocality(rto, details);
  const heading = officeTitle(rto, locality);
  const former = details?.formerCodes ?? [];
  const have = [details?.address && "Address", details?.phone && "Phone", details?.timings && "Timings"].filter(Boolean) as string[];
  // Titles name the office and what the page actually holds (address, phone, timings).
  const title = `${heading} (${spoken}): ${have.length > 1 ? `${have.slice(0, -1).join(", ")} & ${have[have.length - 1]}` : have[0]}`;
  const description = `${heading}, ${rto.cityName} ${area}, ${rto.stateName}. RTO code ${spoken}${former.length ? ` (old code ${former.join(", ")})` : ""}. Address: ${details?.address}${
    details?.pincode ? ` ${details.pincode}` : ""
  }.${details?.phone ? ` Phone ${details.phone}.` : ""}${details?.timings ? " Timings and areas covered." : ""}`;
  const url = `${BASE}/rto-code/${rtoCodeSlug(rto.code)}`;

  return {
    title,
    description,
    keywords: null,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "NViQ Bharat", locale: "en_IN", type: "article" },
  };
}

export default async function RtoCodePage({ params }: Props) {
  const { code } = await params;
  const state = findStateBySlug(code);
  if (state) {
    if (!rtosInState(state.slug).length) notFound();
    return <StateRtoCodes state={state} />;
  }
  const rto = findRtoByCodeParam(code) ?? findRtoByPlaceParam(code);
  if (!rto) notFound();

  // Codes without checked office details have no page of their own: their row on the state table.
  if (!hasOfficePage(rto.code)) permanentRedirect(rtoCodeHref(rto));

  const canonical = rtoCodeSlug(rto.code);
  if (code !== canonical) permanentRedirect(`/rto-code/${canonical}`);

  const spoken = spokenCode(rto.code);
  const area = rto.isUt ? "union territory" : "district";
  const office = officeName(rto);
  const details = getRtoOfficeDetails(rto.code);
  const locality = officeLocality(rto, details);
  const fullAddress = details?.address ? `${details.address}${details.pincode ? ` ${details.pincode}` : ""}, ${rto.stateName}` : undefined;
  const mapsHref = details?.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rto.rtoName} ${fullAddress ?? `${rto.cityName} ${rto.stateName}`}`)}`;
  const label = officeTitle(rto, locality);
  const compact = compactCode(rto.code);
  const place = officePlace(rto, locality);
  const former = details?.formerCodes ?? [];
  const districtRtos = rtosInDistrict(rto);
  const otherInDistrict = districtRtos.filter((r) => r.code !== rto.code);
  const partner = partnerHref(rto);
  const vltdHref = vltdHrefForCode(rto.stateSlug, rto.code) ?? "/vltd";
  // The district VLTD page is the one page that targets VLTD searches for this place.
  const vltdCityHref = vltdHrefForCode(rto.stateSlug, rto.code, true) ?? vltdHref;
  const url = `${BASE}/rto-code/${canonical}`;

  const answer = `${label} is the RTO office for code ${spoken} (also written ${compact}), in ${rto.cityName} ${area}, ${rto.stateName}.`;
  const formerAnswer = former.length
    ? `Before ${rto.stateName} got its own codes, ${place} registered vehicles under ${former.join(", ")}. Older vehicles may still carry ${
        former.length > 1 ? "these" : "this"
      } series; new registrations get ${spoken}.`
    : undefined;

  // Only questions this office's own data answers: no template FAQs repeated across pages.
  const faqs = [
    ...(formerAnswer ? [{ q: `What was the old RTO code of ${place}?`, a: formerAnswer }] : []),
    ...(fullAddress ? [{ q: `What is the address of ${label}?`, a: `${label} (${spoken}) is at ${fullAddress}.` }] : []),
    ...(details?.phone
      ? [{ q: `What is the phone number of ${label}?`, a: `The office landline is ${details.phone}${details.email ? `, and the email is ${details.email}` : ""}.` }]
      : []),
    ...(details?.timings ? [{ q: `What are the timings of ${label}?`, a: details.timings }] : []),
    ...(details?.jurisdiction?.length ? [{ q: `Which areas come under ${label}?`, a: `${label} covers ${details.jurisdiction.join(", ")}.` }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "RTO Codes", item: `${BASE}/rto-code` },
          { "@type": "ListItem", position: 3, name: `${rto.stateName} RTO codes`, item: `${BASE}${rtoStateHref(rto.stateSlug)}` },
          { "@type": "ListItem", position: 4, name: locality ? `${locality} (${spoken})` : spoken, item: url },
        ],
      },
      {
        "@type": "GovernmentOffice",
        name: rto.rtoName,
        identifier: rto.code,
        telephone: details?.phone,
        email: details?.email,
        hasMap: mapsHref,
        address: {
          "@type": "PostalAddress",
          streetAddress: details?.address,
          postalCode: details?.pincode,
          addressLocality: rto.cityName,
          addressRegion: rto.stateName,
          addressCountry: "IN",
        },
      },
    ],
  };

  const contact = (
    [
      ["RTO code", `${spoken} (${compact})`],
      ...(former.length ? ([["Old code", former.join(", ")]] as [string, string][]) : []),
      ["Office", office],
      [rto.isUt ? "Union territory" : "District", `${rto.cityName}, ${rto.stateName}`],
      ["Address", fullAddress],
      ["Phone", details?.phone],
      ["Email", details?.email],
      ["Timings", details?.timings],
      ["Areas covered", details?.jurisdiction?.join(", ")],
    ] as [string, string | undefined][]
  ).filter(([, v]) => v);

  return (
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "RTO Codes", href: "/rto-code" },
          { name: rto.stateName, href: rtoStateHref(rto.stateSlug) },
          { name: locality ? `${locality} (${spoken})` : spoken },
        ]}
        eyebrow={`${rto.cityName} ${area}, ${rto.stateName}`}
        title={`${label}: ${spoken}`}
        highlight={spoken}
        intro={`${answer}${formerAnswer ? ` ${formerAnswer}` : ""}${fullAddress ? ` The office is at ${fullAddress}.` : ""}`}
      />

      <Section labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHead id="contact-title" title="Address and contact" sub={`Government RTO office for ${spoken}.`} />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center bg-[#18202E] px-7 text-base font-bold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BD8]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
          <div>
            <dl className="border-t-2 border-[#18202E]">
              {contact.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-6 border-b border-[#D9DEE6] py-4">
                  <dt className="font-semibold text-slate-500">{k}</dt>
                  <dd className="font-semibold break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-slate-500">
              Details of the government RTO office, for reference{details?.checked ? ` (last checked ${details.checked})` : ""}. Call before you visit.
              NViQ is a private service provider, not the RTO.
            </p>
          </div>
        </div>
      </Section>

      {otherInDistrict.length > 0 && (
        <Section tone="grey" labelledBy="district-title">
          <SectionHead id="district-title" title={`Other RTO codes in ${rto.cityName}`} sub={`${rto.cityName} has ${districtRtos.length} RTO codes.`} />
          <div className="mt-10">
            <LinkRows
              cols={otherInDistrict.length > 3 ? 3 : 2}
              items={otherInDistrict.map((r) => ({ href: rtoCodeHref(r), name: r.rtoName, tag: spokenCode(r.code), strong: true }))}
            />
          </div>
        </Section>
      )}

      {faqs.length > 0 && <FaqSection faqs={faqs} title={`${label}: questions`} track="rto_code_faq_call" showContact={false} />}

      <Section labelledBy="more-title">
        <SectionHead id="more-title" title="More" />
        <ul className="mt-6 space-y-3 text-lg">
          <li>
            <Link href={rtoStateHref(rto.stateSlug)} className={textLink}>
              All RTO codes in {rto.stateName}
            </Link>
          </li>
          <li>
            Commercial vehicle due for passing here? NViQ fits{" "}
            <Link href={vltdCityHref} className={textLink}>
              AIS 140 VLTD in {rto.cityName}
            </Link>{" "}
            and an{" "}
            <Link href={rtoAgentHref(rto.stateSlug, rto.citySlug)} className={textLink}>
              RTO agent
            </Link>{" "}
            can handle the fitness paperwork.
          </li>
          <li>
            <Link href={partner} className={textLink}>
              RTO agent or consultant at {spoken}?
            </Link>{" "}
            Become an NViQ partner.
          </li>
        </ul>
      </Section>

      <FinalCta
        title={`Vehicle registered at ${spoken}?`}
        sub="AIS 140 VLTD fitment and fitness passing help. Message us on WhatsApp."
        whatsappMessage={`Hi NViQ, my vehicle is registered at ${spoken} (${rto.cityName}, ${rto.stateName}). I need help with AIS 140 VLTD / fitness passing.`}
        track="rto_code_final"
      />
    </KitPage>
  );
}
