// SEO check (run: npm run check:seo, with the site running).
//
// For the new VLTD pages, the matrix state hubs, all guides and a sample of district / RTO
// pages: HTTP 200 without redirect, a unique <title> and a single unique <h1>, a canonical
// pointing at the page itself, no noindex, JSON-LD that parses (with @context and @type),
// no visible "TODO(owner)", and a sitemap entry. Also checks that every page in the
// matrix data is in the sitemap.
//   BASE=http://localhost:3000 npx tsx scripts/check-seo.ts
import { MATRIX_STATES, VEHICLE_PAGE_SLUGS, stateVehiclePairs } from "../src/data/vltd-matrix";
import { GUIDES, GUIDES_HI } from "../src/data/guides";
import { getStateBySlug } from "../src/data/vltd-india";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.naviqbharat.com";
const errors: string[] = [];

async function get(path: string): Promise<{ status: number; text: string }> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(BASE + path, { redirect: "manual" });
      return { status: res.status, text: await res.text() };
    } catch (e) {
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

async function sitemapUrls(): Promise<Set<string>> {
  const index = (await get("/sitemap.xml")).text;
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ""));
  const out = new Set<string>();
  for (const m of maps) for (const loc of (await get(m)).text.matchAll(/<loc>([^<]+)<\/loc>/g)) out.add(loc[1].replace(SITE, "") || "/");
  return out;
}

const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/<[^>]+>/g, "").trim();

async function main() {
  const sitemap = await sitemapUrls();
  const rj = getStateBySlug("rajasthan")!;
  const pages = [
    "/vltd/fleet",
    ...VEHICLE_PAGE_SLUGS.map((s) => `/vltd/vehicle/${s}`),
    ...stateVehiclePairs().map(({ state, vehicle }) => `/vltd/${state.slug}/${vehicle.slug}`),
    ...MATRIX_STATES.map((s) => `/vltd/${s.slug}`),
    "/hi/vltd/rajasthan",
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...GUIDES_HI.map((g) => `/hi/guides/${g.slug}`),
    ...rj.cities.slice(0, 8).flatMap((c) => c.rtos.slice(0, 1).map((r) => `/vltd/rajasthan/${c.slug}/${r.slug}`)),
  ];

  const titles = new Map<string, string>();
  const h1s = new Map<string, string>();
  let jsonLdBlocks = 0;
  for (const p of pages) {
    const { status, text } = await get(p);
    const err = (m: string) => errors.push(`${p}: ${m}`);
    if (status !== 200) {
      err(`HTTP ${status}`);
      continue;
    }
    const title = decode(/<title>([^<]*)<\/title>/.exec(text)?.[1] ?? "");
    if (!title) err("no <title>");
    else if (titles.has(title)) err(`title also used by ${titles.get(title)}: "${title}"`);
    else titles.set(title, p);

    const h1 = [...text.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
    if (h1.length !== 1) err(`${h1.length} <h1> elements`);
    else if (h1s.has(h1[0])) err(`h1 also used by ${h1s.get(h1[0])}: "${h1[0]}"`);
    else h1s.set(h1[0], p);

    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(text)?.[1];
    if (canonical !== SITE + p) err(`canonical is ${canonical ?? "missing"}`);
    if (/<meta name="robots" content="[^"]*noindex/.test(text)) err("noindex");
    if (!sitemap.has(p)) err("not in sitemap");
    if (/TODO\(owner\)/.test(text.replace(/<script[\s\S]*?<\/script>/g, ""))) err("visible TODO(owner)");

    const types = new Set<string>();
    for (const m of text.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      jsonLdBlocks++;
      try {
        const data = JSON.parse(m[1]);
        // A block is one node, a @graph, or an array of nodes.
        const roots = Array.isArray(data) ? data : [data];
        for (const r of roots) {
          if (!r["@context"]) err("JSON-LD without @context");
          const nodes = Array.isArray(r["@graph"]) ? r["@graph"] : [r];
          for (const n of nodes) {
            if (!n["@type"]) err("JSON-LD node without @type");
            for (const t of [n["@type"]].flat()) types.add(t);
          }
        }
      } catch {
        err("JSON-LD does not parse");
      }
    }
    // VLTD pages carry BreadcrumbList + Service, and FAQPage when they show FAQs.
    if (/^\/(hi\/)?vltd\//.test(p)) {
      for (const t of ["BreadcrumbList", "Service"]) if (!types.has(t)) err(`no ${t} JSON-LD`);
      if (/<details|FAQ|questions/i.test(text) && !types.has("FAQPage")) err("FAQs shown but no FAQPage JSON-LD");
    }
  }

  if (errors.length) {
    console.error(`SEO check: ${errors.length} problem(s) on ${pages.length} pages\n- ${errors.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`SEO check OK: ${pages.length} pages, ${jsonLdBlocks} JSON-LD blocks, unique titles and H1s, self-canonical, in sitemap (${sitemap.size} URLs).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
