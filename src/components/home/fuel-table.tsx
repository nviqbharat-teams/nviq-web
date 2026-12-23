"use client";

// Searchable, scrollable list of every city for /fuel-prices. All rows are rendered; the
// search box and state filter only hide rows.
import { useMemo, useState } from "react";
import type { FuelRow } from "@/lib/fuel-prices";

const money = (n: number) => `₹${n.toFixed(2)}`;

function Change({ v }: { v?: number }) {
  if (!v) return null;
  return <span className={`ml-1.5 text-xs font-semibold ${v > 0 ? "text-rose-600" : "text-emerald-700"}`}>{v > 0 ? "▲" : "▼"} {Math.abs(v).toFixed(2)}</span>;
}

export default function FuelTable({ rows }: { rows: FuelRow[] }) {
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const states = useMemo(() => [...new Set(rows.map((r) => r.state).filter((s): s is string => !!s))].sort(), [rows]);
  const needle = q.trim().toLowerCase();
  const shown = rows.filter((r) => (!state || r.state === state) && (!needle || r.city.toLowerCase().includes(needle) || (r.state ?? "").toLowerCase().includes(needle)));
  const field = "h-12 w-full border border-[#C9D0DB] bg-white px-4 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD8]";

  return (
    <div className="mt-8">
      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your city or state" aria-label="Search city or state" className={field} />
        <select value={state} onChange={(e) => setState(e.target.value)} aria-label="Filter by state" className={field}>
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <p className="mt-3 text-sm text-slate-600" aria-live="polite">Showing {shown.length} of {rows.length} cities</p>
      <div className="mt-3 max-h-[70vh] overflow-y-auto border border-[#C9D0DB]" tabIndex={0} role="region" aria-label="Petrol and diesel price by city">
        <table className="w-full border-collapse text-left text-[15px]">
          <thead className="sticky top-0 z-10 bg-[#18202E] text-xs uppercase tracking-wider text-[#FFC83D]">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">City</th>
              <th scope="col" className="hidden px-4 py-3 font-bold sm:table-cell">State</th>
              <th scope="col" className="px-4 py-3 text-right font-bold">Petrol</th>
              <th scope="col" className="px-4 py-3 text-right font-bold">Diesel</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={`${r.state}|${r.city}`} className="border-t border-[#E3E7ED] hover:bg-[#F2F4F7]">
                <th scope="row" className="px-4 py-2.5 font-semibold">
                  {r.city}
                  <span className="block text-xs font-normal text-slate-500 sm:hidden">{r.state}</span>
                </th>
                <td className="hidden px-4 py-2.5 text-slate-600 sm:table-cell">{r.state}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums">{money(r.petrol)}<Change v={r.petrolChange} /></td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums">{money(r.diesel)}<Change v={r.dieselChange} /></td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-600">No city matches that search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
