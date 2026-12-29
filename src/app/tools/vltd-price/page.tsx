import { Metadata } from "next";
import ToolPage from "@/components/tools/tool-page";
import QuickLeadForm from "@/components/quick-lead-form";
import { publicPrice } from "@/lib/pricing";
import { HOME_COPY } from "@/components/home/home-copy";
import { BASE_URL } from "@/components/landing/landing-shared";

const path = "/tools/vltd-price";
const price = publicPrice();
const title = "AIS 140 VLTD Price: What It Covers and How to Get a Quote";
const description = `${price ? `${price} per vehicle for the first year. ` : ""}What an AIS 140 VLTD price covers: device, panic button, fitting, 1-year SIM and Vahan activation. Get a quote for your vehicle count.`;

export const metadata: Metadata = {
  title,
  description,
  keywords: ["vltd price", "ais 140 gps price", "vltd device price", "panic button gps price", "vltd price for fleet"],
  alternates: { canonical: `${BASE_URL}${path}` },
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const faqs = [
  {
    q: "What is included in the VLTD price?",
    a: "The AIS 140 device, panic button, installation, 1-year SIM and data, and tagging and activation on Vahan. Buses and taxis need more than one button, so tell us the seating capacity and the quote will state how many are included.",
  },
  {
    q: "What changes the price?",
    a: "How many vehicles you fit and where they are. Share both and we send a written quote.",
  },
];

// The plan wording is the home page's own, so the two pages never describe the plan differently.
const notes = [
  {
    h2: HOME_COPY.en.plan.title.replace(/\.$/, ""),
    paras: [HOME_COPY.en.plan.sub],
    list: HOME_COPY.en.plan.pillars.map((p) => `${p.title}: ${p.text}`),
  },
  {
    h2: "What to tell us for an exact quote",
    list: [
      "How many vehicles you want to fit",
      "The type of each vehicle: bus, taxi, truck, tipper or school vehicle",
      "The seating capacity of buses and taxis, because the number of panic buttons follows the seats",
      "The state and town where the vehicles are kept, so the fitting can be planned at your place",
    ],
  },
  {
    h2: "After the first year",
    paras: [HOME_COPY.en.plan.renew],
  },
];

export default function Page() {
  return (
    <ToolPage
      path={path}
      name="VLTD Price"
      h1="AIS 140 VLTD price for your fleet"
      intro={`${price ? `${price} per vehicle for the first year, GST included. ` : ""}Tell us how many vehicles you have and we send a written quote.`}
      faqs={faqs}
      notes={notes}
    >
      <QuickLeadForm topic="AIS 140 VLTD price" source="tool_vltd_price" />
    </ToolPage>
  );
}
