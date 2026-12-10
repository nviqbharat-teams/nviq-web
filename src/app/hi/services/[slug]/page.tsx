import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VehicleHelpView from "@/components/vehicle-help/vehicle-help-view";
import { VEHICLE_HELP, getVehicleHelp } from "@/data/vehicle-help";
import { hiAlternates } from "@/lib/hreflang";

// रोड टैक्स / चालान / बीमा पेज (हिंदी). English twin: /services/[slug].
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return VEHICLE_HELP.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const svc = getVehicleHelp((await params).slug);
  if (!svc) return {};
  const path = `/services/${svc.slug}`;
  const { title, description } = svc.hi;
  return {
    title,
    description,
    alternates: hiAlternates(path),
    openGraph: { title, description, url: `https://www.naviqbharat.com/hi${path}`, siteName: "NViQ", locale: "hi_IN", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const svc = getVehicleHelp((await params).slug);
  if (!svc) notFound();
  return <VehicleHelpView svc={svc} lang="hi" />;
}
