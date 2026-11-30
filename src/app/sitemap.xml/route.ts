// Sitemap index: lists one sitemap per page family (see src/lib/sitemap/families.ts).
import { sitemapIndex } from "@/lib/sitemap/xml";

export const dynamic = "force-static";

export function GET() {
  return sitemapIndex();
}
