import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { permitServiceTarget } from "@/lib/vltd-canonical";
import { HiServiceView } from "@/components/hi/hi-views";
import { RTO_SERVICES, VLTD_PERMIT_SERVICES, getRtoService } from "@/data/rto-services";
import { RTO_SERVICES_HI } from "@/data/hi/rto-services-hi";
import { localRobots } from "@/lib/seo-scope";
import { hiTemplateAlternates } from "@/lib/hreflang";

type Props = { params: Promise<{ service: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [...RTO_SERVICES.map((s) => s.slug), ...Object.keys(VLTD_PERMIT_SERVICES)].map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const svc = getRtoService((await params).service);
  if (!svc) return {};
  const t = RTO_SERVICES_HI[svc.slug];
  return { title: t.title, description: t.meta, robots: localRobots(false), alternates: hiTemplateAlternates(`/rto-services/${svc.slug}`), openGraph: { title: t.title, description: t.meta, locale: "hi_IN", type: "website" } };
}

export default async function Page({ params }: Props) {
  const slug = (await params).service;
  const moved = permitServiceTarget(slug, undefined, "hi");
  if (moved) permanentRedirect(moved);
  const svc = getRtoService(slug);
  if (!svc) notFound();
  return <HiServiceView svc={svc} />;
}
