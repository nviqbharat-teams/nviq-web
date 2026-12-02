import { Metadata } from "next";
import { enAlternates, hasHindiState } from "@/lib/hreflang";
import { isIndexedRtoPage, localRobots } from "@/lib/seo-scope";
import { vltdRtoTitle } from "@/lib/vltd-titles";
import { stateApproval } from "@/lib/approvals";
import { StateVehicleLinks } from "@/components/vltd/matrix-sections";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { rtoLabel } from "@/lib/rto-label";
import {
  getRtoByCode,
  getSiblingRtos,
  hasMiningIntegration,
} from "@/data/vltd-india";
import QuickLeadForm from "@/components/quick-lead-form";
import VltdPricingCalculator from "@/components/vltd/vltd-pricing-calculator";
import CaseStudyStrip from "@/components/case-studies/case-study-strip";
import JsonLdSchema from "@/components/vltd/json-ld-schema";
import GuideLinksBand from "@/components/guides/guide-links-band";
import { getRtoOfficeDetails } from "@/data/rto-office-details";
import { getRtoLocal } from "@/data/rto-local";
import RtoLocalSection from "@/components/vltd/rto-local-section";
import { VltdStateChips } from "@/components/vltd/vltd-kit-sections";
import {
  KitPage,
  PageHero,
  Section,
  SectionHead,
  Steps,
  TickList,
  LinkRows,
  FaqSection,
  FinalCta,
  DirectoryBand,
  textLink,
} from "@/components/landing/kit";

type Props = {
  params: Promise<{
    state: string;
    city: string;
    "rto-code": string;
  }>;
};

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  const match = getRtoByCode(resolved.state, resolved.city, resolved["rto-code"]);

  if (!match) {
    return {
      title: "AIS 140 VLTD Fitment Center",
      description: "Government-approved AIS 140 GPS fitment with instant certificate.",
    };
  }

  const { state, city, rto } = match;
  const mining = hasMiningIntegration(state);
  const title = vltdRtoTitle(city, rto);
  const approved = stateApproval(state.slug) ? `Approved vendor on ${stateApproval(state.slug)!.portal}. ` : "";
  const description = approved + (mining
    ? `Get approved AIS 140 VLTD fitment near ${rto.name} (${rto.code}). Same-day doorstep installation in ${city.name}, instant Vahan 4.0 certificate upload, & ${state.miningPortal.name} whitelist. RTO Consultant wholesale rates available.`
    : `AIS 140 VLTD with panic buttons for fitness, permit & registration at ${rto.name} (${rto.code}), ${city.name}, ${state.name}. Fitment certificate on Vahan 4.0 in about 1 hour. Call +91 92570 38713 for today's price. Fleet & RTO agent rates.`);

  return {
    title,
    description,
    keywords: [
      `${rto.code} VLTD certificate`,
      `AIS 140 GPS in ${city.name}`,
      `${rto.code} fitness passing GPS`,
      mining ? `Mines VLTD ${city.name}` : `VLTD fitness certificate ${city.name}`,
      mining ? `${state.miningPortal.name} GPS tracker` : `AIS 140 panic button ${rto.code}`,
      `RTO consultant VLTD ${rto.code}`,
      `Doorstep GPS installation ${city.name}`,
    ],
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}/${rto.slug}`,
      siteName: "NViQ",
      locale: "en_IN",
      type: "website",
    },
    alternates: enAlternates(`/vltd/${state.slug}/${city.slug}/${rto.slug}`, hasHindiState(state.slug)),
    robots: localRobots(isIndexedRtoPage(state.slug, city.rtos.length)),
  };
}

export default async function RtoDetailPage({ params }: Props) {
  const resolved = await params;
  const match = getRtoByCode(resolved.state, resolved.city, resolved["rto-code"]);

  if (!match) {
    notFound();
  }

  const { state, city, rto } = match;
  const mining = hasMiningIntegration(state);
  const locationLabel = `${rto.code} (${city.name}, ${state.name})`;
  const nearbyRtos = getSiblingRtos(state, rto.code, 8);
  // First-hand local content (technician, photos, reviews, local FAQs), when we have it.
  const local = getRtoLocal(rto.code);

  // Kept short on purpose: long template answers made every RTO page read the same.
  // The full answers live in the guides, linked further down the page.
  const faqs = [
    ...(local?.localFaqs ?? []),
    {
      q: `How fast is the VLTD certificate for passing at ${rto.code}?`,
      a: `About an hour after fitting. Then ${rto.name} can go ahead with fitness or permit work.`,
    },
    mining
      ? {
        q: `Does the device work for ${state.miningPortal.name} at ${rto.code}?`,
        a: `Yes. It is registered for ${state.miningPortal.name} at fitment, so mining vehicles from ${city.name} can get their transit pass.`,
      }
      : {
        q: `Which ${rto.code} vehicles need an AIS 140 VLTD?`,
        a: `Buses, school vehicles, taxis, cabs and national-permit goods vehicles, under CMVR Rule 125H.`,
      },
    {
      q: `What does VLTD fitment cost at ${rto.code}?`,
      a: `One price covers device, 2 panic buttons, fitting, 1-year SIM and the Vahan certificate. It depends on your vehicle count; use the calculator above.`,
    },
  ];

  const breadcrumbs = [
    { name: "Home", item: "https://www.naviqbharat.com" },
    { name: "VLTD Hub", item: "https://www.naviqbharat.com/vltd" },
    { name: state.name, item: `https://www.naviqbharat.com/vltd/${state.slug}` },
    { name: city.name, item: `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}` },
    { name: rto.code, item: `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}/${rto.slug}` },
  ];

  const waMessage = `Hi NViQ, I need AIS 140 ${mining ? "& Mines " : ""}VLTD fitment certificate for ${rto.code} (${city.name}). Please call me.`;

  const pillars = [
    {
      title: "Vahan 4.0 sync in about 60 minutes",
      text: `Official fitment certificate uploaded to the Parivahan database, so passing at ${rto.code} is not held up.`,
    },
    {
      title: `Doorstep fitment ${city.installationTurnaround.toLowerCase()}`,
      text: `Certified technician visits your yard across ${city.majorIndustries.slice(0, 3).join(", ") || city.name}.`,
    },
    mining
      ? {
        title: `Whitelisted on ${state.miningPortal.name}`,
        text: "e-Transit Pass and e-Ravanna generation approved right after fitment, for dumpers and tippers.",
      }
      : {
        title: "Fleet and RTO agent rates",
        text: "One all-inclusive package: device, 2 panic buttons, fitting, 1-year SIM and the certificate.",
      },
    stateApproval(state.slug)
      ? { title: `Approved on ${stateApproval(state.slug)!.portal}`, text: stateApproval(state.slug)!.en }
      : {
        title: "ARAI / ICAT certified device",
        text: "AIS 140 VLTD with 2 emergency panic buttons and dual-SIM failover.",
      },
  ];

  const steps = [
    { title: "Send your vehicle number", text: "On WhatsApp, a call or the form above. We check Vahan and reply with today's price." },
    { title: "Technician comes to you", text: `Anywhere in the ${rto.code} area, ${city.installationTurnaround.toLowerCase()}.` },
    { title: "Certificate synced in ~1 hour", text: mining ? `Pushed to Vahan 4.0 and ${state.miningPortal.name}.` : "Pushed to Vahan 4.0." },
    { title: `Passing at ${rto.code}`, text: `Take the vehicle to ${rto.name} the same day.` },
  ];

  // Verified government office details (address, phone, hours), when we have them.
  const office = getRtoOfficeDetails(rto.code);

  return (
    <KitPage>
      <JsonLdSchema
        pageTitle={`AIS 140 ${mining ? "& Mines " : ""}VLTD in ${rto.code} - ${city.name}`}
        description={`Government-approved AIS 140 VLTD fitment near ${rto.name}. Same-day fitment & 1-hour passing certificate.`}
        url={`https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}/${rto.slug}`}
        locationName={`${rto.code}, ${city.name}, ${state.name}`}
        faqs={faqs}
        breadcrumbs={breadcrumbs}
      />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "AIS 140 VLTD", href: "/vltd" },
          { name: state.name, href: `/vltd/${state.slug}` },
          ...(city.rtos.length > 1 ? [{ name: city.name, href: `/vltd/${state.slug}/${city.slug}` }] : []),
          { name: rto.code },
        ]}
        eyebrow={stateApproval(state.slug) ? `Approved vendor on ${stateApproval(state.slug)!.portal}` : `Approved for ${rto.code} fitness passing`}
        title={`VLTD dealer and fitment in ${city.name} (${rto.code})`}
        intro={
          mining
            ? `Fitness passing or mining transit pass due at ${rto.name}? Doorstep installation ${city.installationTurnaround.toLowerCase()}, certificate synced to Vahan 4.0 and ${state.miningPortal.name} in about an hour.`
            : `Fitness, permit or registration due at ${rto.name}? AIS 140 VLTD with panic buttons fitted ${city.installationTurnaround.toLowerCase()}, certificate updated on Vahan 4.0 in about an hour.`
        }
        points={["2 emergency panic buttons", "Technician comes to you", "Certificate in ~1 hour", mining ? "Mining portal whitelisted" : "Fleet & agent rates"]}
      >
        <QuickLeadForm
          variant="kit"
          topic={`AIS 140 VLTD fitment (${rto.code}, ${city.name})`}
          source={`vltd_rto_${rto.slug}`}
          productOfInterest="ais_140_vltd"
        />
      </PageHero>

      {/* RTO OFFICE */}
      <Section labelledBy="office-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p className="inline-block bg-[#18202E] px-2.5 py-1 font-display text-lg font-bold text-[#60A5FA]">{rto.code}</p>
            <h2 id="office-title" className="mt-4 font-display text-3xl font-semibold leading-[1.1] sm:text-[40px]">
              {rto.name}
            </h2>
            <p className="mt-5 flex items-start gap-2 leading-relaxed text-slate-700">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#1D5BD8]" aria-hidden="true" />
              {office?.address ? `${office.address}${office.pincode ? ` ${office.pincode}` : ""}` : rto.officeAddress}
            </p>
            {local?.officeMapUrl && (
              <a href={local.officeMapUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm ${textLink}`}>
                Open {rto.code} office in Maps
              </a>
            )}
            {office && (office.phone || office.timings || office.jurisdiction?.length) && (
              <dl className="mt-4 space-y-2 text-slate-700">
                {office.phone && (
                  <div>
                    <dt className="inline font-semibold">Office phone: </dt>
                    <dd className="inline">{office.phone}</dd>
                  </div>
                )}
                {office.timings && (
                  <div>
                    <dt className="inline font-semibold">Timings: </dt>
                    <dd className="inline">{office.timings}</dd>
                  </div>
                )}
                {office.jurisdiction && office.jurisdiction.length > 0 && (
                  <div>
                    <dt className="inline font-semibold">Areas covered: </dt>
                    <dd className="inline">{office.jurisdiction.join(", ")}</dd>
                  </div>
                )}
                {office.checked && <p className="text-xs text-slate-500">Office details checked {office.checked}.</p>}
              </dl>
            )}
            <div className="mt-6 border-l-4 border-[#1D5BD8] bg-[#F2F4F7] p-5">
              <p className="text-sm font-semibold text-slate-500">Passing focus</p>
              <p className="mt-1 leading-relaxed text-slate-700">{rto.fitnessPassingFocus}</p>
            </div>
            <p className="mt-8 text-slate-600">
              Not sure your vehicle needs it?{" "}
              <Link href="/tools/ais-140-checker" className={textLink}>
                Check in 10 seconds
              </Link>
            </p>
          </div>
          <TickList items={pillars} />
        </div>
      </Section>

      {/* PRICE */}
      <Section tone="grey" id="price" labelledBy="price-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-20">
          <SectionHead
            id="price-title"
            title={`Your price at ${rto.code}`}
            sub="Pick how many vehicles you are fitting. Fleets and RTO agents get a lower slab."
          />
          <VltdPricingCalculator
            locationName={locationLabel}
            stateSlug={state.slug}
            cityName={city.name}
            rtoCode={rto.code}
            miningPortalName={mining ? state.miningPortal.name : "Vahan 4.0"}
          />
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section labelledBy="steps-title">
        <SectionHead id="steps-title" title="How fitment works" sub="Usually done the same day. You don't have to visit the RTO for the tracker." />
        <Steps steps={steps} />
        <CaseStudyStrip stateSlug={state.slug} rtoCode={rto.code} title={`Success stories near ${rto.code}`} />
      </Section>

      {local && <RtoLocalSection local={local} rtoCode={rto.code} cityName={city.name} />}

      {/* Where we fit around this office: specific to each RTO, unlike the template copy. */}
      {rto.majorHubs.length > 0 && (
        <Section tone="grey" labelledBy="hubs-title">
          <SectionHead
            id="hubs-title"
            title={`Where we fit VLTD around ${rto.code}`}
            sub={`Our technician comes to these ${city.name} areas, ${city.installationTurnaround.toLowerCase()}. Not listed? Send your location on WhatsApp.`}
          />
          <ul className="mt-6 flex flex-wrap gap-2">
            {rto.majorHubs.map((h) => (
              <li key={h} className="border border-[#D9DEE6] bg-white px-3.5 py-2 text-[15px] font-semibold">
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-slate-600">
            Is the old VLTD dead, or has its company shut down?{" "}
            <Link href="/guides/vltd-replacement" className={textLink}>
              Replace it the same day
            </Link>
            . Fleets and RTO agents in {city.name}:{" "}
            <Link href={`/vltd/${state.slug}`} className={textLink}>
              see {state.name} VLTD rules and fleet rates
            </Link>
            .
          </p>
        </Section>
      )}

      <GuideLinksBand place={rto.code} stateSlug={state.slug} />

      <StateVehicleLinks stateSlug={state.slug} place={rto.code} />

      <FaqSection faqs={faqs} title={`${rto.code} VLTD questions`} track="vltd_rto_faq_call" />

      <FinalCta
        title={`Passing due at ${rto.code}? Get the certificate in an hour.`}
        sub="Certified AIS 140 with dual panic buttons, fitted at your depot or yard. Vahan 4.0 upload the same day."
        whatsappMessage={waMessage}
        track="vltd_rto_final"
      />

      <DirectoryBand title={`VLTD fitment at other RTOs in ${state.name}`}>
        {(city.rtos.length > 1 || nearbyRtos.length > 0) && (
          <LinkRows
            cols={4}
            items={[
              ...city.rtos
                .filter((r) => r.code !== rto.code)
                .map((r) => ({ c: city, r })),
              ...nearbyRtos.filter(({ city: c }) => c.slug !== city.slug).map(({ city: c, rto: r }) => ({ c, r })),
            ]
              .slice(0, 12)
              .map(({ c, r }) => ({
                href: `/vltd/${state.slug}/${c.slug}/${r.slug}`,
                name: rtoLabel(r, c.name).includes(c.name) ? rtoLabel(r, c.name) : `${rtoLabel(r, c.name)}, ${c.name}`,
                tag: r.code,
              }))}
          />
        )}
        <p className="mt-6">
          <Link href={`/vltd/${state.slug}`} className={textLink}>
            All cities in {state.name}
          </Link>
        </p>
        <h3 className="mt-12 font-semibold">Other states</h3>
        <div className="mt-4">
          <VltdStateChips currentStateSlug={state.slug} />
        </div>
      </DirectoryBand>
    </KitPage>
  );
}
