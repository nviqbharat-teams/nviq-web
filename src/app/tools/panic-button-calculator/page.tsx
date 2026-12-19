import { Metadata } from "next";
import Link from "next/link";
import ToolPage, { toolStates } from "@/components/tools/tool-page";
import { PanicButtonCalculator } from "@/components/tools/panic-button-calculator";
import { BASE_URL } from "@/components/landing/landing-shared";
import { BUTTON_SOURCES, PANIC_BUTTON_FAQS, SEAT_BANDS } from "@/data/panic-buttons";
import { enAlternates } from "@/lib/hreflang";

const path = "/tools/panic-button-calculator";
const title = "How Many Panic Buttons? Check by Seating Capacity";
const description =
  "Enter your vehicle's seating capacity to see how many AIS 140 panic buttons it needs: taxi, tempo traveller, school bus, bus or truck. With state sources.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["how many panic buttons in bus", "panic button as per seating capacity", "panic button for taxi", "ais 140 panic button quantity", "school bus panic button rules"],
  alternates: enAlternates(path, true),
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const linkCls = "font-semibold text-blue-700 underline underline-offset-2";

export default function Page() {
  return (
    <ToolPage
      path={path}
      name="Panic button calculator"
      h1="How many panic buttons does my vehicle need?"
      intro="Enter the seating capacity printed on your RC. You get the number of buttons and where each one goes."
      faqs={PANIC_BUTTON_FAQS}
      twin={{ href: "/hi/tools/panic-button-calculator", label: "हिंदी में देखें" }}
    >
      <PanicButtonCalculator states={toolStates()} defaultState="rajasthan" />
      <section className="mt-12" aria-labelledby="table-title">
        <h2 id="table-title" className="text-2xl font-black">Panic buttons by seating capacity</h2>
        <p className="mt-3 text-gray-700">
          Odisha and Kerala publish this same table. Most other states publish no seat table that we could find, so use it as a guide there and confirm with your RTO.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300">
                {["Seats", "Driver", "Passengers", "Total", "Where the passenger buttons go"].map((h) => <th key={h} scope="col" className="py-2 pr-4 font-bold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {SEAT_BANDS.map((b) => (
                <tr key={b.label} className="border-b border-gray-200 align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">{b.label}</th>
                  <td className="py-3 pr-4">1</td>
                  <td className="py-3 pr-4">{b.passenger}</td>
                  <td className="py-3 pr-4 font-bold">{b.passenger + 1}</td>
                  <td className="py-3">{b.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="mt-10 text-2xl font-black">States that count rows or length instead</h2>
        <p className="mt-3 text-gray-700">
          West Bengal and Meghalaya ask for at least one button on each passenger row of a car, and about every 2 metres on both sides of a bus. They also ask for a button for each row reserved for women.
        </p>
        <p className="mt-3 text-gray-700">
          Every passenger should be able to reach a button, and each one must work when pressed. Read{" "}
          <Link href="/guides/vltd-panic-buttons" className={linkCls}>how the button is tested</Link>{" "}before your fitness date.
        </p>
        <h3 className="mt-8 font-bold">Sources, read on 17 December 2026</h3>
        <ul className="mt-2 space-y-1.5 text-sm">
          {Object.values(BUTTON_SOURCES).map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.name}</a></li>
          ))}
        </ul>
      </section>
    </ToolPage>
  );
}
