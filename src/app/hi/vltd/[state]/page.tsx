import { Metadata } from "next";
import { notFound } from "next/navigation";
import { isServedState, localRobots } from "@/lib/seo-scope";
import { HiStateView, hiStateCopy } from "@/components/hi/hi-views";
import { getAllStates, getStateBySlug } from "@/data/vltd-india";
import { hasHindiState, hiAlternates } from "@/lib/hreflang";

// Hindi VLTD hub per state, for the states with Hindi pages (main + focus + north belt).
type Props = { params: Promise<{ state: string }> };

export function generateStaticParams() {
  return getAllStates()
    .filter((s) => hasHindiState(s.slug))
    .map((s) => ({ state: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getStateBySlug(slug);
  if (!state || !hasHindiState(state.slug)) return {};
  const c = hiStateCopy(state);
  return {
    title: c.title,
    description: c.description,
    alternates: hiAlternates(`/vltd/${state.slug}`),
    robots: localRobots(isServedState(state.slug)),
    openGraph: { title: c.title, description: c.description, url: `https://www.naviqbharat.com/hi/vltd/${state.slug}`, siteName: "NViQ", locale: "hi_IN", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const { state: slug } = await params;
  const state = getStateBySlug(slug);
  if (!state || !hasHindiState(state.slug)) notFound();
  return <HiStateView state={state} />;
}
