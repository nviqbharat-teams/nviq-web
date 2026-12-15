// Duplication check (run: npm run check:dup, with the site running).
//
// Renders VLTD pages, takes the visible text inside <main> (no nav or footer), and
// compares every pair of pages of the same type with word 5-gram shingles (Jaccard).
// Lead forms and the CTA band (data-boilerplate) are left out unless --raw is given.
// Fails when a pair in an enforced group is above the limit; prints the worst 20 pairs.
//
//   BASE=http://localhost:3000 npx tsx scripts/check-duplication.ts
//   BASE=https://www.naviqbharat.com npx tsx scripts/check-duplication.ts --groups=state_all   (before numbers)
//   --strict also enforces the report-only groups .
import { MATRIX_STATES, VEHICLE_PAGE_SLUGS, stateVehiclePairs, getMatrixState } from "../src/data/vltd-matrix";
import { getAllStates } from "../src/data/vltd-india";
import { RTO_SERVICES, VLTD_PERMIT_SERVICES } from "../src/data/rto-services";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const LIMIT = Number(process.env.LIMIT || 0.5);
const SHINGLE = 5;
const args = process.argv.slice(2);
const strict = args.includes("--strict");
const raw = args.includes("--raw");
// --suggest-skips: for state × vehicle pages, print the SKIP_STATE_VEHICLE list that brings
// every pair under the limit (greedy: drop the weaker page of the worst pair, repeat).
const suggest = args.includes("--suggest-skips");
const KEEP_ORDER = ["school-bus", "taxi", "national-permit-truck", "mining-truck", "pre-2019-psv", "private-bus", "tourist-bus", "maxi-cab"];

/** Higher = keep. Pages with state facts naming the vehicle carry content the others lack. */
function keepScore(url: string): number {
  const [, , stateSlug, vehicle] = url.split("/");
  const st = getMatrixState(stateSlug)!;
  const own = st.facts.filter((f) => f.vehicles.includes(vehicle) && f.vehicles.length <= 4).length;
  return own * 100 + (KEEP_ORDER.length - KEEP_ORDER.indexOf(vehicle));
}

function suggestSkips(pages: Map<string, Set<string>>): string[] {
  const alive = new Set(pages.keys());
  const dropped: string[] = [];
  for (;;) {
    let worst: { a: string; b: string; j: number } | undefined;
    const list = [...alive];
    for (let x = 0; x < list.length; x++)
      for (let y = x + 1; y < list.length; y++) {
        const j = jaccard(pages.get(list[x])!, pages.get(list[y])!);
        if (j > LIMIT && (!worst || j > worst.j)) worst = { a: list[x], b: list[y], j };
      }
    if (!worst) return dropped;
    const drop = keepScore(worst.a) >= keepScore(worst.b) ? worst.b : worst.a;
    alive.delete(drop);
    dropped.push(drop);
  }
}
const only = args.find((a) => a.startsWith("--groups="))?.split("=")[1]?.split(",");

const states = getAllStates().map((s) => s.slug);
const services = RTO_SERVICES.map((s) => s.slug).filter((s) => !VLTD_PERMIT_SERVICES[s]);
const GROUPS: { name: string; enforce: boolean; urls: string[] }[] = [
  { name: "state_vehicle", enforce: true, urls: stateVehiclePairs().map(({ state, vehicle }) => `/vltd/${state.slug}/${vehicle.slug}`) },
  { name: "vehicle", enforce: true, urls: VEHICLE_PAGE_SLUGS.map((s) => `/vltd/vehicle/${s}`) },
  { name: "state_hub", enforce: true, urls: MATRIX_STATES.map((s) => `/vltd/${s.slug}`) },
  { name: "state_all", enforce: false, urls: states.map((s) => `/vltd/${s}`) },
  { name: "rto_code", enforce: false, urls: states.map((s) => `/rto-code/${s}`) },
  { name: "rto_service", enforce: false, urls: services.map((s) => `/rto-services/${s}`) },
  // One service across states: the templated family that is still indexed.
  { name: "rto_service_state", enforce: false, urls: ["rajasthan", "uttar-pradesh", "haryana", "delhi", "gujarat", "bihar"].map((s) => `/rto-services/${services[0]}/${s}`) },
].filter((g) => !only || only.includes(g.name));

/**
 * Remove elements marked data-boilerplate (lead forms, the closing CTA band): the same
 * UI on every page of the site, like the nav and footer. With --raw they are kept.
 */
function stripBoilerplate(html: string): string {
  let out = html;
  for (;;) {
    const at = out.indexOf("data-boilerplate");
    if (at < 0) return out;
    const open = out.lastIndexOf("<", at);
    const tag = /^<([a-z0-9]+)/i.exec(out.slice(open))![1];
    const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, "gi");
    re.lastIndex = open;
    let depth = 0;
    let end = out.length;
    for (let m = re.exec(out); m; m = re.exec(out)) {
      depth += m[0].startsWith("</") ? -1 : 1;
      if (depth === 0) {
        end = m.index + m[0].length;
        break;
      }
    }
    out = out.slice(0, open) + out.slice(end);
  }
}

function mainText(html: string): string {
  const start = html.indexOf("<main");
  const end = html.lastIndexOf("</main>");
  const main = start >= 0 && end > start ? html.slice(start, end) : html;
  const body = raw ? main : stripBoilerplate(main);
  return body
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9ऀ-ॿ]+/g, " ")
    .trim();
}

function shingles(text: string): Set<string> {
  const w = text.split(" ").filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + SHINGLE <= w.length; i++) out.add(w.slice(i, i + SHINGLE).join(" "));
  return out;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter || 1);
}

async function fetchAll(urls: string[], conc = 4): Promise<Map<string, Set<string>>> {
  const out = new Map<string, Set<string>>();
  let i = 0;
  await Promise.all(
    Array.from({ length: conc }, async () => {
      while (i < urls.length) {
        const u = urls[i++];
        let html = "";
        for (let attempt = 1; ; attempt++) {
          try {
            const res = await fetch(BASE + u, { redirect: "follow" });
            if (!res.ok || res.redirected) throw new Error(`${u}: HTTP ${res.status}`);
            html = await res.text();
            break;
          } catch (e) {
            if (attempt >= 4) throw e; // dev servers drop connections under load
            await new Promise((r) => setTimeout(r, 2000 * attempt));
          }
        }
        out.set(u, shingles(mainText(html)));
      }
    }),
  );
  return out;
}

async function main() {
  let failed = false;
  for (const g of GROUPS) {
    const pages = await fetchAll(g.urls);
    const pairs: { a: string; b: string; j: number }[] = [];
    const list = [...pages];
    for (let x = 0; x < list.length; x++) for (let y = x + 1; y < list.length; y++) pairs.push({ a: list[x][0], b: list[y][0], j: jaccard(list[x][1], list[y][1]) });
    pairs.sort((p, q) => q.j - p.j);
    const over = pairs.filter((p) => p.j > LIMIT);
    if (process.env.DEBUG_DIST) for (const t of [0.4, 0.5, 0.6, 0.7]) console.log(`  >${t * 100}%: ${pairs.filter((p) => p.j > t).length}`);
    const avg = pairs.reduce((n, p) => n + p.j, 0) / (pairs.length || 1);
    const gate = g.enforce || strict;
    console.log(`\n${g.name} (${g.urls.length} pages, ${pairs.length} pairs, ${BASE}): worst ${((pairs[0]?.j ?? 0) * 100).toFixed(0)}%, average ${(avg * 100).toFixed(0)}%, ${over.length} pair(s) over ${LIMIT * 100}%${gate ? "" : " (report only)"}`);
    for (const p of pairs.slice(0, 20)) console.log(`  ${(p.j * 100).toFixed(0).padStart(3)}%  ${p.a}  ~  ${p.b}`);
    if (suggest && g.name === "state_vehicle") {
      const codes = Object.fromEntries(MATRIX_STATES.map((st) => [st.slug, st.code]));
      const skips = suggestSkips(pages).map((u) => `${codes[u.split("/")[2]]}:${u.split("/")[3]}`).sort();
      console.log(`\nSuggested SKIP_STATE_VEHICLE (${skips.length}):\n${JSON.stringify(skips)}`);
    }
    if (gate && over.length) failed = true;
  }
  if (failed) {
    console.error(`\nDuplication check failed: pairs above ${LIMIT * 100}% in an enforced group.`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
