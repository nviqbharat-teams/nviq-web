// Who needs a VLTD, vehicle by vehicle and state by state, with the facts behind it.
// Every state hub, vehicle page and state × vehicle page reads from here, so a rule
// change is one edit. How to update it: docs/vltd-rules-update.md.
//
// Rules for this file:
// - Every fact has a date (the event or order date, or the day we checked an undated
//   official page) and a source URL. No source, no fact.
// - "check" means the rule is unclear: pages say "confirm with your RTO" and never claim
//   the vehicle is required or exempt.
// - Places with est: true are our own estimate of where vehicles cluster. Sales copy may
//   use them ("we serve transport nagars in ..."); regulatory text must not.
// - This file imports nothing, so scripts can load it directly.

export const RULES_AS_OF = "2026-12-02";

export type Status = "enforced" | "yes" | "relaxed" | "check" | "no";
export type StateCode = "RJ" | "UP" | "PB" | "GJ" | "BR" | "MH" | "MP" | "HR" | "DL";
export type Priority = "P1" | "P2" | "P3";

export const STATUSES: readonly Status[] = ["enforced", "yes", "relaxed", "check", "no"];
export const STATE_CODES: readonly StateCode[] = ["RJ", "UP", "PB", "GJ", "BR", "MH", "MP", "HR", "DL"];

export const STATUS_TEXT: Record<Status, { label: string; labelHi: string; meaning: string; meaningHi: string }> = {
  enforced: {
    label: "Required, being checked",
    labelHi: "ज़रूरी, जांच चल रही",
    meaning: "Required, and the state is actively checking it in 2026.",
    meaningHi: "ज़रूरी है, और राज्य 2026 में इसकी सक्रिय जांच कर रहा है।",
  },
  yes: {
    label: "Required",
    labelHi: "ज़रूरी",
    meaning: "Required under CMVR Rule 125H and the Supreme Court order of 13 May 2026 (or the state rule named in the reason).",
    meaningHi: "CMVR नियम 125H और सुप्रीम कोर्ट के 13 मई 2026 के आदेश (या कारण में लिखे राज्य नियम) के तहत ज़रूरी।",
  },
  relaxed: {
    label: "Eased by the state",
    labelHi: "राज्य ने ढील दी",
    meaning: "Required in principle, but the state has eased it. Check your case.",
    meaningHi: "नियम में ज़रूरी, पर राज्य ने ढील दी है। अपना मामला जांचें।",
  },
  check: {
    label: "Confirm with your RTO",
    labelHi: "अपने RTO से पुष्टि करें",
    meaning: "Not clear. Confirm with your RTO before fitting.",
    meaningHi: "साफ नहीं है। फिट कराने से पहले अपने RTO से पुष्टि करें।",
  },
  no: {
    label: "Not required",
    labelHi: "ज़रूरी नहीं",
    meaning: "Not required.",
    meaningHi: "ज़रूरी नहीं।",
  },
};

export type Vehicle = {
  slug: string;
  name: string;
  nameHi: string;
  /** Short name for titles, e.g. "School Bus" */
  short: string;
  priority: Priority;
  /** Short code for WhatsApp ref codes, e.g. VLTD-RJ-NPTRUCK */
  code: string;
  examples: string;
  why: string;
  /** What the vehicle is in law (Motor Vehicles Act, 1988, s.2), paraphrased; see MV_ACT. */
  definition?: string;
};

/** Source for the `definition` field of each vehicle. */
export const MV_ACT = {
  name: "Motor Vehicles Act, 1988 (India Code)",
  url: "https://indiacode.nic.in/bitstream/123456789/1798/1/A1988-59.pdf",
};

export const VEHICLES: Vehicle[] = [
  { slug: "school-bus", name: "School buses & school vans", nameHi: "स्कूल बस और स्कूल वैन", short: "School Bus", priority: "P1", code: "SCHOOLBUS", examples: "School buses, school vans, Eeco or Winger on school duty", why: "Public service vehicle under CMVR Rule 125H.", definition: "In the Motor Vehicles Act an “educational institution bus” (s.2(11)) is an omnibus owned by a college, school or other institution and used only to carry its students or staff. This page also covers school vans and hired vehicles on school duty." },
  { slug: "private-bus", name: "Private route buses", nameHi: "प्राइवेट रूट बस", short: "Route Bus", priority: "P1", code: "ROUTEBUS", examples: "Stage-carriage buses on fixed routes, mini buses", why: "Stage carriage under Rule 125H.", definition: "A “stage carriage” (s.2(40)) carries more than six passengers, not counting the driver, for hire, charging separate fares to each passenger for the whole or part of a journey: the bus you board at a stop and buy a ticket on." },
  { slug: "tourist-bus", name: "Tourist, sleeper, staff & contract buses", nameHi: "टूरिस्ट, स्लीपर, स्टाफ बस", short: "Tourist & Sleeper Bus", priority: "P1", code: "TOURBUS", examples: "Sleeper coaches, tourist buses, company staff buses, charter buses", why: "Contract carriage under Rule 125H.", definition: "A “contract carriage” (s.2(7)) is hired as a whole under a contract, for a fixed or agreed rate, rather than selling seats one by one: sleeper and tourist coaches, staff buses and charter buses run this way." },
  { slug: "govt-bus", name: "Govt roadways & city buses", nameHi: "रोडवेज और सिटी बस", short: "Roadways Bus", priority: "P3", code: "GOVTBUS", examples: "RSRTC, UPSRTC, PRTC, BSRTC, DTC", why: "Required; bought through state tenders, so not something owners buy retail." },
  { slug: "taxi", name: "Taxis & cabs (yellow plate)", nameHi: "टैक्सी (पीली नंबर प्लेट)", short: "Taxi", priority: "P1", code: "TAXI", examples: "Dzire, Ertiga, Innova, Bolero or Scorpio on a taxi or tourist permit", why: "Motor cab under Rule 125H.", definition: "A “motor cab” (s.2(25)) carries not more than six passengers, not counting the driver, for hire or reward: the yellow-plate car on a taxi or tourist permit." },
  { slug: "maxi-cab", name: "Maxi cabs", nameHi: "मैक्सी कैब", short: "Maxi Cab", priority: "P1", code: "MAXICAB", examples: "Tempo Traveller, Force Cruiser / Trax, Winger, Bolero / Tavera 8–12 seaters", why: "Maxi cab under Rule 125H.", definition: "A “maxicab” (s.2(22)) carries more than six but not more than twelve passengers, not counting the driver, for hire or reward: Tempo Travellers, Cruisers and 8–12 seat Bolero or Tavera on permit." },
  { slug: "app-cab", name: "App cabs (Ola, Uber, Rapido cars)", nameHi: "ऐप कैब", short: "App Cab", priority: "P2", code: "APPCAB", examples: "Aggregator cars, corporate cab fleets", why: "Taxis under Rule 125H; Haryana's May 2026 aggregator rules also require an AIS-140 VLTD.", definition: "An “aggregator” (s.2(1A)) is a digital intermediary that connects a passenger with a driver. The car itself is still a motor cab or maxicab on a permit, so the VLTD rule for taxis applies." },
  { slug: "national-permit-truck", name: "National-permit trucks", nameHi: "नेशनल परमिट ट्रक", short: "National Permit Truck", priority: "P1", code: "NPTRUCK", examples: "All-India permit trucks, trailers, containers", why: "Some states check the VLTD when issuing or renewing the national permit." },
  { slug: "mining-truck", name: "Mining & mineral trucks", nameHi: "खनन / मिनरल ट्रक", short: "Mining Truck", priority: "P1", code: "MINING", examples: "Tippers, dumpers, sand / bajri, stone, marble and coal trucks", why: "Set by each state's mines department, not the RTO." },
  { slug: "pre-2019-psv", name: "Older public vehicles (registered up to 2018)", nameHi: "2019 से पहले के वाहन", short: "Pre-2019 Bus & Taxi", priority: "P1", code: "PRE2019", examples: "Any bus, taxi or maxi cab registered up to 31 Dec 2018", why: "The Supreme Court (13 May 2026) ordered states to retrofit them." },
  { slug: "ev-permit-exempt", name: "Electric, ethanol & hydrogen commercial vehicles", nameHi: "इलेक्ट्रिक कमर्शियल वाहन", short: "Electric Commercial Vehicle", priority: "P2", code: "EV", examples: "E-buses, e-trucks, e-cabs using the permit exemption", why: "MoRTH (July 2026): the 7-year permit exemption applies only with an AIS-140 VLTD." },
  { slug: "ambulance", name: "Ambulances", nameHi: "एम्बुलेंस", short: "Ambulance", priority: "P3", code: "AMBULANCE", examples: "Private ambulances, 108 / 102 fleets", why: "Not clearly a public service vehicle under Rule 125H." },
  { slug: "auto", name: "Autos & e-rickshaws", nameHi: "ऑटो और ई-रिक्शा", short: "Auto & E-rickshaw", priority: "P3", code: "AUTO", examples: "3-wheelers, e-rickshaws, bike taxis", why: "Exempt under Rule 125H, with state exceptions." },
  { slug: "local-goods", name: "Local goods trucks & pickups", nameHi: "लोकल ट्रक और पिकअप", short: "Local Goods Truck", priority: "P3", code: "LOCALGOODS", examples: "State-permit trucks, Bolero Pik-up, Tata Ace, tractor-trolleys", why: "Not under Rule 125H unless carrying minerals or on a national permit." },
  { slug: "private-as-taxi", name: "Private cars run as taxis", nameHi: "प्राइवेट कार टैक्सी में", short: "Private Car as Taxi", priority: "P2", code: "PVTTAXI", examples: "White-plate cars used for hire", why: "No VLTD while private; needed after conversion to a yellow plate.", definition: "A “transport vehicle” (s.2(47)) includes public service and goods vehicles; a private (non-transport) car is not one. Converting a car to taxi use means re-registering it as a transport vehicle with a yellow plate." },
];

const E = "enforced", Y = "yes", R = "relaxed", C = "check", N = "no";
const row = (...s: Status[]): Record<StateCode, Status> =>
  Object.fromEntries(STATE_CODES.map((c, i) => [c, s[i]])) as Record<StateCode, Status>;

// Columns in STATE_CODES order: RJ, UP, PB, GJ, BR, MH, MP, HR, DL.
export const MATRIX: Record<string, Record<StateCode, Status>> = {
  "school-bus": row(Y, E, Y, Y, E, E, E, E, E),
  "private-bus": row(Y, E, Y, Y, E, Y, E, E, E),
  "tourist-bus": row(Y, E, Y, Y, E, Y, E, E, E),
  "govt-bus": row(Y, Y, Y, Y, Y, Y, Y, Y, Y),
  taxi: row(Y, E, Y, Y, E, Y, Y, E, E),
  "maxi-cab": row(Y, E, Y, Y, E, Y, Y, E, E),
  "app-cab": row(Y, E, Y, Y, Y, Y, Y, E, E),
  "national-permit-truck": row(E, C, C, C, C, R, C, C, C),
  "mining-truck": row(Y, E, E, C, E, C, C, E, N),
  "pre-2019-psv": row(Y, Y, Y, Y, Y, Y, Y, Y, Y),
  "ev-permit-exempt": row(Y, Y, Y, Y, Y, Y, Y, Y, Y),
  ambulance: row(C, C, C, C, C, C, C, C, C),
  auto: row(N, N, N, N, C, N, N, N, C),
  "local-goods": row(N, N, N, N, N, N, N, N, N),
  "private-as-taxi": row(N, N, N, N, C, N, N, N, N),
};

export type Fact = {
  id: string;
  text: string;
  textHi?: string;
  /** YYYY-MM-DD, or YYYY-MM when the source gives only the month. */
  date: string;
  sourceName: string;
  sourceUrl: string;
  /** Vehicle slugs this fact is about; empty = the whole state. */
  vehicles: string[];
};

export type Place = { name: string; est: boolean };

export type StateMatrixData = {
  code: StateCode;
  slug: string;
  name: string;
  nameHi: string;
  priority: Priority;
  summary: string;
  summaryHi?: string;
  facts: Fact[];
  cities: Place[];
  miningBelts: Place[];
};

const PSV = ["school-bus", "private-bus", "tourist-bus", "govt-bus", "taxi", "maxi-cab", "app-cab", "pre-2019-psv"];

export const NATIONAL_FACTS: Fact[] = [
  {
    id: "sc-fitness-permit",
    text: "The Supreme Court (S. Rajaseekaran v. Union of India) directed that no public service vehicle gets a fitness certificate (Section 56) or permit (Section 66) unless a VLTD and emergency buttons are installed, verified and shown on Vahan.",
    textHi: "सुप्रीम कोर्ट (एस. राजशेखरन बनाम भारत संघ) ने निर्देश दिया कि किसी भी पब्लिक सर्विस वाहन को VLTD और इमरजेंसी बटन लगे, जांचे और Vahan पर दिखे बिना फिटनेस सर्टिफिकेट (धारा 56) या परमिट (धारा 66) नहीं मिलेगा।",
    date: "2026-05-13",
    sourceName: "Supreme Court order, S. Rajaseekaran v. Union of India (Indian Kanoon)",
    sourceUrl: "https://indiankanoon.org/doc/74316463/",
    vehicles: PSV,
  },
  {
    id: "sc-retrofit",
    text: "The same order directs every state to retrofit VLTDs and panic buttons in public service vehicles registered up to 31 December 2018.",
    textHi: "इसी आदेश में हर राज्य को 31 दिसंबर 2018 तक रजिस्टर हुए पब्लिक सर्विस वाहनों में VLTD और पैनिक बटन रेट्रोफिट कराने का निर्देश है।",
    date: "2026-05-13",
    sourceName: "Supreme Court order, S. Rajaseekaran v. Union of India (Indian Kanoon)",
    sourceUrl: "https://indiankanoon.org/doc/74316463/",
    vehicles: ["pre-2019-psv", ...PSV],
  },
  {
    id: "125h-exempt",
    text: "CMVR Rule 125H does not apply to two-wheelers, e-rickshaws, three-wheelers or transport vehicles that need no permit.",
    textHi: "CMVR नियम 125H दोपहिया, ई-रिक्शा, तिपहिया और बिना परमिट वाले ट्रांसपोर्ट वाहनों पर लागू नहीं होता।",
    date: RULES_AS_OF,
    sourceName: "Central Motor Vehicles Rules, 1989 (Rule 125H)",
    sourceUrl: "https://cgtransport.gov.in/Notification/CMVR_1989.pdf",
    vehicles: ["auto", "local-goods"],
  },
  {
    id: "morth-ev-exemption",
    text: "MoRTH exempted battery-electric, ethanol, methanol and hydrogen commercial vehicles from permits for 7 years, on condition that they carry an AIS-140 VLTD.",
    textHi: "MoRTH ने बैटरी-इलेक्ट्रिक, एथेनॉल, मेथनॉल और हाइड्रोजन कमर्शियल वाहनों को 7 साल परमिट से छूट दी, शर्त यह कि उनमें AIS-140 VLTD लगा हो।",
    date: "2026-07-06",
    sourceName: "Autocar Professional: electric, ethanol, hydrogen CVs get 7-year permit exemption",
    sourceUrl: "https://www.autocarpro.in/news/electric-ethanol-hydrogen-cvs-get-7-year-permit-exemption-133500",
    vehicles: ["ev-permit-exempt"],
  },
];

export const MATRIX_STATES: StateMatrixData[] = [
  {
    code: "RJ",
    slug: "rajasthan",
    name: "Rajasthan",
    nameHi: "राजस्थान",
    priority: "P1",
    summary:
      "Rajasthan ties national permits and mineral transport to a working VLTD, and runs its own tracking backend. Since July 2026 Vahan also checks for the device at registration, ownership transfer and national permit.",
    summaryHi:
      "राजस्थान में नेशनल परमिट और खनिज ढुलाई चालू VLTD से जुड़े हैं, और राज्य का अपना ट्रैकिंग बैकएंड है। जुलाई 2026 से रजिस्ट्रेशन, स्वामित्व हस्तांतरण और नेशनल परमिट पर भी Vahan में डिवाइस की जांच होती है।",
    facts: [
      {
        id: "rj-strike",
        text: "Transporters across Rajasthan went on strike from 13 July 2026 over the VLTD requirement, permits and e-challans. They called it off on 15 July after the state accepted some demands.",
        textHi: "VLTD नियम, परमिट और ई-चालान के खिलाफ राजस्थान के ट्रांसपोर्टर 13 जुलाई 2026 से हड़ताल पर रहे। राज्य ने कुछ मांगें मानीं, तो 15 जुलाई को हड़ताल खत्म हुई।",
        date: "2026-07-15",
        sourceName: "Patrika: Rajasthan transporters end their strike",
        sourceUrl: "https://www.patrika.com/udaipur-news/rajasthan-transporters-end-strike-after-govt-accepts-key-demands-assures-action-on-rest-20750692",
        vehicles: ["national-permit-truck"],
      },
      {
        id: "rj-order-05",
        text: "Under Rajasthan's Order 05/2026, Vahan checks for a VLTD at registration, registration renewal, ownership transfer and national permit. The Vahan check at fitness and PUC starts on a date the central ministry will set; for mining vehicles in Dholpur it started on 15 June 2026.",
        textHi: "राजस्थान के आदेश 05/2026 के अनुसार रजिस्ट्रेशन, उसके नवीनीकरण, स्वामित्व हस्तांतरण और नेशनल परमिट पर Vahan में VLTD की जांच होती है। फिटनेस और PUC पर यह जांच केंद्रीय मंत्रालय की तय तारीख से लागू होगी; धौलपुर की खनन गाड़ियों में यह 15 जून 2026 से लागू है।",
        date: "2026-07-13",
        sourceName: "Rajasthan Transport Department: Office Order 05/2026 (Hindi)",
        sourceUrl: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf",
        vehicles: [...PSV, "national-permit-truck", "mining-truck"],
      },
      {
        id: "rj-np-blocked",
        text: "A transport association leader said about 35,000–40,000 all-India permit trucks were affected because permits were not being issued without a VLTD.",
        textHi: "एक ट्रांसपोर्ट एसोसिएशन प्रमुख के अनुसार लगभग 35,000–40,000 ऑल इंडिया परमिट ट्रक प्रभावित हुए, क्योंकि VLTD के बिना परमिट जारी नहीं हो रहे थे।",
        date: "2026-07",
        sourceName: "Hindi Milap: Rajasthan truck strike",
        sourceUrl: "https://www.hindimilap.com/rajasthan-truck-strike-over-10000-trucks-off-the-road-new-bookings-halted/",
        vehicles: ["national-permit-truck"],
      },
      {
        id: "rj-rawanna",
        text: "Amended Rajasthan mineral rules say vehicles without a vehicle location tracking device may not carry minerals, and no rawanna (transit pass) is issued for them.",
        textHi: "संशोधित राजस्थान खनिज नियमों के अनुसार बिना व्हीकल लोकेशन ट्रैकिंग डिवाइस वाली गाड़ी खनिज नहीं ढो सकती और उसे रवन्ना (ट्रांजिट पास) नहीं मिलता।",
        date: "2025-01-03",
        sourceName: "Rajasthan Gazette: mineral rules amendment, 3 January 2025",
        sourceUrl: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf",
        vehicles: ["mining-truck"],
      },
      {
        id: "rj-aravalli",
        text: "A joint drive against illegal mining, transport and storage ran across 20 Aravalli districts from 29 December 2025 to 15 January 2026.",
        textHi: "29 दिसंबर 2025 से 15 जनवरी 2026 तक अरावली के 20 जिलों में अवैध खनन, ढुलाई और भंडारण के खिलाफ संयुक्त अभियान चला।",
        date: "2025-12-29",
        sourceName: "IANS: joint crackdown across 20 Aravalli districts",
        sourceUrl: "https://ianslive.in/joint-crackdown-against-illegal-mining-to-begin-across-20-aravalli-districts-from-december-29--20251227221637",
        vehicles: ["mining-truck"],
      },
      {
        id: "rj-mines-gps",
        text: "The mines department announced online weighing, vehicle tracking and GPS monitoring for mineral transport.",
        textHi: "खान विभाग ने खनिज ढुलाई के लिए ऑनलाइन तौल, वाहन ट्रैकिंग और GPS निगरानी की घोषणा की।",
        date: "2025-10-17",
        sourceName: "Lokmat Times (IANS): Rajasthan to implement online weighing, GPS and vehicle tracking",
        sourceUrl: "https://www.lokmattimes.com/national/rajasthan-govt-to-implement-online-weighing-gps-and-vehicle-tracking/amp",
        vehicles: ["mining-truck"],
      },
      {
        id: "rj-vlts",
        text: "Owners in Rajasthan may choose any maker listed on the central VLTD maker portal, but only a model the maker has onboarded on the state portal may be fitted.",
        textHi: "राजस्थान में वाहन मालिक केंद्रीय VLTD मेकर पोर्टल पर सूचीबद्ध कोई भी कंपनी चुन सकते हैं, पर वही मॉडल लग सकता है जिसे कंपनी ने राज्य पोर्टल पर ऑनबोर्ड किया हो।",
        date: "2026-07-13",
        sourceName: "Rajasthan Transport Department: Office Order 05/2026 (Hindi)",
        sourceUrl: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf",
        vehicles: [],
      },
    ],
    cities: [
      { name: "Jaipur", est: true },
      { name: "Jodhpur", est: true },
      { name: "Kota", est: true },
      { name: "Bhilwara", est: true },
      { name: "Kishangarh", est: true },
      { name: "Ajmer", est: true },
      { name: "Udaipur", est: true },
    ],
    // The first eight are in the sourced list of Aravalli drive districts (rj-aravalli).
    miningBelts: [
      { name: "Alwar", est: false },
      { name: "Kotputli-Behror", est: false },
      { name: "Tonk", est: false },
      { name: "Sikar", est: false },
      { name: "Jhunjhunu", est: false },
      { name: "Pali", est: false },
      { name: "Sirohi", est: false },
      { name: "Rajsamand", est: false },
      { name: "Makrana", est: true },
      { name: "Chittorgarh", est: true },
      { name: "Barmer", est: true },
    ],
  },
  {
    code: "UP",
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    nameHi: "उत्तर प्रदेश",
    priority: "P1",
    summary:
      "Uttar Pradesh checks the VLTD on Vahan at registration, renewal and transfer, and at fitness and PUC. The mines department is fitting AIS-140 trackers on mineral vehicles.",
    facts: [
      {
        id: "up-vahan",
        text: "UP announced AIS-140 checks on Vahan at new registration, registration renewal and ownership transfer of public service vehicles from 1 January 2026, and at fitness tests and PUC from 1 April 2026; e-rickshaws, three-wheelers and vehicles that need no permit are exempt.",
        date: "2026-01-01",
        sourceName: "Swarajya (Hindustan Times): UP to enforce AIS-140 tracking from 1 January 2026",
        sourceUrl: "https://swarajyamag.com/news-brief/uttar-pradesh-to-begin-statewide-enforcement-of-ais-140-gps-tracking-and-panic-buttons-in-public-transport-from-1-january-2026",
        vehicles: [...PSV, "auto"],
      },
      {
        id: "up-aggregator",
        text: "UP notified its rules for app-based cab and delivery aggregators; aggregators must hold a state licence.",
        date: "2026-05-22",
        sourceName: "Free Press Journal: Uttar Pradesh Aggregator Policy 2026",
        sourceUrl: "https://www.freepressjournal.in/uttar-pradesh/uttar-pradesh-aggregator-policy-2026-yogi-govt-caps-dynamic-fares-mandates-insurance-and-tightens-app-based-ride-rules",
        vehicles: ["app-cab"],
      },
      {
        id: "up-mines-vts",
        text: "The UP mines department requires vehicles carrying gravel, moram or sand to have a 4G AIS-140 VLTD linked to its tracking portal, and to be registered on that portal.",
        date: "2026-12-15",
        sourceName: "UP Directorate of Geology and Mining: vehicle tracking system",
        sourceUrl: "https://vtsdgm.up.in/en/check-vehicle-status",
        vehicles: ["mining-truck"],
      },
    ],
    cities: [
      { name: "Lucknow", est: true },
      { name: "Kanpur", est: true },
      { name: "Agra", est: true },
      { name: "Varanasi", est: true },
      { name: "Prayagraj", est: true },
      { name: "Noida", est: true },
      { name: "Ghaziabad", est: true },
    ],
    miningBelts: [
      { name: "Jhansi", est: true },
      { name: "Banda", est: true },
      { name: "Mahoba", est: true },
      { name: "Hamirpur", est: true },
      { name: "Sonbhadra", est: true },
      { name: "Saharanpur", est: true },
    ],
  },
  {
    code: "DL",
    slug: "delhi",
    name: "Delhi",
    nameHi: "दिल्ली",
    priority: "P2",
    summary:
      "Delhi ordered every bus in the city, including buses from other states, to keep its VLTD and panic buttons working. Tracking runs on a state backend, with the annual tracking fee waived for public vehicles.",
    facts: [
      {
        id: "dl-all-buses",
        text: "The Transport Department directed all bus operators in Delhi, including buses from other states, to keep VLTDs and panic buttons working at all times, with penalties up to permit cancellation.",
        date: "2026-09",
        sourceName: "The Statesman: Delhi mandates working GPS and panic buttons in buses",
        sourceUrl: "https://www.thestatesman.com/cities/delhi/after-delhi-bus-rape-horror-govt-mandates-working-gps-panic-buttons-reiterates-curtain-ban-1503633680.html",
        vehicles: ["school-bus", "private-bus", "tourist-bus", "govt-bus"],
      },
      {
        id: "dl-fee-waiver",
        text: "Delhi waived the annual tracking-device fee for public service vehicles, with NIC taking over tracking after the DIMTS contract ended.",
        date: "2024-08-29",
        sourceName: "ThePrint: Delhi govt waives annual tracking device fee",
        sourceUrl: "https://theprint.in/india/delhi-govt-waives-annual-tracking-device-fee-for-all-commercial-passenger-vehicles/2244644",
        vehicles: ["taxi", "maxi-cab", "app-cab", "auto"],
      },
    ],
    cities: [
      { name: "Kashmere Gate ISBT", est: true },
      { name: "Anand Vihar ISBT", est: true },
      { name: "Sarai Kale Khan ISBT", est: true },
    ],
    miningBelts: [],
  },
  {
    code: "HR",
    slug: "haryana",
    name: "Haryana",
    nameHi: "हरियाणा",
    priority: "P2",
    summary:
      "Haryana decided to fit VLTDs in all public transport and requires an AIS-140 VLTD in app cabs under its 2026 aggregator rules. In Faridabad, Gurugram and Nuh, only GPS-fitted vehicles may carry minor minerals.",
    facts: [
      {
        id: "hr-all-public",
        text: "The state decided to install VLTDs in all public transport vehicles and link them to the 112 emergency network.",
        date: "2025-06-23",
        sourceName: "The Week (PTI): VLTDs to be installed in public transport vehicles in Haryana",
        sourceUrl: "https://www.theweek.in/wire-updates/national/2025/06/23/des87-hr-vehicle-tracker.html",
        vehicles: PSV,
      },
      {
        id: "hr-aggregator",
        text: "Haryana's Motor Vehicles (Amendment) Rules, 2026 require aggregator vehicles to carry a working AIS-140 VLTD with a panic button, linked to the state command centre.",
        date: "2026-05-21",
        sourceName: "Drishti IAS: Haryana cabinet approves aggregator licence rules",
        sourceUrl: "https://www.drishtiias.com/state-pcs-current-affairs/haryana-cabinet-approved-aggregator-licence-rules-for-green-vehicles/print_manually",
        vehicles: ["app-cab"],
      },
      {
        id: "hr-ngt",
        text: "The National Green Tribunal ruled that only GPS-fitted vehicles may carry minor minerals to crushers and screening plants in Faridabad, Gurugram and Nuh.",
        date: "2023-12-11",
        sourceName: "The Tribune: only vehicles with GPS to ferry minor minerals, says NGT",
        sourceUrl: "https://www.tribuneindia.com/news/haryana/only-vehicles-with-gps-to-ferry-minor-minerals-national-green-tribunal-574804",
        vehicles: ["mining-truck"],
      },
    ],
    cities: [
      { name: "Gurugram", est: false },
      { name: "Faridabad", est: false },
      { name: "Nuh", est: false },
      { name: "Panipat", est: true },
      { name: "Ambala", est: true },
      { name: "Hisar", est: true },
    ],
    miningBelts: [
      { name: "Faridabad", est: false },
      { name: "Gurugram", est: false },
      { name: "Nuh", est: false },
    ],
  },
  {
    code: "BR",
    slug: "bihar",
    name: "Bihar",
    nameHi: "बिहार",
    priority: "P2",
    summary:
      "Bihar set a 31 December 2025 deadline for VLTDs and panic buttons in buses and taxis, and requires tracking devices on mineral vehicles through its own portal.",
    facts: [
      {
        id: "br-deadline",
        text: "The transport department set 31 December as the deadline for panic buttons and VLTDs in buses, autos and taxis, with action from 1 January (reports differ on whether autos are covered).",
        date: "2025-12-31",
        sourceName: "Prabhat Khabar: VLTD and panic button deadline in Bihar",
        sourceUrl: "https://www.prabhatkhabar.com/state/bihar/bihar-news-transport-department-panic-button-vltd-mandatory-deadline-31-december",
        vehicles: [...PSV, "auto"],
      },
      {
        id: "br-mineral",
        text: "A tracking device is mandatory for vehicles registered with the mines department to carry minerals, monitored through vlts.bihar.gov.in; devices must come from agencies approved by the transport department.",
        date: RULES_AS_OF,
        sourceName: "Bihar Mines & Geology: documents for vehicle and VLTD registration",
        sourceUrl: "https://khanansoft.bihar.gov.in/Documents/CommonDoc/Document-for-Vehicle-and-VLTD-Registration.pdf",
        vehicles: ["mining-truck"],
      },
    ],
    cities: [
      { name: "Patna", est: true },
      { name: "Gaya", est: true },
      { name: "Muzaffarpur", est: true },
      { name: "Bhagalpur", est: true },
    ],
    miningBelts: [{ name: "Bhojpur", est: true }],
  },
  {
    code: "MP",
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    nameHi: "मध्य प्रदेश",
    priority: "P2",
    summary:
      "Madhya Pradesh is building a Bhopal control room that tracks bus permits, fitness, PUC and VLTD status, and the High Court has ordered GPS and CCTV in school buses.",
    facts: [
      {
        id: "mp-control-room",
        text: "The Transport Department planned a control room in Bhopal to track permit, fitness, PUC and VLTD status of buses across the state.",
        date: "2025-05",
        sourceName: "Dainik Jagran: MP to launch centralised bus monitoring system from Bhopal",
        sourceUrl: "https://english.dainikjagranmpcg.com/states/madhya-pradesh/mp-to-launch-centralized-bus-monitoring-system-from-bhopa/article-528",
        vehicles: ["private-bus", "tourist-bus", "school-bus"],
      },
      {
        id: "mp-hc-school",
        text: "The Madhya Pradesh High Court ordered GPS tracking and CCTV in every school bus and school-duty vehicle, until the state amends its rules.",
        date: "2024-12-05",
        sourceName: "India TV: MP High Court mandates CCTV, GPS on school buses",
        sourceUrl: "https://www.indiatvnews.com/madhya-pradesh/madhya-pradesh-hc-mandates-cctv-gps-tracking-on-school-buses-check-new-guidelines-latest-updates-2024-12-05-964903",
        vehicles: ["school-bus"],
      },
    ],
    cities: [
      { name: "Indore", est: true },
      { name: "Bhopal", est: true },
      { name: "Jabalpur", est: true },
      { name: "Gwalior", est: true },
    ],
    miningBelts: [
      { name: "Singrauli", est: true },
      { name: "Katni", est: true },
    ],
  },
  {
    code: "MH",
    slug: "maharashtra",
    name: "Maharashtra",
    nameHi: "महाराष्ट्र",
    priority: "P3",
    summary:
      "Maharashtra's 2026 school bus rules require an AIS-140 VLTD with a panic button in every school bus and van. For national-permit trucks the state has eased the rule.",
    facts: [
      {
        id: "mh-school",
        text: "The Maharashtra school bus rules amendment requires a VLTD with panic button (AIS-140 or better) in every school bus, institution bus and school van, within three months of publication.",
        date: "2026-07-16",
        sourceName: "Maharashtra Government Gazette: school bus rules, 16 July 2026",
        sourceUrl: "https://transport.maharashtra.gov.in/Site/Upload/GR/SchoolBusFinalRulesGazette16072026.pdf",
        vehicles: ["school-bus"],
      },
      {
        id: "mh-np",
        text: "For national-permit authorisation and renewal, transport vehicles registered before 2019 were exempted from the VLTD rule and later vehicles given relaxation.",
        date: "2025-12",
        sourceName: "Free Press Journal: NP permit services resume in Maharashtra",
        sourceUrl: "https://www.freepressjournal.in/mumbai/np-permit-services-resume-smoothly-in-maharashtra-after-transport-department-intervention",
        vehicles: ["national-permit-truck"],
      },
    ],
    cities: [
      { name: "Mumbai", est: true },
      { name: "Pune", est: true },
      { name: "Nagpur", est: true },
      { name: "Nashik", est: true },
      { name: "Thane", est: true },
    ],
    miningBelts: [],
  },
  {
    code: "PB",
    slug: "punjab",
    name: "Punjab",
    nameHi: "पंजाब",
    priority: "P3",
    summary:
      "We found no Punjab-specific 2026 VLTD drive; the central rule and the Supreme Court order apply. New minor-mineral carriers need GPS to be registered.",
    facts: [
      {
        id: "pb-mineral",
        text: "The Punjab Minor Mineral (Fifth Amendment) Rules, 2025 make GPS mandatory for registering a new carrier, machinery or excavation equipment.",
        date: "2025-12-01",
        sourceName: "TeamLease RegTech: Punjab Minor Mineral (Fifth Amendment) Rules, 2025",
        sourceUrl: "https://teamleaseregtech.com/updates/article/50290/punjab-minor-mineral-fifth-amendment-rules-2025/",
        vehicles: ["mining-truck"],
      },
    ],
    cities: [
      { name: "Ludhiana", est: true },
      { name: "Jalandhar", est: true },
      { name: "Amritsar", est: true },
      { name: "Mohali", est: true },
      { name: "Bathinda", est: true },
    ],
    miningBelts: [],
  },
  {
    code: "GJ",
    slug: "gujarat",
    name: "Gujarat",
    nameHi: "गुजरात",
    priority: "P3",
    summary:
      "We found no Gujarat-specific 2026 VLTD drive; the central rule and the Supreme Court order apply. Commercial vehicle fitness runs through automated testing stations.",
    facts: [
      {
        id: "gj-ats",
        text: "Fitness tests for heavy vehicles moved to automated testing stations; commercial vehicles continue to be tested there.",
        date: "2024-06-12",
        sourceName: "DeshGujarat: fitness tests for heavy vehicles only at automated testing stations",
        sourceUrl: "https://deshgujarat.com/2024/06/12/fitness-tests-for-heavy-vehicles-only-at-automated-testing-stations-from-today/",
        vehicles: [],
      },
      {
        id: "gj-mining-vtms",
        text: "The Commissioner of Geology and Mining tendered a GPS-based vehicle tracking and monitoring system for mineral transport.",
        date: "2017-07",
        sourceName: "Gujarat Informatics: RFP for GPS-based vehicle tracking & monitoring system",
        sourceUrl: "https://gil.gujarat.gov.in/tendercms/TenderDocs/201785152228609.pdf",
        vehicles: ["mining-truck"],
      },
    ],
    cities: [
      { name: "Ahmedabad", est: true },
      { name: "Surat", est: true },
      { name: "Vadodara", est: true },
      { name: "Rajkot", est: true },
    ],
    miningBelts: [
      { name: "Kutch", est: true },
      { name: "Morbi", est: true },
    ],
  },
];

// ── Lookups ─────────────────────────────────────────────────────────────────

export function getMatrixState(stateSlug: string): StateMatrixData | undefined {
  return MATRIX_STATES.find((s) => s.slug === stateSlug);
}

export function getVehicle(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function statusOf(vehicleSlug: string, code: StateCode): Status {
  return MATRIX[vehicleSlug][code];
}

/** Facts for a state page: the state's own, newest first. */
export function stateFacts(state: StateMatrixData, vehicleSlug?: string): Fact[] {
  const list = vehicleSlug ? state.facts.filter((f) => f.vehicles.length === 0 || f.vehicles.includes(vehicleSlug)) : state.facts;
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export function nationalFacts(vehicleSlug?: string): Fact[] {
  return vehicleSlug ? NATIONAL_FACTS.filter((f) => f.vehicles.includes(vehicleSlug)) : NATIONAL_FACTS;
}

/** Vehicle pages: every P1 and P2 vehicle except ambulances (always "confirm with RTO"). */
export const VEHICLE_PAGE_SLUGS: string[] = VEHICLES.filter((v) => v.priority !== "P3").map((v) => v.slug);

/** States that get state × vehicle pages. */
export const STATE_VEHICLE_STATES: readonly StateCode[] = ["RJ", "UP", "DL", "HR", "BR", "MP"];

/**
 * State × vehicle combinations to generate: P1 vehicles whose status is enforced or yes.
 * SKIP_STATE_VEHICLE lists combinations dropped by the duplication check (>50% overlap):
 * those link to the vehicle page instead.
 */
// From `npm run check:dup -- --suggest-skips` on 2026-12-02 (content-only Jaccard, limit 50%):
// within a state these bus and cab pages shared the same state facts and differed only in
// the vehicle name. Re-run the check after adding vehicle-specific facts and prune this list.
export const SKIP_STATE_VEHICLE: readonly string[] = [
  "BR:maxi-cab",
  "BR:private-bus",
  "BR:taxi",
  "BR:tourist-bus",
  "DL:maxi-cab",
  "DL:private-bus",
  "DL:tourist-bus",
  "HR:maxi-cab",
  "HR:private-bus",
  "HR:taxi",
  "HR:tourist-bus",
  "MP:maxi-cab",
  "MP:private-bus",
  "MP:tourist-bus",
  "RJ:maxi-cab",
  "MP:pre-2019-psv",
  "RJ:private-bus",
  "RJ:taxi",
  "RJ:tourist-bus",
  "UP:maxi-cab",
  "UP:private-bus",
  "UP:taxi",
  "UP:tourist-bus",
];

export function isStateVehiclePage(code: StateCode, vehicleSlug: string): boolean {
  const v = getVehicle(vehicleSlug);
  if (!v || v.priority !== "P1" || !STATE_VEHICLE_STATES.includes(code)) return false;
  const st = statusOf(vehicleSlug, code);
  if (st !== "enforced" && st !== "yes") return false;
  return !SKIP_STATE_VEHICLE.includes(`${code}:${vehicleSlug}`);
}

export function stateVehiclePairs(): { state: StateMatrixData; vehicle: Vehicle }[] {
  return MATRIX_STATES.flatMap((s) =>
    VEHICLES.filter((v) => isStateVehiclePage(s.code, v.slug)).map((v) => ({ state: s, vehicle: v })),
  );
}

/** "2026-07" -> "July 2026"; "2026-07-13" -> "13 July 2026". */
export function formatFactDate(date: string, lang: "en" | "hi" = "en"): string {
  const [y, m, d] = date.split("-").map(Number);
  const months =
    lang === "hi"
      ? ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]
      : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return d ? `${d} ${months[m - 1]} ${y}` : `${months[m - 1]} ${y}`;
}
