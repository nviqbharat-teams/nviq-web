import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VehicleHelpView from "@/components/vehicle-help/vehicle-help-view";
import { VEHICLE_HELP, getVehicleHelp } from "@/data/vehicle-help";
import { enAlternates } from "@/lib/hreflang";

// Road tax / challans / insurance landing pages (English). Hindi twin: /hi/services/[slug].
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return VEHICLE_HELP.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const svc = getVehicleHelp((await params).slug);
  if (!svc) return {};
  const path = `/services/${svc.slug}`;
  const { title, description } = svc.en;
  return {
    title,
    description,
    alternates: enAlternates(path),
    openGraph: { title, description, url: `https://www.naviqbharat.com${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const svc = getVehicleHelp((await params).slug);
  if (!svc) notFound();
  return <VehicleHelpView svc={svc} lang="en" />;
}
