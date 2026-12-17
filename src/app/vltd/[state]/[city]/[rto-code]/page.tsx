import { Metadata } from "next";
import { enAlternates } from "@/lib/hreflang";
import { isIndexedVltdCity, localRobots } from "@/lib/seo-scope";
import { vltdRtoTitle } from "@/lib/vltd-titles";
import { canActivate } from "@/lib/approvals";
import { notFound, redirect } from "next/navigation";
import { getRtoByCode } from "@/data/vltd-india";
import { VltdPlaceView } from "@/components/vltd/vltd-place-view";

type Props = {
  params: Promise<{
    state: string;
    city: string;
    "rto-code": string;
  }>;
};

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolved = await params;
  const match = getRtoByCode(resolved.state, resolved.city, resolved["rto-code"]);

  if (!match) {
    return {
      title: "AIS 140 VLTD Fitment Center",
      description: "AIS 140 VLTD fitment at your location.",
    };
  }

  const { state, city, rto } = match;
  const title = vltdRtoTitle(city, rto);
  const description = `AIS 140 VLTD with a panic button, fitted at your yard in ${city.name} and tagged on Vahan for fitness or permit work at ${rto.name} (${rto.code}). Call or WhatsApp for the price.`;

  return {
    title,
    description,
    keywords: null,
    openGraph: {
      title,
      description,
      url: `https://www.naviqbharat.com/vltd/${state.slug}/${city.slug}/${rto.slug}`,
      siteName: "NViQ",
      locale: "en_IN",
      type: "website",
    },
    alternates: enAlternates(`/vltd/${state.slug}/${city.slug}/${rto.slug}`, false),
    robots: localRobots(city.rtos.length === 1 && isIndexedVltdCity(state.slug, city.slug)),
  };
}

export default async function RtoDetailPage({ params }: Props) {
  const resolved = await params;
  const match = getRtoByCode(resolved.state, resolved.city, resolved["rto-code"]);

  if (!match) {
    notFound();
  }

  if (!canActivate(match.state.slug)) redirect(`/vltd/${match.state.slug}`);

  return <VltdPlaceView state={match.state} city={match.city} rto={match.rto} />;
}
