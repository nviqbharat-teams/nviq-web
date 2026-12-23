// Home section: a running bar of today's petrol and diesel price for every city, from the
// NViQ backend (see src/lib/fuel-prices.ts). Revalidated hourly, so the page stays static.
// If the API is down the section is left out; nothing on this page depends on it.
import Link from "next/link";
import SectionHead from "@/components/home/section-head";
import FuelTicker from "@/components/home/fuel-ticker";
import { fmtFuelDate, loadFuelPrices, pickFeatured } from "@/lib/fuel-prices";

export default async function FuelPrices() {
  const data = await loadFuelPrices();
  if (!data) return null;
  const when = fmtFuelDate(data.date);
  const featured = pickFeatured(data.rows);
  if (!featured.length) return null;
  return (
    <section id="fuel-prices" className="scroll-mt-20 bg-[#18202E] py-16 text-white sm:py-24" aria-labelledby="fuel-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          id="fuel-title"
          dark
          eyebrow="Fuel prices"
          title="Petrol and diesel price in your city today"
          sub={`Major cities, price per litre in ₹${when ? `, as listed on ${when}` : ""}.`}
        />
        <FuelTicker rows={featured} />
        <p className="mt-5">
          <Link href="/fuel-prices" className="font-semibold text-[#FFC83D] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFC83D]">
            See all {data.rows.length} cities
          </Link>
        </p>
      </div>
    </section>
  );
}
