import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleView, vehicleMeta } from "@/components/vltd/vehicle-views";
import { getVehicle, VEHICLE_PAGE_SLUGS } from "@/data/vltd-matrix";

// One page per P1 / P2 vehicle type: does it need a VLTD, state by state.
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return VEHICLE_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = getVehicle((await params).slug);
  return v ? vehicleMeta(v) : {};
}

export default async function Page({ params }: Props) {
  const v = getVehicle((await params).slug);
  if (!v || !VEHICLE_PAGE_SLUGS.includes(v.slug)) notFound();
  return <VehicleView v={v} />;
}
