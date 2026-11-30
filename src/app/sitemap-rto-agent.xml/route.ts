import { familySitemap } from "@/lib/sitemap/xml";

export const dynamic = "force-static";

export function GET() {
  return familySitemap("rto-agent");
}
