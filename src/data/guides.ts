// VLTD help guides: /guides/[slug] (English) and /hi/guides/[slug] (Hindi twins).
//
// Why these exist: for problem searches ("VLTD not showing in Vahan", "how to get the
// VLTD certificate", "VLTD kya hai", "VLTD renewal") Google and AI assistants currently
// answer with state SOP PDFs and audit reports. Nobody has a clear answer page. People
// searching these are usually stuck at fitness today: the best VLTD leads there are.
//
// Content rules:
// - Facts come from CMVR Rule 125H (as encoded in src/data/vltd-rules.ts), state SOPs
//   (the West Bengal SOP is the most detailed public one) and MoRTH / ARAI / ICAT.
//   Where states differ, say so. Never invent a deadline, penalty or price.
// - Answer first: the first paragraph must answer the search on its own (Google
//   snippets and AI assistants quote it).
// - Our own price comes only from src/lib/pricing.ts.

import { SEARCH_GUIDES_EN, SEARCH_GUIDES_HI } from "@/data/guides-search";
import { LOCAL_GUIDES_EN } from "@/data/guides-local";
import { COMPLIANCE_GUIDES_EN } from "@/data/guides-compliance";
import { CHALLAN_GUIDES_EN, CHALLAN_GUIDES_HI } from "@/data/guides-challan";
import { FITNESS_2026, SC_2026, RTO_GUIDES_EN, RTO_GUIDES_HI, VAHAN_HELP } from "@/data/guides-rto";

/**
 * The person who writes and checks the guides. While null, the company is the author.
 * TODO(owner): a real name and job, e.g. { name: "…", role: "VLTD fitment lead" }.
 */
export const GUIDE_AUTHOR: { name: string; role: string } | null = null as { name: string; role: string } | null;

export type GuideSection = {
  h2: string;
  paras?: string[];
  list?: string[];
  steps?: { title: string; text: string }[];
  /** The steps are a set of separate items, not a sequence: no numbers (guide-article.tsx only). */
  unordered?: boolean;
  /** Each row has as many cells as `head`; the first cell names the row. */
  table?: { head: string[]; rows: string[][] };
  /** Real screenshots or photos only, in /public/guides/, with customer details hidden. */
  images?: { src: string; alt: string; width: number; height: number }[];
};

export type Guide = {
  slug: string;
  lang: "en" | "hi";
  /** Visible H1 */
  title: string;
  /** <title> for search results (≤ 60 chars before " | NViQ") */
  searchTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  /** Direct answer shown at the top; quoted by snippets and AI assistants. */
  answer: string;
  /** Short bullets in the hero */
  points: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Lead form topic, e.g. "VLTD Vahan problem" */
  leadTopic: string;
  related: string[];
  /** Last fact check (ISO date) */
  reviewed: string;
  /** Extra sources for this guide, listed before the shared GUIDE_SOURCES. */
  sources?: { name: string; url: string }[];
  /** For a guide that is not about the VLTD: replaces the VLTD closing text, tool links and shared GUIDE_SOURCES, and moves the form to the end. */
  topic?: { about: string[]; link: { href: string; label: string }; ctaTitle: string; ctaSub: string };
};

export const GUIDE_SOURCES = [
  { name: "MoRTH: approved VLTD manufacturers (ARAI and ICAT lists)", url: "https://morth.gov.in/en/node/235" },
  { name: "ARAI: list of AIS 140 approved devices", url: "https://www.araiindia.com/wp-content/uploads/2026/07/List-AIS-140-as-on-16.07.2026_Updated.pdf" },
  { name: "ICAT: approved AIS 140 vehicle tracking systems", url: "https://icat.in/wp-content/uploads/2025/12/List-of-approved-supplier-of-AIS-140-2.pdf" },
  { name: "SOP: VLT registration and activation in Vahan", url: "https://www.acma.in/uploads/docmanager/SOP-VLT%20Registration%20and%20Activation%20in%20Vahan.pdf" },
  { name: "West Bengal Transport: VLTD (AIS 140) standard operating procedure", url: "https://transport.wb.gov.in/wp-content/uploads/2022/12/VLTD_AIS_140_Standard_Operating_Procedure_VLTD.pdf" },
  { name: "Central Motor Vehicles Rules, 1989 (Rule 125H)", url: "https://cgtransport.gov.in/Notification/CMVR_1989.pdf" },
];

const REVIEWED = "2026-11-30";

// Panic button prices and fines, read on 17 December 2026. The Act's fines can rise yearly and states set their own spot amounts.
const KA_PRICE = { name: "The News Minute: Karnataka's set prices for the VLTD, panic button and yearly fee", url: "https://www.thenewsminute.com/karnataka/costly-but-useless-panic-buttons-on-bengaluru-cabs-and-buses-offer-little-safety" };
const CG_PRICE = { name: "Chhattisgarh Transport: maximum prices of empanelled VLTDs", url: "https://cgtransport.gov.in/Notification/PriceListofEmpaneledVLTDeviceManufacturersInTransportDepartment.pdf" };
const RJ_VLTS = { name: "Rajasthan VLT & EAS portal: contact details", url: "https://vlts.rajasthan.gov.in/" };
const OD_VLTD = { name: "Odisha VLTD portal: support number", url: "https://vltd.odishatransport.gov.in/" };
const MV_ACT_2019 = { name: "Gazette of India: Motor Vehicles (Amendment) Act, 2019 (sections 177 and 190)", url: "https://egazette.gov.in/WriteReadData/2019/210413.pdf" };

const EN: Guide[] = [
  {
    slug: "vltd-not-showing-in-vahan",
    lang: "en",
    title: "VLTD details not found or not showing in Vahan: causes and fixes",
    searchTitle: "VLTD Details Not Found in Vahan? Causes and Fixes",
    metaDescription:
      "\"VLTD details not found against this vehicle\", \"not installed\" or \"not active\"? What each message usually means, the 7 common causes and who fixes each one.",
    keywords: ["VLTD not showing in Vahan", "VLTD details not updated in Vahan", "fitness pending VLTD", "VLTD activation pending", "AIS 140 not showing Vahan", "RTO fitness appointment blocked due to VLTD", "VLTD data not reflecting on Vahan 4.0", "cannot issue NP authorization as VLTD device not installed on this vehicle", "AITP authorization VLTD device not installed", "VLTD device validity date is missing"],
    eyebrow: "Fitness stuck? Start here",
    answer:
      "A VLTD shows in Vahan only after three things happen: the device is registered on Vahan by its manufacturer, it is tagged to your vehicle's registration or chassis number, and the state backend sends its activation to Vahan. If any of the three is missing, the RTO sees no VLTD and fitness cannot go ahead. Most cases are fixed by the dealer who fitted the device, or by refitting an approved device that is properly tagged.",
    points: ["Check the 7 causes below in order", "The dealer or maker fixes most of them", "Have your RC and device IMEI ready"],
    sections: [
      {
        h2: "What the message usually means",
        steps: [
          { title: "\"VLTD details not found against this vehicle\"", text: "Vahan has no device linked to your vehicle. It was never tagged, or it was tagged to a wrong number. Go to causes 1 and 2." },
          { title: "\"VLTD device not installed on this vehicle\"", text: "This is usually the same problem, even when you can see the device in the vehicle. Vahan knows only what the dealer has entered. Ask the dealer for the IMEI they tagged." },
          { title: "\"VLTD device not active on this vehicle\"", text: "A device is linked, but Vahan has no activation for it, or it has stopped sending data. Go to causes 3 to 6." },
          { title: "\"Transaction not allowed as this vehicle does not have a VLT device installed/activated as per CMVR 125H\"", text: "Vahan is holding your fitness, permit or other work because it sees no activated device for a vehicle it expects to have one. Find out first whether a device is tagged at all (causes 1 and 2) or tagged but not activated (causes 3 to 6)." },
          { title: "\"VLT device validity has expired\"", text: "A device is linked, but the validity recorded for it has passed. This usually means the yearly plan was not renewed, or was renewed and not updated. Go to cause 5 and ask the maker or dealer for the new validity date." },
          { title: "\"Cannot issue NP authorization as VLTD device not installed on this vehicle\"", text: "NP means national permit. Vahan is stopping the yearly authorisation because it sees no VLTD linked to the truck. Paying the fee again will not clear it. Get the device tagged and activated first, then apply again." },
          { title: "\"AITP authorization: VLTD device not installed on this vehicle\"", text: "The same block, on an All India Tourist Permit for a taxi or bus. Since 1 April 2026 a VLTD and emergency button are a condition of this permit. Fix the device record first, then go back to the permit." },
          { title: "\"VLTD device validity date is missing\"", text: "We found no official note on this message. Going by its words, a device is linked but its validity date is blank. Ask the maker or dealer who tagged it to enter the plan's end date, then check again." },
        ],
      },
      {
        h2: "How a VLTD reaches Vahan",
        paras: [
          "Knowing the chain makes the problem easy to find. Each step is done by a different party, and the RTO only sees the end result.",
        ],
        steps: [
          { title: "Manufacturer registers the device", text: "The device maker uploads make, model, unique ID, IMEI and SIM (ICCID) details to Vahan. Only registered devices can be tagged to a vehicle." },
          { title: "Dealer fits and tags it", text: "The authorised dealer fits the device and panic button, then links the device IMEI to your registration or chassis number in Vahan and the state backend. Your mobile number is verified by OTP." },
          { title: "State backend activates it", text: "The state monitoring centre checks that the device is sending AIS 140 data and that the panic button works, then sends the activation to Vahan." },
          { title: "Inspection (in some states)", text: "In states such as West Bengal, a motor vehicle inspector checks the fitment in a mobile app and approves it." },
          { title: "Certificate and fitness", text: "Once activation reaches Vahan, the manufacturer or dealer can download the VLTD fitment certificate and the RTO can continue fitness, permit or registration." },
        ],
      },
      {
        h2: "The 7 common causes, and what fixes each",
        steps: [
          { title: "1. Device never tagged to your vehicle", text: "The device is fitted but the dealer did not link its IMEI to your vehicle in Vahan. Fix: the dealer completes the tagging. Ask them for the IMEI and the tagging screenshot." },
          { title: "2. Tagged to the wrong number", text: "A typo in the registration or chassis number sends the record to another vehicle. Fix: the dealer or manufacturer corrects the tagging. Compare the chassis number on your RC with the one they used." },
          { title: "3. Activation stuck at the state backend", text: "The device is tagged but the state backend has not sent the activation to Vahan, often because the device is not sending data. Fix: the dealer checks the device status on the state backend and re-triggers activation." },
          { title: "4. Device offline", text: "No power, a loose connection, no network or a damaged antenna means no data, so no activation. Fix: a technician checks wiring, power and GPS/GSM signal." },
          { title: "5. SIM or yearly subscription expired", text: "Devices need an active data plan. The West Bengal SOP asks owners to renew the subscription every year before the fitness test. Fix: renew through the device's manufacturer or dealer and get a renewal certificate." },
          { title: "6. Panic button not working", text: "The state checks the emergency button before activation. A faulty or disconnected button blocks it. Fix: repair or replace the button through the dealer." },
          { title: "7. Device model not approved in your state", text: "Some states keep their own list of empanelled manufacturers. A device sold online may be AIS 140 marked but not usable for your state. Fix: replace it with an approved model that your state backend accepts." },
        ],
      },
      {
        h2: "What to keep ready before you call anyone",
        list: [
          "RC (registration certificate): registration and chassis number",
          "Device IMEI (printed on the device; the SOP requires it to be visible)",
          "Name and number of the dealer who fitted it, and the fitment date",
          "The mobile number used for OTP at fitment",
          "A screenshot of what the RTO or Vahan shows",
        ],
      },
      {
        h2: "Dealer not answering? You still have options",
        paras: [
          "The device belongs to you, but the tagging and activation can only be done by an authorised dealer of that device's manufacturer. If the original dealer is unreachable, contact the manufacturer directly or have an approved device fitted by another authorised dealer.",
          "NViQ fits AIS 140 devices at your location and tags them on Vahan. Send your vehicle number on WhatsApp and we check what is missing first.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the RTO say VLTD is not available for my vehicle?", a: "Vahan has no activated VLTD tagged to your registration or chassis number. Either the device was never tagged, was tagged to a wrong number, or its activation has not reached Vahan from the state backend." },
      { q: "Why can't I get national permit authorisation because of the VLTD?", a: "Vahan sees no VLTD linked to your truck, even if one is fitted. The dealer or maker has to tag its IMEI to your vehicle and the state has to activate it. After that, apply for the authorisation again." },
      { q: "How long does it take for a VLTD to show in Vahan?", a: "When the device is working and tagged correctly, activation usually reaches Vahan within hours. Delays of days usually mean the device is not sending data or the tagging has an error." },
      { q: "Can I fix the Vahan VLTD problem myself?", a: "No. Tagging and activation are done only by the manufacturer or its authorised dealer. You can speed it up by giving them your RC details, the device IMEI and your OTP mobile number." },
      { q: "My VLTD worked last year. Why is fitness blocked now?", a: "The yearly subscription or SIM plan has most likely expired, or the device has stopped sending data. Renew through the manufacturer or dealer and get a renewal certificate before the fitness test." },
      { q: "Do I need a new device if my dealer has closed?", a: "Not always. Another authorised dealer of the same manufacturer may be able to service it. If the manufacturer is not active in your state, fitting a new approved device is often faster." },
    ],
    leadTopic: "VLTD not showing in Vahan (fitness stuck)",
    related: ["vltd-status-check", "vltd-vahan-tagging", "vltd-device-offline", "vltd-certificate", "vltd-renewal", "vltd-replacement"],
    reviewed: "2026-12-17",
  },
  {
    slug: "vltd-certificate",
    lang: "en",
    title: "How to get the VLTD fitment certificate (Vahan), step by step",
    searchTitle: "VLTD Certificate Download: Who Can Do It, by State",
    metaDescription:
      "VLTD fitment certificate download: in Odisha the owner can do it on the state portal, UP has a search for mineral vehicles, elsewhere the dealer downloads it from Vahan. What to ask for and what to check.",
    keywords: ["VLTD certificate", "VLTD certificate download", "VLTD fitment certificate Vahan", "AIS 140 certificate", "VLTD certificate for fitness", "VLTD fitment certificate download", "Vahan GPS certificate download", "VLTD certificate PDF download by chassis number", "GPS fitment certificate format", "AIS 140 GPS certificate verification", "VLTD installation certificate for RTO permit", "GPS tracker with RTO certificate near me", "how to download old VLTD installation certificate"],
    eyebrow: "VLTD certificate",
    answer:
      "The VLTD fitment certificate is the PDF that proves an approved tracking device is fitted and active on your vehicle. In most states you cannot download it yourself: the device's maker or authorised dealer downloads it from Vahan once the device is activated, and sends it to you. Two exceptions we found: Odisha's rules let the owner download it from the state VLTD portal, and Uttar Pradesh has an online certificate search for mineral vehicles.",
    points: ["Issued only after activation", "Downloaded by the manufacturer or dealer", "Needed for fitness, permit and new registration"],
    sections: [
      {
        h2: "VLTD certificate download, state by state",
        steps: [
          { title: "Odisha", text: "After the motor vehicle inspector approves the fitment, the owner may download the certificate from the state portal, vltd.odishatransport.gov.in. This is the last of 11 steps in the state's procedure for owners." },
          { title: "Uttar Pradesh: gravel, moram and sand vehicles", text: "The mines department's page, Vehicle Status & VLTD Certificate, has a certificate search. It asks for the vehicle number, full engine number, full chassis number and device IMEI." },
          { title: "Rajasthan, Haryana, Delhi, Bihar, Assam and other states", text: "We found no public download page for owners. Ask the maker or dealer for the PDF from Vahan. The steps are below." },
        ],
      },
      {
        h2: "Can you download it by vehicle number alone?",
        paras: ["We found no official page that gives the certificate for a vehicle number alone. Even the Uttar Pradesh search asks for the engine number, chassis number and IMEI as well. Be careful with websites and callers that promise a certificate from just a number: the certificate exists only if a device is fitted, tagged and activated."],
      },
      {
        h2: "Steps to get the certificate",
        steps: [
          { title: "Choose an approved device", text: "Pick an AIS 140 device whose model is approved (ARAI / ICAT) and accepted by your state." },
          { title: "Give documents to the dealer", text: "RC, owner KYC and a mobile number for OTP." },
          { title: "Fitment and tagging", text: "The dealer fits the device and panic button, then tags the device IMEI to your registration or chassis number." },
          { title: "Activation", text: "The state backend confirms the device is sending data and the panic button works, then sends the activation to Vahan." },
          { title: "Inspection, where required", text: "Some states need a motor vehicle inspector to approve the fitment in an app first." },
          { title: "Certificate download", text: "The manufacturer or dealer downloads the VLTD fitment certificate from Vahan and shares it with you." },
        ],
      },
      {
        h2: "How to get your copy of the certificate",
        steps: [
          { title: "Find the dealer or maker", text: "The name is on your bill and on the device label. Any authorised dealer of the same maker can help if yours has closed." },
          { title: "Send the registration number and IMEI", text: "Use the last five characters of the chassis number too if they ask for it." },
          { title: "Ask for the PDF from Vahan", text: "A photo of a printed form is not the same thing. The PDF carries the vehicle number and the device details." },
          { title: "Compare it with the device and RC", text: "Registration number, chassis number and IMEI must all match. Get a mistake corrected before the fitness date." },
        ],
      },
      {
        h2: "Activation, installation or integration certificate?",
        paras: ["People use several names: fitment, installation, activation or integration certificate. The one the RTO work depends on is the fitment certificate from Vahan, issued after activation. If someone asks for an \"integration certificate\", ask which office wants it: a mines department may mean proof that the device is linked to its own portal, which is a separate step."],
      },
      {
        h2: "Lost an old certificate?",
        paras: ["Ask the same maker or dealer to download it again: the record stays linked to your vehicle. If the device was replaced since then, you need the certificate of the new device, not the old one."],
      },
      {
        h2: "Documents you need",
        list: ["RC (registration certificate)", "Owner ID / KYC", "Mobile number of the owner or permit holder (for OTP)", "Permit details, for permit vehicles"],
      },
      {
        h2: "When the certificate is needed",
        list: [
          "Fitness certificate (CF) for buses, taxis, school buses and national-permit goods vehicles",
          "New permit or permit renewal",
          "Registration of a new public service vehicle",
          "Rawanna for a mineral vehicle in Rajasthan (a tracking device is required)",
        ],
      },
      {
        h2: "If the certificate is delayed",
        paras: [
          "A delay almost always means activation has not reached Vahan. See the 7 causes in our guide on VLTD not showing in Vahan. NViQ fits approved devices at your location and tags them on Vahan.",
        ],
      },
    ],
    faqs: [
      { q: "What is a VLTD fitment certificate?", a: "A document from Vahan showing that an approved AIS 140 tracking device is fitted and active on one specific vehicle. It carries the vehicle number and the device details, and the RTO work depends on it." },
      { q: "How do I download a VLTD certificate by vehicle number?", a: "We found no official page that works with a vehicle number alone. Send the vehicle number and the device IMEI to the maker or dealer, who downloads the PDF from Vahan. Odisha owners can use the state VLTD portal." },
      { q: "Can the owner download the VLTD certificate from Vahan?", a: "In most states the certificate on Vahan is downloaded by the manufacturer or its authorised dealer. Some states, such as Odisha, also let the owner download a fitment certificate from the state backend portal." },
      { q: "Is the VLTD certificate the same as the device's ARAI certificate?", a: "No. The ARAI / ICAT certificate approves the device model. The VLTD fitment certificate proves that an approved device is fitted, tagged and active on your specific vehicle." },
      { q: "Is the VLTD certificate valid forever?", a: "The fitment stays valid while the device works and its subscription is active. Many states expect the subscription to be renewed every year before the fitness test." },
      { q: "How fast can I get the VLTD certificate?", a: "When the device is approved and working, it is ready once the state backend activates the device. The time differs by state, so ask the dealer before you book fitness." },
    ],
    leadTopic: "VLTD fitment certificate",
    related: ["vltd-status-check", "vltd-not-showing-in-vahan", "which-vehicles-need-vltd", "vltd-renewal"],
    reviewed: "2026-12-17",
    sources: [
      { name: "Odisha Transport: steps for vehicle owners, VLTD fitment to certificate", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "UP mines department: Vehicle Status & VLTD Certificate", url: "https://vtsdgm.up.in/en/check-vehicle-status" },
    ],
  },
  {
    slug: "what-is-vltd",
    lang: "en",
    title: "What is VLTD? The AIS 140 tracker explained for vehicle owners",
    searchTitle: "What Is VLTD? AIS 140 Tracker & Panic Button Explained",
    metaDescription:
      "VLTD (Vehicle Location Tracking Device) is a GPS tracker with an emergency panic button, built to the AIS 140 standard and required by CMVR Rule 125H on public service and national-permit vehicles. What it does and who needs it.",
    keywords: ["what is VLTD", "VLTD full form", "VLTD meaning", "AIS 140 meaning", "VLTD device"],
    eyebrow: "VLTD basics",
    answer:
      "VLTD stands for Vehicle Location Tracking Device. It is a GPS tracker with an emergency (panic) button, built to the AIS 140 standard, that sends the vehicle's live location to the state's monitoring centre. Under CMVR Rule 125H, public service vehicles (buses, taxis, school buses) and national-permit goods vehicles must have one, and the RTO checks it on Vahan before fitness, permit and registration.",
    points: ["Full form: Vehicle Location Tracking Device", "Standard: AIS 140", "Rule: CMVR 125H"],
    sections: [
      {
        h2: "What a VLTD does",
        list: [
          "Sends the vehicle's live location to the state monitoring centre and, with an app, to the owner",
          "Sends an alert with the location when someone presses the emergency (panic) button",
          "Keeps running for a few hours on its own battery if the vehicle battery is cut off",
          "Stores its position when there is no network and sends it later",
          "Works on a built-in SIM with a data plan, so it needs an active subscription",
        ],
      },
      {
        h2: "How it works, from the vehicle to the RTO",
        steps: [
          { title: "In the vehicle", text: "The device finds its position by satellite. It is wired to the battery and ignition, and the panic button is wired to the device." },
          { title: "To the state", text: "It sends the position over the mobile network to the state's monitoring centre. This is why a device that works in your app can still be missing at the RTO: the two are separate connections." },
          { title: "To Vahan", text: "When the centre has checked the data, the SIM and the panic button, it marks the device as active on Vahan, the national vehicle database." },
          { title: "At the RTO", text: "The office opens your vehicle on Vahan for fitness, permit or registration work and sees whether an active device is linked to it." },
        ],
      },
      {
        h2: "VLTD, VLT, VLTS, AIS 140, GPS: what is the difference?",
        table: {
          head: ["Word", "What it means"],
          rows: [
            ["VLTD or VLT device", "The tracking device fitted in the vehicle"],
            ["AIS 140", "The technical standard the device is tested against"],
            ["Rule 125H", "The rule that makes certain vehicles carry one"],
            ["VLTS", "The state's tracking system or portal, for example VLTS Rajasthan"],
            ["RFC", "Retro fitment centre: a workshop that fits devices in vehicles already on the road"],
            ["Fitment certificate", "The paper from Vahan that proves the device is active on your vehicle"],
            ["GPS tracker", "Any device that shows location. Only an approved and activated VLTD counts for the RTO"],
          ],
        },
      },
      {
        h2: "VLTD vs a normal GPS tracker",
        paras: [
          "Any GPS tracker shows location. A VLTD is a GPS tracker whose model has been tested and approved to AIS 140 by an agency such as ARAI or ICAT, has a panic button, and is registered on Vahan. Only a VLTD counts for fitness and permits.",
        ],
      },
      {
        h2: "What to look for on the device",
        list: [
          "A label with the maker's name, the model and a 15-digit IMEI",
          "An approval certificate number for that exact model",
          "Wiring that is fixed and covered, with no loose plug",
          "A panic button that can be reached without climbing over a seat",
          "A bill that shows the IMEI and the end date of the data plan",
        ],
      },
      {
        h2: "Who needs one",
        list: [
          "Buses (stage, contract, tourist), school and college buses",
          "Taxis and cabs (yellow plate), tourist taxis, tempo travellers",
          "National-permit trucks, tankers and trailers",
          "Mining dumpers and tippers in Rajasthan; in other states ask the mining office",
          "Not required: two-wheelers, three-wheelers, e-rickshaws and vehicles that need no permit",
        ],
      },
      {
        h2: "Not sure about your vehicle?",
        paras: ["Use our free AIS 140 checker: pick your vehicle, state and permit and get a clear answer with the reason."],
      },
    ],
    faqs: [
      { q: "What is the full form of VLTD?", a: "Vehicle Location Tracking Device. It is fitted together with an emergency (panic) button, so you may also see 'VLT device with emergency button'." },
      { q: "What is AIS 140?", a: "AIS 140 is the Automotive Industry Standard for intelligent transport systems in public transport vehicles. It sets how VLTD tracking devices and their emergency button must work." },
      { q: "What is the difference between VLTD and VLTS?", a: "The VLTD is the device in the vehicle. VLTS is the state's tracking system that receives its data, such as the VLTS portal in Rajasthan." },
      { q: "Is VLTD mandatory for private cars?", a: "No. Private (white plate) cars and vehicles that need no permit are exempt under Rule 125H." },
      { q: "How many panic buttons does a vehicle need?", a: "1 for a truck (driver), at least 3 for a 5-seater taxi (1 driver + 2 passenger), 4 for a 3-row 7-seater, 7 for an 8–13 seater tempo, 9 for a 14–23 seater minibus, and 11–15 for a 24+ seater bus when fitting 1 per window/seating side on both sides (Odisha/Kerala SOP minimums start at 2, 3, 4 and 5). Confirm with your RTO." },
    ],
    leadTopic: "AIS 140 VLTD (general enquiry)",
    related: ["ais-140-compliance", "which-vehicles-need-vltd", "check-approved-vltd", "vltd-price", "vltd-vs-gps-tracker", "vltd-fitment-centre-near-me"],
    reviewed: "2026-12-17",
  },
  {
    slug: "which-vehicles-need-vltd",
    lang: "en",
    title: "Which vehicles need VLTD? Rule 125H explained",
    searchTitle: "Which Vehicles Need VLTD? CMVR Rule 125H Explained",
    metaDescription:
      "CMVR Rule 125H: buses, school buses, taxis, cabs and national-permit goods vehicles need an AIS 140 VLTD with a panic button. Two-wheelers, three-wheelers, e-rickshaws and non-permit vehicles are exempt. Check your vehicle in 10 seconds.",
    keywords: ["VLTD mandatory vehicles", "rule 125H CMVR", "VLTD mandatory for goods vehicle", "is VLTD compulsory", "VLTD for truck", "VLTD device mandatory for which vehicles", "commercial vehicle GPS mandatory rules India", "commercial vehicle emergency button rules", "RTO passing ke liye kaun sa GPS chahiye"],
    eyebrow: "Is it mandatory for me?",
    answer:
      "Under CMVR Rule 125H, an AIS 140 VLTD with an emergency button is mandatory for public service vehicles (buses, school buses, taxis and cabs) and for national-permit goods vehicles. Two-wheelers, three-wheelers, e-rickshaws and vehicles that do not need a permit are exempt. Rajasthan also requires a tracking device on vehicles carrying minerals.",
    points: ["Buses, taxis, school buses: yes", "National-permit trucks: yes", "Two/three-wheelers, e-rickshaws: no"],
    sections: [
      {
        h2: "Vehicle by vehicle",
        table: {
          head: ["Vehicle", "VLTD", "What decides it"],
          rows: [
            ["School bus or van", "Required", "Public service vehicle"],
            ["Bus: stage, contract or tourist", "Required", "Public service vehicle"],
            ["Taxi, cab, tourist taxi, maxi cab", "Required", "Public service vehicle"],
            ["Truck, tanker or trailer with a national permit", "Required", "Checked on Vahan for the permit"],
            ["Goods vehicle above 3.5 tonnes carrying dangerous goods", "Required on newer vehicles", "Date of manufacture, see below"],
            ["Goods vehicle with a state permit", "Depends", "Your state's notification"],
            ["Mining dumper or tipper", "Depends", "The mines department. Required in Rajasthan and, for gravel, moram and sand, in Uttar Pradesh"],
            ["Ambulance", "Depends", "Your state's notification"],
            ["Private car, two-wheeler, three-wheeler, e-rickshaw", "Not required", "Exempt"],
          ],
        },
      },
      {
        h2: "Does the registration date matter?",
        steps: [
          { title: "Registered from 1 January 2019", text: "A public service vehicle must have had the device from the start. If yours does not show one on Vahan, fix that before the next fitness or permit date." },
          { title: "Registered up to 31 December 2018", text: "The rule first left the timing to each state. On 13 May 2026 the Supreme Court told all states to get these vehicles retrofitted. Ask your RTO for the date that applies." },
        ],
      },
      {
        h2: "Trucks: the permit and the load decide",
        paras: [
          "A national permit brings the truck under the check. The road ministry told the Supreme Court that Vahan checks the device for national permits in most states from 1 April 2026, and in 10 more from 1 May 2026.",
          "The load can matter too. Under a 2022 central notification, vehicles above 3.5 tonnes (categories N2 and N3) that carry dangerous or hazardous goods must have an AIS 140 device if they were made from 1 September 2022 for new models, or from 1 January 2023 for existing models.",
          "A truck with only a state permit and an ordinary load depends on the state. Ask the RTO that issued the permit.",
        ],
      },
      {
        h2: "When the RTO checks it",
        paras: ["The RTO checks for an activated VLTD on Vahan during fitness certificate renewal, permit issue or renewal, and registration of a new public service vehicle. Without it these applications do not move forward."],
      },
      {
        h2: "Three cases that confuse owners",
        steps: [
          { title: "\"My car has a yellow plate but I use it for my own business\"", text: "The plate is not the test. If the vehicle is registered as a taxi and needs a permit, the rule applies to it." },
          { title: "\"The company fitted a GPS when I bought the bus\"", text: "It may be an AIS 140 device, but it must also be active on Vahan. Ask the vehicle dealer for the fitment certificate." },
          { title: "\"My truck is fitted, but I am changing to a national permit\"", text: "Check that the device shows as active on Vahan before you apply. An ordinary GPS tracker will not pass." },
        ],
      },
      {
        h2: "Check your exact vehicle",
        paras: ["Rules differ by state for some goods and special vehicles. Our free checker gives a yes / no / depends answer for your vehicle, state and permit type."],
      },
    ],
    faqs: [
      { q: "Is VLTD mandatory for a goods vehicle with a state permit?", a: "Rule 125H covers national-permit goods vehicles. For state-permit goods vehicles it depends on your state's notification, so check with your RTO or use our checker." },
      { q: "Is VLTD needed for an e-rickshaw or auto?", a: "No. Three-wheelers and e-rickshaws are exempt under Rule 125H." },
      { q: "Do new vehicles come with VLTD fitted?", a: "Many new public service vehicles come with a VLTD fitted by the vehicle maker. It still needs an active subscription and must show as activated on Vahan." },
    ],
    leadTopic: "Is VLTD mandatory for my vehicle",
    related: ["ais-140-compliance", "what-is-vltd", "vltd-vs-gps-tracker", "rajasthan-vltd-rules", "vltd-goods-and-small-vehicles", "vltd-pre-2019-retrofit", "school-bus-gps-rules-rajasthan"],
    reviewed: "2026-12-17",
    sources: [
      { name: "Supreme Court, S. Rajaseekaran v. Union of India, order of 13 May 2026 (Indian Kanoon)", url: "https://indiankanoon.org/doc/74316463/" },
      { name: "Tripura Transport: notification of 20 February 2025, which also lists the central notifications", url: "https://transport.tripura.gov.in/pdf/CMVR125H.pdf" },
    ],
  },
  {
    slug: "vltd-renewal",
    lang: "en",
    title: "VLTD recharge and renewal: how to do it, and what it should cost",
    searchTitle: "VLTD Recharge & Renewal Online: Plan and Charges",
    metaDescription:
      "How to recharge a VLTD SIM online in Rajasthan by vehicle number, how renewal works in other states, what the official price lists say about charges, and what to do if the maker has closed.",
    keywords: ["VLTD renewal", "VLTD subscription renewal", "AIS 140 renewal", "VLTD SIM recharge", "VLTD annual charges", "VLTD renewal charges online", "VLTD SIM recharge price", "VLTD annual maintenance charges", "VLTD recharge Rajasthan portal", "VLTD annual subscription renewal online"],
    eyebrow: "VLTD recharge",
    answer:
      "Your VLTD needs an active SIM and data subscription to send location to the state backend. If it lapses, the device stops reporting, Vahan can show it as inactive and fitness gets blocked. In Rajasthan, the state portal has an e-SIM recharge page that takes your vehicle number or the device IMEI. In other states, renew through the device's maker or its authorised dealer. Do it before your fitness date.",
    points: ["Renew before the fitness date", "Rajasthan: recharge page on the state portal", "Keep the renewal certificate"],
    sections: [
      {
        h2: "VLTD recharge online in Rajasthan",
        steps: [
          { title: "Open the recharge page", text: "Go to vlts.rajasthan.gov.in and choose SIM Recharge in the menu." },
          { title: "Enter the vehicle number or IMEI", text: "The page takes either one, plus a captcha. The IMEI is printed on the device." },
          { title: "Page does not find your device?", text: "Call the maker or the dealer who fitted it. They can see the plan and its expiry date." },
        ],
      },
      {
        h2: "Recharge rules in Rajasthan",
        paras: ["The state's July 2026 order says a maker may not charge more for the SIM plan than the telecom company does, and may not refuse a recharge or SIM portability. If you were overcharged, the order provides for a refund within 7 days. You can write to transport.vlts@rajasthan.gov.in."],
      },
      {
        h2: "What does a recharge cost?",
        paras: [
          "There is no single national rate. One official figure helps you compare: in Chhattisgarh's list of maximum prices, a device with a 2-year e-SIM costs ₹2,000 more than the same device with a 1-year e-SIM, GST included. Four makers are priced on that list.",
          "We found no official free recharge. If an app or caller offers one, do not share an OTP.",
        ],
      },
      {
        h2: "How renewal works in other states",
        steps: [
          { title: "Find your device's manufacturer", text: "It is on the device label and the fitment certificate. Outside a state portal such as Rajasthan's, renewal goes through that maker's network." },
          { title: "Pay the renewal", text: "The manufacturer or dealer renews the SIM / data plan and backend service for the next period." },
          { title: "Get the renewal certificate", text: "Ask for a certificate showing the new validity, and carry it to the fitness test." },
          { title: "Confirm the device is reporting", text: "Check the live location in your app, or ask the dealer to confirm the state backend shows it online." },
        ],
      },
      {
        h2: "How long must the plan run? The 2026 fitness rule",
        paras: [
          "Since the May 2026 change to the fitness test, the e-SIM must be valid until the date the next fitness test is due. A vehicle up to 8 years old gets a 2-year fitness certificate, so its plan must run for about 2 years from the test. An older vehicle gets 1 year.",
          "So a plan that is still active today can be too short for the test. Compare its end date with your next fitness date, not with today's date.",
        ],
      },
      {
        h2: "When to start",
        paras: ["Start two to three weeks before the fitness date. That leaves time for the payment, for the device to report again and for a repair if it does not."],
      },
      {
        h2: "Ask before you pay for a renewal",
        list: ["From which date to which date is the new plan valid?", "Does it cover the SIM, the data and the state backend, or only the SIM?", "Will I get a renewal certificate or a bill with the IMEI on it?", "If the device is dead, will you tell me before taking the money?"],
      },
      {
        h2: "If you miss the renewal",
        list: ["The device stops sending data", "Vahan or the state backend may show it inactive", "Fitness and permit work can be blocked until it is renewed and reporting again"],
      },
      {
        h2: "Manufacturer closed or not answering?",
        paras: ["If your device's manufacturer is no longer active in your state, fitting a new approved device is often quicker than chasing a renewal. NViQ fits approved devices and tags them on Vahan."],
      },
    ],
    faqs: [
      { q: "How do I recharge a VLTD online?", a: "In Rajasthan, use the SIM Recharge page on vlts.rajasthan.gov.in with your vehicle number or IMEI. Elsewhere, ask the device's maker or its dealer: many have their own app or payment link." },
      { q: "How often does a VLTD need renewal?", a: "Plans are sold for one or two years. At the fitness test the e-SIM must be valid until the next fitness date: about 2 years ahead for a vehicle up to 8 years old, 1 year for an older one." },
      { q: "Can I put my own SIM in the VLTD?", a: "No. The SIM is registered with the device on Vahan and the state backend. Recharge it through the state portal, the maker or its dealer. In Rajasthan the order also gives you SIM portability." },
      { q: "Is a new device needed every year?", a: "No. The device stays; only the subscription is renewed, as long as the device works and its manufacturer is still active in your state." },
    ],
    leadTopic: "VLTD renewal / subscription",
    related: ["vltd-status-check", "vltd-not-showing-in-vahan", "vltd-certificate", "vltd-replacement", "fitness-certificate-renewal-ats-2026"],
    reviewed: "2026-12-17",
    sources: [FITNESS_2026, { name: "Rajasthan VLT & EAS portal: e-SIM recharge by vehicle number or IMEI", url: "https://vlts.rajasthan.gov.in/recharge-request" }, { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" }, { name: "Chhattisgarh Transport: maximum prices of empanelled VLTDs", url: "https://cgtransport.gov.in/Notification/PriceListofEmpaneledVLTDeviceManufacturersInTransportDepartment.pdf" }],
  },
  {
    slug: "check-approved-vltd",
    lang: "en",
    title: "VLTD approved vendor list: where to find it, and how to check a device",
    searchTitle: "VLTD Approved Vendor List 2026: ARAI, ICAT, States",
    metaDescription:
      "Where to find the official VLTD approved vendor lists: ARAI and ICAT for all India, plus Rajasthan, Odisha, Chhattisgarh and Tripura. And a 3-step check before you pay.",
    keywords: ["AIS 140 approved list", "VLTD approved manufacturers", "ARAI approved VLTD", "ICAT approved AIS 140", "check VLTD approval", "government approved VLTD manufacturers list", "AIS 140 device approval list 2026", "Rajasthan RTO approved VLTD list", "ICAT ARAI approved VLTD device manufacturers", "best AIS 140 GPS brand"],
    eyebrow: "Before you buy",
    answer:
      "An approved VLTD has a model that appears on the ARAI or ICAT AIS 140 approved list (MoRTH links to both), is registered on Vahan by its manufacturer, and is accepted by your state's VLTD backend. 'AIS 140' printed on a box or an online listing is not proof. Ask the seller for the type approval certificate number and check it against the official list.",
    points: ["Check the model on the ARAI / ICAT list", "Confirm your state accepts the maker", "Ask for the approval number"],
    sections: [
      {
        h2: "3-step check",
        steps: [
          { title: "Get the exact model and approval number", text: "Ask the seller for the device make, model and its type approval certificate (TAC) number." },
          { title: "Match it on the official list", text: "Open the ARAI and ICAT AIS 140 lists linked from MoRTH and find the same make, model and certificate." },
          { title: "Confirm your state", text: "Ask the dealer to confirm the manufacturer is enabled on your state's VLTD backend. Some states keep their own empanelled list." },
        ],
      },
      {
        h2: "Official lists, state by state",
        steps: [
          { title: "All India", text: "The ARAI and ICAT lists name every approved model. Both are PDFs, linked under Sources below. A model on these lists still has to be accepted by your state." },
          { title: "Rajasthan", text: "Since July 2026 you may choose any maker on the central VLTD maker portal, but only a model onboarded on vlts.rajasthan.gov.in can be fitted. The portal showed 15 registered makers on 15 December 2026. Its home page gives the count, not the names, so ask the seller for proof." },
          { title: "Odisha", text: "vltd.odishatransport.gov.in has separate pages for makers and fitment centres. The state's rules tell owners to check the maker, the centre, the model and its MRP there before fitting." },
          { title: "Chhattisgarh", text: "The transport department publishes a PDF of empanelled makers with their models and maximum prices." },
          { title: "Tripura", text: "The transport department's PDF lists empanelled makers as on 22 August 2025, with separate lists for new vehicles and for retro-fitting." },
          { title: "Gujarat, Haryana and Uttar Pradesh", text: "We could not find an official state list online for these three when we checked on 15 December 2026. Ask your RTO which makers are active, and treat a PDF from a seller as a claim to check." },
        ],
      },
      {
        h2: "Warning signs",
        list: [
          "No approval number, or one you cannot find on the ARAI / ICAT list",
          "Seller cannot tag the device to your vehicle on Vahan",
          "No authorised dealer in your state for service and renewal",
          "Price far below others with 'free activation' promises",
        ],
      },
      {
        h2: "Approved devices, fitted and activated",
        paras: ["NViQ fits AIS 140 devices and is an approved vendor on the Rajasthan VLTS portal. Ask us for the type approval certificate of the model before you pay, as you should with any seller."],
      },
    ],
    faqs: [
      { q: "Where is the official AIS 140 approved list?", a: "MoRTH links to the ARAI and ICAT lists of approved AIS 140 VLTD tracking devices. Both agencies update them several times a year." },
      { q: "Is every AIS 140 device accepted in every state?", a: "Not always. Some states empanel specific manufacturers on their backend. Confirm with the dealer before fitment." },
      { q: "Can I buy a VLTD online and fit it myself?", a: "Fitting is possible, but tagging and activation on Vahan are done only by the manufacturer's authorised dealer. Without that the RTO will not accept it." },
    ],
    leadTopic: "Approved AIS 140 VLTD",
    related: ["what-is-vltd", "vltd-price", "vltd-certificate", "vltd-pre-2019-retrofit"],
    reviewed: "2026-12-15",
    sources: [
      { name: "Rajasthan VLT & EAS portal (Transport Department)", url: "https://vlts.rajasthan.gov.in/" },
      { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" },
      { name: "Odisha VLTD portal: registered makers", url: "https://vltd.odishatransport.gov.in/manufacturer" },
      { name: "Odisha: steps for owners before fitment", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "Chhattisgarh Transport: maximum prices of empanelled VLTDs", url: "https://cgtransport.gov.in/Notification/PriceListofEmpaneledVLTDeviceManufacturersInTransportDepartment.pdf" },
      { name: "Tripura: empanelled VLTD makers, 22 August 2025", url: "https://tripura.gov.in/sites/default/files/Notification-VLTD-Empanelment%20List.pdf" },
    ],
  },
  {
    slug: "vltd-inspection-checklist",
    lang: "en",
    title: "VLTD fitness inspection: what the RTO checks",
    searchTitle: "VLTD Fitness Inspection Checklist: What the RTO Checks",
    metaDescription:
      "What the inspector checks on your VLTD at fitness: mounting, IMEI label, panic button, wiring, LEDs, live location and panic alert. A checklist based on state AIS 140 SOPs so you pass the first time.",
    keywords: ["VLTD inspection", "VLTD fitness check", "panic button check fitness", "AIS 140 inspection RTO", "VLTD checklist", "VLTD certificate required for vehicle fitness", "commercial vehicle passing without VLTD", "RTO fitness and VLTD verification online", "VLTD activation before RTO passing"],
    eyebrow: "Pass first time",
    answer:
      "At fitness the RTO first checks Vahan for an activated VLTD tagged to your vehicle. Where a physical check is done, the inspector looks at the mounting, the IMEI label, the panic button, covered wiring and the LED lights, then confirms the live location updates and that pressing a panic button raises an alert. Fix these before the test and the VLTD part passes in minutes.",
    points: ["Vahan shows the VLTD activated", "Panic button raises an alert", "Wiring covered, IMEI visible"],
    sections: [
      {
        h2: "What the central rule tests since May 2026",
        paras: ["The fitness rules now name the tracking device as a test item for vehicles that must carry one. The test is the same in every state:"],
        table: {
          head: ["Test", "What must be true"],
          rows: [
            ["Seen on the vehicle", "The device is installed"],
            ["Emergency button", "It works when pressed"],
            ["Vahan", "The device is active as per AIS 140"],
            ["e-SIM", "Valid until the date the next fitness test is due"],
            ["Location, at automated stations", "The device reports the place where the vehicle is being tested"],
          ],
        },
      },
      {
        h2: "Physical checks",
        list: [
          "Device mounted as per AIS 140, out of passengers' reach",
          "IMEI printed and visible on the device",
          "Panic button fitted within reach and working",
          "Wiring shielded or covered, no loose or exposed wires",
          "Stickers marking the device and panic button",
          "Status LEDs on the device working",
        ],
      },
      {
        h2: "Function checks",
        list: [
          "Current location shows correctly in the inspector's app or backend",
          "Data update time is recent (the device is online)",
          "Pressing each panic button raises an alert",
        ],
      },
      {
        h2: "Day before the test",
        list: [
          "Check your app shows live location",
          "Press a panic button and confirm the alert with your dealer",
          "Make sure the e-SIM plan runs until the next fitness date: about 2 years for a vehicle up to 8 years old, 1 year for an older one",
          "Carry the VLTD fitment certificate and, if renewed, the renewal certificate",
        ],
      },
    ],
    faqs: [
      { q: "Does the inspector press the panic button?", a: "Yes, in states that do a physical check. The alert must appear in the inspector's app or the state backend." },
      { q: "Will exposed wiring fail the check?", a: "It can. State SOPs ask for shielded or covered wiring with no exposed wires." },
      { q: "Is the VLTD checked on Vahan or physically?", a: "Vahan is always checked. Some states add a physical inspection by a motor vehicle inspector using a mobile app." },
    ],
    leadTopic: "VLTD for fitness inspection",
    related: ["vltd-not-showing-in-vahan", "which-vehicles-need-vltd", "vltd-renewal", "fitness-certificate-renewal-ats-2026"],
    reviewed: "2026-12-17",
    sources: [FITNESS_2026],
  },
  {
    slug: "vltd-price",
    lang: "en",
    title: "VLTD price in India: device, fitting and yearly plan",
    searchTitle: "VLTD Device Price in India 2026: What You Should Pay",
    metaDescription:
      "Official VLTD price figures you can compare a quote with, the price rules in Rajasthan, what a quote should include, and the questions to ask before you pay.",
    keywords: ["VLTD price", "AIS 140 GPS price", "VLTD cost", "VLTD installation charges", "AIS 140 tracker price", "VLDT device price", "best AIS 140 GPS tracker for truck", "AIS 140 GPS price in Rajasthan", "RTO GPS tracker price for bolero pickup", "truck GPS sarkar wala price", "AIS 140 GPS price for Bolero Pickup", "bulk AIS 140 GPS devices price"],
    eyebrow: "VLTD price",
    answer:
      "A VLTD quote should cover five things: an approved AIS 140 device, the panic button your vehicle needs, a SIM and backend subscription for the required period, fitment, and tagging plus activation on Vahan (and your state mining portal, if needed). Quotes that look cheap often leave out the subscription or activation, which you then pay for at fitness. Compare the all-inclusive price per vehicle.",
    points: ["Compare all-inclusive price", "Check subscription period", "Ask if activation is included"],
    sections: [
      {
        h2: "What goes into the price",
        list: [
          "Device: an ARAI / ICAT approved AIS 140 model accepted by your state",
          "Panic buttons: 1 for the driver, and more for passengers by seating capacity",
          "SIM and backend subscription: how long it is valid matters",
          "Fitment: at your location or at a centre",
          "Tagging and activation on Vahan, and on the mining portal for mining vehicles",
          "Service and replacement warranty",
        ],
      },
      {
        h2: "Is there a fixed government price?",
        paras: [
          "We found no national price. States differ. Chhattisgarh publishes maximum prices, Odisha tells owners to check the model's MRP on its portal, and West Bengal leaves the price to the owner and the dealer.",
        ],
      },
      {
        h2: "Official price figures you can compare with",
        paras: ["These are Chhattisgarh's maximum prices, GST included, for the four empanelled makers with a price on the list. The list carries no date. They are not NViQ's prices."],
        list: [
          "Device with 1-year e-SIM and 1 panic button: ₹11,500 to ₹11,700",
          "Device with 2-year e-SIM and 1 panic button: ₹13,500 to ₹13,700",
          "Each extra panic button with wiring: ₹350 to ₹380",
          "Fitting: one maker's letter in the same file quotes ₹500 per vehicle",
        ],
      },
      {
        h2: "VLTD price in Rajasthan",
        paras: ["Rajasthan's order of 13 July 2026 does not name a price. It says devices must cost about the same as in other states and that the seller must give a GST invoice. If you are overcharged for the device, fitting or SIM recharge, the maker gets a written warning and you are due a refund within 7 days. A second offence takes the maker off the state portal for 3 months."],
      },
      {
        h2: "VLTD price in your state",
        paras: [
          "What can change the price from state to state: which makers are enlisted, how far the technician travels and whether a physical inspection is needed. Each of our state pages says what our price covers there.",
        ],
      },
      {
        h2: "Questions to ask every seller",
        list: [
          "Is the model on the ARAI / ICAT approved list?",
          "Is Vahan tagging and activation included?",
          "How long is the subscription valid, and what does renewal cost?",
          "Who services it if it stops working?",
          "Is there a fleet discount?",
        ],
      },
      {
        h2: "Get a quote",
        paras: ["Price depends on the number of vehicles and the vehicle type. Share your vehicle number and count on WhatsApp and NViQ sends a quote that lists what it covers."],
      },
    ],
    faqs: [
      { q: "Why do VLTD prices vary so much?", a: "Some quotes include the subscription, Vahan activation and fitment; others do not. Compare the all-inclusive price for the same subscription period." },
      { q: "Is there a fleet discount on VLTD?", a: "Usually yes. The price per vehicle drops as the number of vehicles grows. Ask for a fleet quote." },
      { q: "Does the price include the Vahan certificate?", a: "It should. Confirm that tagging, activation and the fitment certificate are part of the quote." },
    ],
    leadTopic: "VLTD price",
    related: ["check-approved-vltd", "vltd-replacement", "what-is-vltd", "vltd-fitment-centre-near-me"],
    reviewed: "2026-12-15",
    sources: [{ name: "Chhattisgarh Transport: maximum prices of empanelled VLTDs", url: "https://cgtransport.gov.in/Notification/PriceListofEmpaneledVLTDeviceManufacturersInTransportDepartment.pdf" }, { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" }, { name: "West Bengal: SOP for VLTD fitment", url: "https://wbxpress.com/sops-vehicle-location-tracking-system-device-fitment/" }],
  },
  {
    // Why this page: renewal and Vahan problems are fixed by the original maker, but an
    // owner whose device is dead, or whose maker has shut or left the state, has to buy a
    // new approved device. Every reader of this page is a VLTD sale.
    slug: "vltd-replacement",
    lang: "en",
    title: "Old VLTD not working or company closed? How to replace it before fitness",
    searchTitle: "VLTD Not Working or Company Closed? Replace It",
    metaDescription:
      "Your VLTD is dead, the dealer has vanished or the maker is no longer active in your state? When to repair, when to replace, and how a new approved AIS 140 device gets tagged on Vahan so fitness can go ahead.",
    keywords: [
      "VLTD not working",
      "VLTD company closed",
      "VLTD device warranty replacement",
      "how to change VLTD device in Vahan",
      "change VLTD company",
      "VLTD replacement",
      "replace AIS 140 device",
      "VLTD dealer not responding",
      "new VLTD for fitness",
      "VLTD customer care number",
      "VLTD helpline number",
    ],
    eyebrow: "Device dead? Maker gone?",
    answer:
      "If your VLTD has stopped working and its manufacturer or dealer cannot service it in your state, the fastest route is usually a new ARAI / ICAT approved AIS 140 device. An authorised dealer of the new manufacturer fits it, tags it to your registration or chassis number on Vahan and gets it activated by the state backend; then the RTO sees the new device at fitness. Repair or renew the old device only if its manufacturer is still active in your state and answers you.",
    points: ["Repair if the old maker still serves your state", "Replace if the maker or dealer is gone", "Keep your RC and old device IMEI ready"],
    sections: [
      {
        h2: "Repair, renew or replace: how to decide",
        steps: [
          {
            title: "Device is fine, subscription expired",
            text: "Renew through the same manufacturer or its dealer. You keep the device. See the VLTD renewal guide.",
          },
          {
            title: "Device is faulty, maker still active in your state",
            text: "Ask the manufacturer or any of its authorised dealers to repair or swap it under warranty. They can re-tag it on Vahan.",
          },
          {
            title: "Maker closed, not answering, or not enabled in your state",
            text: "Nobody else can renew or re-tag that device. Fit a new approved device from a manufacturer that is active on your state's backend.",
          },
          {
            title: "Fitness date is close and nobody is responding",
            text: "Do not wait on the old dealer. A new device can be fitted, tagged and activated in a day, so the fitness slot is not lost.",
          },
        ],
      },
      {
        h2: "VLTD customer care: who to call for what",
        paras: ["There is no single VLTD helpline for all of India. The right number depends on the problem."],
        table: {
          head: ["Problem", "Who can fix it"],
          rows: [
            ["Recharge, SIM, app or a faulty device", "The company that made the device. Its name is on the device label and the fitment certificate"],
            ["Not tagged, or a wrong chassis number", "The dealer who fitted it, or the maker"],
            ["Vahan website, payment or permit application", "Vahan help desk: 0120-4925505, 6 am to midnight, helpdesk-vahan@gov.in"],
            ["Rajasthan state portal", "VLTS office, Jaipur: 0141-2740326, transport.vlts@rajasthan.gov.in"],
            ["Odisha state portal", "Odisha VLTD support: 1800-345-1073"],
            ["Maker closed or not answering", "A dealer of another approved maker, such as NViQ, for a replacement"],
          ],
        },
      },
      {
        h2: "Looking for another brand's customer care?",
        paras: [
          "NViQ is not the customer care of Nippon, Rosmerta, BlackBuck, WheelsEye or any other brand, and cannot recharge their devices. Take the number from your device label, your bill or the brand's own website. Do not share an OTP or pay a caller you did not contact first.",
          "If that company does not answer and your fitness or permit is due, send us your vehicle number. We tell you whether a replacement makes sense.",
        ],
      },
      {
        h2: "Signs the old device has to go",
        list: [
          "The manufacturer's phone, website or dealer network no longer works",
          "The dealer says the manufacturer is not enabled on your state's backend",
          "The device is not on the current ARAI / ICAT approved list (linked from MoRTH)",
          "The device is physically damaged, burnt or missing, or its panic button is broken",
          "Renewal has been 'pending' for weeks with no one taking responsibility",
        ],
      },
      {
        h2: "How a replacement works",
        steps: [
          {
            title: "Share your vehicle number and RC",
            text: "The new dealer checks your registration and chassis number, and what Vahan currently shows for the old device.",
          },
          {
            title: "New device and panic button fitted",
            text: "An approved AIS 140 device and the emergency button your vehicle needs are fitted, with covered wiring.",
          },
          {
            title: "Tagged on Vahan",
            text: "The dealer links the new device IMEI to your registration or chassis number. Your mobile number is verified by OTP.",
          },
          {
            title: "Activated by the state backend",
            text: "The state checks that the device is sending data and that the panic button works, then sends the activation to Vahan.",
          },
          {
            title: "Certificate and fitness",
            text: "The new VLTD fitment certificate is issued and the RTO can go ahead with fitness or permit work.",
          },
        ],
      },
      {
        h2: "If Vahan still shows the old device",
        paras: [
          "Tell the new dealer before fitting that an old device is tagged to your vehicle. Replacement is handled on Vahan and the state backend, but the steps differ by state, and in some states the old tagging has to be cleared first. A dealer who works in your state knows the route and should confirm it before taking payment.",
        ],
      },
      {
        h2: "Replacement at your place",
        paras: [
          "NViQ fits AIS 140 devices at your home, yard or transport nagar, and tags them on Vahan. Send your vehicle number on WhatsApp, tell us which device is fitted now, and we check what Vahan shows before we come.",
        ],
      },
    ],
    faqs: [
      {
        q: "My VLTD company has closed. Can someone else renew my old device?",
        a: "Usually no. Renewal and tagging are done only through that device's manufacturer and its authorised dealers. If the manufacturer is not active in your state, a new approved device is the practical fix.",
      },
      {
        q: "What is the VLTD customer care number?",
        a: "There is no single number for all of India. For a recharge or a faulty device, call the maker named on the device label. For the Vahan website or a permit application, the Vahan help desk is 0120-4925505. Odisha's VLTD support is 1800-345-1073, and Rajasthan's VLTS office is 0141-2740326.",
      },
      {
        q: "Can I change my VLTD company?",
        a: "Yes. You can have a new approved AIS 140 device from another manufacturer fitted and tagged to your vehicle on Vahan. Tell the new dealer an old device is tagged so they handle the replacement correctly for your state.",
      },
      {
        q: "Do I need the old dealer's permission to replace my VLTD?",
        a: "You do not need their permission to buy a new device. In some states the old tagging must be cleared before the new device can be tagged; the new dealer will tell you if that applies.",
      },
      {
        q: "How long does a VLTD replacement take?",
        a: "Fitting takes about 30 to 45 minutes. When the device is approved in your state and reporting correctly, tagging and activation follow. The time depends on the state backend.",
      },
      {
        q: "Should I remove the old device?",
        a: "Ask the technician to remove or disconnect the old device and its button, so the panic button the inspector presses is the one linked to the new device.",
      },
    ],
    leadTopic: "Replace old / dead VLTD (company closed)",
    related: ["vltd-not-showing-in-vahan", "vltd-renewal", "check-approved-vltd"],
    reviewed: "2026-12-17",
    sources: [VAHAN_HELP, RJ_VLTS, OD_VLTD],
  },
  {
    // North-belt push (2026-12-02): Rajasthan searches were answered by competitor blogs.
    slug: "rajasthan-vltd-rules",
    lang: "en",
    title: "VLTD in Rajasthan (2026): rules, the VLTS portal, mining and fitness",
    searchTitle: "VLTD Rajasthan 2026: New Order, VLTS Portal, Rules",
    metaDescription:
      "Rajasthan VLTD rules after Order 05/2026: who needs one, when Vahan checks it, which makers you can choose, price and refund rules, and the VLTS portal.",
    keywords: [
      "VLTD Rajasthan",
      "Rajasthan VLTD rules",
      "Rajasthan VLTS portal",
      "vlts.rajasthan.gov.in",
      "Rajasthan VLTD approved companies",
      "Rajasthan VLTD mandatory",
      "Rajasthan truck strike VLTD",
      "Rajasthan transport department VLTD guidelines",
      "VLTS Rajasthan gov in login",
      "commercial vehicle GPS installation in Rajasthan",
    ],
    eyebrow: "Rajasthan",
    answer:
      "In Rajasthan, buses, school vehicles, taxis, cabs and national-permit goods vehicles need an AIS 140 VLTD with an emergency button, active on Vahan. Since 13 July 2026 Vahan checks for it at registration, ownership transfer and national permit; the automatic check at fitness will start on a date the central ministry sets. Only a model its maker has onboarded on vlts.rajasthan.gov.in can be fitted. Mineral transport also needs one: under the rules amended on 3 January 2025, no rawanna is issued for a vehicle without a tracking device.",
    points: ["Use a model onboarded on vlts.rajasthan.gov.in", "Mining: no tracker, no rawanna", "Checked at registration, transfer and national permit"],
    sections: [
      {
        h2: "Who needs a VLTD in Rajasthan",
        list: [
          "Public service vehicles: buses, school buses and vans, taxis and cabs (CMVR Rule 125H)",
          "National-permit goods vehicles",
          "Vehicles carrying minerals, under the Rajasthan mineral rules",
          "All goods vehicles in Dholpur district, since 15 June 2026",
          "N2 and N3 goods vehicles (over 3.5 tonnes) carrying dangerous or hazardous goods",
          "Private (white plate) cars and two-wheelers do not need one",
        ],
      },
      {
        h2: "When the VLTD is checked: Order 05/2026",
        paras: ["The Transport Department's order of 13 July 2026 sets out three stages. It covers vehicles registered before the order too."],
        steps: [
          { title: "Registration: now", text: "Vahan checks for a VLTD at new registration, registration renewal and ownership transfer." },
          { title: "National permit: now", text: "Vahan checks before a permit under Rule 90 (national permit) is issued." },
          { title: "Fitness and PUC: date to come", text: "The Vahan check starts on a date the central ministry will set. For mining vehicles in Dholpur it has applied since 15 June 2026. Buses and taxis should not wait: the Supreme Court's order of 13 May 2026 already ties their fitness to a working VLTD." },
        ],
      },
      {
        h2: "Your rights as a buyer",
        list: [
          "Choose any maker listed on the central VLTD maker portal, if the model is onboarded in Rajasthan",
          "Keep a factory-fitted AIS 140 device, as long as it is onboarded on the state portal",
          "Get a GST invoice and at least one year of active SIM plan",
          "Pay no more for the SIM plan than the telecom company charges",
          "Get a refund within 7 days if you were overcharged",
          "No physical inspection of the vehicle for activation: approval is done online in Vahan",
          "Ask the department for help: transport.vlts@rajasthan.gov.in or 0141-2850646",
        ],
      },
      {
        h2: "The Rajasthan VLTS portal and enlisted makers",
        paras: [
          "Rajasthan's Transport Department runs the VLT & EAS portal at vlts.rajasthan.gov.in. A device maker first gets a company UID, uploads a valid type approval certificate (TAC) and passes a one-time test that checks its device works with the state backend. Only then can its devices be activated for Rajasthan vehicles.",
          "About 178 companies approved by the central ministry may apply, up from the 17 that were fitting in July 2026. The portal showed 15 registered makers on 15 December 2026. So ask before paying: which maker's device is this, and is that model on the Rajasthan portal? If it is not, it cannot be activated.",
        ],
      },
      {
        h2: "Mining vehicles: rawanna needs a tracker",
        paras: [
          "The Rajasthan mineral rules amendment notified on 3 January 2025 says vehicles not fitted with a vehicle location tracking device may not transport minerals, and no rawanna (transit pass) is issued for them. Dumpers, tippers, bajri and marble trucks need the tracker working and registered before loading.",
        ],
      },
      {
        h2: "The July 2026 strike",
        paras: [
          "Transporters struck from 13 July 2026 over the VLTD requirement, permits and e-challans, saying approved devices were hard to get. They ended the strike on 15 July after the state issued the new order and accepted some demands.",
        ],
      },
      {
        h2: "Getting fitness done in Rajasthan",
        steps: [
          { title: "Check your vehicle needs it", text: "Use the vehicle type list above or the free AIS 140 checker." },
          { title: "Fit an enlisted, approved device", text: "Device and panic button fitted, wiring covered, IMEI visible." },
          { title: "Tagging and activation", text: "The dealer tags the device to your vehicle on Vahan and the Rajasthan backend activates it." },
          { title: "Fitness at your RTO", text: "Once activation shows on Vahan, book and take the fitness test at your RTO." },
        ],
      },
      {
        h2: "Fitment anywhere in Rajasthan",
        paras: [
          "NViQ is an approved vendor on the Rajasthan VLTS portal, so the devices we fit activate on the Rajasthan backend. We fit AIS 140 devices at your yard, depot or mine across all Rajasthan RTOs, and tag them on Vahan. Send your vehicle number on WhatsApp for the price.",
        ],
      },
    ],
    faqs: [
      { q: "Is VLTD checked at fitness in Rajasthan?", a: "The automatic Vahan check at fitness and PUC waits for a date from the central ministry, except for mining vehicles in Dholpur, where it already applies. Buses and taxis need a working VLTD for fitness under the Supreme Court's order of 13 May 2026." },
      { q: "What is the Rajasthan VLTD portal?", a: "vlts.rajasthan.gov.in, the Rajasthan Transport Department's VLT & EAS portal. Device makers enlist there; vehicle owners deal with an authorised dealer of an enlisted maker." },
      { q: "Is NViQ approved in Rajasthan?", a: "Yes. NViQ is an approved vendor on the Rajasthan VLTS portal, so devices we fit activate on the Rajasthan backend and show on Vahan." },
      { q: "Is VLTD mandatory for trucks in Rajasthan?", a: "Yes for national-permit trucks, mineral vehicles, vehicles over 3.5 tonnes carrying hazardous goods, and all goods vehicles in Dholpur. One line of the order also mentions all goods vehicles without giving details, so if you have only a Rajasthan permit, confirm with your RTO." },
      { q: "Can I use a VLTD bought in another state?", a: "Only if that model is onboarded on the Rajasthan portal. Otherwise it cannot be activated for a Rajasthan vehicle." },
      { q: "Why is a rawanna not being issued for my truck?", a: "Under the January 2025 amendment, no rawanna is issued for a vehicle without a vehicle location tracking device. Get an approved device fitted and registered first." },
    ],
    leadTopic: "Rajasthan VLTD (rules / VLTS / mining)",
    related: ["vltd-status-check", "vltd-renewal", "vltd-portal-login", "vltd-for-permit", "mining-vltd-rawanna", "which-vehicles-need-vltd", "vltd-not-showing-in-vahan", "school-bus-gps-rules-rajasthan", "vltd-fitment-centre-near-me"],
    reviewed: "2026-12-15",
    sources: [
      { name: "Rajasthan VLT & EAS portal (Transport Department)", url: "https://vlts.rajasthan.gov.in/" },
      { name: "Rajasthan Gazette: mineral rules amendment, 3 January 2025", url: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf" },
      { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" },
      { name: "ETV Bharat: 178 companies to be allowed, up from 17, 14 July 2026 (Hindi)", url: "https://www.etvbharat.com/hi/state/transporters-strike-in-state-continues-for-third-day-demand-time-for-vltd-implementation-rjs26071403935" },
      { name: "Patrika: Rajasthan transporters end their strike, 15 July 2026 (Hindi)", url: "https://www.patrika.com/udaipur-news/rajasthan-transporters-end-strike-after-govt-accepts-key-demands-assures-action-on-rest-20750692" },
    ],
  },
  {
    slug: "mining-vltd-rawanna",
    lang: "en",
    title: "Mining vehicle VLTD: e-Rawanna, DMG and the tracker your dumper needs",
    searchTitle: "Mining Vehicle VLTD: e-Rawanna and Mines Dept Rules",
    metaDescription:
      "Rawanna not issued or truck flagged on the mining portal? Why mineral-transport vehicles need an AIS 140 tracker in Rajasthan, how it links to e-Rawanna, and how other north-India states handle mining passes.",
    keywords: ["e rawanna gps", "mining truck VLTD", "DMG Rajasthan GPS", "dumper GPS Rajasthan", "tipper VLTD", "rawanna not issued GPS", "e ravana haryana gps", "mining vehicle GPS tracking system Rajasthan", "dump truck RTO passing and VLTD certificate"],
    eyebrow: "Mining & mineral transport",
    answer:
      "In Rajasthan, a vehicle that carries minerals needs a working vehicle location tracking device: the mineral rules amended on 3 January 2025 say no rawanna (transit pass) is issued for a vehicle without one. The tracker has to be an approved AIS 140 device, fitted with its panic button, and registered so the mines department sees it. Haryana runs mineral transport on e-Ravana passes too, so mining trucks there should keep the tracker live alongside the pass.",
    points: ["No tracker, no rawanna (Rajasthan)", "Register the vehicle before loading", "Keep the device reporting on every trip"],
    sections: [
      {
        h2: "Which vehicles this covers",
        list: ["Dumpers and tippers at mines and crushers", "Bajri (sand) trucks", "Marble and granite trollas", "Stone, limestone and cement bulkers carrying minerals"],
      },
      {
        h2: "Why the rawanna is blocked",
        steps: [
          { title: "No tracker fitted", text: "The rules bar vehicles without a tracking device from transporting minerals, so no pass is issued." },
          { title: "Tracker fitted but not registered", text: "The vehicle is not registered with the department with its device. Ask the dealer to complete the registration." },
          { title: "Tracker offline", text: "No power, loose wiring or an expired SIM. A technician checks it on site." },
          { title: "Device from a maker not enlisted in the state", text: "It will not activate. Replace it with an approved, enlisted model." },
        ],
      },
      {
        h2: "Other north-India states",
        paras: [
          "Uttar Pradesh requires vehicles carrying gravel, moram or sand to have a 4G AIS 140 VLTD linked to its mines department portal, and to be registered there. Haryana issues e-Ravana passes for mineral transport, and police register cases for invalid passes. Madhya Pradesh and Gujarat also monitor mineral vehicles, but we found no published rule there like the Rajasthan one: see our guide on MP and Gujarat.",
        ],
      },
      {
        h2: "Fitted at the mine or crusher",
        paras: [
          "NViQ is an approved vendor on the Rajasthan VLTS portal. We fit AIS 140 devices at your mine pit, crusher or yard, with the panic button and covered wiring, and tag them on Vahan. Send the vehicle numbers on WhatsApp and we quote for the whole fleet.",
        ],
      },
    ],
    faqs: [
      { q: "Is GPS compulsory for mining trucks in Rajasthan?", a: "Yes. Since the amendment notified on 3 January 2025, a vehicle without a vehicle location tracking device may not transport minerals and no rawanna is issued for it." },
      { q: "Does an ordinary GPS tracker work for rawanna?", a: "No. Use an approved AIS 140 device from a maker enlisted in your state, so it can be registered and activated." },
      { q: "Can you fit trackers on 20 dumpers in one visit?", a: "Yes. Fleets are fitted in one visit at the site and tagged in a batch." },
    ],
    leadTopic: "Mining vehicle VLTD (e-Rawanna / DMG)",
    related: ["mining-vltd-madhya-pradesh-gujarat", "rajasthan-vltd-rules", "vltd-for-fleets", "vltd-status-check"],
    reviewed: "2026-12-15",
    sources: [
      { name: "UP Directorate of Geology and Mining: vehicle tracking system", url: "https://vtsdgm.up.in/en/check-vehicle-status" },
      { name: "Rajasthan Gazette: mineral rules amendment, 3 January 2025", url: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf" },
      { name: "The Tribune: invalid e-Ravana passes in Haryana, cases registered", url: "https://www.tribuneindia.com/news/haryana/invalid-e-ravana-passes-five-cases-registered-in-10-days-for-illegally-ferrying-mining-material-572662" },
    ],
  },
  {
    slug: "vltd-vs-gps-tracker",
    lang: "en",
    title: "VLTD vs normal GPS tracker: why only one passes fitness",
    searchTitle: "VLTD vs Normal GPS Tracker: Which Passes Fitness?",
    metaDescription:
      "A normal GPS tracker shows location in an app. A VLTD is an ARAI / ICAT approved AIS 140 device with a panic button, tagged on Vahan and reporting to the state. Why the RTO accepts only the VLTD, and when a normal tracker is enough.",
    keywords: ["VLTD vs GPS", "AIS 140 vs normal GPS", "is normal GPS valid for fitness", "difference between VLTD and GPS tracker", "AIS 140 GPS meaning"],
    eyebrow: "Before you buy",
    answer:
      "Both track location, but only a VLTD counts at the RTO. A VLTD is an AIS 140 device whose model is approved by ARAI or ICAT, has emergency panic button, is tagged to your vehicle on Vahan and sends data to the state backend. A normal GPS tracker sends location only to its own app, so Vahan never sees it and fitness or permit work for vehicles that need a VLTD cannot go ahead.",
    points: ["Fitness needs an approved AIS 140 VLTD", "Normal GPS is fine for private use", "A VLTD also works as your fleet tracker"],
    sections: [
      {
        h2: "Side by side",
        list: [
          "Approval: VLTD model approved by ARAI / ICAT under AIS 140; normal GPS has no such approval",
          "Panic button: VLTD has an emergency panic button; normal GPS usually has none",
          "Who sees the data: VLTD reports to the state backend and Vahan; normal GPS only to the seller's app",
          "Tagging: VLTD is linked to your registration number on Vahan; normal GPS is not",
          "Valid for fitness and permit: VLTD yes; normal GPS no",
        ],
      },
      {
        h2: "When a normal tracker is enough",
        paras: ["Private cars, two-wheelers and goods vehicles that are not covered by the VLTD rule can use any tracker for theft protection and trip records. If the vehicle needs a VLTD, fit the VLTD: it does the same tracking in an app as well."],
      },
      {
        h2: "One device for the RTO and for your business",
        paras: ["NViQ's AIS 140 device passes fitness and also shows live location, route history, alerts and trip reports in the NViQ app, so you don't need two devices."],
      },
    ],
    faqs: [
      { q: "Can I show my existing GPS tracker at fitness?", a: "Not if your vehicle needs a VLTD. The RTO checks for an approved AIS 140 device activated on Vahan." },
      { q: "Is every AIS 140 device accepted in every state?", a: "No. Some states, such as Rajasthan and Uttarakhand, enlist makers on their own backend. Ask which maker's device is being fitted." },
    ],
    leadTopic: "VLTD vs normal GPS",
    related: ["what-is-vltd", "check-approved-vltd", "which-vehicles-need-vltd"],
    reviewed: "2026-12-02",
  },
  {
    slug: "vltd-for-fleets",
    lang: "en",
    title: "VLTD for fleets: fitting 10 to 500 vehicles without losing a day",
    searchTitle: "VLTD for Fleets: Bulk AIS 140 Fitment & Vahan Tagging",
    metaDescription:
      "Transporters, school and bus operators: how to get AIS 140 VLTDs fitted and tagged on Vahan for a whole fleet in one visit, what to keep ready, and what to ask before you sign a fleet quote.",
    keywords: ["VLTD for fleet", "bulk VLTD installation", "AIS 140 fleet price", "fleet GPS for transport company", "school bus fleet GPS", "VLTD for 50 trucks"],
    eyebrow: "Transporters & operators",
    answer:
      "For a fleet, the fastest route is one site visit: send the list of registration numbers, the technicians fit every vehicle at your yard or depot, and the dealer tags them on Vahan in a batch. Ask for the per-vehicle price for your fleet size, what the subscription covers, and who services devices that fail, before you sign.",
    points: ["One visit, one invoice", "Batch tagging on Vahan", "Fleet price per vehicle"],
    sections: [
      {
        h2: "What to send for a fleet quote",
        list: ["List of registration numbers (Excel or a photo of the list)", "Vehicle types: buses, school vans, trucks, tippers", "Where the vehicles park at night or on weekends", "Fitness or permit dates coming up in the next 60 days"],
      },
      {
        h2: "How a fleet fitting runs",
        steps: [
          { title: "Plan by due date", text: "Vehicles with fitness or permit due soonest are fitted first." },
          { title: "Fitting at your yard", text: "A team fits several vehicles a day while they are parked, so trips are not lost." },
          { title: "Batch tagging and activation", text: "Devices are tagged to each registration number on Vahan and activated by the state backend." },
          { title: "One app for the whole fleet", text: "Live location, route history, overspeed and geofence alerts for every vehicle." },
        ],
      },
      {
        h2: "Questions to ask before signing",
        list: ["Per-vehicle price at your fleet size, with everything included", "Subscription period and renewal cost per vehicle", "Replacement time if a device fails", "Whether the maker is enlisted in your state (Rajasthan, Uttarakhand and others enlist makers)"],
      },
      {
        h2: "Get a fleet quote",
        paras: ["Send your vehicle list on WhatsApp. NViQ replies with the fleet price per vehicle and a fitting plan around your fitness dates."],
      },
    ],
    faqs: [
      { q: "Is there a lower price for fleets?", a: "Yes. The price per vehicle drops as the number of vehicles grows. Share your count for the exact slab." },
      { q: "Can you fit vehicles at night or on Sundays?", a: "Tell us when the vehicles are parked and we plan the fitting around it." },
    ],
    leadTopic: "Fleet VLTD (bulk)",
    related: ["vltd-price", "mining-vltd-rawanna", "vltd-renewal", "e-challan-45-day-rule-trucks-buses", "vltd-goods-and-small-vehicles", "vltd-vs-gps-tracker"],
    reviewed: "2026-12-02",
  },
  {
    slug: "vltd-panic-buttons",
    lang: "en",
    title: "Panic button for taxis, buses and trucks: price, certificate, recharge and fitness test",
    searchTitle: "Panic Button for Taxi & Bus: Price, Certificate, Recharge",
    metaDescription:
      "What a vehicle panic button costs on official price lists, where its certificate comes from, whether it needs a recharge, the fine, and how it is tested at fitness.",
    keywords: ["VLTD panic button", "panic button in bus", "how many panic buttons", "panic button test fitness", "AIS 140 emergency button", "panic button not working", "AIS 140 VLTD device with panic button", "panic button wiring and installation for commercial vehicle", "panic button mandatory for commercial permit", "panic button for taxi price", "panic button for yellow board car price", "panic button certificate download", "panic button recharge online", "panic button challan"],
    eyebrow: "Panic button",
    answer:
      "An AIS-140 VLTD works with emergency (panic) buttons that send an alert to the state backend. Every seating row or window side needs its own button plus 1 separate driver button: 1 for a truck, at least 3 for a 5-seater taxi, and 11–15 across both window sides for a 24+ seater bus (Odisha and Kerala SOP minimums start at 2 for taxis and 5 for buses). Since the Supreme Court order of 13 May 2026, no public service vehicle gets fitness or a permit unless the VLTD and panic buttons are verified on Vahan.",
    points: ["Alert must reach the state backend", "Tested before activation", "Checked again at fitness"],
    sections: [
      {
        h2: "How many panic buttons, by seating capacity",
        paras: [
          "Every seating bay / window side on both the left and right sides of the aisle needs its own accessible panic button, plus 1 separate button for the driver. Rows reserved for women also need direct button access.",
          "Note: Odisha and Kerala's older SOP tables list statutory minimums starting at 2 (up to 7 seats), 3 (8–13), 4 (14–23) and 5 (24+ seats), whereas row- and 2-metre-based rules (such as West Bengal and Meghalaya) require a button on each passenger row and along both window sides. Confirm the exact count with your RTO or use the panic button calculator under Free tools.",
        ],
        table: {
          head: ["Seats", "Driver", "Passengers (both sides)", "Total"],
          rows: [
            ["Up to 5 (Taxi / Cab)", "1", "2 (front + rear row)", "3"],
            ["6 to 7 (SUV / Van)", "1", "3 (1 per row)", "4"],
            ["8 to 13 (Tempo / Van)", "1", "6 (3 left + 3 right)", "7"],
            ["14 to 23 (Minibus)", "1", "8 (4 left + 4 right)", "9"],
            ["24 to 35 (Bus)", "1", "10 (5 left + 5 right)", "11"],
            ["36+ (Full Bus)", "1", "12–14 (6–7 per side)", "13–15"],
            ["Truck (any)", "1", "0", "1"],
          ],
        },
      },
      {
        h2: "Within reach of every passenger",
        paras: [
          "A button counts only if passengers can see it and reach it. On a bus, the usual place is the window pillars on both sides.",
          "Delhi's September 2026 order, for example, requires the panic button in buses to work at all times and be readily accessible to passengers.",
        ],
      },
      {
        h2: "Panic button for a taxi or cab",
        paras: [
          "A taxi needs the panic button together with the VLTD. A button bought on its own has nothing to send the alert, so it will not clear a permit or fitness check. If your cab came with a factory-fitted AIS 140 device, ask the dealer whether it is active before you buy anything.",
          "Already have a working VLTD and only the button is broken? Ask for a button and wiring, not a new device.",
        ],
      },
      {
        h2: "Panic button price: what the official lists say",
        paras: [
          "The button is the cheap part. Most of the bill is the VLTD it connects to, the SIM plan and the fitting. These two states have set prices you can compare a quote with. They are not NViQ's prices.",
          "In Karnataka, drivers told reporters they paid ₹12,000 to ₹16,000 in all, well above the set price. Ask for a bill that shows the device, each button, the plan and the fitting on separate lines.",
        ],
        table: {
          head: ["State", "VLTD", "Each panic button", "Yearly plan"],
          rows: [
            ["Karnataka", "₹5,424", "₹325", "₹1,800"],
            ["Chhattisgarh (maximum, GST included)", "₹11,500 to ₹11,700 with 1 button and a 1-year e-SIM", "₹350 to ₹380 with wiring, for each extra one", "In the device price"],
          ],
        },
      },
      {
        h2: "Panic button certificate: what to download",
        paras: [
          "We found no separate government certificate for the panic button. What the RTO works from is the VLTD fitment certificate, because the button is fitted and tested with the device.",
          "The maker or dealer downloads it from Vahan after the state activates the device. Ask for the PDF, then match the vehicle number, chassis number and IMEI with your RC and device. The VLTD certificate guide on this site has the steps.",
        ],
      },
      {
        h2: "Does a panic button need a recharge?",
        paras: [
          "Not on its own. A wired button has no SIM: it sends its alert through the VLTD. So \"panic button recharge\" means renewing the VLTD's SIM and data plan with the device's maker, its dealer or your state portal.",
          "If that plan ends, the button stops reaching the control room even though it looks fine. At fitness the e-SIM must be valid until your next fitness date, so check the plan's end date before you pay.",
        ],
      },
      {
        h2: "No panic button: what is the fine?",
        paras: [
          "The Motor Vehicles Act names no fine just for a panic button. Two general sections can apply: section 177, up to ₹500 for a first offence and ₹1,500 for a repeat, and section 190(2) on road safety standards, up to ₹10,000, up to 3 months in jail, or both. States set their own spot amounts, so the challan you get can differ.",
          "For most owners the bigger loss is the stopped work: no fitness certificate and no permit until the device and button show on Vahan.",
        ],
      },
      {
        h2: "How the button is tested",
        steps: [
          { title: "At fitting", text: "The technician wires the panic button and presses it while the dealer watches for the alert." },
          { title: "Before activation", text: "The state monitoring centre checks panic-button alerts before it activates the device (Odisha's rules state this; other states follow the same AIS-140 practice)." },
          { title: "At inspection", text: "In states with a physical check, the motor vehicle inspector presses the button and looks for the alert on the backend or the inspection app." },
          { title: "At fitness and permit", text: "The RTO checks that the VLTD and emergency button are verified on Vahan." },
        ],
      },
      {
        h2: "What fails the check",
        list: [
          "A button that is disconnected, broken or hidden where it cannot be reached",
          "Exposed or loose wiring",
          "A device that is offline, so the alert never reaches the backend",
          "A button still wired to an old device after a replacement",
        ],
      },
      {
        h2: "Button not working?",
        paras: ["Send your vehicle number on WhatsApp. NViQ checks the device and button at your place and fixes the wiring, or replaces the device if its maker no longer serves your state."],
      },
    ],
    faqs: [
      { q: "Does every VLTD have a panic button?", a: "Yes. AIS-140 VLTDs work with an emergency button, and the Supreme Court order of 13 May 2026 requires both to be verified on Vahan for fitness and permits of public service vehicles." },
      { q: "What is the price of a panic button for a taxi?", a: "Karnataka has set ₹325 for each button, and Chhattisgarh's maximum is ₹350 to ₹380 with wiring. The button needs a VLTD to work, so the full cost includes the device, its SIM plan and fitting. NViQ quotes on call or WhatsApp." },
      { q: "How do I download a panic button certificate by vehicle number?", a: "We found no separate panic button certificate. Ask the dealer or maker who fitted the device for the VLTD fitment certificate from Vahan and give them your vehicle number." },
      { q: "How do I recharge a panic button?", a: "Renew the VLTD's SIM plan. The button has no SIM of its own. Go to the device's maker, its dealer, or the state portal if your state has a recharge page, as Rajasthan does." },
      { q: "Is a panic button compulsory in a private car?", a: "No. The rule is for public service vehicles such as taxis and buses, and for national permit goods vehicles. A private car with a white number plate does not need one." },
      { q: "Can a faulty panic button stop fitness?", a: "Yes. If the button's alert does not reach the state backend, activation or the fitness check can fail." },
      { q: "Do trucks need a panic button too?", a: "Yes. A national-permit truck needs 1 emergency panic button, for the driver." },
      { q: "How many panic buttons does a vehicle need?", a: "1 for a truck (driver), at least 3 for a 5-seater taxi (1 driver + 2 passenger), 4 for a 3-row 7-seater, 7 for an 8–13 seater tempo, 9 for a 14–23 seater minibus, and 11–15 for a 24+ seater bus when fitting 1 per window/seating side on both sides (Odisha/Kerala SOP minimums start at 2, 3, 4 and 5). Confirm with your RTO." },
    ],
    leadTopic: "VLTD panic button",
    related: ["vltd-certificate", "vltd-renewal", "vltd-price", "vltd-inspection-checklist", "vltd-not-showing-in-vahan", "school-bus-gps-rules-rajasthan"],
    reviewed: "2026-12-17",
    sources: [
      KA_PRICE,
      CG_PRICE,
      MV_ACT_2019,
      FITNESS_2026,
      { name: "Odisha: SOP for VLT devices (panic buttons by seating capacity)", url: "https://vltd.odishatransport.gov.in/SOP_VLTD_REGISTRATION.pdf" },
      { name: "Kerala Motor Vehicles Department: vehicle tracking guidelines, 2018", url: "http://surakshamitr.org/files/Guidelines_VTMS.pdf" },
      { name: "West Bengal Transport Department: SOP for VLTD fitment and tagging", url: "https://transport.wb.gov.in/wp-content/uploads/2022/12/VLTD_AIS_140_Standard_Operating_Procedure_VLTD.pdf" },
      { name: "Supreme Court order, S. Rajaseekaran v. Union of India, 13 May 2026", url: "https://indiankanoon.org/doc/74316463/" },
      { name: "Odisha: VLTD rules (state monitoring centre checks panic button before activation)", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "The Statesman: Delhi mandates working GPS and panic buttons in buses (September 2026)", url: "https://www.thestatesman.com/cities/delhi/after-delhi-bus-rape-horror-govt-mandates-working-gps-panic-buttons-reiterates-curtain-ban-1503633680.html" },
    ],
  },
  {
    slug: "vltd-second-hand-vehicle",
    lang: "en",
    title: "Bought a second-hand bus, taxi or truck? What happens to the VLTD",
    searchTitle: "Second-Hand Vehicle VLTD: Ownership Transfer Guide",
    metaDescription:
      "The VLTD is tagged to the vehicle, not the owner. What to check before you buy a used commercial vehicle, how the owner's mobile number gets updated, and what to do if the old device or its maker is gone.",
    keywords: ["VLTD ownership transfer", "second hand truck VLTD", "VLTD transfer to new owner", "VLTD mobile number change", "used bus VLTD", "how to transfer VLTD to new owner", "gadi bechne par VLTD transfer"],
    eyebrow: "Buying used",
    answer:
      "A VLTD is tagged on Vahan to the vehicle's registration or chassis number, so it stays with the vehicle when ownership changes. What does change is the owner's mobile number used for OTPs, which the device maker's dealer updates. Before you buy, check that the device is working, active on Vahan and on a paid-up subscription; some states check the VLTD at transfer itself (Uttar Pradesh announced this from 1 January 2026).",
    points: ["The device stays with the vehicle", "Get the mobile number updated", "Check it before you pay"],
    sections: [
      {
        h2: "Check before you buy",
        list: [
          "The device make, model and IMEI, and whether the maker still serves your state",
          "That the device shows as active on Vahan (ask the seller for the latest fitment or renewal certificate)",
          "The subscription end date, so renewal is not due the week after you buy",
          "That the panic button works",
          "The dealer who fitted it, and their number",
        ],
      },
      {
        h2: "After the transfer",
        steps: [
          { title: "Ownership transfer at the RTO", text: "Some states check the VLTD at this step. Uttar Pradesh announced checks at ownership transfer of public service vehicles from 1 January 2026." },
          { title: "Update the owner's mobile number", text: "Ask the device maker's dealer to change the OTP mobile number to yours. Some state portals list this as a separate service (Bihar's mining portal does)." },
          { title: "Renew if due", text: "Renew the subscription through the same maker before your next fitness date." },
        ],
      },
      {
        h2: "If the old device or its maker is gone",
        paras: ["If the device is dead or its maker no longer serves your state, a new approved device is usually faster than chasing the old dealer. Tell the new dealer an old device is tagged, so the replacement is handled correctly for your state. The process differs by state; confirm the steps with your dealer or RTO."],
      },
    ],
    faqs: [
      { q: "Does the VLTD transfer automatically with the vehicle?", a: "The device stays tagged to the vehicle. The owner's mobile number does not change by itself; the maker's dealer updates it." },
      { q: "Can I buy a used taxi without a VLTD?", a: "You can buy it, but it will need a working VLTD on Vahan before fitness or a permit, under the Supreme Court order of 13 May 2026." },
    ],
    leadTopic: "Second-hand vehicle VLTD",
    related: ["vltd-replacement", "vltd-renewal", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-02",
    sources: [
      { name: "Swarajya (Hindustan Times): UP to enforce AIS-140 tracking from 1 January 2026", url: "https://swarajyamag.com/news-brief/uttar-pradesh-to-begin-statewide-enforcement-of-ais-140-gps-tracking-and-panic-buttons-in-public-transport-from-1-january-2026" },
      { name: "Bihar Mines & Geology (Khanan Soft) portal", url: "https://khanansoft.bihar.gov.in" },
      { name: "Supreme Court order, S. Rajaseekaran v. Union of India, 13 May 2026", url: "https://indiankanoon.org/doc/74316463/" },
    ],
  },
  {
    slug: "school-bus-gps-rules-rajasthan",
    lang: "en",
    title: "School bus VLTD tracking rules in Rajasthan (2026)",
    searchTitle: "School Bus VLTD tracking Rules in Rajasthan (2026)",
    metaDescription:
      "School buses and vans in Rajasthan need an AIS-140 VLTD with a panic button, active on Vahan, for fitness and permits. What the national rules and the Supreme Court order require, Rajasthan's VLTS portal, and what other states have added.",
    keywords: ["school bus GPS rules Rajasthan", "school van VLTD Rajasthan", "school bus panic button", "school bus AIS 140", "school bus fitness Rajasthan", "Rajasthan school bus GPS rules", "school van GPS and panic button rules", "school bus VLTD live tracking portal"],
    eyebrow: "Schools & school transport",
    answer:
      "In Rajasthan, school buses and school vans are public service vehicles, so they need an AIS-140 VLTD with an emergency button under CMVR Rule 125H. Since the Supreme Court order of 13 May 2026, no fitness certificate or permit is granted unless the VLTD and panic button are verified on Vahan, and school vehicles registered up to 31 December 2018 must be retrofitted. We found no separate Rajasthan school-bus VLTD order in 2026; the national rules apply, through Rajasthan's own VLTS backend.",
    points: ["Needed for fitness and permit", "Older buses must be retrofitted", "Use a maker enlisted in Rajasthan"],
    sections: [
      {
        h2: "What applies to Rajasthan school vehicles",
        list: [
          "An AIS-140 VLTD with an emergency button (CMVR Rule 125H)",
          "Verified on Vahan before fitness or permit (Supreme Court, 13 May 2026)",
          "Retrofit for school vehicles registered up to 31 December 2018 (same order)",
          "A device from a maker enlisted on vlts.rajasthan.gov.in, so it activates on the Rajasthan backend",
        ],
      },
      {
        h2: "What other states have added",
        paras: [
          "Some states have gone further for school transport. The Madhya Pradesh High Court ordered GPS and CCTV in every school bus (December 2024), and Maharashtra's school bus rules of 16 July 2026 require an AIS-140 VLTD with panic button in every school bus and van. These do not apply in Rajasthan, but show where rules are heading.",
        ],
      },
      {
        h2: "For schools and operators",
        steps: [
          { title: "List every vehicle on school duty", text: "Including vans and hired vehicles, with their fitness dates." },
          { title: "Fit before the fitness date", text: "Fitting takes about 30–45 minutes per vehicle at the school or depot." },
          { title: "Share live VLTD tracking with parents", text: "The same device shows the bus live in the NViQ app, and a live link can be shared." },
        ],
      },
    ],
    faqs: [
      { q: "Is VLTD tracking compulsory for school vans in Rajasthan?", a: "A school van on school duty is a public service vehicle, so it needs an AIS-140 VLTD with an emergency button for fitness and permits." },
      { q: "Our school bus is from 2017. Do we need a VLTD?", a: "Yes. The Supreme Court ordered retrofitting in public service vehicles registered up to 31 December 2018." },
    ],
    leadTopic: "School bus VLTD tracking (Rajasthan)",
    related: ["rajasthan-vltd-rules", "vltd-pre-2019-retrofit", "vltd-panic-buttons"],
    reviewed: "2026-12-02",
    sources: [
      { name: "Supreme Court order, S. Rajaseekaran v. Union of India, 13 May 2026", url: "https://indiankanoon.org/doc/74316463/" },
      { name: "Rajasthan VLT & EAS portal", url: "https://vlts.rajasthan.gov.in/" },
      { name: "India TV: MP High Court mandates CCTV, GPS on school buses (5 December 2024)", url: "https://www.indiatvnews.com/madhya-pradesh/madhya-pradesh-hc-mandates-cctv-gps-tracking-on-school-buses-check-new-guidelines-latest-updates-2024-12-05-964903" },
      { name: "Maharashtra Government Gazette: school bus rules, 16 July 2026", url: "https://transport.maharashtra.gov.in/Site/Upload/GR/SchoolBusFinalRulesGazette16072026.pdf" },
    ],
  },
  {
    slug: "vltd-pre-2019-retrofit",
    lang: "en",
    title: "Pre-2019 bus or taxi? You now need a VLTD retrofit",
    searchTitle: "Pre-2019 Bus or Taxi? VLTD Retrofit Now Required",
    metaDescription:
      "The Supreme Court (13 May 2026) ordered states to retrofit VLTDs and panic buttons in public service vehicles registered up to 31 December 2018, and tied fitness and permits to a VLTD verified on Vahan. What it means for older buses, taxis and maxi cabs.",
    keywords: ["VLTD retrofit", "old bus VLTD", "pre 2019 vehicle VLTD", "VLTD for old vehicle", "supreme court VLTD order", "old vehicle VLTD rules for fitness and permit"],
    eyebrow: "Older vehicles",
    answer:
      "Yes. On 13 May 2026 the Supreme Court directed every state to retrofit VLTDs and panic buttons in public service vehicles registered up to 31 December 2018, and said no public service vehicle may get a fitness certificate or permit without a VLTD and emergency button verified on Vahan. So an older bus, taxi or maxi cab that never had a VLTD will need one at its next fitness or permit renewal.",
    points: ["Covers vehicles registered up to 31 Dec 2018", "Needed at the next fitness or permit", "Same approved AIS-140 device as new vehicles"],
    sections: [
      {
        h2: "Who this covers",
        list: [
          "Buses (route, tourist, staff, school) registered up to 31 December 2018",
          "Taxis, cabs and maxi cabs registered up to 31 December 2018",
          "Not covered: two-wheelers, three-wheelers, e-rickshaws and vehicles that need no permit (Rule 125H)",
        ],
      },
      {
        h2: "What the order does and does not say",
        paras: [
          "The order asks states to enforce the rule in a time-bound way but sets no single national deadline for the retrofit. The practical deadline is your vehicle's next fitness or permit date, because both now need the VLTD verified on Vahan.",
          "Goods vehicles are a separate case: for national-permit trucks some states have their own relaxations (Maharashtra exempted pre-2019 trucks for permit renewal). Confirm with your RTO.",
        ],
      },
      {
        h2: "Retrofit in a day",
        steps: [
          { title: "Send your vehicle number", text: "We check what Vahan shows and confirm the device for your state." },
          { title: "Fitting at your place", text: "Device and panic button fitted in about 30–45 minutes." },
          { title: "Tagged and activated", text: "The device is tagged on Vahan and the state backend activates it." },
        ],
      },
    ],
    faqs: [
      { q: "My taxi is from 2016. Do I need a VLTD?", a: "Yes. The Supreme Court ordered retrofitting in public service vehicles registered up to 31 December 2018, and fitness now needs the VLTD verified on Vahan." },
      { q: "Is there a deadline?", a: "The order sets no single date; states must enforce it in a time-bound way. Your next fitness or permit date is the practical deadline." },
    ],
    leadTopic: "Pre-2019 VLTD retrofit",
    related: ["which-vehicles-need-vltd", "vltd-price", "vltd-certificate"],
    reviewed: "2026-12-02",
    sources: [
      { name: "Supreme Court order, S. Rajaseekaran v. Union of India, 13 May 2026", url: "https://indiankanoon.org/doc/74316463/" },
      { name: "Free Press Journal: NP permit services resume in Maharashtra", url: "https://www.freepressjournal.in/mumbai/np-permit-services-resume-smoothly-in-maharashtra-after-transport-department-intervention" },
    ],
  },
  {
    slug: "gps-tracker-battery-drain-wiring-fixes",
    lang: "en",
    title: "GPS Tracker Draining Truck Battery? Wiring & Alert Fixes",
    searchTitle: "GPS Tracker Draining Truck Battery? Wiring & Alert Fixes",
    metaDescription:
      "Truck battery dead because of the GPS tracker? Fix wrong ignition wiring, power-cut alerts and battery drain on AIS-140 VLTDs, step by step.",
    keywords: [
      "GPS tracker battery drain",
      "GPS tracker ignition wire problem",
      "main power disconnected alert GPS",
      "VLTD battery drain truck",
      "GPS tracker wiring 24V truck",
      "ignition always on GPS tracker",
    ],
    eyebrow: "Wiring & battery troubleshooting",
    answer:
      "A working AIS-140 VLTD should not drain a healthy truck or bus battery. When it does, the ignition wire is usually wired to a constant 12V/24V supply so the device never sleeps. Connect main power to a fused constant line, ignition to a true ACC wire, and ground to bare chassis metal.",
    points: [
      "Main power (+) on fused constant 12V/24V supply",
      "Ignition wire on true ACC (0V with key OFF)",
      "Clean, bare-metal chassis ground (–)",
    ],
    sections: [
      {
        h2: "Quick summary: symptom, likely cause and fix",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["Battery dead after 2–3 days parked", "Ignition wire on constant supply, device never sleeps", "Move ignition wire to ACC/ignition-switched circuit"],
            ["App shows \"Ignition ON\" all night", "Same as above", "Same as above"],
            ["\"Main power disconnected\" every time key is off", "Main power wired to ACC instead of constant", "Move main power (+) to fused constant supply"],
            ["Power-cut alert when driver turns off master switch", "Power taken after battery isolator", "Decide wiring with installer; inform state backend if required; avoid tamper"],
            ["Device restarts when engine cranks", "Voltage dip, poor ground, thin wire", "Better ground, correct fuse holder, check battery health"],
            ["Location stops a few hours after parking", "Internal backup battery empty (main power lost)", "Restore main power; backup battery is designed for about 4 hours only"],
            ["\"Low battery\" alert", "Vehicle battery weak or device backup battery old", "Test vehicle battery; ask provider to check device battery"],
            ["\"Device tampered\" alert", "Cut wires, opened case, or panic wiring disturbed", "Inspect harness; never cut or bypass, this is reported to the backend"],
            ["Random \"ignition ON/OFF\" flicker while driving", "Loose ignition tap or corroded connector", "Re-crimp or solder, insulate, secure harness"],
          ],
        },
      },
      {
        h2: "How an AIS-140 device uses power",
        paras: [
          "You will fix the problem faster if you know what the AIS-140 standard requires the device to do.",
        ],
        list: [
          "Runs on 12V and 24V vehicles: Designed for 12V DC and/or 24V DC systems (most Indian trucks and buses run on 24V), and must cope with voltage dips down to ~9V during engine cranking.",
          "Small internal backup battery: Must run for at least 4 hours on internal battery if main power is cut — meant for emergencies and theft, not all-night operation.",
          "Needs ignition ON/OFF status: Every data packet carries ignition status (1 = ON, 0 = OFF). AIS-140 also requires a non-permanent power line connected after ignition.",
          "Sends data faster when moving: As often as every 5 seconds while running, versus up to 10 minutes in sleep / ignition OFF mode. Wrong ignition wiring keeps it awake all night.",
          "Raises power-related alerts: Main battery disconnect/reconnect, Low battery, Ignition ON/OFF, and Device tampered go to your platform and, for VLTDs, to the state backend.",
          "Stores data offline: Holds at least 40,000 position logs in memory and uploads them later, so a power or network drop often shows up as a burst of old points.",
        ],
      },
      {
        h2: "The 3 wires that cause 90% of problems",
        paras: [
          "Safety note: Wiring work on commercial vehicles should be done by a trained auto-electrician or your VLTD provider's technician. Disconnect the battery negative before cutting into any harness.",
        ],
        table: {
          head: ["Wire", "Must connect to", "Common wrong connection"],
          rows: [
            ["Main power (+)", "Constant battery supply, through an inline fuse", "ACC/ignition wire (causes power-cut alerts every key-off)"],
            ["Ground (–)", "Clean, unpainted chassis point or battery negative", "Painted bolt, rusty body panel, dashboard plastic bracket"],
            ["Ignition / ACC", "Wire that is live only when key is ON", "Constant supply (device never sleeps -> battery drain)"],
          ],
        },
      },
      {
        h2: "Step-by-step: diagnose GPS tracker battery drain",
        paras: ["You need a digital multimeter (DC volts and DC amps up to 10A) and access to the fleet app."],
        steps: [
          {
            title: "Check the app first (5 minutes)",
            text: "Open last night's history/trip report. If it shows Ignition ON all night while parked and location points every few seconds, the ignition wire is on a constant supply.",
          },
          {
            title: "Check the vehicle battery itself",
            text: "With engine OFF for at least 1 hour, measure across each 12V battery (check each separately on a 24V truck). Roughly 12.6V+ is healthy, ~12.2V half charged, below ~12.0V is low. With engine running, charging voltage should be clearly higher; get a load test if the battery is over 2–3 years old.",
          },
          {
            title: "Confirm the ignition wire",
            text: "Set multimeter to DC volts with black probe on chassis ground. Key OFF must read 0V (or very close); Key ON must read battery voltage (~12V or 24V). If it reads full voltage with key OFF, move it to a true ACC/ignition circuit.",
          },
          {
            title: "Confirm the main power wire",
            text: "Measure at the device's main power (+) wire. It must show battery voltage both with key OFF and key ON. If it drops to 0V with key OFF, move it to a fused constant supply.",
          },
          {
            title: "Check the ground",
            text: "Measure voltage between the device's ground wire and battery negative while powered; it should be ~0V. Any noticeable reading means a bad ground — move it to clean bare metal with a proper ring terminal.",
          },
          {
            title: "Measure sleep current draw (workshop check)",
            text: "Wait 15–20 minutes after key OFF, then put the multimeter in series on the main power fuse (amps mode) and compare with the datasheet sleep current. If sleep current matches driving current, recheck ignition wiring and ask your provider to verify OTA sleep settings.",
          },
          {
            title: "Verify in the app",
            text: "Turn key ON -> app should show Ignition ON within a minute. Turn key OFF -> app should show Ignition OFF with no 'Main power disconnected' alert, and overnight points should be spaced out in sleep mode.",
          },
        ],
      },
      {
        h2: "Special case: trucks with a battery isolator (master switch)",
        paras: [
          "Many trucks, tankers and buses have a battery isolator switch that cuts all power when parked. If the tracker is wired after this switch, the device loses main power every night, raises a main battery disconnect alert, runs on its internal backup battery for about 4 hours, then goes silent until morning.",
        ],
        list: [
          "Talk to your VLTD provider and installer before changing anything: wiring before the isolator keeps the device alive with a small permanent load; wiring after isolates the battery but causes nightly power-cut alerts.",
          "For tankers and hazardous goods vehicles, follow your safety rules for the isolator — never bypass a safety isolator without approval.",
          "If your state backend monitors power-cut alerts, ask your provider how isolator-equipped vehicles should be configured so you are not flagged.",
        ],
      },
      {
        h2: "Common mistakes & field errors (and how to fix them)",
        unordered: true,
        steps: [
          { title: "Using a \"T-tap\" or twisted wire joint", text: "Truck vibration loosens these, causing ignition flicker, restarts and false alerts. Use proper crimp connectors or solder joints with heat-shrink, and tie the harness away from moving parts." },
          { title: "No inline fuse on main power", text: "A short can damage the harness or cause a fire. Always fit an inline fuse close to the power tap at the manual's rated value." },
          { title: "Ground on a painted bracket", text: "Causes unstable voltage, cranking restarts and wrong readings. Use bare-metal chassis ground with a ring terminal or battery negative." },
          { title: "Ignition taken from a delayed-off circuit", text: "Some vehicles keep circuits live for a few minutes after key off, making trips look longer. Pick an ignition circuit that drops quickly on key-off." },
          { title: "Blaming the tracker for an old battery", text: "Removing the tracker won't save a dying battery. Always run a load test (Step 2) first." },
          { title: "Driver disconnecting the device to \"save battery\"", text: "Raises tamper and power-cut alerts to the state backend and can mark the VLTD inactive on Vahan, blocking fitness and permits. Fix the wiring and set a strict no-touch policy." },
          { title: "Device fitted in a hot or wet spot", text: "Engine heat or floor water damages the device and backup battery. Mount under the dashboard or in a dry, ventilated spot with sky view for the GPS antenna." },
          { title: "Old device with a worn backup battery", text: "Causes frequent 'Low battery' alerts and instant data loss on power cut. Ask your provider to check device health or replace an outdated unit." },
        ],
      },
      {
        h2: "Wiring checklist for new installations",
        list: [
          "Main power (+) on constant supply, with inline fuse",
          "Ground (–) on bare-metal chassis or battery negative",
          "Ignition wire on true ACC/ignition circuit (0V with key OFF)",
          "All joints crimped/soldered and heat-shrunk",
          "Harness tied away from heat and moving parts",
          "Panic button wiring intact and tested",
          "Device mounted in a dry place, antenna with clear sky view",
          "App shows Ignition ON/OFF correctly",
          "No \"Main power disconnected\" alert on normal key-off",
          "VLTD shows active on Vahan after installation",
        ],
      },
      {
        h2: "How NViQ handles this for you",
        paras: [
          "Most battery-drain complaints we see from fleets come from rushed installations, not from the device. NViQ's AIS-140 VLTD installations follow a fixed wiring checklist: fused constant power, true ignition tap and a proper chassis ground, checked with a meter before handover.",
          "In the NViQ fleet app, ignition status, main power alerts, battery voltage alerts and tamper alerts appear on one screen so you catch an always-on ignition wire the very next morning — long before the battery dies or the device goes inactive on Vahan.",
        ],
      },
    ],
    faqs: [
      { q: "Does a GPS tracker drain truck battery?", a: "A correctly wired AIS-140 tracker uses very little power in sleep mode and should not drain a healthy battery. Drain usually means the ignition wire is on a constant supply, so the device never sleeps, or the vehicle battery is already weak." },
      { q: "Why does my GPS tracker show ignition ON all the time?", a: "The ignition wire is connected to a constant 12V/24V supply instead of an ignition-switched wire. Check with a multimeter: the ignition tap must read 0V when the key is OFF. Move it to a true ACC/ignition circuit." },
      { q: "What does \"main power disconnected\" mean on a GPS tracker?", a: "It means the device lost its main vehicle supply — from a master switch, blown fuse, loose wire, main power wired to ACC, or someone unplugging the device. The tracker then switches to its internal backup battery." },
      { q: "How long does the AIS-140 GPS device backup battery last?", a: "The AIS-140 standard requires at least 4 hours of normal operation on the internal battery when main power is removed. After that, the device stops sending data until main power returns." },
      { q: "Can I disconnect the GPS tracker at night to save battery?", a: "Not for a VLTD vehicle. Disconnecting raises power-cut and tamper alerts at the state backend and can make your VLTD show inactive on Vahan, blocking fitness and permit renewal. Fix the wiring instead." },
      { q: "Can a GPS tracker work on a 24V truck?", a: "Yes. AIS-140 devices are designed for both 12V and 24V vehicles. Make sure the installer uses the correct fuse and checks voltage at the device." },
      { q: "Why does my tracker restart when I start the engine?", a: "During cranking, voltage can drop sharply. A poor ground, thin wires, or a weak battery makes this worse. Improve the ground, check battery health, and tap power from a solid point." },
      { q: "How do I check if my GPS tracker is causing battery drain?", a: "Check the app for overnight ignition status, then verify with a multimeter: ignition tap 0V with key OFF, main power at battery voltage with key OFF, and sleep current against the datasheet. Do a battery load test to rule out a weak battery." },
    ],
    leadTopic: "GPS battery drain & VLTD wiring fix",
    related: ["vltd-device-offline", "vltd-replacement", "vltd-not-showing-in-vahan", "vltd-vahan-errors", "vltd-inspection-checklist", "vltd-panic-buttons"],
    reviewed: "2026-12-17",
  },
];

const HI: Guide[] = [
  {
    slug: "vltd-status-check",
    lang: "hi",
    title: "VLTD स्टेटस कैसे चेक करें: गाड़ी नंबर या IMEI से",
    searchTitle: "VLTD स्टेटस कैसे चेक करें? गाड़ी नंबर से तरीका",
    metaDescription:
      "गाड़ी नंबर या IMEI से VLTD का स्टेटस कैसे देखें: राजस्थान, उत्तर प्रदेश और बिहार का तरीका, बाकी राज्यों में क्या करें, और एक्टिव, टैग और ऑफलाइन का मतलब।",
    keywords: [],
    eyebrow: "अपना डिवाइस जांचें",
    answer:
      "हमें ऐसा कोई सरकारी पेज नहीं मिला जो पूरे भारत की किसी भी गाड़ी का VLTD स्टेटस दिखाए। तरीका राज्य पर निर्भर है। राजस्थान के पोर्टल पर अपनी गाड़ी ट्रैक करने के लिए Permit Holder ऐप है। उत्तर प्रदेश और बिहार में खनिज ढोने वाली गाड़ियों के लिए ऑनलाइन जांच है। बाकी राज्यों में गाड़ी नंबर और IMEI डिवाइस की कंपनी या डीलर को भेजें। Vahan की टैगिंग और लाइव डेटा, दोनों उन्हें दिखते हैं।",
    points: ["RC और डिवाइस का IMEI तैयार रखें", "टैग, एक्टिव और ऑनलाइन अलग बातें हैं", "फिटनेस से दो हफ्ते पहले जांचें"],
    sections: [
      {
        h2: "किस राज्य में कहां देखें",
        steps: [
          { title: "राजस्थान", text: "vlts.rajasthan.gov.in पर Permit Holder ऐप दिया गया है, जिससे परमिट होल्डर अपनी गाड़ी लाइव देख सकते हैं। ऐप में आज की लोकेशन दिखे तो डिवाइस डेटा भेज रहा है।" },
          { title: "उत्तर प्रदेश: गिट्टी, मोरंग और बालू की गाड़ियां", text: "खनन विभाग की साइट पर Vehicle Status & VLTD Certificate पेज है। स्टेटस के लिए गाड़ी नंबर डालें। VLTD सर्टिफिकेट खोजने के लिए गाड़ी नंबर, पूरा इंजन नंबर, पूरा चेसिस नंबर और IMEI मांगा जाता है।" },
          { title: "बिहार: खनिज वाली गाड़ियां", text: "खनन सॉफ्ट पोर्टल पर Vehicle IMEI Check on VLTD खोलें। गाड़ी, चेसिस और इंजन नंबर भरें। OTP उस मोबाइल पर आता है जो रजिस्ट्रेशन के समय दिया था।" },
          { title: "हरियाणा, दिल्ली, महाराष्ट्र और बाकी राज्य", text: "15 दिसंबर 2026 को हमें गाड़ी नंबर से जांच का कोई सार्वजनिक पेज नहीं मिला। नीचे दिए तरीके अपनाएं।" },
        ],
      },
      {
        h2: "हर राज्य में चलने वाले तीन तरीके",
        steps: [
          { title: "कंपनी या डीलर से पूछें", text: "गाड़ी नंबर और IMEI भेजकर पूछें: क्या यह मेरे चेसिस नंबर से टैग है, क्या एक्टिवेट है, और आखिरी बार डेटा कब आया?" },
          { title: "ट्रैकिंग ऐप देखें", text: "सही जगह और कुछ मिनट पहले का समय दिखे तो डिवाइस ऑनलाइन है। इससे यह साबित नहीं होता कि Vahan में एक्टिव है।" },
          { title: "RTO में पूछें", text: "वहां दिख जाता है कि Vahan में आपकी गाड़ी का VLTD एक्टिव है या नहीं।" },
        ],
      },
      {
        h2: "स्टेटस का मतलब",
        list: [
          "टैग: डीलर ने IMEI को आपकी गाड़ी से जोड़ दिया है",
          "एक्टिव: राज्य के बैकएंड ने डिवाइस मान लिया है और Vahan को बता दिया है। फिटनेस और परमिट इसी पर निर्भर हैं",
          "ऑनलाइन: डिवाइस अभी लोकेशन भेज रहा है। SIM प्लान खत्म हो तो एक्टिव डिवाइस भी ऑफलाइन हो सकता है",
          "Details not found: Vahan में आपकी गाड़ी से कोई डिवाइस नहीं जुड़ा है",
        ],
      },
      {
        h2: "गड़बड़ दिखे तो",
        paras: ["गाड़ी नंबर और डिवाइस के लेबल की फोटो WhatsApp पर भेजें। NViQ बताएगा कि कमी कहां लगती है और उसे कौन ठीक करेगा: कंपनी, डीलर या RTO।"],
      },
    ],
    faqs: [
      { q: "क्या गाड़ी नंबर से VLTD का स्टेटस ऑनलाइन देख सकते हैं?", a: "कुछ मामलों में हां। उत्तर प्रदेश और बिहार में खनिज वाली गाड़ियों के लिए पेज हैं, और राजस्थान में Permit Holder ऐप है। पूरे भारत के लिए हमें कोई सार्वजनिक पेज नहीं मिला।" },
      { q: "ऐप में गाड़ी दिख रही है, पर RTO कहता है VLTD नहीं है। क्यों?", a: "डिवाइस डेटा भेज रहा है, पर Vahan में आपकी गाड़ी से टैग या एक्टिवेट नहीं है। डीलर को टैगिंग पूरी या ठीक करनी होगी।" },
      { q: "IMEI कहां लिखा होता है?", a: "डिवाइस के लेबल पर, 15 अंकों का नंबर। यही नंबर आपके VLTD फिटमेंट सर्टिफिकेट पर भी होना चाहिए।" },
    ],
    leadTopic: "VLTD स्टेटस चेक (हिंदी)",
    related: ["vltd-not-showing-in-vahan", "vltd-renewal", "vltd-certificate"],
    reviewed: "2026-12-15",
    sources: [
      { name: "Rajasthan VLT & EAS portal: mobile apps, including Permit Holder", url: "https://vlts.rajasthan.gov.in/mobile-app" },
      { name: "UP mines department: Vehicle Status & VLTD Certificate", url: "https://vtsdgm.up.in/en/check-vehicle-status" },
      { name: "Bihar Khanan Soft: Vehicle IMEI Check on VLTD", url: "https://khanansoft.bihar.gov.in/Vehicle/VehicleOwnerVerification.aspx" },
    ],
  },
  {
    slug: "vltd-not-showing-in-vahan",
    lang: "hi",
    title: "फिटनेस पर VLTD Vahan में नहीं दिख रहा? कारण और हल",
    searchTitle: "VLTD Vahan में नहीं दिख रहा? फिटनेस से पहले ठीक करें",
    metaDescription:
      "VLTD Vahan में नहीं दिखने से फिटनेस रुकी है? 7 आम कारण (डिवाइस टैग नहीं हुआ, एक्टिवेशन नहीं पहुंचा, SIM या सब्सक्रिप्शन खत्म, पैनिक बटन खराब) और हर एक का हल।",
    keywords: ["VLTD Vahan में नहीं दिख रहा", "VLTD फिटनेस समस्या", "VLTD एक्टिवेशन", "VLTD not showing in Vahan", "VLTD online complaint kaise kare"],
    eyebrow: "फिटनेस रुकी है? यहां से शुरू करें",
    answer:
      "VLTD Vahan में तभी दिखता है जब तीन काम पूरे हों: डिवाइस निर्माता ने उसे Vahan पर रजिस्टर किया हो, डीलर ने उसे आपकी गाड़ी के रजिस्ट्रेशन या चेसिस नंबर से टैग किया हो, और राज्य का बैकएंड उसका एक्टिवेशन Vahan को भेज दे। इनमें से कोई एक भी अधूरा हो तो RTO को VLTD नहीं दिखता और फिटनेस आगे नहीं बढ़ती। ज़्यादातर मामले डीलर ठीक कर देता है, या सही तरह टैग किया हुआ अप्रूव्ड डिवाइस लगाकर हल हो जाते हैं।",
    points: ["नीचे दिए 7 कारण क्रम से जांचें", "ज़्यादातर मामले डीलर या कंपनी ठीक करती है", "RC और डिवाइस का IMEI तैयार रखें"],
    sections: [
      {
        h2: "मैसेज का मतलब",
        steps: [
          { title: "\"VLTD details not found against this vehicle\"", text: "Vahan में आपकी गाड़ी से कोई डिवाइस नहीं जुड़ा है। या तो टैग नहीं हुआ, या गलत नंबर पर टैग हुआ। नीचे कारण 1 और 2 देखें।" },
          { title: "\"VLTD device not installed on this vehicle\"", text: "डिवाइस गाड़ी में लगा हो, तब भी यह मैसेज आ सकता है। Vahan को वही पता है जो डीलर ने दर्ज किया है। डीलर से पूछें कि कौन सा IMEI टैग किया।" },
          { title: "\"VLTD device not active on this vehicle\"", text: "डिवाइस जुड़ा है, पर एक्टिवेशन नहीं पहुंचा या डिवाइस डेटा नहीं भेज रहा। नीचे कारण 3 से 6 देखें।" },
          { title: "\"Cannot issue NP authorization as VLTD device not installed on this vehicle\"", text: "NP यानी नेशनल परमिट। Vahan को ट्रक से जुड़ा VLTD नहीं दिख रहा, इसलिए सालाना ऑथराइजेशन रुका है। दोबारा फीस भरने से यह ठीक नहीं होगा। पहले डिवाइस टैग और एक्टिवेट करवाएं, फिर आवेदन करें।" },
          { title: "\"AITP authorization: VLTD device not installed on this vehicle\"", text: "यही रुकावट टैक्सी या बस के ऑल इंडिया टूरिस्ट परमिट पर। 1 अप्रैल 2026 से इस परमिट के लिए VLTD और इमरजेंसी बटन ज़रूरी है। पहले डिवाइस का रिकॉर्ड ठीक करवाएं।" },
          { title: "\"VLTD device validity date is missing\"", text: "इस मैसेज पर हमें कोई सरकारी जानकारी नहीं मिली। शब्दों से लगता है कि डिवाइस जुड़ा है, पर वैधता की तारीख खाली है। जिसने टैग किया, उस डीलर या कंपनी से प्लान की आखिरी तारीख दर्ज करवाएं।" },
        ],
      },
      {
        h2: "VLTD Vahan तक कैसे पहुंचता है",
        steps: [
          { title: "निर्माता डिवाइस रजिस्टर करता है", text: "डिवाइस का मेक, मॉडल, यूनिक ID, IMEI और SIM (ICCID) Vahan पर अपलोड होता है। सिर्फ रजिस्टर्ड डिवाइस ही गाड़ी से टैग हो सकता है।" },
          { title: "डीलर फिट और टैग करता है", text: "डीलर डिवाइस और पैनिक बटन लगाकर IMEI को आपके रजिस्ट्रेशन या चेसिस नंबर से Vahan और राज्य बैकएंड में जोड़ता है। आपके मोबाइल पर OTP आता है।" },
          { title: "राज्य बैकएंड एक्टिवेट करता है", text: "राज्य का मॉनिटरिंग सेंटर देखता है कि डिवाइस डेटा भेज रहा है और पैनिक बटन काम कर रहा है, फिर एक्टिवेशन Vahan को भेजता है।" },
          { title: "जांच (कुछ राज्यों में)", text: "कुछ राज्यों में मोटर वाहन निरीक्षक ऐप से फिटमेंट जांचकर अप्रूव करता है।" },
          { title: "सर्टिफिकेट और फिटनेस", text: "एक्टिवेशन Vahan पहुंचने के बाद निर्माता या डीलर VLTD फिटमेंट सर्टिफिकेट डाउनलोड करता है और RTO फिटनेस आगे बढ़ाता है।" },
        ],
      },
      {
        h2: "7 आम कारण और उनका हल",
        steps: [
          { title: "1. डिवाइस गाड़ी से टैग ही नहीं हुआ", text: "डिवाइस लगा है पर IMEI गाड़ी से नहीं जुड़ा। हल: डीलर टैगिंग पूरी करे। उनसे IMEI और टैगिंग का स्क्रीनशॉट मांगें।" },
          { title: "2. गलत नंबर पर टैग हुआ", text: "रजिस्ट्रेशन या चेसिस नंबर में गलती। हल: डीलर या निर्माता टैगिंग सुधारे। RC का चेसिस नंबर मिलाएं।" },
          { title: "3. एक्टिवेशन राज्य बैकएंड पर अटका", text: "टैग है पर एक्टिवेशन Vahan नहीं पहुंचा, अक्सर क्योंकि डिवाइस डेटा नहीं भेज रहा। हल: डीलर बैकएंड पर स्टेटस देखकर दोबारा एक्टिवेशन करे।" },
          { title: "4. डिवाइस ऑफलाइन है", text: "बिजली नहीं, ढीला कनेक्शन, नेटवर्क नहीं या एंटीना खराब। हल: टेक्नीशियन वायरिंग, पावर और सिग्नल जांचे।" },
          { title: "5. SIM या सालाना सब्सक्रिप्शन खत्म", text: "डिवाइस को चालू डेटा प्लान चाहिए। कई राज्य हर साल फिटनेस से पहले रिन्यू करने को कहते हैं। हल: निर्माता या डीलर से रिन्यू कराएं और रिन्यूअल सर्टिफिकेट लें।" },
          { title: "6. पैनिक बटन काम नहीं कर रहा", text: "एक्टिवेशन से पहले पैनिक बटन जांचा जाता है। हल: डीलर से बटन ठीक या बदलवाएं।" },
          { title: "7. डिवाइस मॉडल आपके राज्य में मान्य नहीं", text: "कुछ राज्यों की अपनी सूची होती है। ऑनलाइन खरीदा डिवाइस AIS 140 लिखा होने पर भी आपके राज्य में न चले। हल: राज्य में मान्य अप्रूव्ड डिवाइस लगवाएं।" },
        ],
      },
      {
        h2: "किसी को फोन करने से पहले ये तैयार रखें",
        list: ["RC: रजिस्ट्रेशन और चेसिस नंबर", "डिवाइस का IMEI (डिवाइस पर छपा होता है)", "फिट करने वाले डीलर का नाम, नंबर और तारीख", "फिटमेंट के समय OTP वाला मोबाइल नंबर", "RTO या Vahan पर दिख रही गलती का स्क्रीनशॉट"],
      },
      {
        h2: "डीलर फोन नहीं उठा रहा?",
        paras: [
          "टैगिंग और एक्टिवेशन सिर्फ उसी निर्माता का अधिकृत डीलर कर सकता है। पुराना डीलर न मिले तो निर्माता से सीधे बात करें, या दूसरे अधिकृत डीलर से अप्रूव्ड डिवाइस लगवाएं।",
          "NViQ आपकी जगह पर AIS 140 डिवाइस लगाता है और Vahan पर टैग करता है। WhatsApp पर गाड़ी नंबर भेजें, पहले हम देखते हैं कि कमी कहां है।",
        ],
      },
    ],
    faqs: [
      { q: "VLTD की शिकायत कहां करें?", a: "पहले उस डीलर से जिसने डिवाइस लगाया, फिर डिवाइस की कंपनी से: टैगिंग और एक्टिवेशन वही ठीक कर सकते हैं। जवाब न मिले तो अपने राज्य के परिवहन विभाग में शिकायत करें, और फिटनेस जल्दी है तो किसी अप्रूव्ड डीलर से नया डिवाइस लगवाना तेज़ रास्ता है।" },
      { q: "RTO कहता है VLTD उपलब्ध नहीं है, क्यों?", a: "Vahan में आपकी गाड़ी के नंबर से कोई एक्टिव VLTD टैग नहीं है। डिवाइस टैग नहीं हुआ, गलत नंबर पर टैग हुआ, या एक्टिवेशन राज्य बैकएंड से Vahan नहीं पहुंचा।" },
      { q: "VLTD को Vahan में दिखने में कितना समय लगता है?", a: "डिवाइस सही चल रहा हो और सही टैग हो तो आमतौर पर कुछ घंटे। कई दिन लगें तो डिवाइस डेटा नहीं भेज रहा या टैगिंग में गलती है।" },
      { q: "क्या मैं खुद यह ठीक कर सकता हूं?", a: "नहीं। टैगिंग और एक्टिवेशन सिर्फ निर्माता या उसका अधिकृत डीलर करता है। RC, IMEI और OTP वाला नंबर देकर आप काम जल्दी करवा सकते हैं।" },
      { q: "पिछले साल VLTD चल रहा था, अब फिटनेस क्यों रुकी?", a: "ज़्यादातर सालाना सब्सक्रिप्शन या SIM प्लान खत्म हो गया है, या डिवाइस डेटा नहीं भेज रहा। फिटनेस से पहले रिन्यू कराएं।" },
    ],
    leadTopic: "VLTD Vahan में नहीं दिख रहा (फिटनेस रुकी)",
    related: ["vltd-status-check", "vltd-certificate", "vltd-replacement", "vltd-panic-buttons"],
    reviewed: "2026-12-17",
  },
  {
    slug: "vltd-certificate",
    lang: "hi",
    title: "VLTD फिटमेंट सर्टिफिकेट कैसे मिलता है (Vahan), पूरा तरीका",
    searchTitle: "VLTD सर्टिफिकेट डाउनलोड कैसे करें? राज्य के हिसाब से",
    metaDescription:
      "VLTD फिटमेंट सर्टिफिकेट एक्टिवेशन के बाद Vahan से डिवाइस निर्माता या अधिकृत डीलर डाउनलोड करता है। पूरा तरीका, ज़रूरी कागज़ और देरी हो तो क्या करें।",
    keywords: ["VLTD सर्टिफिकेट", "VLTD certificate", "VLTD सर्टिफिकेट डाउनलोड", "AIS 140 सर्टिफिकेट"],
    eyebrow: "VLTD सर्टिफिकेट",
    answer:
      "VLTD फिटमेंट सर्टिफिकेट वह PDF है जो साबित करता है कि आपकी गाड़ी में अप्रूव्ड ट्रैकिंग डिवाइस लगा है और एक्टिव है। ज़्यादातर राज्यों में इसे आप खुद डाउनलोड नहीं कर सकते: डिवाइस एक्टिवेट होने के बाद उसकी कंपनी या अधिकृत डीलर Vahan से डाउनलोड करके आपको देता है। हमें दो अपवाद मिले: ओडिशा में मालिक राज्य के VLTD पोर्टल से डाउनलोड कर सकता है, और उत्तर प्रदेश में खनिज वाली गाड़ियों के लिए ऑनलाइन सर्टिफिकेट खोज है।",
    points: ["एक्टिवेशन के बाद ही मिलता है", "निर्माता या डीलर डाउनलोड करता है", "फिटनेस, परमिट और नए रजिस्ट्रेशन में ज़रूरी"],
    sections: [
      {
        h2: "VLTD सर्टिफिकेट क्या होता है?",
        paras: ["यह Vahan से निकला दस्तावेज़ है जिसमें गाड़ी नंबर और डिवाइस की जानकारी होती है। ARAI / ICAT का सर्टिफिकेट डिवाइस के मॉडल का होता है, जबकि फिटमेंट सर्टिफिकेट आपकी अपनी गाड़ी का। RTO का काम फिटमेंट सर्टिफिकेट से होता है।"],
      },
      {
        h2: "किस राज्य में कैसे डाउनलोड करें",
        steps: [
          { title: "ओडिशा", text: "मोटर वाहन इंस्पेक्टर की मंज़ूरी के बाद मालिक vltd.odishatransport.gov.in से सर्टिफिकेट डाउनलोड कर सकता है।" },
          { title: "उत्तर प्रदेश: गिट्टी, मोरंग और बालू की गाड़ियां", text: "खनन विभाग के Vehicle Status & VLTD Certificate पेज पर गाड़ी नंबर, पूरा इंजन नंबर, पूरा चेसिस नंबर और IMEI डालकर खोजें।" },
          { title: "राजस्थान, हरियाणा, दिल्ली, बिहार और बाकी राज्य", text: "हमें मालिकों के लिए कोई सार्वजनिक डाउनलोड पेज नहीं मिला। कंपनी या डीलर को गाड़ी नंबर और IMEI भेजकर Vahan वाली PDF मांगें।" },
        ],
      },
      {
        h2: "सर्टिफिकेट पाने के स्टेप",
        steps: [
          { title: "अप्रूव्ड डिवाइस चुनें", text: "ऐसा AIS 140 डिवाइस जिसका मॉडल ARAI / ICAT सूची में हो और आपका राज्य मानता हो।" },
          { title: "डीलर को कागज़ दें", text: "RC, मालिक की KYC और OTP के लिए मोबाइल नंबर।" },
          { title: "फिटमेंट और टैगिंग", text: "डीलर डिवाइस और पैनिक बटन लगाकर IMEI को आपके रजिस्ट्रेशन या चेसिस नंबर से जोड़ता है।" },
          { title: "एक्टिवेशन", text: "राज्य बैकएंड डेटा और पैनिक बटन जांचकर एक्टिवेशन Vahan भेजता है।" },
          { title: "सर्टिफिकेट डाउनलोड", text: "निर्माता या डीलर Vahan से VLTD फिटमेंट सर्टिफिकेट डाउनलोड करके आपको देता है।" },
        ],
      },
      {
        h2: "ज़रूरी कागज़",
        list: ["RC (रजिस्ट्रेशन सर्टिफिकेट)", "मालिक की ID / KYC", "मालिक या परमिट धारक का मोबाइल नंबर (OTP के लिए)", "परमिट वाली गाड़ी में परमिट की जानकारी"],
      },
      {
        h2: "सर्टिफिकेट में देरी हो तो",
        paras: ["देरी का मतलब लगभग हमेशा यह है कि एक्टिवेशन Vahan तक नहीं पहुंचा। NViQ अप्रूव्ड डिवाइस आपकी जगह पर लगाकर Vahan पर टैग करता है।"],
      },
    ],
    faqs: [
      { q: "क्या मालिक Vahan से VLTD सर्टिफिकेट डाउनलोड कर सकता है?", a: "ज़्यादातर राज्यों में Vahan पर सर्टिफिकेट निर्माता या अधिकृत डीलर डाउनलोड करता है। कुछ राज्य मालिक को राज्य के बैकएंड पोर्टल से डाउनलोड करने देते हैं।" },
      { q: "VLTD सर्टिफिकेट कितनी जल्दी मिल सकता है?", a: "राज्य का बैकएंड डिवाइस एक्टिवेट कर दे, उसके बाद। इसमें लगने वाला समय हर राज्य में अलग है, इसलिए फिटनेस बुक करने से पहले डीलर से पूछ लें।" },
      { q: "क्या VLTD सर्टिफिकेट हमेशा के लिए वैध है?", a: "जब तक डिवाइस चालू है और सब्सक्रिप्शन एक्टिव है। कई राज्य हर साल फिटनेस से पहले सब्सक्रिप्शन रिन्यू करने को कहते हैं।" },
    ],
    leadTopic: "VLTD फिटमेंट सर्टिफिकेट",
    related: ["vltd-status-check", "vltd-not-showing-in-vahan", "what-is-vltd"],
    reviewed: "2026-12-17",
    sources: [
      { name: "Odisha Transport: steps for vehicle owners, VLTD fitment to certificate", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "UP mines department: Vehicle Status & VLTD Certificate", url: "https://vtsdgm.up.in/en/check-vehicle-status" },
    ],
  },
  {
    slug: "what-is-vltd",
    lang: "hi",
    title: "VLTD क्या है? AIS 140 ट्रैकर आसान भाषा में",
    searchTitle: "VLTD क्या है? फुल फॉर्म, AIS 140 और पैनिक बटन",
    metaDescription:
      "VLTD (व्हीकल लोकेशन ट्रैकिंग डिवाइस) पैनिक बटन वाला VLTD ट्रैकर है जो AIS 140 मानक पर बना है। CMVR नियम 125H के तहत बस, टैक्सी, स्कूल बस और नेशनल परमिट ट्रक में ज़रूरी।",
    keywords: ["VLTD क्या है", "VLTD kya hai", "VLTD फुल फॉर्म", "AIS 140 क्या है", "VLTD meaning in Hindi"],
    eyebrow: "VLTD की बुनियादी जानकारी",
    answer:
      "VLTD का फुल फॉर्म Vehicle Location Tracking Device (व्हीकल लोकेशन ट्रैकिंग डिवाइस) है। यह पैनिक (इमरजेंसी) बटन वाला GPS ट्रैकर है, जो AIS 140 मानक पर बना होता है और गाड़ी की लाइव लोकेशन राज्य के मॉनिटरिंग सेंटर को भेजता है। CMVR नियम 125H के तहत बस, स्कूल बस, टैक्सी जैसी पब्लिक सर्विस गाड़ियों और नेशनल परमिट वाली मालवाहक गाड़ियों में यह ज़रूरी है, और फिटनेस, परमिट व रजिस्ट्रेशन से पहले RTO इसे Vahan पर जांचता है।",
    points: ["फुल फॉर्म: Vehicle Location Tracking Device", "मानक: AIS 140", "नियम: CMVR 125H"],
    sections: [
      {
        h2: "VLTD क्या करता है",
        list: ["लाइव VLTD ट्रैकिंग लोकेशन राज्य मॉनिटरिंग सेंटर और मालिक के ऐप पर भेजता है", "पैनिक बटन दबाने पर लोकेशन के साथ अलर्ट जाता है", "SIM और डेटा प्लान से चलता है, इसलिए सब्सक्रिप्शन चालू रहना चाहिए", "Vahan पर रजिस्टर होकर एक गाड़ी से टैग होता है"],
      },
      {
        h2: "किसे ज़रूरी है",
        list: ["बस (स्टेज, कॉन्ट्रैक्ट, टूरिस्ट), स्कूल और कॉलेज बस", "टैक्सी और कैब (पीली प्लेट), टेम्पो ट्रैवलर", "नेशनल परमिट ट्रक, टैंकर और ट्रेलर", "माइनिंग वाले राज्यों में डंपर और टिपर", "ज़रूरी नहीं: दोपहिया, तिपहिया, ई-रिक्शा और बिना परमिट वाली गाड़ियां"],
      },
      {
        h2: "आम GPS और VLTD में फर्क",
        paras: ["कोई भी GPS ट्रैकर लोकेशन दिखाता है। VLTD वह ट्रैकर है जिसका मॉडल ARAI या ICAT जैसी एजेंसी ने AIS 140 पर अप्रूव किया हो, जिसमें पैनिक बटन हो और जो Vahan पर रजिस्टर हो। फिटनेस और परमिट के लिए सिर्फ VLTD मान्य है।"],
      },
    ],
    faqs: [
      { q: "VLTD का फुल फॉर्म क्या है?", a: "Vehicle Location Tracking Device, यानी व्हीकल लोकेशन ट्रैकिंग डिवाइस। इसके साथ पैनिक बटन भी लगते हैं।" },
      { q: "AIS 140 क्या है?", a: "AIS 140 सार्वजनिक परिवहन की गाड़ियों के लिए इंटेलिजेंट ट्रांसपोर्ट सिस्टम का ऑटोमोटिव इंडस्ट्री मानक है। यह तय करता है कि ट्रैकिंग डिवाइस और पैनिक बटन कैसे काम करें।" },
      { q: "क्या प्राइवेट कार में VLTD ज़रूरी है?", a: "नहीं। प्राइवेट (सफेद प्लेट) कार और बिना परमिट वाली गाड़ियों को नियम 125H से छूट है।" },
    ],
    leadTopic: "AIS 140 VLTD (सामान्य जानकारी)",
    related: ["vltd-certificate", "vltd-not-showing-in-vahan"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-replacement",
    lang: "hi",
    title: "पुराना VLTD बंद है या कंपनी बंद हो गई? फिटनेस से पहले ऐसे बदलें",
    searchTitle: "VLTD खराब या कंपनी बंद? नया VLTD ऐसे लगवाएं",
    metaDescription:
      "VLTD चल नहीं रहा, डीलर फोन नहीं उठाता या कंपनी आपके राज्य में बंद है? कब रिपेयर कराएं, कब बदलें, और नया अप्रूव्ड AIS 140 डिवाइस Vahan पर कैसे टैग होता है ताकि फिटनेस हो सके।",
    keywords: ["VLTD खराब", "VLTD कंपनी बंद", "VLTD कंपनी बदलें", "VLTD बदलना", "VLTD not working", "VLTD company closed"],
    eyebrow: "डिवाइस बंद? कंपनी गायब?",
    answer:
      "अगर आपका VLTD काम नहीं कर रहा और उसकी कंपनी या डीलर आपके राज्य में सर्विस नहीं दे रहा, तो सबसे जल्दी रास्ता आमतौर पर नया ARAI / ICAT अप्रूव्ड AIS 140 डिवाइस है। नई कंपनी का अधिकृत डीलर उसे लगाकर आपकी गाड़ी के रजिस्ट्रेशन या चेसिस नंबर से Vahan पर टैग करता है और राज्य बैकएंड से एक्टिवेट कराता है; फिर फिटनेस पर RTO को नया डिवाइस दिखता है। पुराना डिवाइस तभी रिपेयर या रिन्यू कराएं जब उसकी कंपनी आपके राज्य में चालू हो और जवाब दे।",
    points: ["पुरानी कंपनी चालू हो तो रिपेयर कराएं", "कंपनी या डीलर गायब हो तो बदलें", "RC और पुराने डिवाइस का IMEI तैयार रखें"],
    sections: [
      {
        h2: "रिपेयर, रिन्यू या नया: कैसे तय करें",
        steps: [
          { title: "डिवाइस ठीक है, सब्सक्रिप्शन खत्म", text: "उसी कंपनी या डीलर से रिन्यू कराएं। डिवाइस वही रहेगा।" },
          { title: "डिवाइस खराब है, कंपनी राज्य में चालू है", text: "कंपनी या उसके किसी अधिकृत डीलर से वारंटी में रिपेयर या बदलवाएं। वे Vahan पर दोबारा टैग कर सकते हैं।" },
          { title: "कंपनी बंद, जवाब नहीं, या राज्य में मान्य नहीं", text: "उस डिवाइस को कोई और रिन्यू या टैग नहीं कर सकता। राज्य बैकएंड पर चालू कंपनी का नया अप्रूव्ड डिवाइस लगवाएं।" },
          { title: "फिटनेस की तारीख पास है और कोई जवाब नहीं", text: "पुराने डीलर का इंतज़ार न करें। नया डिवाइस एक दिन में लगकर टैग और एक्टिवेट हो सकता है, फिटनेस का स्लॉट नहीं छूटेगा।" },
        ],
      },
      {
        h2: "VLTD कस्टमर केयर: किस काम के लिए किसे फोन करें",
        paras: ["पूरे भारत के लिए VLTD का कोई एक हेल्पलाइन नंबर नहीं है।"],
        table: {
          head: ["समस्या", "कौन ठीक करेगा"],
          rows: [
            ["रिचार्ज, SIM, ऐप या खराब डिवाइस", "डिवाइस बनाने वाली कंपनी। नाम डिवाइस के लेबल और फिटमेंट सर्टिफिकेट पर होता है"],
            ["टैग नहीं हुआ या चेसिस नंबर गलत है", "फिट करने वाला डीलर या कंपनी"],
            ["Vahan वेबसाइट, पेमेंट या परमिट आवेदन", "Vahan हेल्प डेस्क: 0120-4925505, सुबह 6 से रात 12 बजे"],
            ["राजस्थान का राज्य पोर्टल", "VLTS कार्यालय, जयपुर: 0141-2740326"],
            ["ओडिशा का राज्य पोर्टल", "ओडिशा VLTD सपोर्ट: 1800-345-1073"],
            ["कंपनी बंद है या जवाब नहीं देती", "दूसरी अप्रूव्ड कंपनी का डीलर, जैसे NViQ, नया डिवाइस लगाने के लिए"],
          ],
        },
      },
      {
        h2: "किसी दूसरी कंपनी का कस्टमर केयर ढूंढ रहे हैं?",
        paras: ["NViQ निप्पॉन, रोज़मेर्टा, ब्लैकबक, व्हील्सआई या किसी और ब्रांड का कस्टमर केयर नहीं है और उनके डिवाइस रिचार्ज नहीं कर सकता। नंबर डिवाइस के लेबल, बिल या उस कंपनी की अपनी वेबसाइट से लें। किसी अनजान कॉलर को OTP या पैसे न दें।"],
      },
      {
        h2: "ये संकेत हों तो पुराना डिवाइस बदलना होगा",
        list: [
          "कंपनी का फोन, वेबसाइट या डीलर नेटवर्क अब काम नहीं करता",
          "डीलर कहता है कि कंपनी आपके राज्य के बैकएंड पर चालू नहीं है",
          "डिवाइस मौजूदा ARAI / ICAT अप्रूव्ड सूची में नहीं है",
          "डिवाइस टूटा, जला या गायब है, या पैनिक बटन खराब हैं",
          "रिन्यूअल हफ्तों से 'पेंडिंग' है और कोई ज़िम्मेदारी नहीं ले रहा",
        ],
      },
      {
        h2: "नया डिवाइस कैसे लगता है",
        steps: [
          { title: "गाड़ी नंबर और RC भेजें", text: "नया डीलर रजिस्ट्रेशन, चेसिस नंबर और Vahan पर पुराने डिवाइस की स्थिति जांचता है।" },
          { title: "नया डिवाइस और पैनिक बटन लगते हैं", text: "अप्रूव्ड AIS 140 डिवाइस और आपकी गाड़ी के लिए ज़रूरी पैनिक बटन, ढकी हुई वायरिंग के साथ।" },
          { title: "Vahan पर टैगिंग", text: "डीलर नए डिवाइस का IMEI आपके रजिस्ट्रेशन या चेसिस नंबर से जोड़ता है। आपके मोबाइल पर OTP आता है।" },
          { title: "राज्य बैकएंड से एक्टिवेशन", text: "राज्य देखता है कि डिवाइस डेटा भेज रहा है और पैनिक बटन चल रहा है, फिर एक्टिवेशन Vahan को भेजता है।" },
          { title: "सर्टिफिकेट और फिटनेस", text: "नया VLTD फिटमेंट सर्टिफिकेट बनता है और RTO फिटनेस या परमिट का काम आगे बढ़ाता है।" },
        ],
      },
      {
        h2: "अगर Vahan पर अभी भी पुराना डिवाइस दिखे",
        paras: [
          "फिटिंग से पहले नए डीलर को बताएं कि गाड़ी पर पुराना डिवाइस टैग है। बदलाव Vahan और राज्य बैकएंड पर होता है, पर तरीका हर राज्य में अलग है, और कुछ राज्यों में पहले पुरानी टैगिंग हटानी पड़ती है। आपके राज्य में काम करने वाला डीलर पैसे लेने से पहले यह साफ बता दे।",
        ],
      },
      {
        h2: "आपकी जगह पर",
        paras: [
          "NViQ आपके घर, यार्ड या ट्रांसपोर्ट नगर में AIS 140 डिवाइस लगाता है और Vahan पर टैग करता है। WhatsApp पर गाड़ी नंबर और अभी लगे डिवाइस की कंपनी भेजें, आने से पहले हम Vahan पर स्थिति देख लेते हैं।",
        ],
      },
    ],
    faqs: [
      { q: "मेरी VLTD कंपनी बंद हो गई। क्या कोई और पुराना डिवाइस रिन्यू कर सकता है?", a: "आमतौर पर नहीं। रिन्यूअल और टैगिंग सिर्फ उसी कंपनी और उसके अधिकृत डीलर करते हैं। कंपनी आपके राज्य में चालू न हो तो नया अप्रूव्ड डिवाइस ही व्यावहारिक हल है।" },
      { q: "क्या मैं VLTD की कंपनी बदल सकता हूं?", a: "हां। दूसरी कंपनी का नया अप्रूव्ड AIS 140 डिवाइस लगवाकर Vahan पर टैग कराया जा सकता है। नए डीलर को पहले बता दें कि पुराना डिवाइस टैग है।" },
      { q: "VLTD बदलने में कितना समय लगता है?", a: "फिटिंग में लगभग 30 से 45 मिनट। डिवाइस आपके राज्य में मान्य हो और डेटा भेज रहा हो तो टैगिंग और एक्टिवेशन इसके बाद होते हैं; समय राज्य बैकएंड पर निर्भर है।" },
      { q: "क्या पुराना डिवाइस निकालना चाहिए?", a: "टेक्नीशियन से पुराना डिवाइस और उसके बटन निकालने या डिस्कनेक्ट करने को कहें, ताकि जांच में दबाए जाने वाले पैनिक बटन नए डिवाइस से जुड़े हों।" },
    ],
    leadTopic: "पुराना / खराब VLTD बदलना (कंपनी बंद)",
    related: ["vltd-not-showing-in-vahan", "vltd-certificate"],
    reviewed: "2026-12-17",
    sources: [VAHAN_HELP, RJ_VLTS, OD_VLTD],
  },
  {
    slug: "which-vehicles-need-vltd",
    lang: "hi",
    title: "किन गाड़ियों में VLTD ज़रूरी है? नियम 125H आसान भाषा में",
    searchTitle: "किन गाड़ियों में VLTD ज़रूरी है? नियम 125H समझें",
    metaDescription:
      "CMVR नियम 125H: बस, स्कूल बस, टैक्सी, कैब और नेशनल परमिट गुड्स व्हीकल में पैनिक बटन वाला AIS 140 VLTD ज़रूरी है। दोपहिया, तिपहिया, ई-रिक्शा और बिना परमिट की गाड़ियों को छूट है।",
    keywords: ["truck fitness gps zaroori hai kya", "VLTD kisme zaroori hai", "VLTD ज़रूरी है", "नियम 125H", "fitness ke liye gps", "commercial gadi me GPS lagwana zaroori hai kya", "purani commercial gadi me VLTD lagwana zaroori hai kya", "RTO passing ke liye kaun sa GPS chahiye"],
    eyebrow: "क्या मेरी गाड़ी में ज़रूरी है?",
    answer:
      "CMVR नियम 125H के तहत पब्लिक सर्विस व्हीकल (बस, स्कूल बस, टैक्सी, कैब) और नेशनल परमिट गुड्स व्हीकल में इमरजेंसी बटन वाला AIS 140 VLTD ज़रूरी है। दोपहिया, तिपहिया, ई-रिक्शा और जिन गाड़ियों को परमिट नहीं चाहिए, उन्हें छूट है। राजस्थान, MP, गुजरात और हरियाणा जैसे खनन वाले राज्यों में खनिज ढोने वाली गाड़ियों में भी यह ज़रूरी है।",
    points: ["बस, टैक्सी, स्कूल बस: हां", "नेशनल परमिट ट्रक: हां", "दोपहिया, तिपहिया, ई-रिक्शा: नहीं"],
    sections: [
      {
        h2: "एक नज़र में",
        list: [
          "स्कूल बस / वैन: ज़रूरी",
          "बस (स्टेज, कॉन्ट्रैक्ट, टूरिस्ट): ज़रूरी",
          "टैक्सी / कैब / टूरिस्ट टैक्सी: ज़रूरी",
          "नेशनल परमिट वाला ट्रक, टैंकर, ट्रेलर: ज़रूरी",
          "स्टेट परमिट वाला गुड्स व्हीकल: आपके राज्य की अधिसूचना पर निर्भर",
          "खनन डंपर / टिपर: खनन पोर्टल नियम वाले राज्यों में ज़रूरी",
          "एम्बुलेंस: अपने राज्य की अधिसूचना देखें",
          "प्राइवेट कार, दोपहिया, तिपहिया, ई-रिक्शा: ज़रूरी नहीं",
        ],
      },
      {
        h2: "RTO इसे कब जांचता है",
        paras: ["फिटनेस सर्टिफिकेट के रिन्यूअल, परमिट जारी या रिन्यू होने और नए पब्लिक सर्विस वाहन के रजिस्ट्रेशन के समय RTO Vahan पर एक्टिव VLTD देखता है। इसके बिना ये काम आगे नहीं बढ़ते।"],
      },
      {
        h2: "अपनी गाड़ी जांचें",
        paras: ["कुछ गुड्स और खास वाहनों के नियम राज्य के हिसाब से अलग हैं। गाड़ी नंबर WhatsApp करें, हम आपकी गाड़ी, राज्य और परमिट के हिसाब से साफ बताएंगे।"],
      },
    ],
    faqs: [
      { q: "स्टेट परमिट वाले गुड्स व्हीकल में VLTD ज़रूरी है?", a: "नियम 125H नेशनल परमिट गुड्स व्हीकल पर लागू है। स्टेट परमिट वाली गाड़ी के लिए यह आपके राज्य की अधिसूचना पर निर्भर है, इसलिए RTO से या हमसे पूछें।" },
      { q: "ई-रिक्शा या ऑटो में VLTD चाहिए?", a: "नहीं। नियम 125H में तिपहिया और ई-रिक्शा को छूट है।" },
      { q: "क्या नई गाड़ी में VLTD पहले से लगा आता है?", a: "कई नए पब्लिक सर्विस वाहनों में कंपनी VLTD लगाकर देती है। फिर भी उसका सब्सक्रिप्शन चालू होना और Vahan पर एक्टिवेटेड दिखना ज़रूरी है।" },
    ],
    leadTopic: "क्या मेरी गाड़ी में VLTD ज़रूरी है",
    related: ["what-is-vltd", "vltd-price"],
    reviewed: "2026-12-02",
  },
  {
    slug: "vltd-price",
    lang: "hi",
    title: "VLTD कितने का आता है? AIS 140 ट्रैकर का रेट किन चीज़ों से तय होता है",
    searchTitle: "VLTD कितने का आता है? AIS 140 VLTD का रेट समझें",
    metaDescription:
      "VLTD का रेट किन चीज़ों से बनता है: अप्रूव्ड डिवाइस, पैनिक बटन, SIM और बैकएंड सब्सक्रिप्शन, फिटिंग और Vahan एक्टिवेशन। कोटेशन की सही तुलना कैसे करें।",
    keywords: ["vltd kitne ka aata hai", "vltd ki keemat", "vltd ka rate", "वीएलटीडी कीमत", "gps kitne ka lagta hai truck me", "sarkar wala GPS tracker kitne ka aata hai", "emergency button wala GPS kaha milega"],
    eyebrow: "VLTD का रेट",
    answer:
      "VLTD के कोटेशन में पांच चीज़ें होनी चाहिए: अप्रूव्ड AIS 140 डिवाइस, आपकी गाड़ी के लिए ज़रूरी पैनिक बटन, तय समय का SIM और बैकएंड सब्सक्रिप्शन, फिटिंग, और Vahan पर टैगिंग व एक्टिवेशन (खनन वाहन हो तो खनन पोर्टल भी)। जो रेट सस्ता दिखता है उसमें अक्सर सब्सक्रिप्शन या एक्टिवेशन नहीं होता, जो फिर फिटनेस के समय देना पड़ता है। हर गाड़ी का पूरा (ऑल-इन्क्लूसिव) रेट मिलाएं।",
    points: ["पूरा रेट मिलाएं", "सब्सक्रिप्शन कितने समय का है, पूछें", "एक्टिवेशन शामिल है या नहीं, पूछें"],
    sections: [
      {
        h2: "रेट में क्या-क्या आता है",
        list: [
          "डिवाइस: ARAI / ICAT अप्रूव्ड AIS 140 मॉडल जो आपके राज्य में मान्य हो",
          "पैनिक बटन: ट्रक ड्राइवर के लिए एक; बस और टैक्सी में ज़्यादा",
          "SIM और बैकएंड सब्सक्रिप्शन: कितने समय का है, यह मायने रखता है",
          "फिटिंग: आपकी जगह पर या सेंटर पर",
          "Vahan पर टैगिंग और एक्टिवेशन, खनन वाहन के लिए खनन पोर्टल भी",
          "सर्विस और रिप्लेसमेंट वारंटी",
        ],
      },
      {
        h2: "सरकारी सूची से रेट मिलाएं",
        paras: ["छत्तीसगढ़ परिवहन विभाग अधिकतम रेट की सूची जारी करता है (GST सहित)। ये NViQ के रेट नहीं हैं, और सूची पर तारीख नहीं है।"],
        list: ["1 साल का e-SIM और 1 पैनिक बटन: ₹11,500 से ₹11,700", "2 साल का e-SIM और 1 पैनिक बटन: ₹13,500 से ₹13,700", "हर अतिरिक्त पैनिक बटन, वायरिंग सहित: ₹350 से ₹380"],
      },
      {
        h2: "राजस्थान में ज़्यादा पैसे लिए हों तो",
        paras: ["13 जुलाई 2026 के आदेश के अनुसार डिवाइस का रेट दूसरे राज्यों के बराबर होना चाहिए और GST बिल देना ज़रूरी है। डिवाइस, फिटिंग या SIM रिचार्ज के ज़्यादा पैसे लिए हों तो 7 दिन में रिफंड का नियम है।"],
      },
      {
        h2: "हर विक्रेता से ये पूछें",
        list: ["मॉडल ARAI / ICAT अप्रूव्ड सूची में है?", "Vahan टैगिंग और एक्टिवेशन शामिल है?", "सब्सक्रिप्शन कितने समय का है और रिन्यूअल कितने का?", "बंद होने पर सर्विस कौन करेगा?", "फ्लीट पर छूट मिलती है?"],
      },
      {
        h2: "आज का रेट पाएं",
        paras: ["रेट गाड़ियों की संख्या और प्रकार पर निर्भर है। गाड़ी नंबर और संख्या WhatsApp करें, NViQ रेट भेजता है।"],
      },
    ],
    faqs: [
      { q: "VLTD के रेट इतने अलग क्यों होते हैं?", a: "कुछ कोटेशन में सब्सक्रिप्शन, Vahan एक्टिवेशन और फिटिंग शामिल होती है, कुछ में नहीं। एक ही सब्सक्रिप्शन अवधि का पूरा रेट मिलाएं।" },
      { q: "क्या फ्लीट पर VLTD सस्ता मिलता है?", a: "आमतौर पर हां। गाड़ियां बढ़ने पर हर गाड़ी का रेट कम होता है। फ्लीट कोटेशन मांगें।" },
      { q: "रेट में Vahan सर्टिफिकेट शामिल है?", a: "होना चाहिए। पक्का करें कि टैगिंग, एक्टिवेशन और फिटमेंट सर्टिफिकेट कोटेशन में हैं।" },
    ],
    leadTopic: "VLTD का रेट (हिंदी)",
    related: ["which-vehicles-need-vltd", "vltd-renewal"],
    reviewed: "2026-12-15",
    sources: [{ name: "Chhattisgarh Transport: maximum prices of empanelled VLTDs", url: "https://cgtransport.gov.in/Notification/PriceListofEmpaneledVLTDeviceManufacturersInTransportDepartment.pdf" }, { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" }],
  },
  {
    slug: "vltd-renewal",
    lang: "hi",
    title: "VLTD रिचार्ज कैसे करें: ऑनलाइन तरीका, खर्च और रिन्यूअल",
    searchTitle: "VLTD रिचार्ज कैसे करें? ऑनलाइन तरीका और खर्च",
    metaDescription:
      "राजस्थान में गाड़ी नंबर से VLTD का SIM ऑनलाइन रिचार्ज कैसे करें, बाकी राज्यों में रिन्यूअल कैसे होता है, और कंपनी बंद हो तो क्या करें।",
    keywords: ["vltd renewal kaise kare", "VLTD रिन्यूअल", "VLTD सब्सक्रिप्शन", "VLTD SIM रिचार्ज", "vltd recharge", "VLTD device recharge kaise kare"],
    eyebrow: "VLTD रिन्यूअल",
    answer:
      "VLTD को राज्य बैकएंड तक लोकेशन भेजने के लिए चालू SIM और डेटा सब्सक्रिप्शन चाहिए। यह खत्म हो जाए तो डिवाइस रिपोर्ट करना बंद कर देता है, Vahan पर इनएक्टिव दिख सकता है और फिटनेस रुक जाती है। राजस्थान के सरकारी पोर्टल पर e-SIM रिचार्ज का पेज है, जिसमें गाड़ी नंबर या IMEI डालते हैं। बाकी राज्यों में डिवाइस की कंपनी या उसके अधिकृत डीलर से रिन्यू कराएं। यह काम फिटनेस की तारीख से पहले करें।",
    points: ["फिटनेस से पहले रिन्यू कराएं", "राजस्थान: सरकारी पोर्टल पर रिचार्ज", "रिन्यूअल सर्टिफिकेट रखें"],
    sections: [
      {
        h2: "राजस्थान में VLTD ऑनलाइन रिचार्ज",
        steps: [
          { title: "रिचार्ज पेज खोलें", text: "vlts.rajasthan.gov.in पर जाएं और मेन्यू में SIM Recharge चुनें।" },
          { title: "गाड़ी नंबर या IMEI डालें", text: "दोनों में से एक और कैप्चा भरें। IMEI डिवाइस पर छपा होता है।" },
          { title: "डिवाइस न मिले तो", text: "कंपनी या डिवाइस लगाने वाले डीलर को फोन करें। प्लान और उसकी आखिरी तारीख उन्हें दिखती है।" },
        ],
      },
      {
        h2: "राजस्थान में रिचार्ज के नियम",
        paras: ["राज्य के जुलाई 2026 के आदेश के अनुसार कंपनी SIM प्लान के लिए टेलीकॉम कंपनी के रेट से ज़्यादा नहीं ले सकती, और रिचार्ज या SIM पोर्ट करने से मना नहीं कर सकती। ज़्यादा पैसे लिए हों तो 7 दिन में रिफंड का नियम है।"],
      },
      {
        h2: "बाकी राज्यों में रिन्यूअल कैसे होता है",
        steps: [
          { title: "डिवाइस की कंपनी पता करें", text: "डिवाइस के लेबल और फिटमेंट सर्टिफिकेट पर लिखा होता है। रिन्यूअल उसी कंपनी के नेटवर्क से होता है।" },
          { title: "रिन्यूअल का भुगतान करें", text: "कंपनी या डीलर अगली अवधि के लिए SIM / डेटा प्लान और बैकएंड सर्विस रिन्यू करता है।" },
          { title: "रिन्यूअल सर्टिफिकेट लें", text: "नई वैधता वाला सर्टिफिकेट मांगें और फिटनेस जांच पर साथ ले जाएं।" },
          { title: "डिवाइस रिपोर्ट कर रहा है, पक्का करें", text: "ऐप में लाइव लोकेशन देखें, या डीलर से बैकएंड पर ऑनलाइन होने की पुष्टि कराएं।" },
        ],
      },
      {
        h2: "रिन्यूअल चूक गए तो",
        list: ["डिवाइस डेटा भेजना बंद कर देता है", "Vahan या राज्य बैकएंड पर इनएक्टिव दिख सकता है", "रिन्यू होकर दोबारा रिपोर्ट करने तक फिटनेस और परमिट का काम रुक सकता है"],
      },
      {
        h2: "कंपनी बंद है या जवाब नहीं दे रही?",
        paras: ["अगर डिवाइस की कंपनी आपके राज्य में चालू नहीं है, तो रिन्यूअल के पीछे भागने से जल्दी नया अप्रूव्ड डिवाइस लगवाना है। NViQ अप्रूव्ड डिवाइस लगाकर Vahan पर टैग करता है।"],
      },
    ],
    faqs: [
      { q: "VLTD का रिन्यूअल कितनी बार होता है?", a: "आमतौर पर साल में एक बार, फिटनेस जांच से पहले। सही अवधि आपके राज्य और डिवाइस के प्लान पर निर्भर है।" },
      { q: "क्या VLTD में अपना SIM डाल सकते हैं?", a: "नहीं। SIM डिवाइस के साथ Vahan और राज्य बैकएंड पर रजिस्टर होता है। रिचार्ज राज्य के पोर्टल, कंपनी या उसके डीलर से कराएं।" },
      { q: "क्या हर साल नया डिवाइस चाहिए?", a: "नहीं। डिवाइस वही रहता है, सिर्फ सब्सक्रिप्शन रिन्यू होता है, जब तक डिवाइस चल रहा है और कंपनी आपके राज्य में चालू है।" },
    ],
    leadTopic: "VLTD रिन्यूअल (हिंदी)",
    related: ["vltd-status-check", "vltd-replacement", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-15",
    sources: [{ name: "Rajasthan VLT & EAS portal: e-SIM recharge by vehicle number or IMEI", url: "https://vlts.rajasthan.gov.in/recharge-request" }, { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" }],
  },
  {
    slug: "rajasthan-vltd-rules",
    lang: "hi",
    title: "राजस्थान में VLTD (2026): नियम, VLTS पोर्टल, खनन और फिटनेस",
    searchTitle: "VLTD राजस्थान 2026: नया आदेश, VLTS पोर्टल, नियम",
    metaDescription:
      "राजस्थान में किसे VLTD चाहिए, राज्य का VLTS पोर्टल और एनलिस्टेड कंपनियां, बिना ट्रैकर रवन्ना न मिलने का खनन नियम, जुलाई 2026 की हड़ताल, और फिटनेस कैसे कराएं।",
    keywords: ["वीएलटीडी राजस्थान", "राजस्थान VLTD नियम", "राजस्थान VLTS पोर्टल", "ई रवन्ना जीपीएस", "खनन वाहन जीपीएस राजस्थान"],
    eyebrow: "राजस्थान",
    answer:
      "राजस्थान में बस, स्कूल वाहन, टैक्सी, कैब और नेशनल परमिट गुड्स व्हीकल में इमरजेंसी बटन वाला AIS 140 VLTD Vahan पर चालू होना चाहिए। 13 जुलाई 2026 से रजिस्ट्रेशन, स्वामित्व हस्तांतरण और नेशनल परमिट पर इसकी जांच Vahan में होती है; फिटनेस पर यह जांच केंद्रीय मंत्रालय की तय तारीख से शुरू होगी। राजस्थान का अपना बैकएंड vlts.rajasthan.gov.in है, और वही मॉडल लग सकता है जिसे कंपनी ने वहां ऑनबोर्ड किया हो। खनिज ढुलाई में भी यह ज़रूरी है: 3 जनवरी 2025 के संशोधन के अनुसार बिना ट्रैकिंग डिवाइस वाली गाड़ी को रवन्ना नहीं मिलता।",
    points: ["vlts.rajasthan.gov.in पर एनलिस्टेड कंपनी का डिवाइस लें", "खनन: ट्रैकर नहीं तो रवन्ना नहीं", "रजिस्ट्रेशन, ट्रांसफर और नेशनल परमिट पर जांच"],
    sections: [
      {
        h2: "राजस्थान में किसे VLTD चाहिए",
        list: ["पब्लिक सर्विस वाहन: बस, स्कूल बस और वैन, टैक्सी और कैब (CMVR नियम 125H)", "नेशनल परमिट गुड्स व्हीकल", "राजस्थान के खनिज नियमों के तहत खनिज ढोने वाली गाड़ियां", "प्राइवेट (सफेद प्लेट) कार और दोपहिया को ज़रूरत नहीं"],
      },
      {
        h2: "VLTD की जांच कब होती है: आदेश 05/2026",
        paras: ["परिवहन विभाग का 13 जुलाई 2026 का आदेश पहले से रजिस्टर्ड गाड़ियों पर भी लागू है।"],
        steps: [
          { title: "रजिस्ट्रेशन: अभी लागू", text: "नए रजिस्ट्रेशन, उसके नवीनीकरण और स्वामित्व हस्तांतरण पर Vahan में VLTD की जांच होती है।" },
          { title: "नेशनल परमिट: अभी लागू", text: "नियम 90 के परमिट से पहले Vahan में जांच होती है।" },
          { title: "फिटनेस और PUC: तारीख आनी बाकी", text: "यह जांच केंद्रीय मंत्रालय की तय तारीख से शुरू होगी। धौलपुर की खनन गाड़ियों पर 15 जून 2026 से लागू है। बस और टैक्सी इंतज़ार न करें: सुप्रीम कोर्ट के 13 मई 2026 के आदेश से उनकी फिटनेस के लिए चालू VLTD ज़रूरी है।" },
        ],
      },
      {
        h2: "खरीदते समय आपके अधिकार",
        list: ["GST बिल और कम से कम 1 साल का चालू SIM प्लान", "SIM प्लान का पैसा टेलीकॉम कंपनी के रेट से ज़्यादा नहीं", "ज़्यादा पैसे लिए हों तो 7 दिन में रिफंड", "एक्टिवेशन के लिए गाड़ी की फिजिकल जांच ज़रूरी नहीं"],
      },
      {
        h2: "VLTS पोर्टल और एनलिस्टेड कंपनियां",
        paras: [
          "राजस्थान परिवहन विभाग का VLT & EAS पोर्टल vlts.rajasthan.gov.in है। डिवाइस कंपनी पहले UID लेती है, वैध टाइप अप्रूवल सर्टिफिकेट (TAC) अपलोड करती है और एक बार टेस्ट पास करती है कि उसका डिवाइस राज्य बैकएंड पर चलता है। इसके बाद ही उसके डिवाइस राजस्थान की गाड़ियों पर एक्टिवेट होते हैं।",
          "15 दिसंबर 2026 को पोर्टल पर 15 रजिस्टर्ड कंपनियां दिख रही थीं। पैसे देने से पहले पूछें: यह किस कंपनी का डिवाइस है, और क्या यह मॉडल राजस्थान पोर्टल पर है? नहीं है तो एक्टिवेट नहीं होगा।",
        ],
      },
      {
        h2: "खनन वाहन: रवन्ना के लिए ट्रैकर",
        paras: ["3 जनवरी 2025 को अधिसूचित राजस्थान खनिज नियमों के संशोधन के अनुसार जिन गाड़ियों में व्हीकल लोकेशन ट्रैकिंग डिवाइस नहीं है वे खनिज नहीं ढो सकतीं और उन्हें रवन्ना (ट्रांजिट पास) नहीं मिलता। डंपर, टिपर, बजरी और मार्बल ट्रक में लोडिंग से पहले ट्रैकर चालू और रजिस्टर्ड होना चाहिए।"],
      },
      {
        h2: "जुलाई 2026 की हड़ताल",
        paras: ["VLTD नियम, परमिट और ई-चालान के खिलाफ ट्रांसपोर्टर 13 जुलाई 2026 से हड़ताल पर रहे। नया आदेश आने और कुछ मांगें माने जाने के बाद 15 जुलाई को हड़ताल खत्म हुई।"],
      },
      {
        h2: "पूरे राजस्थान में फिटमेंट",
        paras: ["NViQ राजस्थान VLTS पोर्टल पर अप्रूव्ड वेंडर है, इसलिए हमारे लगाए डिवाइस राजस्थान बैकएंड पर एक्टिवेट होते हैं। हम राजस्थान के सभी RTO क्षेत्रों में आपके यार्ड, डिपो या खदान पर AIS 140 डिवाइस लगाते हैं और Vahan पर टैग करते हैं। रेट के लिए गाड़ी नंबर WhatsApp करें।"],
      },
    ],
    faqs: [
      { q: "क्या NViQ राजस्थान में अप्रूव्ड है?", a: "हां। NViQ राजस्थान VLTS पोर्टल पर अप्रूव्ड वेंडर है, इसलिए हमारे लगाए डिवाइस राजस्थान बैकएंड पर एक्टिवेट होकर Vahan पर दिखते हैं।" },
      { q: "राजस्थान का VLTD पोर्टल कौन सा है?", a: "vlts.rajasthan.gov.in, राजस्थान परिवहन विभाग का VLT & EAS पोर्टल। कंपनियां वहां एनलिस्ट होती हैं; वाहन मालिक एनलिस्टेड कंपनी के अधिकृत डीलर से काम कराते हैं।" },
      { q: "क्या राजस्थान में ट्रक के लिए VLTD ज़रूरी है?", a: "नेशनल परमिट गुड्स व्हीकल और खनिज ढोने वाली गाड़ियों के लिए हां। धौलपुर जिले की सभी मालवाहक गाड़ियों के लिए भी हां। सिर्फ राजस्थान परमिट वाली गाड़ी हो तो अपने RTO से पक्का करें।" },
      { q: "मेरे ट्रक का रवन्ना क्यों नहीं बन रहा?", a: "जनवरी 2025 के संशोधन के बाद बिना व्हीकल लोकेशन ट्रैकिंग डिवाइस वाली गाड़ी को रवन्ना नहीं मिलता। पहले अप्रूव्ड डिवाइस लगवाकर रजिस्टर कराएं।" },
    ],
    leadTopic: "राजस्थान VLTD (नियम / VLTS / खनन)",
    related: ["vltd-status-check", "vltd-renewal", "which-vehicles-need-vltd", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-15",
    sources: [
      { name: "Rajasthan VLT & EAS portal (Transport Department)", url: "https://vlts.rajasthan.gov.in/" },
      { name: "Rajasthan Gazette: mineral rules amendment, 3 January 2025", url: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf" },
      { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" },
      { name: "Patrika: Rajasthan transporters end their strike, 15 July 2026 (Hindi)", url: "https://www.patrika.com/udaipur-news/rajasthan-transporters-end-strike-after-govt-accepts-key-demands-assures-action-on-rest-20750692" },
    ],
  },
  {
    slug: "vltd-kaise-lagwaye",
    lang: "hi",
    title: "VLTD कैसे लगवाएं: फिटनेस से पहले पूरा तरीका",
    searchTitle: "VLTD कैसे लगवाएं? फिटनेस से पहले पूरा तरीका",
    metaDescription:
      "VLTD लगवाने का पूरा तरीका: पहले देखें कि आपकी गाड़ी को ज़रूरत है या नहीं, अप्रूव्ड डिवाइस चुनें, आपकी जगह पर फिटिंग, Vahan पर टैगिंग और एक्टिवेशन, फिर फिटनेस।",
    keywords: ["vltd kaise lagwaye", "VLTD कैसे लगवाएं", "VLTD लगवाना", "gps lagwana fitness ke liye", "वीएलटीडी फिटमेंट"],
    eyebrow: "VLTD लगवाना",
    answer:
      "VLTD लगवाने के पांच कदम हैं: पहले पक्का करें कि आपकी गाड़ी को VLTD चाहिए, फिर ARAI / ICAT अप्रूव्ड डिवाइस चुनें जिसकी कंपनी आपके राज्य में एनलिस्टेड हो, टेक्नीशियन आपकी जगह पर डिवाइस और पैनिक बटन लगाता है, डीलर Vahan पर टैग करता है और राज्य बैकएंड एक्टिवेट करता है, और फिर फिटनेस या परमिट का काम होता है।",
    points: ["पहले ज़रूरत जांचें", "राज्य में एनलिस्टेड कंपनी का डिवाइस", "Vahan पर एक्टिव होने के बाद फिटनेस"],
    sections: [
      {
        h2: "पांच कदम",
        steps: [
          { title: "ज़रूरत जांचें", text: "बस, स्कूल वाहन, टैक्सी, कैब और नेशनल परमिट ट्रक में ज़रूरी है; खनन वाहनों में राज्य के खान विभाग का नियम लागू होता है।" },
          { title: "सही डिवाइस चुनें", text: "ARAI / ICAT अप्रूव्ड मॉडल, जिसकी कंपनी आपके राज्य के बैकएंड पर एनलिस्टेड हो (राजस्थान और उत्तराखंड जैसे राज्य कंपनियों को एनलिस्ट करते हैं)।" },
          { title: "आपकी जगह पर फिटिंग", text: "डिवाइस और पैनिक बटन लगभग 30–45 मिनट में लगते हैं, वायरिंग ढकी रहती है।" },
          { title: "टैगिंग और एक्टिवेशन", text: "डीलर IMEI को आपकी गाड़ी के नंबर से Vahan पर जोड़ता है, आपके मोबाइल पर OTP आता है, और राज्य बैकएंड एक्टिवेट करता है।" },
          { title: "फिटनेस या परमिट", text: "Vahan पर एक्टिवेशन दिखने के बाद RTO में फिटनेस या परमिट का काम आगे बढ़ता है।" },
        ],
      },
      {
        h2: "क्या तैयार रखें",
        list: ["RC", "बीमा और PUC", "परमिट और पिछला फिटनेस सर्टिफिकेट", "मालिक का मोबाइल नंबर, OTP के लिए"],
      },
      {
        h2: "NViQ से लगवाएं",
        paras: ["NViQ आपके घर, यार्ड या ट्रांसपोर्ट नगर में AIS 140 डिवाइस लगाता है और Vahan पर टैग करता है। गाड़ी नंबर WhatsApp करें, रेट भेजेंगे।"],
      },
    ],
    faqs: [
      { q: "VLTD लगवाने में कितना समय लगता है?", a: "फिटिंग में लगभग 30–45 मिनट। इसके बाद राज्य बैकएंड एक्टिवेट करता है, जिसका समय राज्य पर निर्भर है।" },
      { q: "क्या RTO जाना पड़ता है?", a: "डिवाइस लगवाने के लिए नहीं। टेक्नीशियन आपकी जगह आता है; RTO सिर्फ फिटनेस या परमिट के लिए जाना होता है।" },
    ],
    leadTopic: "VLTD कैसे लगवाएं (हिंदी)",
    related: ["vltd-price", "which-vehicles-need-vltd"],
    reviewed: "2026-12-02",
  },
  {
    slug: "vltd-panic-buttons",
    lang: "hi",
    title: "पैनिक बटन क्या है: गाड़ी में कीमत, सर्टिफिकेट, रिचार्ज और चालान",
    searchTitle: "गाड़ी का पैनिक बटन: कीमत, सर्टिफिकेट, रिचार्ज, चालान",
    metaDescription:
      "टैक्सी, बस और ट्रक में पैनिक बटन क्या होता है, कितने का आता है, कितने बटन लगते हैं, सर्टिफिकेट कहां से मिलता है, रिचार्ज होता है या नहीं, और न लगाने पर क्या होता है।",
    keywords: ["पैनिक बटन क्या है", "panic button kya hota hai", "panic button kitne ka hai", "taxi me panic button price", "bus me panic button kya hota hai", "panic button ka chalan", "panic button recharge"],
    eyebrow: "पैनिक बटन",
    answer:
      "पैनिक बटन गाड़ी में लगा इमरजेंसी बटन है। दबाने पर यह VLTD डिवाइस के ज़रिए राज्य के कंट्रोल रूम को अलर्ट भेजता है। सरकारी कीमत सूचियों में एक बटन ₹325 से ₹380 का है, पर यह VLTD के बिना काम नहीं करता, इसलिए असली खर्च डिवाइस, SIM प्लान और फिटिंग का है। टैक्सी, बस और नेशनल परमिट ट्रक में यह ज़रूरी है।",
    points: ["VLTD के साथ ही काम करता है", "अलग से रिचार्ज नहीं होता", "फिटनेस से पहले जांचा जाता है"],
    sections: [
      {
        h2: "कितने पैनिक बटन लगते हैं",
        paras: ["रास्ते के दोनों तरफ (बाईं और दाईं खिड़की) हर बैठने की पंक्ति/बे के लिए 1 बटन और ड्राइवर के लिए 1 अलग बटन लगता है। (ओडिशा और केरल की पुरानी तालिका में न्यूनतम संख्या 2, 3, 4 और 5 से शुरू होती है; अपने RTO से पक्का करें।)"],
        table: {
          head: ["सीटें", "ड्राइवर", "सवारी (दोनों तरफ)", "कुल"],
          rows: [
            ["5 तक (टैक्सी)", "1", "2 (आगे + पिछली पंक्ति)", "3"],
            ["6 से 7 (SUV / वैन)", "1", "3 (हर पंक्ति में 1)", "4"],
            ["8 से 13 (टेम्पो)", "1", "6 (3 बाएं + 3 दाएं)", "7"],
            ["14 से 23 (मिनीबस)", "1", "8 (4 बाएं + 4 दाएं)", "9"],
            ["24 से 35 (बस)", "1", "10 (5 बाएं + 5 दाएं)", "11"],
            ["36+ (बड़ी बस)", "1", "12–14 (6–7 दोनों तरफ)", "13–15"],
            ["ट्रक", "1", "0", "1"],
          ],
        },
      },
      {
        h2: "पैनिक बटन कितने का आता है",
        paras: [
          "इन दो राज्यों ने कीमत तय की है। इससे आप किसी भी कोटेशन की तुलना कर सकते हैं। ये NViQ के रेट नहीं हैं।",
          "बिल में डिवाइस, हर बटन, SIM प्लान और फिटिंग की रकम अलग-अलग लिखवाएं।",
        ],
        table: {
          head: ["राज्य", "VLTD", "एक पैनिक बटन", "सालाना प्लान"],
          rows: [
            ["कर्नाटक", "₹5,424", "₹325", "₹1,800"],
            ["छत्तीसगढ़ (अधिकतम, GST सहित)", "₹11,500 से ₹11,700, 1 बटन और 1 साल की e-SIM के साथ", "हर अतिरिक्त बटन ₹350 से ₹380, वायरिंग सहित", "डिवाइस की कीमत में"],
          ],
        },
      },
      {
        h2: "पैनिक बटन का सर्टिफिकेट",
        paras: ["हमें पैनिक बटन का कोई अलग सरकारी सर्टिफिकेट नहीं मिला। RTO VLTD फिटमेंट सर्टिफिकेट देखता है, क्योंकि बटन डिवाइस के साथ ही लगता और जांचा जाता है। राज्य से एक्टिवेशन होने के बाद डीलर या कंपनी इसे Vahan से डाउनलोड करती है। उनसे PDF मांगें और गाड़ी नंबर, चेसिस नंबर और IMEI मिला लें।"],
      },
      {
        h2: "क्या पैनिक बटन का रिचार्ज होता है?",
        paras: [
          "बटन में अपनी SIM नहीं होती, इसलिए उसका अलग रिचार्ज नहीं होता। रिचार्ज VLTD के SIM प्लान का होता है, जो डिवाइस की कंपनी, डीलर या राज्य के पोर्टल से होता है।",
          "प्लान खत्म हो जाए तो बटन दबाने पर अलर्ट कंट्रोल रूम तक नहीं पहुंचता। फिटनेस के समय e-SIM अगली फिटनेस की तारीख तक वैध होनी चाहिए।",
        ],
      },
      {
        h2: "पैनिक बटन न हो तो चालान कितने का है?",
        paras: [
          "मोटर वाहन कानून में सिर्फ पैनिक बटन के नाम से कोई अलग जुर्माना नहीं है। दो आम धाराएं लग सकती हैं: धारा 177, पहली बार ₹500 तक और दोबारा ₹1,500 तक; और सड़क सुरक्षा मानकों की धारा 190(2), ₹10,000 तक जुर्माना, 3 महीने तक जेल, या दोनों। मौके पर लगने वाली रकम हर राज्य खुद तय करता है।",
          "बड़ा नुकसान काम रुकने का है: Vahan पर डिवाइस और बटन दिखे बिना फिटनेस और परमिट नहीं मिलता।",
        ],
      },
      {
        h2: "बटन की जांच कैसे होती है",
        steps: [
          { title: "फिटिंग के समय", text: "टेक्नीशियन बटन दबाता है और डीलर देखता है कि अलर्ट आया या नहीं।" },
          { title: "एक्टिवेशन से पहले", text: "राज्य का मॉनिटरिंग सेंटर पैनिक बटन का अलर्ट जांचता है।" },
          { title: "फिटनेस और परमिट पर", text: "RTO देखता है कि VLTD और इमरजेंसी बटन Vahan पर सही दिख रहे हैं।" },
        ],
      },
      {
        h2: "बटन काम नहीं कर रहा?",
        paras: ["WhatsApp पर गाड़ी नंबर भेजें। NViQ डिवाइस और बटन की जांच करके वायरिंग ठीक करता है। पुरानी कंपनी आपके राज्य में सेवा न दे रही हो तो डिवाइस बदलता है।"],
      },
    ],
    faqs: [
      { q: "गाड़ी में पैनिक बटन क्या होता है?", a: "यह इमरजेंसी बटन है। खतरे में दबाने पर गाड़ी की लोकेशन के साथ अलर्ट राज्य के कंट्रोल रूम को जाता है।" },
      { q: "क्या प्राइवेट कार में पैनिक बटन ज़रूरी है?", a: "नहीं। नियम टैक्सी और बस जैसी सवारी गाड़ियों और नेशनल परमिट वाली माल गाड़ियों के लिए है।" },
      { q: "क्या सिर्फ पैनिक बटन खरीदकर लगा सकते हैं?", a: "अगर VLTD पहले से चालू है और सिर्फ बटन खराब है, तो हां। VLTD न हो तो अकेला बटन अलर्ट नहीं भेज सकता और फिटनेस में काम नहीं आएगा।" },
      { q: "टैक्सी में कितने पैनिक बटन चाहिए?", a: "5-सीटर टैक्सी में कम से कम 3 (1 ड्राइवर + 1 आगे सवारी + 1 पिछली पंक्ति) और 3-पंक्ति वाली 7-सीटर में 4 बटन।" },
    ],
    leadTopic: "पैनिक बटन और VLTD (हिंदी)",
    related: ["vltd-price", "vltd-certificate", "vltd-renewal", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-17",
    sources: [
      KA_PRICE,
      CG_PRICE,
      MV_ACT_2019,
      FITNESS_2026,
      SC_2026,
      { name: "Odisha: SOP for VLT devices (panic buttons by seating capacity)", url: "https://vltd.odishatransport.gov.in/SOP_VLTD_REGISTRATION.pdf" },
      { name: "Kerala Motor Vehicles Department: vehicle tracking guidelines, 2018", url: "http://surakshamitr.org/files/Guidelines_VTMS.pdf" },
    ],
  },
  {
    slug: "gps-tracker-battery-drain-wiring-fixes",
    lang: "hi",
    title: "GPS ट्रैकर से ट्रक की बैटरी डाउन? वायरिंग और अलर्ट के समाधान",
    searchTitle: "GPS ट्रैकर से ट्रक बैटरी डाउन? वायरिंग और अलर्ट ठीक करें",
    metaDescription:
      "GPS ट्रैकर की वजह से ट्रक की बैटरी खत्म हो रही है? AIS-140 VLTD में गलत इग्निशन वायरिंग, मेन पावर कट अलर्ट और बैटरी ड्रेन को स्टेप-बाय-स्टेप ठीक करें।",
    keywords: [
      "GPS tracker battery drain",
      "GPS tracker ignition wire problem",
      "main power disconnected alert GPS",
      "VLTD battery drain truck",
      "GPS tracker wiring 24V truck",
      "ignition always on GPS tracker",
    ],
    eyebrow: "वायरिंग और बैटरी जांच",
    answer:
      "सही लगा AIS-140 VLTD स्वस्थ ट्रक या बस की बैटरी डाउन नहीं करता। बैटरी खत्म होने की मुख्य वजह गलत वायरिंग है — खासकर इग्निशन तार का लगातार 12V/24V सप्लाई से जुड़ा होना, जिससे डिवाइस रात भर सोता नहीं। मेन पावर को फ्यूज़्ड कॉन्स्टेंट लाइन, इग्निशन को सही ACC तार और अर्थिंग को साफ चेसिस पर जोड़ें।",
    points: [
      "मेन पावर (+) फ्यूज़ के साथ लगातार 12V/24V सप्लाई पर",
      "इग्निशन तार सही ACC पर (चाबी बंद पर 0V)",
      "अर्थिंग (–) साफ, बिना पेंट वाले चेसिस पॉइंट पर",
    ],
    sections: [
      {
        h2: "सारांश तालिका: समस्या, कारण और समाधान",
        table: {
          head: ["समस्या", "संभावित कारण", "समाधान"],
          rows: [
            ["2–3 दिन खड़ी रहने पर बैटरी डेड", "इग्निशन तार कॉन्स्टेंट सप्लाई पर, डिवाइस स्लीप मोड में नहीं जाता", "इग्निशन तार को सही ACC/इग्निशन-स्विच्ड लाइन पर बदलें"],
            ["ऐप में रात भर 'Ignition ON' दिखना", "वही कारण", "इग्निशन तार को सही ACC लाइन पर जोड़ें"],
            ["हर बार चाबी बंद पर 'Main power disconnected' अलर्ट", "मेन पावर कॉन्स्टेंट की जगह ACC पर जुड़ी है", "मेन पावर (+) को फ्यूज़्ड कॉन्स्टेंट सप्लाई पर जोड़ें"],
            ["मास्टर स्विच बंद करने पर पावर-कट अलर्ट", "पावर बैटरी आइसोलेटर के बाद से ली गई है", "इंस्टॉलर से वायरिंग तय करें; राज्य बैकएंड नियम देखें; टेम्पर से बचें"],
            ["इंजन स्टार्ट (क्रैंक) करते समय डिवाइस रीस्टार्ट", "वोल्टेज ड्रॉप, ढीली अर्थिंग, पतला तार", "बेहतर अर्थिंग, सही फ्यूज़ होल्डर और बैटरी जांच कराएं"],
            ["पार्किंग के कुछ घंटे बाद लोकेशन रुक जाना", "आंतरिक बैकअप बैटरी खत्म (मेन पावर कट)", "मेन पावर बहाल करें; बैकअप बैटरी सिर्फ ~4 घंटे के लिए होती है"],
            ["'Low battery' अलर्ट", "गाड़ी की बैटरी कमज़ोर या डिवाइस बैटरी पुरानी", "गाड़ी की बैटरी टेस्ट कराएं; प्रदाता से डिवाइस बैटरी जांचें"],
            ["'Device tampered' अलर्ट", "तार काटे गए, बॉक्स खुला या पैनिक बटन वायरिंग हिली", "हार्नेस जांचें; तार न काटें, यह राज्य बैकएंड पर रिपोर्ट होता है"],
            ["चलते समय बार-बार Ignition ON/OFF फ्लिकर", "ढीला इग्निशन टैप या जंग लगा कनेक्टर", "सही क्रिम्प/सोल्डर करके हीट-श्रिंक से सुरक्षित करें"],
          ],
        },
      },
      {
        h2: "ये 3 तार 90% समस्याएं पैदा करते हैं",
        paras: [
          "सुरक्षा नोट: कमर्शियल गाड़ियों में वायरिंग का काम प्रशिक्षित ऑटो-इलेक्ट्रीशियन या VLTD प्रदाता के टेक्नीशियन से ही कराएं। किसी भी तार को काटने से पहले बैटरी का नेगेटिव टर्मिनल हटा दें।",
        ],
        table: {
          head: ["तार", "कहां जुड़ना चाहिए", "आम गलत कनेक्शन"],
          rows: [
            ["मेन पावर (+)", "इनलाइन फ्यूज़ के साथ कॉन्स्टेंट बैटरी सप्लाई", "ACC/इग्निशन तार (चाबी बंद पर पावर-कट अलर्ट)"],
            ["अर्थिंग / ग्राउंड (–)", "साफ, बिना पेंट वाला चेसिस या बैटरी नेगेटिव", "पेंट वाला बोल्ट, जंग लगा पैनल या प्लास्टिक ब्रैकेट"],
            ["इग्निशन / ACC", "ऐसा तार जिसमें सिर्फ चाबी ON पर करंट आए", "कॉन्स्टेंट सप्लाई (डिवाइस कभी सोता नहीं -> बैटरी ड्रेन)"],
          ],
        },
      },
      {
        h2: "बैटरी ड्रेन जांचने के 7 आसान कदम",
        steps: [
          { title: "पहले ऐप चेक करें (5 मिनट)", text: "पिछली रात की ट्रिप/हिस्ट्री रिपोर्ट देखें। अगर गाड़ी खड़ी रहने पर भी रात भर Ignition ON और हर कुछ सेकंड में पॉइंट दिख रहे हैं, तो इग्निशन तार कॉन्स्टेंट सप्लाई पर है।" },
          { title: "गाड़ी की बैटरी खुद जांचें", text: "इंजन कम से कम 1 घंटे बंद रखने के बाद प्रत्येक 12V बैटरी पर वोल्टेज मापें (~12.6V+ स्वस्थ, ~12.2V आधा चार्ज, 12.0V से नीचे कम)। 24V ट्रक में दोनों बैटरी अलग जांचें और 2–3 साल से पुरानी बैटरी का लोड टेस्ट कराएं।" },
          { title: "इग्निशन तार की जांच", text: "मल्टीमीटर को DC वोल्ट पर रखें। चाबी OFF पर 0V और चाबी ON पर बैटरी वोल्टेज (~12V या 24V) आना चाहिए। चाबी OFF पर भी वोल्टेज आए तो उसे सही ACC लाइन पर बदलें।" },
          { title: "मेन पावर तार की जांच", text: "चाबी OFF और ON दोनों में बैटरी वोल्टेज दिखना चाहिए। अगर चाबी OFF पर 0V हो जाए तो मेन पावर ACC पर है — इसे फ्यूज़्ड कॉन्स्टेंट सप्लाई पर जोड़ें।" },
          { title: "अर्थिंग (ग्राउंड) जांचें", text: "पावर चालू रहते समय डिवाइस के ग्राउंड तार और बैटरी नेगेटिव के बीच वोल्टेज ~0V होना चाहिए। ज़्यादा रीडिंग दिखे तो पेंट खुरचकर साफ धातु पर रिंग टर्मिनल से कसें।" },
          { title: "स्लीप करंट मापें (वर्कशॉप)", text: "चाबी OFF के 15–20 मिनट बाद मेन पावर फ्यूज़ पर सीरीज में एम्पियर मापें और डेटाशीट के स्लीप करंट से मिलाएं।" },
          { title: "ऐप में पुष्टि करें", text: "चाबी ON पर 1 मिनट में Ignition ON दिखे और चाबी OFF पर बिना 'Main power disconnected' अलर्ट के Ignition OFF दिखे।" },
        ],
      },
      {
        h2: "NViQ आपकी कैसे मदद करता है",
        paras: [
          "फ्लिट में बैटरी ड्रेन की ज़्यादातर शिकायतें जल्दबाज़ी में की गई वायरिंग से आती हैं, डिवाइस से नहीं। NViQ के AIS-140 VLTD इंस्टॉलेशन में फ्यूज़्ड कॉन्स्टेंट पावर, सही इग्निशन टैप और साफ चेसिस ग्राउंड की मीटर जांच के बाद ही हैंडओवर होता है।",
          "NViQ ऐप में इग्निशन स्थिति, मेन पावर अलर्ट, बैटरी वोल्टेज और टेम्पर अलर्ट एक ही स्क्रीन पर दिखते हैं, ताकि गलत वायरिंग अगली ही सुबह पकड़ में आ जाए।",
        ],
      },
    ],
    faqs: [
      { q: "क्या GPS ट्रैकर ट्रक की बैटरी डाउन करता है?", a: "सही वायरिंग वाला AIS-140 ट्रैकर स्लीप मोड में बहुत कम बिजली लेता है और स्वस्थ बैटरी डाउन नहीं करता। ड्रेन का मतलब आमतौर पर इग्निशन तार कॉन्स्टेंट सप्लाई पर होना या बैटरी का कमज़ोर होना है।" },
      { q: "मेरे GPS में इग्निशन हमेशा ON क्यों दिखता है?", a: "इग्निशन तार कॉन्स्टेंट 12V/24V सप्लाई से जुड़ा है। मल्टीमीटर से जांचें: चाबी OFF पर 0V आना चाहिए। इसे सही ACC/इग्निशन लाइन पर बदलें।" },
      { q: "'Main power disconnected' अलर्ट का क्या मतलब है?", a: "डिवाइस को गाड़ी से मेन सप्लाई मिलनी बंद हो गई है — मास्टर स्विच बंद होने, फ्यूज़ उड़ने, ढीले तार या ACC पर मेन पावर जुड़ने से ऐसा होता है। इसके बाद डिवाइस ~4 घंटे की बैकअप बैटरी पर चलता है।" },
      { q: "क्या बैटरी बचाने के लिए रात में VLTD का तार निकाल सकते हैं?", a: "VLTD गाड़ियों में नहीं। तार निकालने से राज्य बैकएंड पर पावर-कट और टेम्पर अलर्ट जाते हैं और Vahan पर VLTD निष्क्रिय दिख सकता है, जिससे फिटनेस और परमिट रुक जाता है।" },
    ],
    leadTopic: "GPS बैटरी ड्रेन और VLTD वायरिंग सुधार (हिंदी)",
    related: ["vltd-not-showing-in-vahan", "vltd-replacement", "vltd-certificate", "vltd-panic-buttons"],
    reviewed: "2026-12-17",
  },
];

export const GUIDES: Guide[] = [...COMPLIANCE_GUIDES_EN, ...EN, ...LOCAL_GUIDES_EN, ...SEARCH_GUIDES_EN, ...RTO_GUIDES_EN, ...CHALLAN_GUIDES_EN];
export const GUIDES_HI: Guide[] = [...HI, ...SEARCH_GUIDES_HI, ...RTO_GUIDES_HI, ...CHALLAN_GUIDES_HI];

export function getGuide(slug: string, lang: "en" | "hi" = "en"): Guide | undefined {
  return (lang === "hi" ? GUIDES_HI : GUIDES).find((g) => g.slug === slug);
}

export function hasHindiGuide(slug: string): boolean {
  return GUIDES_HI.some((g) => g.slug === slug);
}
