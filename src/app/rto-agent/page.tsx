import { Metadata } from "next";
import { ALL_INDIA_STATES } from "@/data/india-rto-master";
import { rtoAgentHref } from "@/lib/rto-agent";
import { KitPage, PageHero, Section, ChipLinks } from "@/components/landing/kit";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { SERVICE_OPTIONS } from "@/components/landing/rto-service-view";

const BASE = "https://www.naviqbharat.com";

export const metadata: Metadata = {
  title: "RTO Agent Near Me: Every City, Cost Told Upfront",
  description: "Find an RTO agent in your city for fitness, permit, RC transfer, NOC and loan removal. Send a 20-second inquiry. Total cost told before any work starts.",
  alternates: { canonical: `${BASE}/rto-agent` },
};

export default function RtoAgentIndexPage() {
  const states = [...ALL_INDIA_STATES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <KitPage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Agent" }]}
        eyebrow="RTO agent near you"
        title="Find an RTO agent in your city"
        highlight="RTO agent"
        intro="Fitness, permit, RC transfer, NOC or loan removal. Pick your city, or send an inquiry here: we tell you the total cost and documents before anything starts."
      >
        <RtoServiceInquiryForm services={SERVICE_OPTIONS} source="rto_agent_index" heading="What do you need done?" />
      </PageHero>
      <Section>
        <div className="space-y-12">
          {states.map((st) => (
            <div key={st.slug} id={st.slug} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold">{st.name}</h2>
              <div className="mt-4">
                <ChipLinks items={st.cities.map((c) => ({ href: rtoAgentHref(st.slug, c.slug), name: c.name }))} />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </KitPage>
  );
}
