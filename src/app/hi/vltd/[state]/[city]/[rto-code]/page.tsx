import { Metadata } from "next";
import { notFound } from "next/navigation";
import { isIndexedRtoPage, localRobots } from "@/lib/seo-scope";
import { HiRtoView, hiRtoCopy } from "@/components/hi/hi-views";
import { getRtoByCode } from "@/data/vltd-india";
import { hasHindiState, hiAlternates } from "@/lib/hreflang";

type Props = { params: Promise<{ state: string; city: string; "rto-code": string }> };

export const dynamicParams = true;
export const revalidate = 604800;

// Rendered on first visit, then cached (ISR), not at build time: prebuilding every
// city/RTO page made the build output 1.4 GB, over Amplify's 230 MB limit.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const m = getRtoByCode(p.state, p.city, p["rto-code"]);
  if (!m) return {};
  const c = hiRtoCopy(m.state, m.city, m.rto);
  const path = `/vltd/${m.state.slug}/${m.city.slug}/${m.rto.slug}`;
  return {
    title: c.title,
    description: c.description,
    alternates: hiAlternates(path),
    robots: localRobots(isIndexedRtoPage(m.state.slug, m.city.rtos.length)),
    openGraph: { title: c.title, description: c.description, url: `https://www.naviqbharat.com/hi${path}`, siteName: "NViQ", locale: "hi_IN", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const p = await params;
  const m = getRtoByCode(p.state, p.city, p["rto-code"]);
  if (!m || !hasHindiState(m.state.slug)) notFound();
  return <HiRtoView state={m.state} city={m.city} rto={m.rto} />;
}
