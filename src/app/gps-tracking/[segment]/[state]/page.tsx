import { notFound, permanentRedirect } from "next/navigation";
import { getSegment } from "@/data/segments";
import { getStateBySlug } from "@/data/vltd-india";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";

// Merged into the VLTD state × vehicle and state pages on 2026-12-10.
type Props = { params: Promise<{ segment: string; state: string }> };

export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export default async function SegmentStatePage({ params }: Props) {
  const p = await params;
  const seg = getSegment(p.segment);
  const state = getStateBySlug(p.state);
  if (!seg || !state) notFound();
  permanentRedirect(segmentVltdHref(seg.slug, state.slug));
}
