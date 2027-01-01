// Internal link crawl: npx tsx scripts/check-links.ts [baseUrl] [--extra=/path,/path]
// Starts from every URL in /sitemap.xml (plus any --extra paths), reads each page's <a href>s
// and reports: broken links (4xx/5xx), links that redirect (3xx), sitemap URLs that no other
// page links to (orphans), and noindex pages linked from nowhere indexable. Exit code 1 on
// broken links or orphans. Works against `next dev`, `next start` or the live site.
const base = (process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "http://localhost:3000").replace(/\/$/, "");
const extra = (process.argv.find((a) => a.startsWith("--extra=")) ?? "").slice(8).split(",").filter(Boolean);
const LIVE = "https://www.naviqbharat.com";

const norm = (u: string): string | null => {
  try {
    const url = new URL(u, base + "/");
    if (url.origin !== base && url.origin !== LIVE) return null;
    url.hash = "";
    url.search = "";
    let p = url.pathname;
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    return p;
  } catch {
    return null;
  }
};

async function get(path: string, redirect: RequestRedirect = "manual") {
  const res = await fetch(base + path, { redirect, headers: { "user-agent": "nviq-link-check" } });
  return res;
}

async function pool<T>(items: T[], n: number, fn: (x: T) => Promise<void>) {
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

async function sitemapPaths(): Promise<string[]> {
  const idx = await (await get("/sitemap.xml", "follow")).text();
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out: string[] = [];
  for (const m of maps) {
    const p = norm(m);
    if (!p) continue;
    const xml = await (await get(p, "follow")).text();
    for (const l of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const q = norm(l[1]);
      if (q) out.push(q);
    }
  }
  return [...new Set(out)];
}

async function main() {
  const inSitemap = await sitemapPaths();
  const queue = [...new Set([...inSitemap, ...extra])];
  const linkedFrom = new Map<string, Set<string>>();
  const noindex = new Set<string>();

  await pool(queue, 4, async (page) => {
    const res = await get(page, "follow");
    const html = await res.text();
    if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) noindex.add(page);
    for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
      const t = norm(m[1].replace(/&amp;/g, "&"));
      if (!t || t === page || /\.(png|jpe?g|svg|webp|pdf|xml|txt|ico)$/i.test(t)) continue;
      if (!linkedFrom.has(t)) linkedFrom.set(t, new Set());
      linkedFrom.get(t)!.add(page);
    }
  });

  const targets = [...linkedFrom.keys()];
  const broken: string[] = [];
  const redirected: string[] = [];
  await pool(targets, 4, async (t) => {
    const res = await get(t);
    const from = [...(linkedFrom.get(t) ?? [])].slice(0, 3).join(", ");
    if (res.status >= 400) broken.push(`${res.status} ${t}  <- ${from}`);
    else if (res.status >= 300) redirected.push(`${res.status} ${t} -> ${res.headers.get("location")}  <- ${from}`);
  });

  const orphans = inSitemap.filter((p) => p !== "/" && !(linkedFrom.get(p)?.size));

  console.log(`pages crawled: ${queue.length}, sitemap URLs: ${inSitemap.length}, unique internal link targets: ${targets.length}`);
  console.log(`\nBROKEN (${broken.length})\n${broken.join("\n") || "none"}`);
  console.log(`\nREDIRECTING INTERNAL LINKS (${redirected.length})\n${redirected.join("\n") || "none"}`);
  console.log(`\nORPHAN sitemap URLs (${orphans.length})\n${orphans.join("\n") || "none"}`);
  console.log(`\nnoindex pages in crawl: ${[...noindex].join(", ") || "none"}`);
  process.exit(broken.length || orphans.length ? 1 : 0);
}
main();
