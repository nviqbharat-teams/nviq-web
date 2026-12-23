import type { Metadata } from "next";
import Link from "next/link";
import FuelTable from "@/components/home/fuel-table";
import { fmtFuelDate, loadFuelPrices } from "@/lib/fuel-prices";

// A visitor service, kept out of search and out of the sitemaps: 500+ rows of a daily data
// feed are not first-hand content (see src/lib/seo-scope.ts after the Dec 2026 manual action).
export const metadata: Metadata = {
  title: "Petrol and Diesel Price in Every City Today",
  description: "Today's petrol and diesel price per litre for every Indian city, with a search box and state filter.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.naviqbharat.com/fuel-prices" },
};

export default async function FuelPricesPage() {
  const data = await loadFuelPrices();
  const when = data ? fmtFuelDate(data.date) : "";
  return (
    <main className="bg-white text-[#18202E]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-sm">
          <Link href="/" className="font-semibold text-[#1D5BD8] underline underline-offset-4">Home</Link> / Fuel prices
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">Petrol and diesel price in every city today</h1>
        {data ? (
          <>
            <p className="mt-4 text-slate-600">
              {data.rows.length} cities, price per litre in ₹{when ? `, as listed on ${when}` : ""}. ▲ means the price went up today, ▼ down.
            </p>
            <FuelTable rows={data.rows} />
          </>
        ) : (
          <p className="mt-6 text-slate-600">Fuel prices are not available right now. Please check again in a few minutes.</p>
        )}
      </div>
    </main>
  );
}
