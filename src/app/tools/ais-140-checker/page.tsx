import { Metadata } from "next";
import ToolPage, { toolStates } from "@/components/tools/tool-page";
import { VltdChecker } from "@/components/tools/vltd-tools";
import { BASE_URL } from "@/components/landing/landing-shared";
import { VEHICLES } from "@/data/vltd-matrix";

const path = "/tools/ais-140-checker";
const title = "Does My Vehicle Need AIS 140 VLTD? Free Checker";
const description =
  "Free AIS 140 VLTD checker: pick your vehicle type, state and permit to see if a VLTD with a panic button is mandatory for fitness, permit and registration. Taxi, bus, school bus, truck, tanker, tipper.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["is vltd mandatory", "ais 140 mandatory for which vehicles", "vltd required for taxi", "gps mandatory for school bus", "rule 125h"],
  alternates: { canonical: `${BASE_URL}${path}` },
  openGraph: { title, description, url: `${BASE_URL}${path}`, siteName: "NViQ", locale: "en_IN", type: "website" },
};

const faqs = [
  {
    q: "Which vehicles need AIS 140 VLTD?",
    a: "Under CMVR Rule 125H, public service vehicles (buses, school buses, taxis, cabs, tourist vehicles) and national-permit goods vehicles need an AIS 140 VLTD with an emergency panic button. Some states also require it for mining, sand and hazardous goods vehicles.",
  },
  {
    q: "Which vehicles are exempt from VLTD?",
    a: "Two-wheelers, three-wheelers (autos), e-rickshaws and vehicles that do not need a permit (such as private white-plate cars) are exempt from the AIS 140 VLTD rule.",
  },
  {
    q: "What happens if my vehicle has no VLTD?",
    a: "For vehicles that need it, Vahan will not let fitness, permit or registration work go ahead until an AIS 140 VLTD is fitted and active. Running without it can also lead to challans.",
  },
];

// Built from the same vehicle list the VLTD pages use, so the reasons here match those pages.
const notes = [
  {
    h2: "How the answer is worked out",
    paras: [
      "The checker starts from the vehicle type, because Rule 125H of the Central Motor Vehicles Rules applies to public service vehicles and to goods vehicles on a national permit. It then looks at your state and permit, because some states add their own rules, such as the mines department for mineral trucks.",
      "A \u201cyes\u201d means the vehicle must have an AIS 140 device with an emergency button, active on Vahan. A \u201cdepends\u201d means the answer turns on your state, your permit or what you carry, and the result tells you which.",
    ],
  },
  {
    h2: "Vehicle by vehicle",
    table: {
      head: ["Vehicle", "Why or why not"],
      rows: VEHICLES.map((v) => [v.name, v.why]),
    },
  },
  {
    h2: "If the answer is yes",
    steps: [
      { title: "Fit an AIS 140 device", text: "With the emergency button, and for buses and taxis the number of buttons their seats need." },
      { title: "Get it active on Vahan", text: "A device that is only fitted does not count. Fitness, permit and registration read the Vahan record." },
      { title: "Keep the plan running", text: "The e-SIM must stay valid, since fitness checks that it lasts until the next test." },
    ],
  },
];

export default function Page() {
  return (
    <ToolPage
      path={path}
      name="AIS 140 Checker"
      h1="Does my vehicle need AIS 140 VLTD?"
      intro="Pick your vehicle, state and permit. You get a clear answer with the reason, based on CMVR Rule 125H and state mining rules."
      faqs={faqs}
      notes={notes}
    >
      <VltdChecker states={toolStates()} defaultState="rajasthan" />
    </ToolPage>
  );
}
