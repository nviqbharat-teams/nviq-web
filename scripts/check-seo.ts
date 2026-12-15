// SEO check (run: npm run check:seo, with the built site running).
//
// Opens every URL in every sitemap and fails unless it is HTTP 200 without a redirect,
// indexable, self-canonical, has a unique <title> and one unique <h1>, at most one lead
// form, JSON-LD that parses, FAQPage only when its questions are visible on the page, and
// none of the claims we cannot prove, and the sales number and website as real text (AI
// assistants cannot read digits drawn by CSS; VLTD and guide pages need them in the body too). Then checks that page types removed from Google for
// the December 2026 "scaled content" manual action are still noindex or redirected.
//   BASE=http://localhost:3000 npx tsx scripts/check-seo.ts
import { SALES_PHONE_DISPLAY, SITE_DISPLAY } from "../src/lib/contact";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.naviqbharat.com";
const errors: string[] = [];

async function get(path: string, headers?: Record<string, string>) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(BASE + path, { redirect: "manual", headers });
      return { status: res.status, text: await res.text(), headers: res.headers };
    } catch (e) {
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const decode = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

/** Claims with no document behind them. Remove one from this list only with a PROOF_DOCS entry. */
const CLAIMS =
  /govt[- ]approved|government[- ]approved (AIS|device|tracker|VLTD)|whitelisted|zero rejection|10,000\+|(in|within) (about )?(1|an|one) hour|60[- ]minute|1[- ]hour|Vahan 4\.0 approved|unlock price|same[- ]day|उसी दिन|₹X/i;

/** Removed from Google; `status` is what each must answer. */
const REMOVED: { path: string; status: number }[] = [
  { path: "/vltd/rajasthan/jaipur/rj-14", status: 200 },
  { path: "/vltd/rajasthan/jaipur", status: 200 },
  { path: "/rto-agent", status: 200 }, // remove once RTO_AGENTS has an entry
  { path: "/rto-agent/rajasthan/jaipur", status: 200 },
  { path: "/rto-partner/rajasthan", status: 200 },
  { path: "/hi/vltd/rajasthan", status: 200 },
  { path: "/hi/rto-services/fitness-certificate", status: 200 },
  { path: "/rto-services/fitness-certificate/rajasthan", status: 200 },
  { path: "/trucks/marble-trolla", status: 200 },
  { path: "/trucks/marble-trolla/rajasthan", status: 200 },
  { path: "/truck-passing/rajasthan/jaipur", status: 200 },
  { path: "/rto-code/rj-14", status: 308 },
  { path: "/rto-code/tn-06", status: 308 },
];

async function main() {
  const maps = locs((await get("/sitemap.xml")).text);
  const pages: string[] = [];
  for (const m of maps) {
    const urls = locs((await get(m)).text);
    console.log(`${m}: ${urls.length}`);
    pages.push(...urls);
  }
  const listed = new Set(pages);
  if (listed.size !== pages.length) errors.push(`${pages.length - listed.size} URL(s) listed twice in the sitemaps`);

  const titles = new Map<string, string>();
  const h1s = new Map<string, string>();
  for (const p of listed) {
    const { status, text, headers } = await get(p);
    const err = (m: string) => errors.push(`${p}: ${m}`);
    if (status !== 200) {
      err(`HTTP ${status}`);
      continue;
    }
    const visible = decode(text.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " "));
    const title = decode(/<title>([^<]*)<\/title>/.exec(text)?.[1] ?? "");
    if (!title) err("no <title>");
    else if (titles.has(title)) err(`title also used by ${titles.get(title)}: "${title}"`);
    else titles.set(title, p);

    const h1 = [...text.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
    if (h1.length !== 1) err(`${h1.length} <h1> elements`);
    else if (h1s.has(h1[0])) err(`h1 also used by ${h1s.get(h1[0])}: "${h1[0]}"`);
    else h1s.set(h1[0], p);

    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(text)?.[1]?.replace(/\/$/, "");
    if (canonical !== (SITE + p).replace(/\/$/, "")) err(`canonical is ${canonical ?? "missing"}`);
    if (/<meta name="(robots|googlebot)" content="[^"]*noindex/.test(text) || /noindex/.test(headers.get("x-robots-tag") ?? "")) err("noindex");
    if (/TODO\(owner\)/.test(visible)) err("visible TODO(owner)");
    const forms = (text.match(/<form[\s>]/g) ?? []).length;
    if (forms > 1) err(`${forms} forms`);
    const claim = CLAIMS.exec(visible) ?? CLAIMS.exec(/<meta name="description" content="([^"]*)"/.exec(text)?.[1] ?? "");
    if (claim) err(`claim "${claim[0]}"`);

    // <footer> is stripped by many readers, so product and guide pages must carry the line themselves.
    const needsBody = /^\/(hi)?$|^(\/hi)?\/(vltd|guides|trucks|truck-passing|tools|faq)(\/|$)/.test(p) && p !== "/tools";
    const contactText = needsBody ? decode(text.replace(/<script[\s\S]*?<\/script>|<footer[\s\S]*?<\/footer>/g, " ")) : visible;
    for (const s of [SALES_PHONE_DISPLAY, SITE_DISPLAY]) if (!contactText.includes(s)) err(`"${s}" not in the ${needsBody ? "page body" : "page"} text`);

    for (const m of text.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try {
        for (const root of [JSON.parse(m[1])].flat()) {
          if (!root["@context"]) err("JSON-LD without @context");
          for (const n of Array.isArray(root["@graph"]) ? root["@graph"] : [root]) {
            if (!n["@type"]) err("JSON-LD node without @type");
            if (n["@type"] !== "FAQPage") continue;
            if (!n.mainEntity?.length) err("empty FAQPage");
            for (const q of n.mainEntity ?? []) if (!visible.includes(decode(q.name))) err(`FAQPage question not visible: "${q.name}"`);
          }
        }
      } catch {
        err("JSON-LD does not parse");
      }
    }
  }

  for (const p of ["/llms.txt", "/llms-full.txt"]) {
    const r = await get(p);
    if (r.status !== 200) errors.push(`${p}: HTTP ${r.status}`);
    for (const s of [SALES_PHONE_DISPLAY, SITE_DISPLAY]) if (!r.text.includes(s)) errors.push(`${p}: no "${s}"`);
    const claim = CLAIMS.exec(r.text);
    if (claim) errors.push(`${p}: claim "${claim[0]}"`);
    for (const [, path] of r.text.matchAll(/\]\(https:\/\/www\.naviqbharat\.com(\/[^)]*)\)/g))
      if (!listed.has(path) && path !== "/" && !/\.(txt|xml)$/.test(path)) errors.push(`${p}: links to ${path}, which is not in a sitemap`);
  }

  for (const { path, status } of REMOVED) {
    const r = await get(path);
    if (r.status !== status) errors.push(`${path}: HTTP ${r.status}, expected ${status}`);
    else if (status === 200 && !/<meta name="robots" content="[^"]*noindex/.test(r.text)) errors.push(`${path}: should be noindex`);
    if (listed.has(path)) errors.push(`${path}: should not be in a sitemap`);
  }

  if (errors.length) {
    console.error(`SEO check: ${errors.length} problem(s) on ${listed.size} pages\n- ${errors.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`SEO check OK: ${listed.size} sitemap URLs, all 200, indexable, self-canonical, unique titles and H1s.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
