import { BASE_URL, SITEMAP_FAMILIES, type SitemapEntry, type SitemapFamily } from "./families";
import { latest } from "./dates";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

function xmlResponse(body: string): Response {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

export function sitemapUrl(family: SitemapFamily): string {
  return `${BASE_URL}/sitemap-${family}.xml`;
}

/** Response for one family's sitemap. */
export function familySitemap(family: SitemapFamily): Response {
  const urls = SITEMAP_FAMILIES[family]()
    .map((e: SitemapEntry) => `<url><loc>${esc(e.url)}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join("\n");
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

/** Response for /sitemap.xml: an index of the family sitemaps, each dated by its newest page. */
export function sitemapIndex(): Response {
  const items = (Object.keys(SITEMAP_FAMILIES) as SitemapFamily[])
    .filter((family) => SITEMAP_FAMILIES[family]().length > 0)
    .map((family) => {
      const lastmod = latest(...SITEMAP_FAMILIES[family]().map((e) => e.lastmod));
      return `<sitemap><loc>${sitemapUrl(family)}</loc><lastmod>${lastmod}</lastmod></sitemap>`;
    })
    .join("\n");
  return xmlResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`);
}
