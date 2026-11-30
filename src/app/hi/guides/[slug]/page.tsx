import { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideView from "@/components/guides/guide-view";
import { BASE_URL } from "@/components/landing/landing-shared";
import { GUIDES_HI, getGuide } from "@/data/guides";
import { hiAlternates } from "@/lib/hreflang";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES_HI.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug, "hi");
  if (!g) return {};
  return {
    title: g.searchTitle,
    description: g.metaDescription,
    keywords: g.keywords,
    alternates: hiAlternates(`/guides/${g.slug}`),
    openGraph: { title: g.searchTitle, description: g.metaDescription, url: `${BASE_URL}/hi/guides/${g.slug}`, siteName: "NViQ", locale: "hi_IN", type: "article" },
  };
}

export default async function HindiGuidePage({ params }: Props) {
  const g = getGuide((await params).slug, "hi");
  if (!g) notFound();
  return <GuideView guide={g} />;
}
