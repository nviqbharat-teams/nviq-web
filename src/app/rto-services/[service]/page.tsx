import { Metadata } from "next";
import { enAlternates, hasHindiState } from "@/lib/hreflang";
import { notFound, permanentRedirect } from "next/navigation";
import { permitServiceTarget } from "@/lib/vltd-canonical";
import RtoServiceView, { serviceUrl } from "@/components/landing/rto-service-view";
import { BASE_URL } from "@/components/landing/landing-shared";
import { RTO_SERVICES, VLTD_PERMIT_SERVICES, getRtoService } from "@/data/rto-services";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // Moved permit slugs stay listed so the old URLs 308 to their VLTD page instead of 404.
  return [...RTO_SERVICES.map((s) => s.slug), ...Object.keys(VLTD_PERMIT_SERVICES)].map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const svc = getRtoService((await params).service);
  if (!svc) return {};
  const url = `${BASE_URL}${serviceUrl(svc.slug)}`;
  return {
    title: svc.searchTitle,
    description: svc.metaDescription,
    keywords: [svc.short, `${svc.short} online`, `${svc.short} for commercial vehicle`, `${svc.short} RTO`],
    alternates: enAlternates(serviceUrl(svc.slug)),
    openGraph: { title: svc.searchTitle, description: svc.metaDescription, url, siteName: "NViQ", locale: "en_IN", type: "website" },
  };
}

export default async function RtoServicePage({ params }: Props) {
  const slug = (await params).service;
  const moved = permitServiceTarget(slug);
  if (moved) permanentRedirect(moved);
  const svc = getRtoService(slug);
  if (!svc) notFound();
  return <RtoServiceView svc={svc} />;
}
