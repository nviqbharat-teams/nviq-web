// How many panic buttons a vehicle needs, by vehicle type, seating capacity, and state.
// Every seating side / window bay on both left and right sides of the aisle gets its own
// button, plus a separate dedicated button for the driver.
import { VEHICLE_TYPES } from "@/data/vltd-rules";

/** Vehicles the calculator covers: those Rule 125H can apply to, except ambulances. */
export const BUTTON_VEHICLES = VEHICLE_TYPES.filter((v) => v.group === "passenger" || v.group === "goods");

export const SEAT_BANDS = [
  { label: "Up to 7 seats", max: 7, passenger: 2, where: "1 on the front passenger side and 1 in the rear passenger row (2nd/3rd row)" },
  { label: "8 to 13 seats", max: 13, passenger: 6, where: "3 on the left window side and 3 on the right window side (1 per seating bay/row)" },
  { label: "14 to 23 seats", max: 23, passenger: 8, where: "4 on the left window side and 4 on the right window side (1 per seating bay/row)" },
  { label: "24 to 35 seats", max: 35, passenger: 10, where: "5 on the left window side and 5 on the right window side across the aisle" },
  { label: "36+ seats", max: Infinity, passenger: 12, where: "6 on the left window side and 6 on the right window side (1 per window bay on both sides)" },
] as const;

export const MAX_SEATS = 100;

export const BUTTON_SOURCES = {
  odisha: { name: "State Transport Authority, Odisha: SOP for VLT devices", url: "https://vltd.odishatransport.gov.in/SOP_VLTD_REGISTRATION.pdf" },
  kerala: { name: "Kerala Motor Vehicles Department: vehicle tracking guidelines, 1 October 2018", url: "http://surakshamitr.org/files/Guidelines_VTMS.pdf" },
  westBengal: { name: "West Bengal Transport Department: SOP for VLTD fitment and tagging", url: "https://transport.wb.gov.in/wp-content/uploads/2022/12/VLTD_AIS_140_Standard_Operating_Procedure_VLTD.pdf" },
  meghalaya: { name: "The Shillong Times: Meghalaya SOP for vehicle tracking, 14 October 2025", url: "https://theshillongtimes.com/2025/10/14/govt-notifies-vehicle-tracking-system/" },
  karnataka: { name: "Deccan Herald: panic buttons in Karnataka, 8 August 2026", url: "https://www.deccanherald.com/india/karnataka/mangaluru/panic-buttons-not-serving-their-purpose-4104095" },
} as const;

const ROW_RULE = "requires a button for each passenger row/window side on both left and right walls, plus a separate button for the driver.";

/** What we found for a state. */
const STATE_NOTES: Record<string, { text: string; source: { name: string; url: string } }> = {
  odisha: { text: "Odisha's SOP sets a statutory minimum (up to 6 passenger + 1 driver), while full window-side coverage places 1 button per seating bay on both sides.", source: BUTTON_SOURCES.odisha },
  kerala: { text: "Kerala's 2018 MVD guidelines set a seat-band minimum; placing a button on every window/seating side ensures every passenger can reach one without crossing the aisle.", source: BUTTON_SOURCES.kerala },
  "west-bengal": { text: `West Bengal ${ROW_RULE}`, source: BUTTON_SOURCES.westBengal },
  meghalaya: { text: `Meghalaya ${ROW_RULE}`, source: BUTTON_SOURCES.meghalaya },
  karnataka: { text: "Karnataka taxis carry at least 3 buttons (1 driver + 2 passenger), and buses require buttons along both window sides. Confirm exact count with your RTO.", source: BUTTON_SOURCES.karnataka },
};

export interface ButtonResult {
  driver: 1;
  passenger: number;
  leftSide: number;
  rightSide: number;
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
      leftSide: 0,
      rightSide: 0,
      total: 1,
      note: "A goods vehicle that needs a VLTD carries one button, for the driver, within reach of the driver's seat. This wording is from West Bengal's procedure.",
      source: BUTTON_SOURCES.westBengal,
    };
  }
  if (!Number.isInteger(seats) || seats < 2 || seats > MAX_SEATS) return null;

  let passenger: number;
  let where: string;

  if (seats <= 5) {
    passenger = 2;
    where = SEAT_BANDS[0].where;
  } else if (seats <= 7) {
    passenger = 3;
    where = "1 on the front passenger side, 1 at the 2nd row, and 1 at the 3rd row";
  } else if (seats <= 13) {
    passenger = 6;
    where = SEAT_BANDS[1].where;
  } else if (seats <= 23) {
    passenger = 8;
    where = SEAT_BANDS[2].where;
  } else if (seats <= 35) {
    passenger = 10;
    where = SEAT_BANDS[3].where;
  } else {
    passenger = seats >= 46 ? 14 : 12;
    where = `${passenger / 2} on the left window side and ${passenger / 2} on the right window side (1 per window bay on both sides)`;
  }

  const leftSide = Math.ceil(passenger / 2);
  const rightSide = Math.floor(passenger / 2);
  const own = STATE_NOTES[stateSlug];

  return {
    driver: 1,
    passenger,
    leftSide,
    rightSide,
    total: passenger + 1,
    where,
    note: own?.text ?? `Each seating side / window bay gets its own button on both left and right sides of the aisle, plus 1 separate driver button. Confirm final count with your ${stateName} RTO.`,
    source: own?.source ?? BUTTON_SOURCES.odisha,
  };
}

export const PANIC_BUTTON_FAQS = [
  { q: "How many panic buttons does a 5-seater or 7-seater taxi need?", a: "At least 3 for a 5-seater (1 separate driver button + 1 front passenger + 1 rear row) and 4 for a 3-row 7-seater (1 driver + 1 per passenger row)." },
  { q: "How many panic buttons does a tempo traveller or minibus need?", a: "Each seating row/window on both left and right sides of the aisle gets its own button: typically 7 total for 8–13 seats (1 driver + 3 left + 3 right) and 9 total for 14–23 seats (1 driver + 4 left + 4 right)." },
  { q: "How many panic buttons does a bus need?", a: "1 separate driver button plus 1 button per window/seating bay on both left and right sides (typically 11 total for 24–35 seats, 13 for 36–45 seats, and 15 for 46+ seats)." },
  { q: "Do seats reserved for women need their own button?", a: "Yes. Placing a button at every window/seating side ensures reserved rows on either side of the aisle have direct reach." },
  { q: "How many panic buttons does a truck need?", a: "One, for the driver, when the truck needs a VLTD." },
  { q: "Is the number of panic buttons the same in every state?", a: "State SOPs set different minimums (some by seats, some by rows or every 2 metres on both sides). The inspecting officer decides, so confirm with your RTO." },
];
