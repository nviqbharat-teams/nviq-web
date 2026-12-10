import { permanentRedirect } from "next/navigation";
import { SEGMENTS } from "@/data/segments";
import { segmentVltdHref } from "@/lib/vltd-vehicle-href";

// Merged into the VLTD vehicle pages on 2026-12-10. There are no Hindi vehicle pages,
// so these go to the English vehicle page.
type Props = { params: Promise<{ segment: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return SEGMENTS.map((s) => ({ segment: s.slug }));
}

export default async function Page({ params }: Props) {
  permanentRedirect(segmentVltdHref((await params).segment));
}
