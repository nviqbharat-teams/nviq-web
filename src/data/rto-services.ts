// RTO work landing pages: /rto-services/[service] (+ /[state]).
// Many visitors arrive searching for RTO work (fitness, permit, transfer...), not
// "VLTD". These pages answer that search, collect the lead, and bundle VLTD fitment
// where the RTO work needs it. Documents follow Vahan / CMVR forms; fees are not
// shown (they vary by state and vehicle).

export interface RtoService {
  slug: string;
  name: string; // "Commercial Vehicle Fitness Certificate"
  short: string; // "Fitness Certificate"
  searchTitle: string;
  metaDescription: string;
  intro: string;
  vltdNeeded: boolean;
  vltdNote: string;
  whoNeeds: string[];
  documents: string[];
  steps: string[];
  faqs: { q: string; a: string }[];
  relatedSegments: string[]; // segment slugs
}

// Every service, including the permit services that moved to VLTD pages (their copy is
// kept for reuse on the VLTD pages; use RTO_SERVICES below for anything shown).
const ALL_RTO_SERVICES: RtoService[] = [
  {
    slug: "fitness-certificate",
    name: "Commercial Vehicle Fitness Certificate",
    short: "Fitness Certificate",
    searchTitle: "Commercial Vehicle Fitness Certificate: Validity, 2026 Test",
    metaDescription:
      "How long a commercial vehicle fitness certificate is valid, what the 2026 test checks on the VLTD and e-SIM, documents, and help with renewal for trucks, buses, taxis and school vans.",
    intro:
      "Fitness renewal is where most commercial vehicles get stuck: a missing VLTD certificate, an expired document or a wrong entry on Vahan. We check your papers, fit the AIS 140 VLTD if needed and get you ready for the inspection.",
    vltdNeeded: true,
    vltdNote: "Buses, taxis, school vehicles and national-permit goods vehicles need a working AIS 140 VLTD on Vahan before fitness.",
    whoNeeds: ["Trucks and trailers", "Buses and school buses", "Taxis and cabs", "Tankers and tippers"],
    documents: [
      "Registration Certificate (RC)",
      "Valid insurance",
      "Pollution Under Control (PUC) certificate",
      "Road tax paid receipt",
      "Permit (for permit vehicles)",
      "AIS 140 VLTD fitment certificate (buses, taxis, national permit)",
      "Speed limiting device and reflective tape certificates (where applicable)",
    ],
    steps: [
      "Send an inquiry with your vehicle number",
      "We check RC, insurance, PUC, tax and VLTD status on Vahan",
      "VLTD fitted and updated on Vahan if missing",
      "Fitness application and slot booked, inspection at the RTO or ATS",
    ],
    faqs: [
      {
        q: "Why is my fitness stuck on VLTD?",
        a: "For buses, taxis, school vehicles and national-permit goods vehicles, Vahan checks for an active AIS 140 VLTD before fitness. If the device is missing, dead or not updated on Vahan, the fitness cannot proceed until it is fixed.",
      },
      {
        q: "How fast can you get my vehicle fitness-ready?",
        a: "If the only problem is the VLTD, we fit it and tag it on Vahan. Document issues depend on the case; share your vehicle number and we tell you exactly what is pending.",
      },
    ],
    relatedSegments: ["truck-transporter", "bus-operator", "taxi-cab", "school-bus"],
  },
  {
    slug: "national-permit",
    name: "National Permit for Goods Vehicles",
    short: "National Permit",
    searchTitle: "National Permit for Trucks | Apply & Renew with VLTD",
    metaDescription:
      "Apply for or renew a national permit for your truck. Document check, AIS 140 VLTD fitment and Vahan update, plus authorisation renewal support for transporters.",
    intro:
      "A national permit lets your goods vehicle run across India. The permit needs a valid RC, fitness and an AIS 140 VLTD on Vahan. We help you get every piece ready so the permit is issued without back-and-forth.",
    vltdNeeded: true,
    vltdNote: "National-permit goods vehicles must have an AIS 140 VLTD with a panic button.",
    whoNeeds: ["Trucks and trailers running across states", "Tankers on inter-state routes", "Transport companies"],
    documents: ["RC", "Valid fitness certificate", "Insurance", "PUC", "Road tax receipt", "AIS 140 VLTD certificate", "Owner ID and address proof"],
    steps: [
      "Share vehicle number and permit status",
      "We check fitness, tax and VLTD on Vahan",
      "VLTD fitted if missing, records updated",
      "Permit application and authorisation fee filed online",
    ],
    faqs: [
      {
        q: "Is VLTD compulsory for national permit?",
        a: "Yes. National-permit goods vehicles need an AIS 140 VLTD with an emergency button, and it must show on Vahan for the permit to be issued or renewed.",
      },
    ],
    relatedSegments: ["truck-transporter", "tanker"],
  },
  {
    slug: "tourist-permit",
    name: "All India Tourist Permit (AITP)",
    short: "Tourist Permit",
    searchTitle: "All India Tourist Permit for Taxi & Bus | AITP with VLTD",
    metaDescription:
      "Get an All India Tourist Permit for your taxi, tempo traveller or tourist bus. Document check, AIS 140 VLTD fitment and Vahan update for a smooth AITP application.",
    intro:
      "Tourist taxis, tempo travellers and tourist buses need a tourist permit to run across states. The vehicle also needs an AIS 140 VLTD on Vahan. We prepare the documents and fit the VLTD so your permit is not held up.",
    vltdNeeded: true,
    vltdNote: "Tourist vehicles are public service vehicles, so AIS 140 VLTD with a panic button is required.",
    whoNeeds: ["Tourist taxis", "Tempo travellers", "Tourist buses and coaches", "Travel agencies"],
    documents: ["RC", "Fitness certificate", "Insurance", "PUC", "Road tax receipt", "AIS 140 VLTD certificate", "Driver licence with PSV badge"],
    steps: [
      "Share vehicle number and seating capacity",
      "We check fitness, tax and VLTD",
      "VLTD fitted if missing",
      "Tourist permit applied online on the Parivahan portal",
    ],
    faqs: [
      {
        q: "Can my taxi run in other states with a tourist permit?",
        a: "Yes. An All India Tourist Permit lets tourist vehicles run across states. The vehicle must have valid fitness, insurance, tax and an AIS 140 VLTD.",
      },
    ],
    relatedSegments: ["taxi-cab", "bus-operator"],
  },
  {
    slug: "taxi-permit",
    name: "Taxi / Cab Permit (Contract Carriage)",
    short: "Taxi Permit",
    searchTitle: "Taxi Permit & Cab Permit Renewal | Contract Carriage with VLTD",
    metaDescription:
      "Get a new taxi permit or renew your cab permit (contract carriage). Document check, AIS 140 VLTD and panic button fitment, Vahan update in one visit.",
    intro:
      "Running a car as a taxi needs a contract carriage permit, yellow plates and an AIS 140 VLTD with a panic button. We help you with the paperwork and fit the VLTD in the same visit.",
    vltdNeeded: true,
    vltdNote: "Taxis are public service vehicles, so AIS 140 VLTD with a panic button is mandatory.",
    whoNeeds: ["New taxi owners", "Cab owners renewing permits", "App-based cab drivers"],
    documents: ["RC (commercial)", "Fitness certificate", "Insurance", "PUC", "Road tax receipt", "AIS 140 VLTD certificate", "Driver licence with PSV badge"],
    steps: [
      "Share vehicle number",
      "We check commercial registration, fitness and VLTD",
      "VLTD and panic button fitted if missing",
      "Permit application filed with your RTO",
    ],
    faqs: [
      {
        q: "Do I need a VLTD for a taxi permit?",
        a: "Yes. Taxis are public service vehicles and need an AIS 140 VLTD with a panic button, active on Vahan, for permit and fitness.",
      },
    ],
    relatedSegments: ["taxi-cab", "staff-transport"],
  },
  {
    slug: "bus-permit",
    name: "Bus Permit (Stage & Contract Carriage)",
    short: "Bus Permit",
    searchTitle: "Bus Permit for School, Staff & Private Buses | With VLTD",
    metaDescription:
      "Bus permit help for school buses, staff buses and private operators (stage and contract carriage). Document check, AIS 140 VLTD fitment and Vahan update.",
    intro:
      "School buses, staff buses and private buses need a stage or contract carriage permit, and every one needs an AIS 140 VLTD with a panic button. We prepare your file and fit the VLTD across the fleet.",
    vltdNeeded: true,
    vltdNote: "Buses are public service vehicles, so AIS 140 VLTD with a panic button is mandatory.",
    whoNeeds: ["School and college buses", "Staff buses", "Private and tourist bus operators"],
    documents: ["RC", "Fitness certificate", "Insurance", "PUC", "Road tax receipt", "AIS 140 VLTD certificate", "Route / contract details"],
    steps: [
      "Share bus numbers and permit type",
      "We check fitness, tax and VLTD for every bus",
      "VLTD fitted fleet-wide if missing",
      "Permit applications filed with your RTO",
    ],
    faqs: [
      {
        q: "Do school buses need a permit and VLTD?",
        a: "School buses run on a contract carriage or educational institution permit depending on the state, and they need an AIS 140 VLTD with a panic button as public service vehicles.",
      },
    ],
    relatedSegments: ["school-bus", "college-bus", "bus-operator", "staff-transport"],
  },
  {
    slug: "goods-permit",
    name: "Goods Carriage Permit (State)",
    short: "Goods Permit",
    searchTitle: "Goods Carriage Permit for Trucks | New & Renewal",
    metaDescription:
      "Apply for or renew a state goods carriage permit for your truck, pickup or tempo. Document check and Vahan support; VLTD fitment when your state or load type needs it.",
    intro:
      "Trucks, pickups and tempos carrying goods for hire need a goods carriage permit. We check your documents and tell you if your state or load type also needs a VLTD.",
    vltdNeeded: false,
    vltdNote: "State-permit goods vehicles need a VLTD only in some states or for some loads (mining, hazardous goods). Ask us for your vehicle.",
    whoNeeds: ["Truck owners", "Pickup and tempo owners", "Small transporters"],
    documents: ["RC", "Fitness certificate", "Insurance", "PUC", "Road tax receipt", "Owner ID and address proof"],
    steps: ["Share vehicle number", "We check documents on Vahan", "Fix pending items (incl. VLTD if needed)", "Permit application filed"],
    faqs: [
      {
        q: "Does my state-permit truck need VLTD?",
        a: "It depends on your state and what you carry. National-permit trucks always need it; mining, sand and hazardous goods vehicles often do too. Share your vehicle number and we confirm.",
      },
    ],
    relatedSegments: ["truck-transporter", "mining-tipper"],
  },
  {
    slug: "commercial-vehicle-registration",
    name: "New Commercial Vehicle Registration",
    short: "New Registration",
    searchTitle: "New Commercial Vehicle Registration with VLTD",
    metaDescription:
      "Register a new truck, bus or taxi. VLTD fitted before registration and updated on Vahan, so delivery is not delayed. For owners and dealers.",
    intro:
      "New buses, taxis and national-permit trucks need an AIS 140 VLTD fitted before registration. We fit it at the showroom or your yard and update Vahan, so the RC and number plate are not delayed.",
    vltdNeeded: true,
    vltdNote: "New public service vehicles and national-permit goods vehicles need AIS 140 VLTD before registration.",
    whoNeeds: ["New commercial vehicle buyers", "Vehicle dealers", "Fleet owners adding vehicles"],
    documents: ["Form 20", "Sale invoice", "Form 21 / 22 from dealer and manufacturer", "Insurance", "Owner ID and address proof", "PAN", "AIS 140 VLTD certificate (where required)"],
    steps: ["Share chassis / invoice details", "VLTD fitted at showroom or yard", "Vahan updated with VLTD details", "Registration filed by dealer or agent"],
    faqs: [
      {
        q: "Can the dealer register my vehicle without VLTD?",
        a: "For buses, taxis and national-permit goods vehicles, no. The VLTD must be fitted and on Vahan first. We work with dealers so this does not delay delivery.",
      },
    ],
    relatedSegments: ["vehicle-dealer", "truck-transporter", "taxi-cab", "bus-operator"],
  },
  {
    slug: "rc-transfer",
    name: "RC Transfer (Transfer of Ownership)",
    short: "RC Transfer",
    searchTitle: "RC Transfer: Form 29 and 30, Time Limit, VLTD Check",
    metaDescription:
      "Transfer ownership of a truck, bus or taxi after sale. Form 29/30, NOC and hypothecation help, plus VLTD check so the new owner's permit and fitness are not blocked.",
    intro:
      "Bought or sold a commercial vehicle? The RC must move to the new owner, and the new owner will need a working VLTD for permit and fitness. We handle the transfer file and check the VLTD at the same time.",
    vltdNeeded: false,
    vltdNote: "In Rajasthan, Vahan checks the VLTD at ownership transfer. Elsewhere, buses, taxis and national-permit trucks need a working VLTD for the next permit or fitness.",
    whoNeeds: ["Buyers of used trucks, buses and taxis", "Sellers", "Used vehicle dealers"],
    documents: ["Form 29 and Form 30", "RC", "Insurance", "PUC", "Buyer and seller ID", "Bank NOC (if on loan)", "NOC from RTO (if moving state)"],
    steps: ["Share vehicle number and buyer/seller city", "We check tax, challans and hypothecation", "Transfer file prepared and submitted", "VLTD checked for the new owner's permit"],
    faqs: [
      {
        q: "Does the VLTD stay with the vehicle after transfer?",
        a: "The device stays fitted, but its records must show the new owner for permit and fitness. We update it during the transfer.",
      },
    ],
    relatedSegments: ["truck-transporter", "taxi-cab", "bus-operator"],
  },
  {
    slug: "noc-other-state",
    name: "NOC for Other State (Form 28)",
    short: "NOC Other State",
    searchTitle: "Vehicle NOC for Other State: Form 28, 30-Day Rule, VLTD",
    metaDescription:
      "Get an RTO NOC (Form 28) to move your truck, bus or taxi to another state. Tax, challan and hypothecation check, plus VLTD status for re-registration.",
    intro:
      "Moving a commercial vehicle to another state needs an NOC from your current RTO. We check tax, challans and loans so the NOC is issued, and make sure the VLTD is ready for registration in the new state.",
    vltdNeeded: false,
    vltdNote: "For buses, taxis and national-permit trucks the VLTD must be active for re-registration in the new state.",
    whoNeeds: ["Owners shifting state", "Buyers from another state", "Transport companies relocating fleet"],
    documents: ["Form 28", "RC", "Insurance", "PUC", "Tax clearance", "Bank NOC (if on loan)", "Owner ID"],
    steps: ["Share vehicle number and new state", "Tax and challan check", "NOC application filed", "VLTD checked for re-registration"],
    faqs: [
      {
        q: "Do I need a new VLTD when I move state?",
        a: "Usually the same AIS 140 device can be used, but it must be active and its details updated on Vahan for the new registration. We check it for you.",
      },
    ],
    relatedSegments: ["truck-transporter", "bus-operator"],
  },
  {
    slug: "hypothecation-removal",
    name: "Hypothecation Removal (Loan Closure on RC)",
    short: "Hypothecation Removal",
    searchTitle: "Remove Bank Hypothecation from RC | Form 35 Help",
    metaDescription:
      "Loan closed? Remove the bank's hypothecation from your truck, bus or taxi RC with Form 35 and bank NOC. Quick document check and filing.",
    intro:
      "After closing a vehicle loan, the bank's name must be removed from the RC before you can sell or transfer the vehicle freely. We file Form 35 with the bank NOC and track it to completion.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners who closed a vehicle loan", "Sellers preparing for transfer"],
    documents: ["Form 35", "Bank NOC", "RC", "Insurance", "PUC", "Owner ID"],
    steps: ["Share vehicle number and bank NOC", "Documents checked", "Form 35 filed", "Updated RC issued"],
    faqs: [
      {
        q: "Can I sell my vehicle before removing hypothecation?",
        a: "Transfer needs the bank NOC and hypothecation removed or handled in the same file. It is simplest to remove it first.",
      },
    ],
    relatedSegments: ["truck-transporter", "taxi-cab"],
  },
  {
    slug: "duplicate-rc",
    name: "Duplicate RC (Lost, Stolen or Damaged)",
    short: "Duplicate RC",
    searchTitle: "Duplicate RC for Truck, Bus & Taxi: Form 26, Police Report",
    metaDescription:
      "Lost, stolen or damaged RC? Form 26, police report and financier signature explained, with document check and filing help for commercial vehicles.",
    intro:
      "A lost or damaged registration certificate blocks fitness, permit and transfer work. The RC is replaced on Form 26. We check your papers on Vahan, tell you what the RTO will ask for and file the application.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners whose RC is lost, stolen or destroyed", "Owners whose RC is torn, faded or defaced", "Fleet owners replacing RCs of several vehicles"],
    documents: [
      "Form 26, signed by the registered owner",
      "Copy of the police report, if the RC was lost, stolen or destroyed",
      "Damaged RC (to surrender), if it is damaged and not lost",
      "Owner ID and address proof",
      "Insurance, PUC and tax papers (some states ask; we confirm after checking Vahan)",
      "Financier's signature on Form 26, if the vehicle is under a loan",
    ],
    steps: [
      "Send an inquiry with your vehicle number",
      "We check the vehicle on Vahan for tax, challans and loan entries",
      "Police report and Form 26 prepared with you",
      "Application filed and followed until the new RC is issued",
    ],
    faqs: [
      {
        q: "Do I need a police report for a duplicate RC?",
        a: "If the RC is lost or destroyed, the rule is to report it to the police station in whose area it happened and tell the RTO in writing. For a damaged RC you surrender the damaged one instead.",
      },
      {
        q: "Can I get a duplicate RC if my vehicle is on a loan?",
        a: "Yes, but the financier has to sign Form 26 as well. Ask the lender early, because this is the step that usually takes longest.",
      },
    ],
    relatedSegments: ["truck-transporter", "taxi-cab", "bus-operator"],
  },
  {
    slug: "rc-address-change",
    name: "Address Change in RC",
    short: "RC Address Change",
    searchTitle: "Address Change in RC: Form 33, 30-Day Rule, Documents",
    metaDescription:
      "Change the address on your truck, bus or taxi RC. The 30-day rule, Form 33, documents, and what to do if you move to another state.",
    intro:
      "When you move house or your business address changes, the owner has to tell the RTO within 30 days, using Form 33. We check the file on Vahan, prepare the documents and submit the change.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work. If the vehicle carries a VLTD, the owner's contact details on it should match the new address and mobile.",
    whoNeeds: ["Owners who changed their residence", "Businesses that changed their office address", "Buyers whose RC still shows the seller's address"],
    documents: [
      "Form 33, signed by the registered owner",
      "Original RC",
      "Proof of the new address",
      "Owner ID",
      "Insurance and PUC (some states ask)",
      "Fee receipt",
    ],
    steps: [
      "Send an inquiry with your vehicle number and the new address",
      "We check the RC, challans and loan entries on Vahan",
      "Form 33 and the address proof prepared and checked",
      "Application filed and followed until the RC shows the new address",
    ],
    faqs: [
      {
        q: "How soon must I report a change of address?",
        a: "Within 30 days of the change. The law makes an exception for an absence that is temporary and not meant to last more than six months.",
      },
      {
        q: "I am moving to another state. Is Form 33 enough?",
        a: "No. If the vehicle will be kept in another state, you need an NOC from your current RTO and a new registration mark in the new state. See our NOC for other state page.",
      },
    ],
    relatedSegments: ["truck-transporter", "taxi-cab"],
  },
  {
    slug: "hypothecation-addition",
    name: "Add Loan (Hypothecation) to RC",
    short: "Hypothecation Addition",
    searchTitle: "Add Hypothecation to RC: Form 34 for Commercial Vehicles",
    metaDescription:
      "Took a loan on a truck, bus or taxi? Get the lender's name entered in the RC with Form 34. Documents, common mistakes and filing help.",
    intro:
      "When a vehicle is financed, the lender's name must be entered in the RC. If it was not done at registration, or you refinanced, it is added later with Form 34. We check the RC and the lender's papers and file it.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners who took a loan on a registered vehicle", "Owners who moved their loan to a new lender", "Lenders and dealers asking for the entry before disbursal"],
    documents: [
      "Form 34, signed by the registered owner",
      "Original RC",
      "The lender's papers that the RTO asks for, usually the loan agreement details or a letter from the lender",
      "Insurance and PUC",
      "Owner ID and address proof",
    ],
    steps: [
      "Send an inquiry with your vehicle number and the lender's name",
      "We check the RC for an existing loan entry and for pending challans",
      "Form 34 and the lender's papers checked against the RC",
      "Application filed and followed until the RC shows the lender",
    ],
    faqs: [
      {
        q: "Which form adds a lender's name to the RC?",
        a: "Form 34. It is the application to enter a hire-purchase, lease or hypothecation agreement in the RC, under Section 51 of the Motor Vehicles Act.",
      },
      {
        q: "My RC already shows an old lender. Can I add a new one?",
        a: "The old entry has to be ended first with Form 35, signed by the owner and that lender. See our hypothecation removal page.",
      },
    ],
    relatedSegments: ["truck-transporter", "taxi-cab", "vehicle-dealer"],
  },
  {
    slug: "road-tax",
    name: "Road Tax Payment and Refund",
    short: "Road Tax",
    searchTitle: "Road Tax for Commercial Vehicles: Payment, Receipt, Refund",
    metaDescription:
      "Pay road tax for a truck, bus or taxi, fix tax shown as unpaid on Vahan, or claim a refund after a state change. Documents and common mistakes.",
    intro:
      "Road tax is set by each state, so the amount and the period depend on where the vehicle is registered and what it is. Unpaid or wrongly recorded tax stops fitness, permit and transfer. We check what Vahan shows, tell you what is due and handle the payment or the refund file.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners whose tax is due or expired", "Owners whose paid tax does not show on Vahan", "Owners claiming a refund after selling, scrapping or changing state"],
    documents: [
      "RC",
      "Previous tax receipt, if you have it",
      "Permit details, for permit vehicles",
      "Owner ID",
      "NOC and documents of the new registration, for a refund claim after changing state",
    ],
    steps: [
      "Send an inquiry with your vehicle number",
      "We check tax status, class and seating on Vahan",
      "You get the amount due and the period it covers before anything is paid",
      "Tax paid on the official portal and the receipt checked on Vahan",
    ],
    faqs: [
      {
        q: "Who decides how much road tax I pay?",
        a: "The state where the vehicle is registered. Each state has its own tax law and rate table, and the amount usually depends on the vehicle class and its seats or weight. We confirm the exact figure for your vehicle before you pay.",
      },
      {
        q: "I paid the tax but Vahan still shows it as due. What now?",
        a: "Keep the payment receipt and ask the RTO to update the record. We can check the status for you and follow it up.",
      },
    ],
    relatedSegments: ["truck-transporter", "bus-operator", "taxi-cab"],
  },
  {
    slug: "hsrp",
    name: "High Security Registration Plate (HSRP)",
    short: "HSRP",
    searchTitle: "HSRP for Trucks, Buses & Taxis: Booking and Fitment Help",
    metaDescription:
      "Book and fit the high security registration plate for a commercial vehicle. Who needs it, what the fitness test checks and how to avoid wrong entries.",
    intro:
      "A high security registration plate is part of the vehicle's registration rules and is checked at fitness. Booking, fees and deadlines are set state by state. We check your vehicle details, book the plate on your state's official system and follow the fitment.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners of vehicles registered before 1 April 2019 that still have an old plate", "Owners replacing a damaged or lost plate", "Owners whose fitness is blocked by the plate"],
    documents: [
      "RC or the vehicle registration number",
      "Chassis and engine numbers, as printed on the RC",
      "Owner ID and mobile number linked to the vehicle",
      "Police report, if the plate was lost or stolen (some states)",
    ],
    steps: [
      "Send an inquiry with your vehicle number and state",
      "We check the vehicle class and details on Vahan",
      "Plate booked on your state's official HSRP system",
      "Fitment date followed and the plate checked",
    ],
    faqs: [
      {
        q: "Do vehicles registered before April 2019 need an HSRP?",
        a: "States have been ordering older vehicles to fit one, each with its own dates and booking system. Check your state transport website or ask us; we tell you the rule for your state.",
      },
      {
        q: "Is the HSRP checked at fitness?",
        a: "Yes. The 2026 fitness rules list the high security number plate among the items that have their own check, so a missing or wrong plate can hold up the certificate.",
      },
    ],
    relatedSegments: ["truck-transporter", "bus-operator", "taxi-cab"],
  },
  {
    slug: "challan",
    name: "Challan and Blacklist Clearance",
    short: "Challan Clearance",
    searchTitle: "Clear Pending Challans on a Commercial Vehicle: Check, Pay, Unblock",
    metaDescription:
      "Pending e-challans can block fitness, transfer and permit work. How to check them, pay online or in court, and get the vehicle unblocked on Vahan.",
    intro:
      "A vehicle with unpaid challans can find its RTO work stuck: fitness, transfer, loan entries. We check the challans on the official portal, tell you which can be paid online and which are with a court, and follow the clearance until the work can go ahead.",
    vltdNeeded: false,
    vltdNote: "Not needed for this work.",
    whoNeeds: ["Owners whose fitness, permit or transfer is held for challans", "Buyers of a used vehicle checking its dues", "Fleet owners with challans across many vehicles"],
    documents: [
      "Vehicle registration number",
      "Challan numbers, if you have them",
      "RC",
      "Mobile number linked to the vehicle, for the OTP",
      "Court order or receipt, for challans that went to court",
    ],
    steps: [
      "Send an inquiry with your vehicle number",
      "We check every challan on the official e-challan portal",
      "You get the list: payable online, with a court, or disputed",
      "Payment made, the record updated, and the blocked work taken forward",
    ],
    faqs: [
      {
        q: "Can I pay every challan online?",
        a: "Challans still with the enforcing authority can be paid on the e-challan portal using the challan number or vehicle number and an OTP. A challan that has gone to court has to be settled in that court first.",
      },
      {
        q: "Which RTO work do unpaid challans block?",
        a: "Some states' transport departments say that challans sent to court block services such as ownership transfer and hypothecation changes. Pending challans can also hold up fitness. We check what applies in your state.",
      },
    ],
    relatedSegments: ["truck-transporter", "bus-operator", "taxi-cab"],
  },
];

// Permit, bus and taxi pages. They were VLTD-only landing pages (308 to the VLTD vehicle
// pages) from 2026-12-02. On 2026-12-29 the owner asked for their own RTO pages again, each
// with a VLTD section inside. The service pages are live; the /[state] copies still go to the
// VLTD state pages (src/lib/vltd-canonical.ts) so no templated state page is created.
// Service slug -> VLTD vehicle slug in src/data/vltd-matrix.ts.
export const VLTD_PERMIT_SERVICES: Record<string, string> = {
  "national-permit": "national-permit-truck",
  "tourist-permit": "taxi",
  "taxi-permit": "taxi",
  "bus-permit": "private-bus",
};

/** Every RTO service, in menu order. */
export const RTO_SERVICES: RtoService[] = ALL_RTO_SERVICES;

export function getRtoService(slug: string): RtoService | undefined {
  return RTO_SERVICES.find((s) => s.slug === slug);
}
