"use client";

// Search box for the RTO service desk: one field that finds a service (fitness, RC transfer),
// a state (its RTO code table) or an RTO code / number plate ("RJ14"). Results are plain
// links, so it works with a keyboard and without any special widget.
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { plateToSlug } from "@/components/rto/rto-code-lookup";

export type DeskService = { name: string; href: string };
export type DeskState = { name: string; slug: string; code: string };

type Hit = { href: string; label: string; kind: string };

export default function RtoDeskSearch({ services, states }: { services: DeskService[]; states: DeskState[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const hits = useMemo<Hit[]>(() => {
    if (!query) return [];
    const out: Hit[] = [];
    const plate = plateToSlug(q, states.map((s) => s.code));
    if (plate) out.push({ href: `/rto-code/${plate}`, label: `RTO ${plate.toUpperCase().replace("-", " ")}: find the district and office`, kind: "RTO code" });
    for (const s of services) if (s.name.toLowerCase().includes(query)) out.push({ href: s.href, label: s.name, kind: "Service" });
    for (const s of states) {
      if (s.name.toLowerCase().includes(query) || s.code.toLowerCase() === query) {
        out.push({ href: `/rto-code/${s.slug}`, label: `${s.name}: RTO codes and offices`, kind: "State" });
      }
    }
    return out.slice(0, 8);
  }, [q, query, services, states]);

  return (
    <div className="w-full max-w-xl">
      <label htmlFor="desk-search" className="block text-sm font-semibold">
        Search by service, state or RTO code
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        <input
          id="desk-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. fitness, Rajasthan, RJ14"
          autoComplete="off"
          aria-controls="desk-results"
          className="h-14 w-full border border-[#9AA5B5] bg-white pl-12 pr-4 text-base text-[#18202E] placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD8]"
        />
      </div>
      <div id="desk-results" aria-live="polite">
        {query && hits.length > 0 && (
          <ul className="mt-2 border border-[#D9DEE6] bg-white">
            {hits.map((h) => (
              <li key={h.href} className="border-b border-[#D9DEE6] last:border-b-0">
                <Link
                  href={h.href}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#F2F4F7] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1D5BD8]"
                >
                  <span className="font-semibold">{h.label}</span>
                  <span className="shrink-0 bg-[#F2F4F7] px-2 py-0.5 text-xs font-semibold text-slate-700">{h.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {query && hits.length === 0 && (
          <p className="mt-2 text-sm text-slate-700">No match. Try a service such as &ldquo;fitness&rdquo;, a state name, or the first four characters of a plate such as RJ14.</p>
        )}
      </div>
    </div>
  );
}
