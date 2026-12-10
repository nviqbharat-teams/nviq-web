import { notFound, permanentRedirect } from "next/navigation";
import { getSegment } from "@/data/segments";
import { getStateBySlug } from "@/data/vltd-india";
import { hasHindiState } from "@/lib/hreflang";

// Merged into the Hindi VLTD state hub on 2026-12-10.
type Props = { params: Promise<{ segment: string; state: string }> };
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export default async function Page({ params }: Props) {
  const p = await params;
  const seg = getSegment(p.segment);
  const state = getStateBySlug(p.state);
  if (!seg || !state || !hasHindiState(state.slug)) notFound();
  permanentRedirect(`/hi/vltd/${state.slug}`);
}
