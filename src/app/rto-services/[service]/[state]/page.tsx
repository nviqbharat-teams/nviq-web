import { Metadata } from "next";
import { localRobots } from "@/lib/seo-scope";
import { enAlternates } from "@/lib/hreflang";
import { notFound, permanentRedirect } from "next/navigation";
import { permitServiceTarget } from "@/lib/vltd-canonical";
import RtoServiceView, { serviceUrl } from "@/components/landing/rto-service-view";
import { BASE_URL } from "@/components/landing/landing-shared";
import { getRtoService } from "@/data/rto-services";
import { getStateBySlug } from "@/data/vltd-india";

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
  const title = `${svc.name} in ${state.name}${svc.vltdNeeded ? " | With VLTD" : ""}`;
  const description = `${svc.short} in ${state.name} for commercial vehicles: documents, steps and ${svc.vltdNeeded ? "AIS 140 VLTD fitment, " : ""}help at all ${state.name} RTOs. Send an inquiry for the exact cost.`;
  const url = `${BASE_URL}${serviceUrl(svc.slug, state.slug)}`;
  return {
    title,
    description,
    keywords: [`${svc.short} ${state.name}`, `${svc.short} online ${state.name}`, `${state.name} RTO ${svc.short}`],
    // The same service text on every state (about 65% shared): noindex since Dec 2026.
    robots: localRobots(false),
    alternates: enAlternates(serviceUrl(svc.slug, state.slug), false),
    openGraph: { title, description, url, siteName: "NViQ", locale: "en_IN", type: "website" },
  };
}

export default async function RtoServiceStatePage({ params }: Props) {
  const p = await params;
  const moved = permitServiceTarget(p.service, p.state);
  if (moved) permanentRedirect(moved);
  const svc = getRtoService(p.service);
  const state = getStateBySlug(p.state);
  if (!svc || !state) notFound();
  return <RtoServiceView svc={svc} state={state} />;
}
