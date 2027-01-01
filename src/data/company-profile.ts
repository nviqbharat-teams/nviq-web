// Content of the NViQ company profile (/profile) and its PDF brochure.
// One profile for every client: no customer name, no vehicle count, no price.
//
// Rules for this file:
// - Every line is backed by the live site (/vltd, /services, /rto-services, /about) or by the
//   NViQ backend and Android app code (see docs/PROFILE_FACT_CHECK.md for where each one is).
// - No invented numbers, clients, awards or approvals. An approval is named only for the
//   state where it is held (src/lib/approvals.ts).
// - Short, warm, plain English. No superlatives.
import { SALES_PHONE_DISPLAY, SALES_PHONE_E164, SITE_DISPLAY, SITE_URL, SUPPORT_PHONE_DISPLAY, SUPPORT_TEL_HREF, whatsappHref } from "@/lib/contact";
import { STATE_APPROVALS } from "@/lib/approvals";

export const BROCHURE_FILE = "nviq-company-profile";
export const BROCHURE_PATH = `/brochures/${BROCHURE_FILE}.pdf`;

export const CONTACT = {
  phone: SALES_PHONE_DISPLAY,
  tel: `tel:${SALES_PHONE_E164}`,
  support: SUPPORT_PHONE_DISPLAY,
  supportTel: SUPPORT_TEL_HREF,
  site: SITE_DISPLAY,
  siteUrl: SITE_URL,
  email: "team@naviqbharat.com",
  address: "320, 3rd floor, Wonder Mall, Company Bagh Road, Katla, Sector 7, Alwar, Rajasthan 301001",
  hours: "Monday to Saturday, 9 am to 7 pm",
  whatsapp: whatsappHref("Hi NViQ, I would like to know more about your services."),
};

export const COMPANY = "NViQ Bharat Technology Pvt. Ltd.";

/** Company details shown on the last page (supplied by the owner 2026-12-28; capital is not shown). */
export const COMPANY_DETAILS = [
  ["Legal name", "NViQ Bharat Technology Private Limited"],
  ["CIN", "U62099RJ2026PTC113523"],
  ["GSTIN", "08AALCN5488M1ZJ"],
  ["Incorporated", "19 April 2026, registered with ROC Jaipur"],
  ["Registered office", CONTACT.address],
] as const;

export const COVER = {
  headline: ["Safe on the road.", "Right on paper."],
  sub: "AIS 140 VLTD, live tracking and RTO services for commercial vehicles in India.",
  tag: "Company profile",
};

export const WHO = {
  label: "Who we are",
  title: "One team for your vehicle and its papers.",
  body: [
    `${COMPANY} is based in Alwar, Rajasthan. We fit AIS 140 VLTD devices, run a live tracking app, and handle RTO work such as fitness, permits and transfers.`,
    "You speak to one team, from the first message to the yearly renewal.",
  ],
  facts: [
    ["Fitted where your vehicle is", "At your yard, depot, mine or home."],
    ["Device and paperwork together", "No second person to find."],
    ["Built and run by us", "The app and the platform behind it are our own."],
  ],
};

export const PROMISE = {
  label: "Our promise",
  title: "Your satisfaction comes before everything.",
  points: [
    ["One point of contact", "One team for your device, your papers and your questions."],
    ["Clear cost first", "You know the cost, in writing, before any work starts."],
    ["Real people on WhatsApp", "Message us and a person replies. No ticket queues."],
    ["Care after fitting", "We stay with you once the device is on the road."],
  ],
};

export const SERVICES = {
  label: "Everything we do",
  title: "From the first device to the yearly renewal.",
  groups: [
    {
      name: "Fit and comply",
      items: [
        "AIS 140 VLTD with panic button",
        "Fitting at your yard, depot or home",
        "Vahan tagging and activation",
        `State backend activation: approved vendor on the Rajasthan VLTS portal`,
      ],
    },
    {
      name: "Track and protect",
      items: [
        "Live map of every vehicle",
        "Trip history and route replay",
        "Alerts for overspeed, geofence, ignition, idling and more",
        "Engine lock from your phone",
        "Live location link you can share",
      ],
    },
    {
      name: "Run your fleet",
      items: [
        "Fleet and vehicle reports",
        "Team access with roles and permissions",
        "Vehicle documents kept in one place",
        "Support tickets inside the app",
      ],
    },
    {
      name: "Paperwork and RTO",
      items: [
        "Fitness certificate",
        "Permits",
        "Registration and RC transfer",
        "NOC and inter-state transfer",
        "Road tax and tax clearance",
        "Hypothecation removal",
        "Challan help",
        "Insurance renewal",
      ],
    },
    {
      name: "Partners and tools",
      items: [
        "Partner programme for RTO agents and dealers",
        "Free tools: AIS 140 checker, panic button calculator, fitness checklist, challan estimator",
      ],
    },
  ],
};

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.nviqbharat.nviqapp";

export const TECH = {
  label: "Our technology",
  title: "One app for every vehicle.",
  sub: "The NViQ VLTD app shows you where your vehicles are, how they are driven and what needs your attention.",
  app: {
    name: "NViQ VLTD app",
    tag: "For Android",
    items: [
      "Live map of every vehicle",
      "Trip history and route replay",
      "Alerts for overspeed, geofence, ignition and more",
      "Geofences you set on the map",
      "Engine lock from your phone",
      "A live link you can share",
      "Fleet reports and team access",
    ],
  },
  play: {
    title: "Get the app on Google Play",
    text: "Search for NViQ VLTD, or scan the code.",
    button: "Open Google Play",
    qrCaption: "Scan for the Android app",
  },
};

export const SERVE = {
  label: "Who we serve",
  title: "From one vehicle to a full fleet.",
  items: [
    ["Goods trucks and transporters", "Fitness, permits and tracking for trucks of every size."],
    ["Mining tippers and dumpers", "Devices fitted at the mine or yard."],
    ["Buses and school vans", "AIS 140 with panic buttons, matched to the seats."],
    ["Taxis and cabs", "VLTD fitted and tagged on Vahan."],
    ["Vehicle dealers", "VLTD fitted before registration, at your showroom."],
    ["RTO agents and consultants", "A partner programme with dealer rates and technician support."],
  ],
};

export const HOW = {
  label: "How we work with you",
  title: "Simple steps. No surprises.",
  steps: [
    ["Tell us what you need", "Send a message on WhatsApp or call. Share your vehicle numbers."],
    ["Cost in writing", "We check Vahan and send a written price that lists what it covers."],
    ["We come to you", "Our technician fits the device where the vehicle is parked."],
    ["Tagged and active", "We tag it on Vahan and confirm it is activated."],
    ["Track and renew", "Watch the vehicle live. We remind you before the plan is due."],
  ],
};

export const WHY = {
  label: "Why NViQ",
  title: "Reasons you can check.",
  items: [
    ["Approved in Rajasthan", `Approved vendor on the Rajasthan VLTS portal (${STATE_APPROVALS.rajasthan.portal}).`],
    ["Fitted at your site", "A technician comes to you."],
    ["Device and paperwork, one team", "VLTD and RTO work under one roof."],
    ["One yearly plan", "Device, panic button, SIM and data, fitting and Vahan activation."],
    ["Our own app and platform", "We fix and improve them ourselves."],
  ],
};

export const SUPPORT = {
  label: "After the sale",
  title: "We do not disappear after fitting.",
  items: [
    ["Alerts on your phone", "Know when something needs your attention."],
    ["A live link to share", "Show a customer or a family where the vehicle is."],
    ["WhatsApp support", CONTACT.hours + "."],
    ["Support inside the app", "Raise a ticket and follow it to the end."],
    ["Renewal reminders", "Before the plan is due, so tracking stays active."],
  ],
};

export const NEXT = {
  label: "Next step",
  title: "Tell us what you drive. We will take it from there.",
  sub: "A message on WhatsApp is enough to start.",
  qrCaption: "Scan to message us on WhatsApp",
};

export const IMAGES = {
  cover: { file: "/profile/truck-dusk.jpg", alt: "A decorated goods truck on an Indian highway at dusk" },
  who: { file: "/profile/buses-sunset.jpg", alt: "Two buses parked in a field at sunset" },
  serve: { file: "/profile/tipper-dusk.jpg", alt: "A tipper truck at a yard under a dusk sky" },
  support: { file: "/profile/bus-red.jpg", alt: "A bus on an Indian road in morning light" },
  contact: { file: "/profile/taxi-evening.jpg", alt: "A taxi on a palm-lined road in the evening" },
};

/** Where each free-licence photo comes from. Unsplash licence: free for commercial use, no attribution needed. */
export const IMAGE_CREDITS = [
  ["truck-dusk.jpg", "Gowtham AGM", "https://unsplash.com/photos/82rfXKNSNOY"],
  ["tipper-dusk.jpg", "Bharath S", "https://unsplash.com/photos/teB54jsTM6E"],
  ["bus-red.jpg", "Saket Panbude", "https://unsplash.com/photos/lqReCDUmUE4"],
  ["buses-sunset.jpg", "Krish Krish", "https://unsplash.com/photos/bjczz4A6q5U"],
  ["taxi-evening.jpg", "Subhro Vision", "https://unsplash.com/photos/ty3OJABYw1w"],
] as const;
