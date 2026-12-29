// The extra blocks of the shared RTO service template (src/components/landing/rto-service-view.tsx):
// forms, fee and time factors, common rejection reasons, related services and sources.
// Rules for this file:
//  - No rupee amounts and no day counts unless the law gives them: fees differ by state and vehicle, so a page
//    says what moves the fee and the time, and that the desk confirms the exact total before any work starts.
//  - Every legal point was read in the linked source on 29 December 2026. Where sources disagreed or the
//    rule varies by state, the text says so and the item is in TODO(owner) below.
//  - Rejection reasons are the checks the RTO makes, taken from the forms and rules, not statistics.
//
// TODO(owner): (1) fee amounts are not shown anywhere; add real ones only from the state schedule.
//   (2) How long each work really takes is not stated: give typical times only from your own files.
//   (3) Confirm the challan rule: sources differ on whether unpaid challans block services by central
//   rule or only by state order (see the "challan" entry).
import { CMVR_TEXT, NP_PORTAL, VAHAN_HELP, mvAct } from "@/data/guides-rto";

export type Source = { name: string; url: string };
export type RtoExtras = {
  /** Official forms this work uses: shown as a table with the purpose. */
  forms?: { form: string; purpose: string }[];
  /** What moves the fee and the time. Never amounts. */
  factors: string[];
  /** Why the RTO sends a file back. */
  rejections: string[];
  /** Slugs of related services. */
  related: string[];
  /** Sources shown when the service has no long details section. */
  sources: Source[];
};

const FORM26 = { name: "Form 26, application for a duplicate certificate of registration (Chhattisgarh Transport copy)", url: "https://cgtransport.gov.in/OLD/Forms/Form26.pdf" };
const FORM34 = { name: "Form 34, entry of a hire-purchase, lease or hypothecation agreement (Puducherry Transport copy)", url: "https://transport.py.gov.in/sites/default/files/form_34.pdf" };
const AITP_2023 = { name: "All India Tourist Vehicles (Permit) Rules, 2023, in force 1 May 2023 (Telangana High Court copy)", url: "https://thc.nic.in/Central%20Governmental%20Rules/All%20India%20Tourist%20Vehicles%20(Permit)%20Rules,%202023.pdf" };
const ECHALLAN = { name: "e-Challan portal: check and pay a challan", url: "https://echallan.parivahan.gov.in/index/accused-challan" };
const HSRP_ORDER = { name: "MoRTH: Central Motor Vehicles Rules provisions on high security registration plates", url: "https://morth.gov.in/sites/default/files/circulars_document/CMVR%20rules%201989%20for%20HSRP.pdf" };
const PARIVAHAN = { name: "Parivahan Sewa: vehicle related services, including tax payment", url: "https://parivahan.gov.in/" };
const MV_CH5 = { name: "Motor Vehicles Act, 1988, Chapter V: control of transport vehicles (MoRTH copy)", url: "https://morth.gov.in/sites/default/files/MV-Act-1988-Chapter-5.pdf" };

const STANDARD_FEE_NOTE = "The fee is set by the central rules and your state's schedule. Our desk tells you the exact total before any work starts.";

export const RTO_EXTRAS: Record<string, RtoExtras> = {
  "fitness-certificate": {
    factors: [
      STANDARD_FEE_NOTE,
      "A vehicle up to 8 years old gets a 2-year certificate on renewal, an older one gets 1 year, so the renewal period changes with age",
      "A re-test after a failure needs a new fee",
      "Time depends on the slot at the RTO or testing station, and on whether the VLTD, its e-SIM and the papers are ready on the test day",
    ],
    rejections: [
      "The VLTD is not active on Vahan, or the emergency button does not work",
      "The e-SIM ends before the next fitness date",
      "Insurance, PUC or road tax has expired",
      "Pending challans on the vehicle",
      "Speed governor, reflective tape, number plate or seat belts fail their own checks",
      "At an automated testing station, the device's location does not match the test site",
    ],
    related: ["hsrp", "challan", "road-tax", "national-permit"],
    sources: [],
  },
  "national-permit": {
    factors: [
      "The permit and the authorisation fee are paid on the national permit portal. The amounts are in the central rules and your state's notification; we confirm the total before filing.",
      "Time depends on how clean the vehicle's record is: fitness, tax, insurance and the VLTD all show on Vahan",
      "Renewal near the expiry date leaves no room for fixing a document that fails",
    ],
    rejections: [
      "No active AIS 140 VLTD with emergency button on Vahan",
      "Fitness certificate expired",
      "Road tax unpaid or showing wrongly on Vahan",
      "Insurance expired or in a different name from the RC",
      "Pending challans",
      "Vehicle class or weight on Vahan does not match the application",
    ],
    related: ["fitness-certificate", "goods-permit", "road-tax", "challan"],
    sources: [NP_PORTAL, mvAct(88, "validity of permits outside the region where granted"), MV_CH5],
  },
  "tourist-permit": {
    factors: [
      "Under the 2023 rules the fee depends on the passenger capacity of the vehicle, not counting the driver. It is paid on the portal and the permit then runs across India. We confirm the amount for your vehicle before filing.",
      "Time depends on whether fitness, insurance, tax and the VLTD are all in order on Vahan when you apply",
    ],
    rejections: [
      "No active AIS 140 VLTD with emergency button on Vahan",
      "Fitness, insurance or road tax expired",
      "Seating capacity on Vahan does not match the application",
      "Vehicle registered in a class that does not allow tourist use",
      "Driver's licence has no valid badge for passenger vehicles",
      "Pending challans",
    ],
    related: ["taxi-permit", "bus-permit", "fitness-certificate", "road-tax"],
    sources: [AITP_2023, mvAct(88, "validity of permits outside the region where granted"), MV_CH5],
  },
  "taxi-permit": {
    factors: [
      "Permit fee and road tax for taxis are set by the state where the vehicle runs, so the total differs from state to state. We confirm it before filing.",
      "Time depends on the state's permit process and on how clean the vehicle's record is on Vahan",
    ],
    rejections: [
      "No active AIS 140 VLTD with emergency button on Vahan",
      "Vehicle is still registered as a private vehicle (no commercial registration or yellow plate)",
      "Fitness, insurance or road tax expired",
      "Driver's licence has no valid badge for passenger vehicles",
      "Pending challans",
    ],
    related: ["tourist-permit", "fitness-certificate", "road-tax", "hsrp"],
    sources: [mvAct(74, "grant of contract carriage permit"), mvAct(66, "necessity for permits"), MV_CH5],
  },
  "bus-permit": {
    factors: [
      "Permit fee and road tax for buses are set by the state, and the type of permit (stage or contract carriage) changes what is asked. We confirm the total before filing.",
      "For a fleet, time depends on how many buses have a record that is already clean on Vahan",
    ],
    rejections: [
      "No active AIS 140 VLTD with emergency button on Vahan for one or more buses in the fleet",
      "Fitness, insurance or road tax expired",
      "Route or contract details missing or not matching the permit type",
      "Seating capacity on Vahan does not match the application",
      "Pending challans",
    ],
    related: ["tourist-permit", "fitness-certificate", "road-tax", "hsrp"],
    sources: [mvAct(72, "grant of stage carriage permit"), mvAct(74, "grant of contract carriage permit"), MV_CH5],
  },
  "goods-permit": {
    factors: [
      "Permit fee and road tax for goods vehicles are set by the state and depend on the vehicle's class and weight. We confirm the total before filing.",
      "Time depends on the state's process and on whether fitness, tax and insurance are in order on Vahan",
    ],
    rejections: [
      "Fitness certificate expired",
      "Road tax unpaid",
      "Insurance or PUC expired",
      "Vehicle class or weight on Vahan does not match the application",
      "A VLTD is missing where the state or the load type requires one",
      "Pending challans",
    ],
    related: ["national-permit", "fitness-certificate", "road-tax", "challan"],
    sources: [mvAct(66, "necessity for permits"), MV_CH5],
  },
  "commercial-vehicle-registration": {
    forms: [
      { form: "Form 20", purpose: "Application for registration of a new motor vehicle" },
      { form: "Form 21", purpose: "Sale certificate, issued by the dealer" },
      { form: "Form 22", purpose: "Certificate of compliance, issued by the manufacturer" },
    ],
    factors: [
      "Registration fee, road tax and the number plate charge are set by the state and depend on the vehicle class. We confirm the total before filing.",
      "Time depends on the dealer's papers being complete, and on the VLTD being fitted and shown on Vahan first for buses, taxis and national-permit trucks",
    ],
    rejections: [
      "VLTD not fitted or not shown on Vahan, for vehicles that need one",
      "Chassis or engine details in the invoice, Form 21 and Form 22 do not match",
      "Address proof or ID does not match the name on the invoice",
      "Insurance missing or not covering the registration date",
      "Road tax for the first period not paid",
    ],
    related: ["road-tax", "hsrp", "fitness-certificate", "hypothecation-addition"],
    sources: [CMVR_TEXT, VAHAN_HELP],
  },
  "rc-transfer": {
    forms: [
      { form: "Form 29", purpose: "Notice of transfer of ownership, given by the seller" },
      { form: "Form 30", purpose: "Intimation and application for transfer, made by the buyer" },
    ],
    factors: [
      "Transfer fee and any tax adjustment are set by the state. We confirm the total before filing.",
      "Time depends on whether the loan entry is cleared, challans are paid and both parties' signatures match their IDs",
      "Moving between states adds the NOC and a new registration mark, which takes longer",
    ],
    rejections: [
      "The loan entry is still on the RC and the lender has not signed Form 35",
      "Pending challans, especially ones with a court",
      "Seller's or buyer's signature does not match the ID",
      "Insurance still in the seller's name",
      "Chassis number on the papers does not match the RC",
    ],
    related: ["hypothecation-removal", "challan", "noc-other-state", "rc-address-change"],
    sources: [],
  },
  "noc-other-state": {
    forms: [
      { form: "Form 28", purpose: "Application for a no objection certificate to move the vehicle to another state" },
      { form: "Form 27", purpose: "Application for a new registration mark in the new state" },
    ],
    factors: [
      "NOC and new-registration fees, and any road tax adjustment, are set by the two states. We confirm the total before filing.",
      "The law gives the RTO 30 days to grant or refuse the NOC; real time depends on the police check and on dues being cleared",
    ],
    rejections: [
      "Road tax or other dues unpaid in the old state",
      "Pending challans",
      "A loan entry on the RC with no consent from the lender",
      "A theft check from the police is still open",
      "VLTD maker not accepted by the new state, or the device not mapped to the new registration",
    ],
    related: ["rc-transfer", "road-tax", "challan", "rc-address-change"],
    sources: [],
  },
  "hypothecation-removal": {
    forms: [{ form: "Form 35", purpose: "Application to end a hire-purchase, lease or hypothecation entry, signed by the owner and the lender" }],
    factors: [
      "The RTO fee is set by the state. We confirm the total before filing.",
      "Time depends mostly on the lender: getting the NOC and the lender's signature on Form 35",
    ],
    rejections: [
      "The lender's name on the NOC differs from the RC, for example after a bank merger",
      "Chassis or registration number on the NOC does not match the RC",
      "Form 35 not signed by the lender, only a letter",
      "NOC older than the RTO accepts",
      "Pending challans that block the change",
    ],
    related: ["rc-transfer", "hypothecation-addition", "challan", "duplicate-rc"],
    sources: [],
  },
  "duplicate-rc": {
    forms: [{ form: "Form 26", purpose: "Application for a duplicate certificate of registration (Rule 53 of the Central Motor Vehicles Rules, 1989)" }],
    factors: [
      "The fee is set by the central rules and your state. We confirm the exact total before filing.",
      "Time depends on the police report, the lender's signature if the vehicle is on loan, and whether tax and challans are clear",
    ],
    rejections: [
      "A lost or stolen RC with no police report",
      "A vehicle on loan with no signature of the lender on Form 26",
      "Name, chassis or engine details on the form differ from Vahan",
      "Unpaid tax or pending challans block the service",
      "Applying at an RTO that is not the one that holds the registration",
    ],
    related: ["rc-address-change", "hypothecation-removal", "rc-transfer", "challan"],
    sources: [CMVR_TEXT, FORM26],
  },
  "rc-address-change": {
    forms: [{ form: "Form 33", purpose: "Intimation of change of address, to be given within 30 days (Section 49 of the Motor Vehicles Act)" }],
    factors: [
      "The fee is set by the central rules and your state. We confirm the exact total before filing.",
      "Time depends on the address proof matching, and on whether a loan entry or a challan needs clearing first",
    ],
    rejections: [
      "The proof of the new address is not in the owner's name or is not accepted",
      "The address on the ID differs from the address written on Form 33",
      "A loan entry on the RC with no consent from the lender",
      "Pending challans",
      "A move to another state filed as an address change instead of an NOC and new registration",
    ],
    related: ["noc-other-state", "duplicate-rc", "rc-transfer", "hypothecation-addition"],
    sources: [mvAct(49, "change of residence or place of business"), CMVR_TEXT],
  },
  "hypothecation-addition": {
    forms: [
      { form: "Form 34", purpose: "Application to enter a hire-purchase, lease or hypothecation agreement in the RC (Section 51 of the Motor Vehicles Act)" },
      { form: "Form 35", purpose: "Needed first if an older lender's entry is still on the RC" },
    ],
    factors: [
      "The RTO fee is set by the state. We confirm the total before filing.",
      "Time depends on the lender's papers being complete and on any old entry being removed first",
    ],
    rejections: [
      "An earlier lender's entry is still on the RC",
      "The lender's name is spelled differently in the papers and in the form",
      "Chassis or registration number differs between the loan papers and the RC",
      "Form 34 not signed by the registered owner",
      "Pending challans",
    ],
    related: ["hypothecation-removal", "rc-transfer", "duplicate-rc", "challan"],
    sources: [mvAct(51, "special provisions for hire-purchase, lease and hypothecation"), FORM34, CMVR_TEXT],
  },
  "road-tax": {
    factors: [
      "Each state has its own tax law and rate table. The amount usually depends on the vehicle class and its seats or weight, and many states add a penalty for late payment.",
      "Tax is paid for a period; the length of the period depends on the state and the vehicle type",
      "A refund after a change of state or a sale follows the rules of the state that collected the tax, and takes its own time",
    ],
    rejections: [
      "Vehicle class, seating or weight on Vahan is wrong, so the tax is worked out on the wrong figure",
      "The permit period does not match the tax period",
      "Pending dues or challans block the payment or the refund",
      "A refund claim without the NOC or the new registration papers",
      "Tax paid on a site that is not the state's official portal, so it never reaches Vahan",
    ],
    related: ["fitness-certificate", "goods-permit", "noc-other-state", "challan"],
    sources: [PARIVAHAN, VAHAN_HELP],
  },
  "hsrp": {
    factors: [
      "The price of the plate and the fitment charge are set by the state for each vehicle class. We confirm the total before booking.",
      "Time depends on the state's booking system and the fitment centre's slots",
      "Deadlines for older vehicles and any fines are set by each state, so the date that matters is the one your state has published",
    ],
    rejections: [
      "Chassis or engine digits typed wrongly when booking, so the order does not match Vahan",
      "The vehicle class chosen is wrong, so the wrong plate is made",
      "The mobile number linked to the vehicle is not the owner's, so the OTP does not arrive",
      "Payment made on a site that is not the state's official booking system",
      "A damaged or lost plate replaced without the police report some states ask for",
    ],
    related: ["fitness-certificate", "commercial-vehicle-registration", "duplicate-rc", "rc-transfer"],
    sources: [HSRP_ORDER, CMVR_TEXT],
  },
  "challan": {
    factors: [
      "The challan amount is what the enforcing authority or the court has set. NViQ does not change it; our fee, if any, is told upfront.",
      "A challan still with the enforcing authority can be paid online. One with a court takes as long as that court takes.",
      "Time after payment depends on how fast the record updates on Vahan",
    ],
    rejections: [
      "Trying to pay a court challan on the e-challan portal, which does not take it",
      "Challans on the vehicle from another state are missed because only one state was checked",
      "The payment is made but the record is not updated before the blocked work is filed again",
      "A challan raised on the vehicle after a sale but before the transfer is recorded sits with the old owner",
      "The OTP goes to an old mobile number linked to the vehicle",
    ],
    related: ["rc-transfer", "fitness-certificate", "hypothecation-removal", "noc-other-state"],
    sources: [ECHALLAN],
  },
};
