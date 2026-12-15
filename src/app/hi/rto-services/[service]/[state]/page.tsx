import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { permitServiceTarget } from "@/lib/vltd-canonical";
import { HiServiceView } from "@/components/hi/hi-views";
import { getRtoService } from "@/data/rto-services";
import { RTO_SERVICES_HI } from "@/data/hi/rto-services-hi";
import { stateHi } from "@/data/hi/places-hi";
import { getStateBySlug } from "@/data/vltd-india";
import { localRobots } from "@/lib/seo-scope";
import { hasHindiState, hiTemplateAlternates } from "@/lib/hreflang";

type Props = { params: Promise<{ service: string; state: string }> };
export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const svc = getRtoService(p.service);
  const state = getStateBySlug(p.state);
  if (!svc || !state) return {};
  const t = RTO_SERVICES_HI[svc.slug];
  const st = stateHi(state.slug, state.name);
  const title = `${st} में ${t.name}${svc.vltdNeeded ? " | VLTD के साथ" : ""}`;
  const description = `${st} में कमर्शियल गाड़ियों के लिए ${t.short}: ज़रूरी कागज़, प्रक्रिया${svc.vltdNeeded ? ", AIS 140 VLTD फिटिंग" : ""} और ${st} के सभी RTO में मदद। सही खर्च के लिए पूछताछ भेजें।`;
  return { title, description, robots: localRobots(false), alternates: hiTemplateAlternates(`/rto-services/${svc.slug}/${state.slug}`), openGraph: { title, description, locale: "hi_IN", type: "website" } };
}

export default async function Page({ params }: Props) {
  const p = await params;
  const moved = permitServiceTarget(p.service, p.state, "hi");
  if (moved) permanentRedirect(moved);
  const svc = getRtoService(p.service);
  const state = getStateBySlug(p.state);
  if (!svc || !state || !hasHindiState(state.slug)) notFound();
  return <HiServiceView svc={svc} state={state} />;
}
