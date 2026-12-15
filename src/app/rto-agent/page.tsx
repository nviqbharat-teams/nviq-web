import { Metadata } from "next";
import { localRobots } from "@/lib/seo-scope";
import { RTO_AGENTS } from "@/data/rto-agents";
import { getAgentCity } from "@/lib/rto-agent";
import { KitPage, PageHero, Section, SectionHead, LinkRows } from "@/components/landing/kit";
import RtoServiceInquiryForm from "@/components/rto/rto-service-inquiry-form";
import { SERVICE_OPTIONS } from "@/components/landing/rto-service-view";

const BASE = "https://www.naviqbharat.com";

export const metadata: Metadata = {
  title: "RTO Agent: Fitness, RC Transfer, NOC and Loan Removal",
  description: "Send an inquiry for RTO work in your city: fitness, RC transfer, NOC or loan removal. We tell you the total cost before any work starts.",
  // Indexed once there is a real agent to show.
  robots: localRobots(Object.keys(RTO_AGENTS).length > 0),
  alternates: { canonical: `${BASE}/rto-agent` },
};

export default function RtoAgentIndexPage() {
  const agents = Object.entries(RTO_AGENTS).flatMap(([key, agent]) => {
    const [state, city] = key.split("/");
    const match = getAgentCity(state, city);
    return match ? [{ href: `/rto-agent/${key}`, name: match.city.name, tag: agent.phoneDisplay, text: agent.name }] : [];
  });
  return (
    <KitPage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "RTO Agent" }]}
        eyebrow="RTO work"
        title="RTO agent for your vehicle work"
        highlight="RTO agent"
        intro="Fitness, RC transfer, NOC or loan removal. Choose your city and the work in the form, and we tell you the total cost and documents before anything starts."
      >
        <RtoServiceInquiryForm services={SERVICE_OPTIONS} source="rto_agent_index" heading="What do you need done?" />
      </PageHero>
      {agents.length > 0 && (
        <Section labelledBy="agents-title">
          <SectionHead id="agents-title" title="Our agents" />
          <div className="mt-10">
            <LinkRows items={agents} />
          </div>
        </Section>
      )}
    </KitPage>
  );
}
