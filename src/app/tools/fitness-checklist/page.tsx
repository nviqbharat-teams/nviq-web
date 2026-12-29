import { Metadata } from "next";
import ToolPage, { toolStates } from "@/components/tools/tool-page";
import { FitnessChecklistTool } from "@/components/tools/vltd-tools";
import { BASE_URL } from "@/components/landing/landing-shared";
import { SERVICE_DETAILS } from "@/data/rto-service-details";

const path = "/tools/fitness-checklist";
const title = "Vehicle Fitness Certificate Document Checklist (Free Tool)";
const description =
  "Free fitness certificate checklist for trucks, buses, school buses, taxis and tankers: RC, insurance, PUC, tax, permit, AIS 140 VLTD, speed governor, reflective tape. Tick what you have, share on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["fitness certificate documents", "commercial vehicle fitness checklist", "fitness renewal documents", "school bus fitness documents"],
  alternates: { canonical: `${BASE_URL}${path}` },
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const faqs = [
  {
    q: "What documents are needed for fitness renewal?",
    a: "Usually RC, valid insurance, PUC, road tax paid, permit (for permit vehicles), and for buses, taxis and national-permit goods vehicles an AIS 140 VLTD fitment certificate. Speed limiter and reflective tape certificates are also checked for transport vehicles.",
  },
  {
    q: "Why does fitness get rejected on Vahan?",
    a: "The most common reasons are pending tax or challans, expired insurance or PUC, and a missing or inactive VLTD for vehicles that need one.",
  },
];

// The validity table, the VLTD checks and the e-SIM point are the same, source-checked text as on the
// fitness certificate service page, so the two never disagree.
const notes = [
  {
    h2: "How to use the checklist",
    steps: [
      { title: "Choose the vehicle and the state", text: "The list changes with the vehicle type and with what the state asks for." },
      { title: "Tick what you already have", text: "Whatever is left unticked is what you still need to arrange." },
      { title: "Share it or send it to us", text: "Share the list with your driver or office, or let us check the vehicle on Vahan and sort out what is pending." },
    ],
  },
  ...(SERVICE_DETAILS["fitness-certificate"]?.sections ?? []).slice(0, 3),
];

export default function Page() {
  return (
    <ToolPage
      path={path}
      name="Fitness Checklist"
      h1="Fitness certificate checklist for your vehicle"
      intro="Choose your vehicle and state to get the full list of documents and fittings checked at fitness. Tick what you have, then share the list or let us sort out what is pending."
      faqs={faqs}
      notes={notes}
    >
      <FitnessChecklistTool states={toolStates()} defaultState="rajasthan" />
    </ToolPage>
  );
}
