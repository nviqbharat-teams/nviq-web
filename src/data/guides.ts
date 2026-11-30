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
// - No prices (site rule): prices are shared on WhatsApp / phone.

export type GuideSection = {
  h2: string;
  paras?: string[];
  list?: string[];
  steps?: { title: string; text: string }[];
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

const EN: Guide[] = [
  {
    slug: "vltd-not-showing-in-vahan",
    lang: "en",
    title: "VLTD not showing in Vahan at fitness? Causes and the same-day fix",
    searchTitle: "VLTD Not Showing in Vahan? Fix It Before Fitness",
    metaDescription:
      "Fitness stuck because your VLTD is not showing in Vahan? The 7 common causes (device not tagged, activation not received, SIM or subscription expired, panic button fault) and how to fix each one today.",
    keywords: ["VLTD not showing in Vahan", "VLTD details not updated in Vahan", "fitness pending VLTD", "VLTD activation pending", "AIS 140 not showing Vahan"],
    eyebrow: "Fitness stuck? Start here",
    answer:
      "A VLTD shows in Vahan only after three things happen: the device is registered on Vahan by its manufacturer, it is tagged to your vehicle's registration or chassis number, and the state backend sends its activation to Vahan. If any of the three is missing, the RTO sees no VLTD and fitness cannot go ahead. Most cases are fixed the same day by the dealer who fitted the device, or by refitting an approved device that is properly tagged.",
    points: ["Check the 7 causes below in order", "Most fixes take hours, not days", "Have your RC and device IMEI ready"],
    sections: [
      {
        h2: "How a VLTD reaches Vahan",
        paras: [
          "Knowing the chain makes the problem easy to find. Each step is done by a different party, and the RTO only sees the end result.",
        ],
        steps: [
          { title: "Manufacturer registers the device", text: "The device maker uploads make, model, unique ID, IMEI and SIM (ICCID) details to Vahan. Only registered devices can be tagged to a vehicle." },
          { title: "Dealer fits and tags it", text: "The authorised dealer fits the device and panic buttons, then links the device IMEI to your registration or chassis number in Vahan and the state backend. Your mobile number is verified by OTP." },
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
          "NViQ fits ARAI / ICAT certified AIS 140 devices at your location and updates the fitment certificate on Vahan in about 1 hour, so fitness can continue the same day. Send your vehicle number on WhatsApp and we check what is missing first.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the RTO say VLTD is not available for my vehicle?", a: "Vahan has no activated VLTD tagged to your registration or chassis number. Either the device was never tagged, was tagged to a wrong number, or its activation has not reached Vahan from the state backend." },
      { q: "How long does it take for a VLTD to show in Vahan?", a: "When the device is working and tagged correctly, activation usually reaches Vahan within hours. Delays of days usually mean the device is not sending data or the tagging has an error." },
      { q: "Can I fix the Vahan VLTD problem myself?", a: "No. Tagging and activation are done only by the manufacturer or its authorised dealer. You can speed it up by giving them your RC details, the device IMEI and your OTP mobile number." },
      { q: "My VLTD worked last year. Why is fitness blocked now?", a: "The yearly subscription or SIM plan has most likely expired, or the device has stopped sending data. Renew through the manufacturer or dealer and get a renewal certificate before the fitness test." },
      { q: "Do I need a new device if my dealer has closed?", a: "Not always. Another authorised dealer of the same manufacturer may be able to service it. If the manufacturer is not active in your state, fitting a new approved device is often faster." },
    ],
    leadTopic: "VLTD not showing in Vahan (fitness stuck)",
    related: ["vltd-certificate", "vltd-renewal", "vltd-inspection-checklist"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-certificate",
    lang: "en",
    title: "How to get the VLTD fitment certificate (Vahan), step by step",
    searchTitle: "VLTD Certificate: How to Get & Download It (Vahan)",
    metaDescription:
      "The VLTD fitment certificate is downloaded from Vahan by the device's manufacturer or authorised dealer after activation. Step-by-step process, documents, timelines and what to do if it is delayed.",
    keywords: ["VLTD certificate", "VLTD certificate download", "VLTD fitment certificate Vahan", "AIS 140 certificate", "VLTD certificate for fitness"],
    eyebrow: "VLTD certificate",
    answer:
      "The VLTD fitment certificate comes from Vahan, but you do not download it yourself in most states. After your device is fitted, tagged to your vehicle and activated by the state backend, the device's manufacturer or authorised dealer downloads the certificate from Vahan and gives it to you. Some states also let the owner download it from the state VLTD backend portal.",
    points: ["Issued only after activation", "Downloaded by the manufacturer or dealer", "Needed for fitness, permit and new registration"],
    sections: [
      {
        h2: "Steps to get the certificate",
        steps: [
          { title: "Choose an approved device", text: "Pick an AIS 140 device whose model is approved (ARAI / ICAT) and accepted by your state." },
          { title: "Give documents to the dealer", text: "RC, owner KYC and a mobile number for OTP." },
          { title: "Fitment and tagging", text: "The dealer fits the device and panic buttons, then tags the device IMEI to your registration or chassis number." },
          { title: "Activation", text: "The state backend confirms the device is sending data and the panic button works, then sends the activation to Vahan." },
          { title: "Inspection, where required", text: "Some states need a motor vehicle inspector to approve the fitment in an app first." },
          { title: "Certificate download", text: "The manufacturer or dealer downloads the VLTD fitment certificate from Vahan and shares it with you." },
        ],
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
          "Mineral transit passes in states with mining portal rules (for example Rajasthan DMG, MP Khanij, Gujarat i-Khanij, Haryana e-Ravanna)",
        ],
      },
      {
        h2: "If the certificate is delayed",
        paras: [
          "A delay almost always means activation has not reached Vahan. See the 7 causes in our guide on VLTD not showing in Vahan. NViQ fits approved devices at your location and updates the certificate on Vahan in about 1 hour.",
        ],
      },
    ],
    faqs: [
      { q: "Can the owner download the VLTD certificate from Vahan?", a: "In most states the certificate on Vahan is downloaded by the manufacturer or its authorised dealer. Some states, such as Odisha, also let the owner download a fitment certificate from the state backend portal." },
      { q: "Is the VLTD certificate the same as the device's ARAI certificate?", a: "No. The ARAI / ICAT certificate approves the device model. The VLTD fitment certificate proves that an approved device is fitted, tagged and active on your specific vehicle." },
      { q: "Is the VLTD certificate valid forever?", a: "The fitment stays valid while the device works and its subscription is active. Many states expect the subscription to be renewed every year before the fitness test." },
      { q: "How fast can I get the VLTD certificate?", a: "When the device is approved and working, the certificate can be ready the same day. NViQ updates it on Vahan in about 1 hour after fitment." },
    ],
    leadTopic: "VLTD fitment certificate",
    related: ["vltd-not-showing-in-vahan", "which-vehicles-need-vltd", "vltd-renewal"],
    reviewed: REVIEWED,
  },
  {
    slug: "what-is-vltd",
    lang: "en",
    title: "What is VLTD? The AIS 140 tracker explained for vehicle owners",
    searchTitle: "What Is VLTD? AIS 140 Tracker & Panic Button Explained",
    metaDescription:
      "VLTD (Vehicle Location Tracking Device) is a GPS tracker with emergency panic buttons, built to the AIS 140 standard and required by CMVR Rule 125H on public service and national-permit vehicles. What it does and who needs it.",
    keywords: ["what is VLTD", "VLTD full form", "VLTD meaning", "AIS 140 meaning", "VLTD device"],
    eyebrow: "VLTD basics",
    answer:
      "VLTD stands for Vehicle Location Tracking Device. It is a GPS tracker with emergency (panic) buttons, built to the AIS 140 standard, that sends the vehicle's live location to the state's monitoring centre. Under CMVR Rule 125H, public service vehicles (buses, taxis, school buses) and national-permit goods vehicles must have one, and the RTO checks it on Vahan before fitness, permit and registration.",
    points: ["Full form: Vehicle Location Tracking Device", "Standard: AIS 140", "Rule: CMVR 125H"],
    sections: [
      {
        h2: "What a VLTD does",
        list: [
          "Sends live GPS location to the state monitoring centre and the owner's app",
          "Emergency panic buttons send an alert with the location when pressed",
          "Works on a SIM with a data plan, so it needs an active subscription",
          "Is registered on Vahan and tagged to one vehicle",
        ],
      },
      {
        h2: "VLTD vs a normal GPS tracker",
        paras: [
          "Any GPS tracker shows location. A VLTD is a GPS tracker whose model has been tested and approved to AIS 140 by an agency such as ARAI or ICAT, has panic buttons, and is registered on Vahan. Only a VLTD counts for fitness and permits.",
        ],
      },
      {
        h2: "Who needs one",
        list: [
          "Buses (stage, contract, tourist), school and college buses",
          "Taxis and cabs (yellow plate), tourist taxis, tempo travellers",
          "National-permit trucks, tankers and trailers",
          "Mining dumpers and tippers in states with mining portal rules",
          "Not required: two-wheelers, three-wheelers, e-rickshaws and vehicles that need no permit",
        ],
      },
      {
        h2: "Not sure about your vehicle?",
        paras: ["Use our free AIS 140 checker: pick your vehicle, state and permit and get a clear answer with the reason."],
      },
    ],
    faqs: [
      { q: "What is the full form of VLTD?", a: "Vehicle Location Tracking Device. It is usually fitted together with emergency (panic) buttons, so you may also see 'VLT device with emergency button'." },
      { q: "What is AIS 140?", a: "AIS 140 is the Automotive Industry Standard for intelligent transport systems in public transport vehicles. It sets how vehicle tracking devices and emergency buttons must work." },
      { q: "Is VLTD mandatory for private cars?", a: "No. Private (white plate) cars and vehicles that need no permit are exempt under Rule 125H." },
      { q: "How many panic buttons are needed?", a: "It depends on the vehicle. As one example, the West Bengal SOP asks for one dedicated driver button in national-permit trucks and multiple buttons along both sides of a bus." },
    ],
    leadTopic: "AIS 140 VLTD (general enquiry)",
    related: ["which-vehicles-need-vltd", "check-approved-vltd", "vltd-price"],
    reviewed: REVIEWED,
  },
  {
    slug: "which-vehicles-need-vltd",
    lang: "en",
    title: "Which vehicles need VLTD? Rule 125H explained",
    searchTitle: "Which Vehicles Need VLTD? CMVR Rule 125H Explained",
    metaDescription:
      "CMVR Rule 125H: buses, school buses, taxis, cabs and national-permit goods vehicles need an AIS 140 VLTD with panic buttons. Two-wheelers, three-wheelers, e-rickshaws and non-permit vehicles are exempt. Check your vehicle in 10 seconds.",
    keywords: ["VLTD mandatory vehicles", "rule 125H CMVR", "VLTD mandatory for goods vehicle", "is VLTD compulsory", "VLTD for truck"],
    eyebrow: "Is it mandatory for me?",
    answer:
      "Under CMVR Rule 125H, an AIS 140 VLTD with emergency buttons is mandatory for public service vehicles (buses, school buses, taxis and cabs) and for national-permit goods vehicles. Two-wheelers, three-wheelers, e-rickshaws and vehicles that do not need a permit are exempt. Mining states such as Rajasthan, MP, Gujarat and Haryana also require it on vehicles carrying minerals.",
    points: ["Buses, taxis, school buses: yes", "National-permit trucks: yes", "Two/three-wheelers, e-rickshaws: no"],
    sections: [
      {
        h2: "Quick table",
        list: [
          "School bus / van: required",
          "Bus (stage, contract, tourist): required",
          "Taxi / cab / tourist taxi: required",
          "Truck, tanker, trailer with national permit: required",
          "Goods vehicle with state permit: depends on your state's notification",
          "Mining dumper / tipper: required in states with mining portal rules",
          "Ambulance: check your state's notification",
          "Private car, two-wheeler, three-wheeler, e-rickshaw: not required",
        ],
      },
      {
        h2: "When the RTO checks it",
        paras: ["The RTO checks for an activated VLTD on Vahan during fitness certificate renewal, permit issue or renewal, and registration of a new public service vehicle. Without it these applications do not move forward."],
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
    related: ["what-is-vltd", "vltd-certificate", "vltd-inspection-checklist"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-renewal",
    lang: "en",
    title: "VLTD renewal: the yearly subscription you need before fitness",
    searchTitle: "VLTD Renewal: Yearly Subscription Before Fitness",
    metaDescription:
      "A VLTD needs an active data subscription. Many states, such as West Bengal, ask owners to renew it every year before the fitness test and get a renewal certificate. How renewal works and what happens if it lapses.",
    keywords: ["VLTD renewal", "VLTD subscription renewal", "AIS 140 renewal", "VLTD SIM recharge", "VLTD annual charges"],
    eyebrow: "VLTD renewal",
    answer:
      "Your VLTD needs an active SIM and data subscription to send location to the state backend. If it lapses, the device stops reporting, Vahan can show it as inactive and fitness gets blocked. Renew through the device's manufacturer or authorised dealer before your fitness date. The West Bengal SOP, for example, asks owners to renew every year before the fitness test and to keep the renewal certificate.",
    points: ["Renew before the fitness date", "Only via the manufacturer or dealer", "Keep the renewal certificate"],
    sections: [
      {
        h2: "How renewal works",
        steps: [
          { title: "Find your device's manufacturer", text: "It is on the device label and the fitment certificate. Renewal is done only through that manufacturer's network." },
          { title: "Pay the renewal", text: "The manufacturer or dealer renews the SIM / data plan and backend service for the next period." },
          { title: "Get the renewal certificate", text: "Ask for a certificate showing the new validity, and carry it to the fitness test." },
          { title: "Confirm the device is reporting", text: "Check the live location in your app, or ask the dealer to confirm the state backend shows it online." },
        ],
      },
      {
        h2: "If you miss the renewal",
        list: ["The device stops sending data", "Vahan or the state backend may show it inactive", "Fitness and permit work can be blocked until it is renewed and reporting again"],
      },
      {
        h2: "Manufacturer closed or not answering?",
        paras: ["If your device's manufacturer is no longer active in your state, fitting a new approved device is often quicker than chasing a renewal. NViQ fits approved devices and updates the certificate on Vahan in about 1 hour."],
      },
    ],
    faqs: [
      { q: "How often does a VLTD need renewal?", a: "Usually once a year, before the fitness test. The exact validity depends on your state and the plan sold with the device." },
      { q: "Can I put my own SIM in the VLTD?", a: "No. The SIM is registered with the device on Vahan and the state backend. Renewal must go through the manufacturer or its dealer." },
      { q: "Is a new device needed every year?", a: "No. The device stays; only the subscription is renewed, as long as the device works and its manufacturer is still active in your state." },
    ],
    leadTopic: "VLTD renewal / subscription",
    related: ["vltd-not-showing-in-vahan", "vltd-certificate", "vltd-price"],
    reviewed: REVIEWED,
  },
  {
    slug: "check-approved-vltd",
    lang: "en",
    title: "How to check if a VLTD is government approved",
    searchTitle: "Is This VLTD Approved? Check ARAI / ICAT AIS 140 List",
    metaDescription:
      "Before you buy a VLTD, check its model against the ARAI and ICAT AIS 140 approved lists (linked from MoRTH) and confirm your state accepts that manufacturer. A 3-step check that avoids failed fitness.",
    keywords: ["AIS 140 approved list", "VLTD approved manufacturers", "ARAI approved VLTD", "ICAT approved AIS 140", "check VLTD approval"],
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
        paras: ["NViQ fits ARAI / ICAT certified AIS 140 devices that are whitelisted on Vahan 4.0, and on the Rajasthan DMG, MP Khanij, Gujarat i-Khanij and Haryana e-Ravanna mining portals."],
      },
    ],
    faqs: [
      { q: "Where is the official AIS 140 approved list?", a: "MoRTH links to the ARAI and ICAT lists of approved AIS 140 vehicle tracking devices. Both agencies update them several times a year." },
      { q: "Is every AIS 140 device accepted in every state?", a: "Not always. Some states empanel specific manufacturers on their backend. Confirm with the dealer before fitment." },
      { q: "Can I buy a VLTD online and fit it myself?", a: "Fitting is possible, but tagging and activation on Vahan are done only by the manufacturer's authorised dealer. Without that the RTO will not accept it." },
    ],
    leadTopic: "Approved AIS 140 VLTD",
    related: ["what-is-vltd", "vltd-price", "vltd-certificate"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-inspection-checklist",
    lang: "en",
    title: "VLTD fitness inspection: what the RTO checks",
    searchTitle: "VLTD Fitness Inspection Checklist: What the RTO Checks",
    metaDescription:
      "What the inspector checks on your VLTD at fitness: mounting, IMEI label, panic buttons, wiring, LEDs, live location and panic alert. A checklist based on state AIS 140 SOPs so you pass the first time.",
    keywords: ["VLTD inspection", "VLTD fitness check", "panic button check fitness", "AIS 140 inspection RTO", "VLTD checklist"],
    eyebrow: "Pass first time",
    answer:
      "At fitness the RTO first checks Vahan for an activated VLTD tagged to your vehicle. Where a physical check is done, the inspector looks at the mounting, the IMEI label, the number of panic buttons, covered wiring and the LED lights, then confirms the live location updates and that pressing a panic button raises an alert. Fix these before the test and the VLTD part passes in minutes.",
    points: ["Vahan shows the VLTD activated", "Panic buttons raise an alert", "Wiring covered, IMEI visible"],
    sections: [
      {
        h2: "Physical checks",
        list: [
          "Device mounted as per AIS 140, out of passengers' reach",
          "IMEI printed and visible on the device",
          "Correct number of panic buttons for the vehicle type",
          "Wiring shielded or covered, no loose or exposed wires",
          "Stickers marking the device and panic buttons",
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
          "Make sure the subscription is valid past the fitness date",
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
    related: ["vltd-not-showing-in-vahan", "which-vehicles-need-vltd", "vltd-renewal"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-price",
    lang: "en",
    title: "VLTD price: what decides the cost of an AIS 140 tracker",
    searchTitle: "VLTD Price: What Decides AIS 140 Tracker Cost",
    metaDescription:
      "What makes up the price of an AIS 140 VLTD: approved device model, panic buttons, SIM and backend subscription, fitment and Vahan activation, and mining-portal integration. How to compare quotes fairly.",
    keywords: ["VLTD price", "AIS 140 GPS price", "VLTD cost", "VLTD installation charges", "AIS 140 tracker price"],
    eyebrow: "VLTD price",
    answer:
      "A VLTD quote should cover five things: an approved AIS 140 device, the panic buttons your vehicle needs, a SIM and backend subscription for the required period, fitment, and tagging plus activation on Vahan (and your state mining portal, if needed). Quotes that look cheap often leave out the subscription or activation, which you then pay for at fitness. Compare the all-inclusive price per vehicle.",
    points: ["Compare all-inclusive price", "Check subscription period", "Ask if activation is included"],
    sections: [
      {
        h2: "What goes into the price",
        list: [
          "Device: an ARAI / ICAT approved AIS 140 model accepted by your state",
          "Panic buttons: one for a truck driver; more for buses and taxis",
          "SIM and backend subscription: how long it is valid matters",
          "Fitment: at your location or at a centre",
          "Tagging and activation on Vahan, and on the mining portal for mining vehicles",
          "Service and replacement warranty",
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
        h2: "Get today's price",
        paras: ["Price depends on the number of vehicles and the vehicle type. Share your vehicle number and count on WhatsApp and NViQ sends the all-inclusive price within minutes."],
      },
    ],
    faqs: [
      { q: "Why do VLTD prices vary so much?", a: "Some quotes include the subscription, Vahan activation and fitment; others do not. Compare the all-inclusive price for the same subscription period." },
      { q: "Is there a fleet discount on VLTD?", a: "Usually yes. The price per vehicle drops as the number of vehicles grows. Ask for a fleet quote." },
      { q: "Does the price include the Vahan certificate?", a: "It should. Confirm that tagging, activation and the fitment certificate are part of the quote." },
    ],
    leadTopic: "VLTD price",
    related: ["check-approved-vltd", "vltd-renewal", "what-is-vltd"],
    reviewed: REVIEWED,
  },
];

const HI: Guide[] = [
  {
    slug: "vltd-not-showing-in-vahan",
    lang: "hi",
    title: "फिटनेस पर VLTD Vahan में नहीं दिख रहा? कारण और उसी दिन का हल",
    searchTitle: "VLTD Vahan में नहीं दिख रहा? फिटनेस से पहले ठीक करें",
    metaDescription:
      "VLTD Vahan में नहीं दिखने से फिटनेस रुकी है? 7 आम कारण (डिवाइस टैग नहीं हुआ, एक्टिवेशन नहीं पहुंचा, SIM या सब्सक्रिप्शन खत्म, पैनिक बटन खराब) और हर एक का हल।",
    keywords: ["VLTD Vahan में नहीं दिख रहा", "VLTD फिटनेस समस्या", "VLTD एक्टिवेशन", "VLTD not showing in Vahan"],
    eyebrow: "फिटनेस रुकी है? यहां से शुरू करें",
    answer:
      "VLTD Vahan में तभी दिखता है जब तीन काम पूरे हों: डिवाइस निर्माता ने उसे Vahan पर रजिस्टर किया हो, डीलर ने उसे आपकी गाड़ी के रजिस्ट्रेशन या चेसिस नंबर से टैग किया हो, और राज्य का बैकएंड उसका एक्टिवेशन Vahan को भेज दे। इनमें से कोई एक भी अधूरा हो तो RTO को VLTD नहीं दिखता और फिटनेस आगे नहीं बढ़ती। ज़्यादातर मामले उसी दिन डीलर ठीक कर देता है, या सही तरह टैग किया हुआ अप्रूव्ड डिवाइस लगाकर हल हो जाते हैं।",
    points: ["नीचे दिए 7 कारण क्रम से जांचें", "ज़्यादातर हल कुछ घंटों में", "RC और डिवाइस का IMEI तैयार रखें"],
    sections: [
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
          "NViQ आपकी जगह पर ARAI / ICAT सर्टिफाइड AIS 140 डिवाइस लगाता है और लगभग 1 घंटे में Vahan पर सर्टिफिकेट अपडेट करता है, ताकि फिटनेस उसी दिन हो सके। WhatsApp पर गाड़ी नंबर भेजें, पहले हम देखते हैं कि कमी कहां है।",
        ],
      },
    ],
    faqs: [
      { q: "RTO कहता है VLTD उपलब्ध नहीं है, क्यों?", a: "Vahan में आपकी गाड़ी के नंबर से कोई एक्टिव VLTD टैग नहीं है। डिवाइस टैग नहीं हुआ, गलत नंबर पर टैग हुआ, या एक्टिवेशन राज्य बैकएंड से Vahan नहीं पहुंचा।" },
      { q: "VLTD को Vahan में दिखने में कितना समय लगता है?", a: "डिवाइस सही चल रहा हो और सही टैग हो तो आमतौर पर कुछ घंटे। कई दिन लगें तो डिवाइस डेटा नहीं भेज रहा या टैगिंग में गलती है।" },
      { q: "क्या मैं खुद यह ठीक कर सकता हूं?", a: "नहीं। टैगिंग और एक्टिवेशन सिर्फ निर्माता या उसका अधिकृत डीलर करता है। RC, IMEI और OTP वाला नंबर देकर आप काम जल्दी करवा सकते हैं।" },
      { q: "पिछले साल VLTD चल रहा था, अब फिटनेस क्यों रुकी?", a: "ज़्यादातर सालाना सब्सक्रिप्शन या SIM प्लान खत्म हो गया है, या डिवाइस डेटा नहीं भेज रहा। फिटनेस से पहले रिन्यू कराएं।" },
    ],
    leadTopic: "VLTD Vahan में नहीं दिख रहा (फिटनेस रुकी)",
    related: ["vltd-certificate", "what-is-vltd"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-certificate",
    lang: "hi",
    title: "VLTD फिटमेंट सर्टिफिकेट कैसे मिलता है (Vahan), पूरा तरीका",
    searchTitle: "VLTD सर्टिफिकेट कैसे मिलता है? Vahan से डाउनलोड",
    metaDescription:
      "VLTD फिटमेंट सर्टिफिकेट एक्टिवेशन के बाद Vahan से डिवाइस निर्माता या अधिकृत डीलर डाउनलोड करता है। पूरा तरीका, ज़रूरी कागज़ और देरी हो तो क्या करें।",
    keywords: ["VLTD सर्टिफिकेट", "VLTD certificate", "VLTD सर्टिफिकेट डाउनलोड", "AIS 140 सर्टिफिकेट"],
    eyebrow: "VLTD सर्टिफिकेट",
    answer:
      "VLTD फिटमेंट सर्टिफिकेट Vahan से आता है, लेकिन ज़्यादातर राज्यों में इसे आप खुद डाउनलोड नहीं करते। डिवाइस लगने, गाड़ी से टैग होने और राज्य बैकएंड से एक्टिवेट होने के बाद डिवाइस का निर्माता या अधिकृत डीलर Vahan से सर्टिफिकेट डाउनलोड करके आपको देता है। कुछ राज्यों में मालिक राज्य के VLTD पोर्टल से भी डाउनलोड कर सकता है।",
    points: ["एक्टिवेशन के बाद ही मिलता है", "निर्माता या डीलर डाउनलोड करता है", "फिटनेस, परमिट और नए रजिस्ट्रेशन में ज़रूरी"],
    sections: [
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
        paras: ["देरी का मतलब लगभग हमेशा यह है कि एक्टिवेशन Vahan तक नहीं पहुंचा। NViQ अप्रूव्ड डिवाइस आपकी जगह पर लगाकर लगभग 1 घंटे में Vahan पर सर्टिफिकेट अपडेट करता है।"],
      },
    ],
    faqs: [
      { q: "क्या मालिक Vahan से VLTD सर्टिफिकेट डाउनलोड कर सकता है?", a: "ज़्यादातर राज्यों में Vahan पर सर्टिफिकेट निर्माता या अधिकृत डीलर डाउनलोड करता है। कुछ राज्य मालिक को राज्य के बैकएंड पोर्टल से डाउनलोड करने देते हैं।" },
      { q: "VLTD सर्टिफिकेट कितनी जल्दी मिल सकता है?", a: "डिवाइस अप्रूव्ड और चालू हो तो उसी दिन। NViQ फिटमेंट के बाद लगभग 1 घंटे में Vahan पर अपडेट करता है।" },
      { q: "क्या VLTD सर्टिफिकेट हमेशा के लिए वैध है?", a: "जब तक डिवाइस चालू है और सब्सक्रिप्शन एक्टिव है। कई राज्य हर साल फिटनेस से पहले सब्सक्रिप्शन रिन्यू करने को कहते हैं।" },
    ],
    leadTopic: "VLTD फिटमेंट सर्टिफिकेट",
    related: ["vltd-not-showing-in-vahan", "what-is-vltd"],
    reviewed: REVIEWED,
  },
  {
    slug: "what-is-vltd",
    lang: "hi",
    title: "VLTD क्या है? AIS 140 ट्रैकर आसान भाषा में",
    searchTitle: "VLTD क्या है? फुल फॉर्म, AIS 140 और पैनिक बटन",
    metaDescription:
      "VLTD (व्हीकल लोकेशन ट्रैकिंग डिवाइस) पैनिक बटन वाला GPS ट्रैकर है जो AIS 140 मानक पर बना है। CMVR नियम 125H के तहत बस, टैक्सी, स्कूल बस और नेशनल परमिट ट्रक में ज़रूरी।",
    keywords: ["VLTD क्या है", "VLTD kya hai", "VLTD फुल फॉर्म", "AIS 140 क्या है", "VLTD meaning in Hindi"],
    eyebrow: "VLTD की बुनियादी जानकारी",
    answer:
      "VLTD का फुल फॉर्म Vehicle Location Tracking Device (व्हीकल लोकेशन ट्रैकिंग डिवाइस) है। यह पैनिक (इमरजेंसी) बटन वाला GPS ट्रैकर है, जो AIS 140 मानक पर बना होता है और गाड़ी की लाइव लोकेशन राज्य के मॉनिटरिंग सेंटर को भेजता है। CMVR नियम 125H के तहत बस, स्कूल बस, टैक्सी जैसी पब्लिक सर्विस गाड़ियों और नेशनल परमिट वाली मालवाहक गाड़ियों में यह ज़रूरी है, और फिटनेस, परमिट व रजिस्ट्रेशन से पहले RTO इसे Vahan पर जांचता है।",
    points: ["फुल फॉर्म: Vehicle Location Tracking Device", "मानक: AIS 140", "नियम: CMVR 125H"],
    sections: [
      {
        h2: "VLTD क्या करता है",
        list: ["लाइव GPS लोकेशन राज्य मॉनिटरिंग सेंटर और मालिक के ऐप पर भेजता है", "पैनिक बटन दबाने पर लोकेशन के साथ अलर्ट जाता है", "SIM और डेटा प्लान से चलता है, इसलिए सब्सक्रिप्शन चालू रहना चाहिए", "Vahan पर रजिस्टर होकर एक गाड़ी से टैग होता है"],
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
];

export const GUIDES = EN;
export const GUIDES_HI = HI;

export function getGuide(slug: string, lang: "en" | "hi" = "en"): Guide | undefined {
  return (lang === "hi" ? HI : EN).find((g) => g.slug === slug);
}

export function hasHindiGuide(slug: string): boolean {
  return HI.some((g) => g.slug === slug);
}
