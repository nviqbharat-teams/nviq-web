import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isIndexedAgentCity, localRobots } from "@/lib/seo-scope";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { SERVICE_OPTIONS } from "@/components/landing/rto-service-view";
import { getRtoAgent } from "@/data/rto-agents";
import { getAgentCity, rtoAgentHref } from "@/lib/rto-agent";
import { rtoCodeHref, spokenCode } from "@/lib/rto-code";
import { KitPage, PageHero, Section, SectionHead, LinkRows, textLink } from "@/components/landing/kit";

const BASE = "https://www.naviqbharat.com";

type Props = { params: Promise<{ state: string; city: string }> };

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const match = getAgentCity(p.state, p.city);
  if (!match) return {};
  const { state, city } = match;
  const codes = city.rtos.map((r) => spokenCode(r.code)).join(", ");
  const agent = getRtoAgent(state.slug, city.slug);
  const title = `RTO Agent in ${city.name} (${codes})`;
  const description = agent
    ? `${agent.name}, RTO agent in ${city.name}: call ${agent.phoneDisplay} for fitness, RC transfer, NOC and loan removal at ${codes}.`
    : `Send an inquiry for RTO work in ${city.name}, ${state.name}: fitness, RC transfer, NOC and loan removal at ${codes}.`;
  const url = `${BASE}${rtoAgentHref(state.slug, city.slug)}`;
  return {
    title,
    description,
    keywords: null,
    alternates: { canonical: url },
    robots: localRobots(isIndexedAgentCity(state.slug, city.slug)),
    openGraph: { title, description, url, siteName: "NViQ Bharat", locale: "en_IN", type: "website" },
  };
}

export default async function RtoAgentCityPage({ params }: Props) {
  const p = await params;
  const match = getAgentCity(p.state, p.city);
  if (!match) notFound();
  const { state, city } = match;

  const agent = getRtoAgent(state.slug, city.slug);
  const codes = city.rtos.map((r) => spokenCode(r.code)).join(", ");
  const url = `${BASE}${rtoAgentHref(state.slug, city.slug)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "RTO Agent", item: `${BASE}/rto-agent` },
          { "@type": "ListItem", position: 3, name: city.name, item: url },
        ],
      },
      // A business entry only where a real agent works; never a made-up local office.
      ...(agent
        ? [
            {
              "@type": "ProfessionalService",
              name: agent.name,
              url,
              telephone: agent.phoneE164,
              areaServed: { "@type": "City", name: city.name },
              address: { "@type": "PostalAddress", ...(agent.address && { streetAddress: agent.address }), addressLocality: city.name, addressRegion: state.name, addressCountry: "IN" },
            },
          ]
        : []),
    ],
  };
  const button = "flex h-14 items-center justify-center px-7 text-base font-bold focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <KitPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Agent", href: "/rto-agent" }, { name: city.name }]}
        eyebrow={`${city.name}, ${state.name} · ${codes}`}
        title={`RTO agent in ${city.name}`}
        intro={
          agent
            ? `${agent.name} handles fitness, RC transfer, NOC and loan removal at ${agent.rtoCodes.join(", ")}.${agent.address ? ` Office: ${agent.address}.` : ""}`
            : `We do not have a listed agent in ${city.name} yet. Send the work you need done and we tell you whether we can help and what it costs.`
        }
        actions={
          agent && (
            <>
              <a href={`tel:${agent.phoneE164}`} data-track="rto_agent_call" className={`${button} bg-white text-[#18202E] hover:bg-slate-100`}>
                Call {agent.phoneDisplay}
              </a>
              {agent.whatsapp && (
                <a
                  href={`https://wa.me/${agent.phoneE164.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="rto_agent_whatsapp"
                  className={`${button} bg-[#0F8A4B] text-white hover:bg-[#0B7440]`}
                >
                  WhatsApp
                </a>
              )}
            </>
          )
        }
      >
        <RtoServiceInquiryForm
          services={SERVICE_OPTIONS}
          defaultStateSlug={state.slug}
          defaultCitySlug={city.slug}
          source={`rto_agent_${state.slug}_${city.slug}`}
          heading="What do you need done?"
        />
      </PageHero>

      <Section labelledBy="offices-title">
        <SectionHead id="offices-title" title={`RTO offices in ${city.name}`} />
        <div className="mt-10">
          <LinkRows
            cols={city.rtos.length > 2 ? 3 : 2}
            items={city.rtos.map((r) => ({ href: rtoCodeHref({ code: r.code, stateSlug: state.slug }), name: r.name, tag: spokenCode(r.code), strong: true }))}
          />
        </div>
        <p className="mt-8">
          <Link href="/rto-services" className={textLink}>
            Documents and steps for each RTO service
          </Link>
        </p>
      </Section>
    </KitPage>
  );
}
