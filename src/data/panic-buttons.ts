// How many panic buttons a vehicle needs, by seats. Read from the state documents on
// 17 December 2026. Only Kerala and Odisha publish a seat table (the same one); West Bengal
// and Meghalaya go by seat row and bus length. Add a state only with its own document.
import { VEHICLE_TYPES } from "@/data/vltd-rules";

/** Vehicles the calculator covers: those Rule 125H can apply to, except ambulances. */
export const BUTTON_VEHICLES = VEHICLE_TYPES.filter((v) => v.group === "passenger" || v.group === "goods");

export const SEAT_BANDS = [
  { label: "Up to 7 seats", max: 7, passenger: 1, where: "Behind the second-row seat" },
  { label: "8 to 13 seats", max: 13, passenger: 2, where: "One on each side" },
  { label: "14 to 23 seats", max: 23, passenger: 3, where: "Right side at the second row, right side at the second-last row, left side at the middle row" },
  { label: "24 seats or more", max: Infinity, passenger: 4, where: "On the window pillars, spread over both sides" },
] as const;

export const MAX_SEATS = 100;

export const BUTTON_SOURCES = {
  odisha: { name: "State Transport Authority, Odisha: SOP for VLT devices", url: "https://vltd.odishatransport.gov.in/SOP_VLTD_REGISTRATION.pdf" },
  kerala: { name: "Kerala Motor Vehicles Department: vehicle tracking guidelines, 1 October 2018", url: "http://surakshamitr.org/files/Guidelines_VTMS.pdf" },
  westBengal: { name: "West Bengal Transport Department: SOP for VLTD fitment and tagging", url: "https://transport.wb.gov.in/wp-content/uploads/2022/12/VLTD_AIS_140_Standard_Operating_Procedure_VLTD.pdf" },
  meghalaya: { name: "The Shillong Times: Meghalaya SOP for vehicle tracking, 14 October 2025", url: "https://theshillongtimes.com/2025/10/14/govt-notifies-vehicle-tracking-system/" },
  karnataka: { name: "Deccan Herald: panic buttons in Karnataka, 8 August 2026", url: "https://www.deccanherald.com/india/karnataka/mangaluru/panic-buttons-not-serving-their-purpose-4104095" },
} as const;

const ROW_RULE = "goes by seat row, not seat count: a car needs at least one button on each passenger row, and a bus needs them about every 2 metres on both sides. A long bus can need more than this number.";

/** What we found for a state. No entry means we found no seat rule there. */
const STATE_NOTES: Record<string, { text: string; source: { name: string; url: string } }> = {
  odisha: { text: "This is Odisha's own minimum. Its rules allow up to 6 passenger buttons plus 1 for the driver, depending on seats.", source: BUTTON_SOURCES.odisha },
  kerala: { text: "This is the Kerala Motor Vehicles Department's 2018 table, written for school and college buses.", source: BUTTON_SOURCES.kerala },
  "west-bengal": { text: `West Bengal ${ROW_RULE}`, source: BUTTON_SOURCES.westBengal },
  meghalaya: { text: `Meghalaya ${ROW_RULE}`, source: BUTTON_SOURCES.meghalaya },
  karnataka: { text: "A 2026 news report says five-seater taxis in Karnataka carry 3 buttons, which is more than this table. Ask your RTO before fitting.", source: BUTTON_SOURCES.karnataka },
};

export interface ButtonResult {
  driver: 1;
  passenger: number;
  total: number;
  where?: string;
  note: string;
  source: { name: string; url: string };
}

export function panicButtonsFor(vehicleId: string, seats: number, stateSlug: string, stateName: string): ButtonResult | null {
  const v = BUTTON_VEHICLES.find((x) => x.id === vehicleId);
  if (!v) return null;
  if (v.group === "goods") {
    return {
      driver: 1,
      passenger: 0,
      total: 1,
      note: "A goods vehicle that needs a VLTD carries one button, for the driver, within reach of the driver's seat. This wording is from West Bengal's procedure.",
      source: BUTTON_SOURCES.westBengal,
    };
  }
  if (!Number.isInteger(seats) || seats < 2 || seats > MAX_SEATS) return null;
  const band = SEAT_BANDS.find((b) => seats <= b.max)!;
  const own = STATE_NOTES[stateSlug];
  return {
    driver: 1,
    passenger: band.passenger,
    total: band.passenger + 1,
    where: band.where,
    note: own?.text ?? `We found no seat table published by ${stateName}. This number uses the table Odisha and Kerala publish, so confirm it with your RTO before fitting.`,
    source: own?.source ?? BUTTON_SOURCES.odisha,
  };
}

export const PANIC_BUTTON_FAQS = [
  { q: "How many panic buttons does a 5-seater or 7-seater taxi need?", a: "At least 2 under the Odisha and Kerala table: 1 for the driver and 1 for passengers. West Bengal and Meghalaya ask for at least one on every passenger row plus the driver's." },
  { q: "How many panic buttons does a tempo traveller or minibus need?", a: "With 8 to 13 seats, at least 3: 1 for the driver and 2 for passengers. With 14 to 23 seats, at least 4: 1 for the driver and 3 for passengers." },
  { q: "How many panic buttons does a bus need?", a: "With 24 seats or more, at least 5: 1 for the driver and 4 for passengers. Odisha allows up to 6 passenger buttons, and states that measure by length ask for one about every 2 metres on both sides." },
  { q: "Do seats reserved for women need their own button?", a: "Yes, in the states whose rules we read. West Bengal asks for one button for each row reserved for women. One button can serve two rows, one behind the other, if every passenger in them can reach it." },
  { q: "How many panic buttons does a truck need?", a: "One, for the driver, when the truck needs a VLTD." },
  { q: "Is the number of panic buttons the same in every state?", a: "No. Some states count seats, others count rows or bus length, and many publish nothing we could find. The inspecting officer decides, so confirm with your RTO." },
];
