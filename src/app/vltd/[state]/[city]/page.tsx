import { Metadata } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { canActivate } from "@/lib/approvals";
import { isIndexedVltdCity, localRobots } from "@/lib/seo-scope";
import { vltdCityTitle } from "@/lib/vltd-titles";
import { StateVehicleView, stateVehicleMeta } from "@/components/vltd/vehicle-views";
import { getMatrixState, getVehicle, isStateVehiclePage, VEHICLE_PAGE_SLUGS } from "@/data/vltd-matrix";
import { getCityBySlug, getStateBySlug } from "@/data/vltd-india";
import { VltdPlaceView } from "@/components/vltd/vltd-place-view";

type Props = {
  params: Promise<{
    state: string;
    city: string;
  }>;
};

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

/**
 * /vltd/<state>/<vehicle-slug> shares this route with district pages (no district slug
 * equals a vehicle slug). Generated pairs render the state × vehicle page; other
 * vehicle slugs go to the vehicle page, or the state hub.
 */
function stateVehicle(stateSlug: string, slug: string) {
  const v = getVehicle(slug);
  if (!v || !getStateBySlug(stateSlug)) return undefined;
  const s = getMatrixState(stateSlug);
  if (s && isStateVehiclePage(s.code, v.slug)) return { s, v, redirect: undefined };
  return { s, v, redirect: VEHICLE_PAGE_SLUGS.includes(v.slug) ? `/vltd/vehicle/${v.slug}` : `/vltd/${stateSlug}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  const sv = stateVehicle(resolved.state, resolved.city);
  if (sv?.s && !sv.redirect) return stateVehicleMeta(sv.s, sv.v);
  const match = getCityBySlug(resolved.state, resolved.city);

  if (!match) {
    return {
      title: "AIS 140 VLTD Fitment Center",
      description: "AIS 140 VLTD fitment at your location.",
    };
  }

  const { state, city } = match;
  const codes = city.rtos.map((r) => r.code).join(", ");
  const title = vltdCityTitle(city);
  const description = `AIS 140 VLTD with a panic button, fitted at your yard in ${city.name} and tagged on Vahan for fitness or permit work at ${codes}. Call or WhatsApp for the price.`;

  const isSingleRto = city.rtos.length === 1;
  const canonicalUrl = isSingleRto
    ? `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}/${city.rtos[0].slug}`
    : `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}`;

  return {
    title,
    description,
    keywords: null,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "NViQ",
      locale: "en_IN",
      type: "website",
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: localRobots(isIndexedVltdCity(state.slug, city.slug)),
  };
}

export default async function CityDetailPage({ params }: Props) {
  const resolved = await params;
  const sv = stateVehicle(resolved.state, resolved.city);
  if (sv) {
    if (sv.redirect || !sv.s) permanentRedirect(sv.redirect ?? `/vltd/${resolved.state}`);
    return <StateVehicleView s={sv.s} v={sv.v} />;
  }
  const match = getCityBySlug(resolved.state, resolved.city);

  if (!match) {
    notFound();
  }

  const { state, city } = match;

  // No fitting pages where we cannot activate. Temporary redirect: this can change.
  if (!canActivate(state.slug)) redirect(`/vltd/${state.slug}`);

  // A city with one RTO has one page: the RTO page.
  if (city.rtos.length === 1) permanentRedirect(`/vltd/${state.slug}/${city.slug}/${city.rtos[0].slug}`);
  return <VltdPlaceView state={state} city={city} />;
}
