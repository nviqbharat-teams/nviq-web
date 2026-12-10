import { permanentRedirect } from "next/navigation";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";

// Merged into the VLTD vehicle pages on 2026-12-10 (see src/lib/vltd-vehicle-href.ts).
type Props = { params: Promise<{ segment: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SEGMENTS.map((s) => ({ segment: s.slug }));
}

export default async function SegmentPage({ params }: Props) {
  permanentRedirect(segmentVltdHref((await params).segment));
}
