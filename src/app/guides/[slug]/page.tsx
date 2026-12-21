import { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideView, { guidePath } from "@/components/guides/guide-view";
import { BASE_URL } from "@/components/landing/landing-shared";
import { GUIDES, getGuide, hasHindiGuide } from "@/data/guides";
import { enAlternates } from "@/lib/hreflang";
import { fitDescription } from "@/lib/vltd-titles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const path = guidePath(g);
  const description = fitDescription(g.metaDescription);
  return {
    title: g.searchTitle,
    description,
    keywords: g.keywords,
    alternates: enAlternates(path, hasHindiGuide(g.slug)),
    openGraph: { title: g.searchTitle, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "article" },
  };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return <GuideView guide={g} />;
}
