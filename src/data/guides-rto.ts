// Guides for RTO searches that end in a VLTD, plus the sources shared by the RTO pages.
// Same content rules as src/data/guides.ts. Read in the gazette text on 17 December 2026.
// AITP ("aitp" had 2,074 Google impressions in 28 days, December 2026) gets its own guide;
// the short version for every permit stays in guides-search.ts (vltd-for-permit).
// Recheck: the August 2026 draft (GSR 729 E) would cut AITP fees by 25%.
import type { Guide } from "@/data/guides";

export const FITNESS_2026 = { name: "Gazette of India: Central Motor Vehicles (Sixth Amendment) Rules, 2026, 8 May 2026 (fitness test and VLT device)", url: "https://egazette.gov.in/WriteReadData/2026/272469.pdf" };
export const FITNESS_2018 = { name: "GSR 1081(E), 2 November 2018: how long a fitness certificate is valid (Legitquest copy)", url: "https://www.legitquest.com/act/central-motor-vehicles-fourteenth-amendment-rules-2018/8f4a" };
export const CMVR_TEXT = { name: "Central Motor Vehicles Rules, 1989 (Chhattisgarh Transport copy)", url: "https://cgtransport.gov.in/Notification/CMVR_1989.pdf" };
export const mvAct = (section: number, what: string) => ({ name: `Motor Vehicles Act, Section ${section}: ${what}`, url: `https://devgan.in/mva/section/${section}/` });
export const RJ_ORDER_05 = { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" };
export const VAHAN_SOP = { name: "MoRTH: procedure for VLT registration and activation in Vahan, February 2021 (ACMA copy)", url: "https://www.acma.in/uploads/docmanager/SOP-VLT%20Registration%20and%20Activation%20in%20Vahan.pdf" };
export const SC_2026 = { name: "Supreme Court, S. Rajaseekaran v. Union of India, order of 13 May 2026 (Indian Kanoon)", url: "https://indiankanoon.org/doc/74316463/" };
// Official help desks and permit pages, read on 17 December 2026.
export const VAHAN_HELP = { name: "Parivahan Sewa: official help desk contacts", url: "https://parivahan.gov.in/en/content/contact-us" };
export const NP_PORTAL = { name: "National Permit portal: status, receipt and authorisation print", url: "https://vahan.parivahan.gov.in/npermit/" };
export const UK_PERMIT = { name: "Uttarakhand Transport: permit services, including temporary permit steps", url: "https://transport.uk.gov.in/?p=6126" };
export const OD_TEMP = { name: "Odisha Transport: temporary goods carriage permit", url: "https://odishatransport.gov.in/content/Temporary-Goods-Carriage/1" };
export const OD_FITNESS = { name: "Odisha Transport: apply for fitness renewal", url: "https://odishatransport.gov.in/content/Apply-for-Fitness-Renewal/1" };
export const PY_SURRENDER = { name: "Puducherry Transport: surrender of permit", url: "https://transport.py.gov.in/node/317" };
const AITP_2023 = { name: "Gazette of India: All India Tourist Vehicles (Permit) Rules, 2023, GSR 302(E)", url: "https://thc.nic.in/Central%20Governmental%20Rules/All%20India%20Tourist%20Vehicles%20(Permit)%20Rules,%202023.pdf" };
const AITP_2026 = { name: "MoRTH: All India Tourist Vehicles (Permit) Amendment Rules, 2026, GSR 131(E)", url: "https://morth.gov.in/backend/documents/uploaded/1772008626_aewUDvm82j.pdf" };
const AITP_DRAFT = { name: "Draft Second Amendment Rules, 2026, GSR 729(E), August 2026 (PolicyIndex copy)", url: "https://policyindex.ai/in/gazette/publication-of-amendment-to-all-india-tourist-vehicles-rules-2023-b0lqbq" };

export const RTO_GUIDES_EN: Guide[] = [
  {
    slug: "aitp-permit",
    lang: "en",
    title: "AITP permit: full form, fees, rules and the VLTD you need for it",
    searchTitle: "AITP Permit 2026: Full Form, Fees, Rules and VLTD",
    metaDescription:
      "AITP means All India Tourist Permit. The official fee for taxis and buses, how long it lasts, documents, the 60-day rule from April 2026, and why a VLTD and panic button are now a condition.",
    keywords: [],
    eyebrow: "All India Tourist Permit",
    answer:
      "AITP is short for All India Tourist Permit. It lets a tourist taxi, tempo traveller or bus carry tourists anywhere in India on one permit. You apply online to the transport authority of the state where the vehicle is registered. The yearly fee in the 2023 rules starts at ₹20,000 for a vehicle with fewer than five passenger seats. Since 1 April 2026 the rules say the vehicle must be fitted with a vehicle location tracking device (VLTD) and emergency button.",
    points: ["VLTD and panic button are a permit condition", "Valid for 90 days up to 5 years", "Decision within 7 days"],
    sections: [
      {
        h2: "AITP fee by number of seats",
        paras: ["Count the passenger seats without the driver. These are the fees in the table of the 2023 rules."],
        table: {
          head: ["Passenger seats", "Fee for a year", "Fee for a quarter"],
          rows: [
            ["Fewer than 5", "₹20,000", "₹6,000"],
            ["5 to 9", "₹30,000", "₹9,000"],
            ["10 to 22", "₹80,000", "₹24,000"],
            ["23 or more", "₹3,00,000", "₹90,000"],
          ],
        },
      },
      {
        h2: "Will the fee go down?",
        paras: [
          "In August 2026 the ministry published a draft that cuts the yearly fee by a quarter: ₹15,000, ₹22,500, ₹60,000 and ₹2,25,000 for the four groups. We have not found a final notification. The amount the portal shows when you apply is the one that counts.",
          "Battery vehicles and vehicles that run on methanol or ethanol pay no permit fee under the 2023 rules.",
        ],
      },
      {
        h2: "Which vehicles can get it?",
        list: [
          "Tourist vehicles: taxis and cabs, maxi cabs, tempo travellers and buses that carry tourists",
          "Up to 15 years from first registration. The limit was 12 years until the 2026 amendment",
          "Diesel vehicles registered in Delhi: up to 10 years",
          "Not for goods vehicles. They need a national permit",
        ],
      },
      {
        h2: "Documents checked for an AITP",
        list: [
          "Registration certificate, with road tax paid in the home state",
          "Valid fitness certificate",
          "Valid insurance",
          "Valid pollution certificate (PUC)",
          "No unpaid highway toll recorded against the vehicle",
          "Aadhaar, company number (CIN) or GST number, showing that you live or do business in the state where the vehicle is registered",
        ],
      },
      {
        h2: "VLTD and panic button: what the rule says",
        paras: [
          "Rule 4A, in force since 1 April 2026, lists the general conditions of every All India Tourist Permit. One of them is that the vehicle is fitted with the tracking device and emergency button named in CMVR Rule 125H. An ordinary GPS tracker does not meet this.",
          "The device also has a job here. The same rule lets the state use tracking data to check how long a vehicle stays outside its home state. The Supreme Court's order of 13 May 2026 adds that no public service vehicle gets a permit unless the device is verified and shown on Vahan.",
        ],
      },
      {
        h2: "Rules on the road since April 2026",
        table: {
          head: ["Rule", "What it means for you"],
          rows: [
            ["Home state", "Each journey must start or end in the state that granted the permit"],
            ["60 days", "The vehicle may not stay outside the home state for more than 60 days"],
            ["Passenger list", "Carry the list of tourists. Do not pick up or drop anyone who is not on it"],
            ["Route details", "Carry the start, the destination and the states on the way, on paper or phone"],
            ["No stage carriage", "The vehicle may not run as a route bus"],
            ["Challans", "None may be pending beyond 45 days, unless you are contesting it on the portal"],
            ["Display", "\"All India Tourist Permit\" and its validity on the rear left, white letters on blue"],
          ],
        },
      },
      {
        h2: "How to get an AITP, in the right order",
        steps: [
          { title: "Fit and activate the VLTD", text: "Do this first. The device must be tagged to your vehicle on Vahan and activated by the state. Check that the SIM plan is long enough." },
          { title: "Clear what is pending", text: "Renew fitness, insurance and PUC if they are close to expiry. Pay road tax, tolls and challans." },
          { title: "Apply online", text: "Fill in Form 1 on the government portal. It takes the registration date, tax and seats from Vahan." },
          { title: "Pay the fee", text: "Choose 90 days or a multiple of 90 days, up to 5 years." },
          { title: "Get the permit", text: "The authority must decide within 7 days. If it does not, the rules treat the permit as granted. It is issued online in Form 2." },
        ],
      },
      {
        h2: "Check, download or renew an AITP online",
        steps: [
          { title: "Open the official portal", text: "Go to vahan.parivahan.gov.in/aitp and select the state where the vehicle is registered. Do not pay on any other site." },
          { title: "Log in and find your permit", text: "The permit is issued online in Form 2, so look for it under your own application. The User Manual link at the top of the portal shows the current screens." },
          { title: "Renew before it ends", text: "Check fitness, insurance, PUC, tax and the VLTD first. A problem with any of them can hold up the new permit." },
          { title: "Stuck on the portal?", text: "The Vahan help desk is helpdesk-vahan@gov.in or 0120-4925505, 6 am to midnight. They handle the portal, not the device." },
        ],
      },
      {
        h2: "AITP, taxi permit or national permit?",
        table: {
          head: ["Permit", "For", "Where it works"],
          rows: [
            ["All India Tourist Permit", "Taxis and buses carrying tourists", "All of India, with the home state rule"],
            ["Contract carriage (taxi or bus) permit", "Taxis and hired buses", "The area or state written on the permit"],
            ["Stage carriage permit", "Route buses that pick up along the way", "The route on the permit"],
            ["National permit", "Goods vehicles", "All of India"],
          ],
        },
      },
      {
        h2: "Need the VLTD for your tourist permit?",
        paras: ["Send your vehicle number and number of seats on WhatsApp. NViQ tells you whether a device shows on Vahan, and fits and tags one at your place if it does not. Ask us to confirm that the device can be activated in your state before you pay. The permit itself is issued only by the transport authority."],
      },
    ],
    faqs: [
      { q: "What is the full form of AITP?", a: "All India Tourist Permit. It is a permit for tourist vehicles to carry tourists throughout India, under the All India Tourist Vehicles (Permit) Rules, 2023." },
      { q: "Is VLTD compulsory for AITP?", a: "Yes. Since 1 April 2026, rule 4A makes a vehicle location tracking device and emergency button under CMVR Rule 125H a condition of every All India Tourist Permit." },
      { q: "What is the AITP fee for a taxi?", a: "₹20,000 a year or ₹6,000 a quarter for fewer than five passenger seats, and ₹30,000 a year or ₹9,000 a quarter for five to nine seats, in the 2023 rules. A draft of August 2026 proposes lower yearly fees, so check the amount on the portal." },
      { q: "How many days is an AITP valid?", a: "90 days or a multiple of 90 days, up to five years at a time." },
      { q: "Can an AITP taxi stay in another state?", a: "Not for more than 60 days. Each journey must also start or end in the state that granted the permit." },
      { q: "How old can the vehicle be for an AITP?", a: "Up to 15 years from first registration. Diesel vehicles registered in Delhi are limited to 10 years." },
    ],
    leadTopic: "VLTD for All India Tourist Permit (AITP)",
    related: ["vltd-for-permit", "ais-140-compliance", "vltd-certificate", "vltd-panic-buttons", "vltd-renewal", "e-challan-45-day-rule-trucks-buses"],
    reviewed: "2026-12-17",
    sources: [AITP_2026, AITP_2023, AITP_DRAFT, SC_2026, VAHAN_HELP],
  },
  {
    slug: "fitness-certificate-renewal-ats-2026",
    lang: "en",
    title: "Fitness Certificate (FC) Renewal 2026",
    searchTitle: "Fitness Certificate Renewal 2026: Truck ATS Fees & Steps",
    metaDescription:
      "Renew a commercial vehicle FC at an ATS in 2026: new fees by age, Form 38, the 180-day ELV rule, VLTD and challan checks, and fixes for portal errors.",
    keywords: [
      "fitness certificate renewal commercial vehicle",
      "ATS fitness test booking",
      "fitness test fee 2026",
      "Form 38 fitness certificate",
      "180 day end of life vehicle rule",
      "FC renewal VLTD Vahan",
    ],
    eyebrow: "Fitness & ATS compliance · 2026",
    answer:
      "Book an ATS slot on Parivahan up to 60 days before expiry, pay the age-based fee, and bring your RC, insurance, permit and PUC. In 2026, Form 38 applies to all vehicles, failed tests have a 180-day End-of-Life limit, and public service vehicles need a verified VLTD and zero unpaid challans.",
    points: [
      "ATS slot booking up to 60 days before expiry",
      "Form 38 only · 180-day End-of-Life limit on failure",
      "VLTD + clean e-challan record checked on Vahan",
    ],
    sections: [
      {
        h2: "Quick summary: 2026 FC & ATS position",
        table: {
          head: ["Item", "2026 position"],
          rows: [
            ["Who needs FC", "All transport (commercial) vehicles: goods vehicles, buses, taxis, autos"],
            ["Validity", "New vehicle: 2 years. Up to 8 years old: every 2 years. Over 8 years: every year"],
            ["Where tested", "ATS, where an ATS is operational in your area. Manual RTO testing continues only where allowed. Check with your RTO"],
            ["Booking window", "Up to 60 days before expiry"],
            ["Application form", "Form 38 (Form 38A deleted by the Sixth Amendment, May 2026)"],
            ["Test fee, heavy goods/passenger vehicle", "₹1,000 (10–15 yrs) · ₹25,000 (over 20 yrs)"],
            ["Test fee, medium goods/passenger vehicle", "₹1,000 (10–15 yrs) · ₹20,000 (over 20 yrs)"],
            ["Test fee, LMV (taxi/pickup)", "₹600 (10–15 yrs) · ₹15,000 (over 20 yrs)"],
            ["Late renewal fee", "₹50 per day (Rule 81, Sl. 11A) in states that collect it. Some High Courts have struck it down or stayed it"],
            ["Fine for plying without FC", "Up to ₹5,000 first offence; ₹5,000–₹10,000 or jail up to 1 year for repeat (Section 192)"],
            ["Failed test", "Must be declared fit within 180 days, or the vehicle is marked End-of-Life (ELV) on Vahan"],
            ["VLTD", "Public service vehicles: no FC unless VLTD + panic button are verified on Vahan (Supreme Court, 13 May 2026)"],
            ["Challans", "States are told to deny FC until pending e-challans are cleared (Supreme Court, 28 Sep 2026)"],
          ],
        },
      },
      {
        h2: "The new fitness fee slabs (Nov 2025 revision)",
        paras: [
          "MoRTH (Ministry of Road Transport and Highways) revised Rule 81 fees in November 2025 (G.S.R. 850(E), 11 Nov 2025). The big change: higher fee slabs now start at 10 years instead of 15 years, with three age groups.",
        ],
        table: {
          head: ["Vehicle category", "10–15 years", "15–20 years", "Over 20 years"],
          rows: [
            ["Heavy goods / passenger (trucks, buses)", "₹1,000", "See note", "₹25,000"],
            ["Medium goods / passenger", "₹1,000", "See note", "₹20,000"],
            ["LMV (taxi, pickup)", "₹600", "See note", "₹15,000"],
            ["Three-wheeler (auto)", "₹600", "See note", "₹7,000"],
          ],
        },
        list: [
          "Note on the 15–20 year slab: Published reports give different figures for this band (for heavy vehicles, some say ₹1,500 and others ₹12,500). Confirm the exact figure on the ATS booking screen or Vahan fee calculator before you pay.",
          "These are test fees only. The certificate fee and any state charges or ATS service charges may be extra.",
          "The fee band depends on the date of first registration on Vahan, not the model year.",
          "At a re-test, you pay the test fee again. The Sixth Amendment removed provisions for free re-tests.",
          "Example: A 2005-registered 12-wheeler truck is now over 20 years old. Its fitness test alone costs ₹25,000, plus certificate and other charges — the point where many owners compare FC cost against scrapping incentives.",
        ],
      },
      {
        h2: "What changed in 2026",
        steps: [
          {
            title: "One form for all: Form 38",
            text: "The Central Motor Vehicles (Sixth Amendment) Rules, 2026 (G.S.R. 349(E), 8 May 2026) deleted Form 38A. All fitness certificates now use Form 38.",
          },
          {
            title: "The 180-day End-of-Life clock",
            text: "If your vehicle is declared unfit, it must be declared fit within 180 days of the first unfit result, or before the current FC expires, whichever is later. If not, Vahan marks it as an End-of-Life Vehicle (ELV). The state can extend this only in exceptional cases. Do not leave a failed vehicle idle for months — repair and re-test within 180 days.",
          },
          {
            title: "Geo-tagged video of the test",
            text: "Fitness tests must now be recorded on geo-tagged video (video with location and time stamp) and uploaded through a government mobile app to stop paper passing.",
          },
          {
            title: "VLTD must actually work",
            text: "The Sixth Amendment added a functional inspection for VLT devices. On 13 May 2026, the Supreme Court directed that no public service vehicle gets a fitness certificate or permit unless its VLTD and panic buttons are installed, verified and reflected on Vahan, and ordered retrofitting of public service vehicles registered up to December 2018.",
          },
          {
            title: "Unpaid challans block FC",
            text: "On 28 September 2026, the Supreme Court directed states to deny fitness certificates, PUC and ownership transfer for vehicles with unpaid e-challans.",
          },
        ],
      },
      {
        h2: "Documents checklist",
        paras: [
          "Keep these ready (original plus clear scan or photo). The system checks insurance, permit and PUC live before allowing the ATS slot, so fix any expired document first.",
        ],
        list: [
          "RC (Registration Certificate), with Form 25 where your RC renewal is also due",
          "Valid insurance (must show on Vahan)",
          "Valid permit (for permit vehicles; the system checks it live)",
          "Valid PUC (Pollution Under Control certificate)",
          "Owner's mobile number linked to Vahan (for OTP)",
          "Tax paid up to date (road tax / state tax)",
          "VLTD fitment certificate from Vahan, for public service vehicles and other vehicles covered by Rule 125H",
          "Speed limiter certificate, where your state requires it for your vehicle class",
          "Reflective tape / rear marking plate fitted, as per rules",
          "Clean challan record: no pending e-challans",
        ],
      },
      {
        h2: "Step-by-step: how to renew FC at an ATS",
        steps: [
          {
            title: "Clear blockers (2–3 weeks before)",
            text: "Check e-challans on echallan.parivahan.gov.in and pay or contest every pending challan. Check VLTD status on Vahan so your device shows active, renew insurance, PUC and tax if due within the next month, and confirm your VLTD yearly data subscription is active.",
          },
          {
            title: "Pre-check the vehicle in your workshop",
            text: "ATS machines test brakes, suspension, headlamp alignment, emissions, steering play and speedometer. Fix uneven brake force, high headlamp aim, excess diesel smoke, worn or mismatched tyres, broken reflectors or missing rear marking plates, non-working panic buttons and leaking oil or air lines before the test — every re-test costs a full fee.",
          },
          {
            title: "Apply and book the ATS slot",
            text: "Open parivahan.gov.in -> Online Services -> Vehicle Related Services, select your state and enter the vehicle number (some states route to the MoRTH ATS booking portal, AFMS). Choose Renewal of Fitness Certificate, verify OTP, pick any operational ATS centre in India (you are not limited to your home state), select a date and time slot up to 60 days before expiry, and pay online. Cancellation is allowed up to 4 hours before the slot; same-day rescheduling is usually limited to two times.",
          },
          {
            title: "On test day",
            text: "Reach 30 minutes early with original documents. The vehicle goes through the automated lanes: visual check, brake tester, suspension, side-slip, headlamp tester and emission test. Results are generated immediately.",
          },
          {
            title: "After the test",
            text: "On a pass, FC data reaches Vahan usually within about an hour and you can download the certificate from Vahan. On a fail (unfit), the vehicle cannot ply: repair the failed items and book a re-test with a fresh fee before the 180-day ELV clock runs out. Fix any 'information only' items before the next cycle.",
          },
        ],
      },
      {
        h2: "Common mistakes & portal errors (and how to fix them)",
        unordered: true,
        steps: [
          {
            title: "\"Vehicle is Not to be Transacted\"",
            text: "Cause: Pending e-challan or a hold placed by the RTO. Fix: Clear challans, wait for status \"Disposed\", then retry. If the flag stays, take the receipts to the RTO.",
          },
          {
            title: "\"VLTD details not found\" / VLTD inactive",
            text: "Cause: Device not tagged to the vehicle, subscription expired, or device not sending data to the state backend. Fix: Ask your VLTD provider to re-activate and push data (see our VLTD errors on Vahan and VLTD offline guides below).",
          },
          {
            title: "\"Insurance / PUC / Permit not valid\" during booking",
            text: "Cause: Live check found an expired or unlinked document. Fix: Renew it and wait until it shows on Vahan (insurance usually updates within a day or two), then book again.",
          },
          {
            title: "No ATS slot available nearby",
            text: "Cause: Few ATS centres in many districts. Fix: Book at a neighbouring district's ATS (allowed anywhere in India) and book early rather than waiting for the last week.",
          },
          {
            title: "Fee shown is much higher than expected",
            text: "Cause: The vehicle has crossed an age slab (10, 15 or 20 years) based on first registration date. Fix: Check the registration date on the RC; if the date on Vahan is wrong, get it corrected at the RTO first.",
          },
          {
            title: "Late fee charged for delay",
            text: "Cause: Your state collects ₹50 per day after FC expiry under Rule 81 (Sl. 11A). Fix: Renew before expiry. Some High Courts (for example, the Rajasthan High Court in December 2024) have set aside this additional fee, so check your state's position with your RTO and keep the receipt.",
          },
          {
            title: "Failed on headlamp or brakes again and again",
            text: "Cause: Quick fixes in a roadside garage. Fix: Use a workshop with a brake tester and headlamp aligner, and ask the ATS for the printed test values so the mechanic knows the exact gap.",
          },
          {
            title: "Bought a second-hand vehicle with lapsed FC",
            text: "Cause: Seller let FC lapse, and the 180-day ELV clock may already be running (it does not reset on sale). Fix: Check FC validity and fitness history on Vahan before buying.",
          },
        ],
      },
      {
        h2: "FC planning calendar for fleet owners",
        table: {
          head: ["When", "What to do"],
          rows: [
            ["60 days before expiry", "List vehicles due. Check age slab and fee"],
            ["45 days before", "Clear e-challans. Check VLTD active status and subscription"],
            ["30 days before", "Workshop pre-check (brakes, lights, smoke, tyres, panic buttons)"],
            ["21 days before", "Book ATS slot"],
            ["Test day", "Originals ready, owner OTP phone reachable"],
            ["Same day after pass", "Download FC from Vahan; update your records"],
            ["If failed", "Repair and re-test within weeks, not months (180-day ELV limit)"],
          ],
        },
      },
      {
        h2: "How NViQ helps you pass fitness without running around",
        paras: [
          "For buses, taxis and national-permit goods vehicles, the most common last-minute FC failure is no longer the brakes — it is the VLTD: a tracker not tagged on Vahan, an expired data plan, or a panic button that does not register at the state control centre.",
          "NViQ's AIS-140 VLTD is ARAI/ICAT-approved and comes with Vahan tagging, state backend activation and yearly renewal handled for you. The fleet app shows each vehicle's device health and FC due date on one screen so you catch problems weeks before the ATS slot.",
        ],
      },
    ],
    faqs: [
      {
        q: "How to renew fitness certificate of commercial vehicle online?",
        a: "Go to parivahan.gov.in -> Vehicle Related Services -> select your state -> enter vehicle number -> Renewal of Fitness Certificate. Verify OTP, choose an ATS centre and slot, pay online, and take the vehicle for the test on the booked date.",
      },
      {
        q: "What is the fitness test fee for a truck in 2026?",
        a: "For heavy goods vehicles, the reported test fee is ₹1,000 for 10–15 years and ₹25,000 for over 20 years. Figures for 15–20 years vary in reports, so check the fee shown on the booking screen. Certificate and state charges may be extra.",
      },
      {
        q: "What is the penalty for driving a commercial vehicle without fitness certificate?",
        a: "Under Section 192 of the Motor Vehicles Act, up to ₹5,000 for the first offence and ₹5,000–₹10,000 or up to one year in jail for a repeat offence. The vehicle can also be detained, and insurance claims may be disputed.",
      },
      {
        q: "Is ATS compulsory for fitness test?",
        a: "Where an ATS is operational in your registering authority's area, fitness testing must be done there. In districts without ATS capacity, some states were given extensions for manual testing. Ask your RTO for the current position in your district.",
      },
      {
        q: "What is the 180-day rule for vehicle fitness?",
        a: "Since May 2026, if a vehicle is declared unfit, it must pass within 180 days (or before its existing FC expires, whichever is later). Otherwise, Vahan marks it as an End-of-Life Vehicle, and it cannot be re-tested except in exceptional cases.",
      },
      {
        q: "Can I get fitness certificate without VLTD?",
        a: "For public service vehicles (buses, school buses, taxis, cabs and others covered by Rule 125H), no. The Supreme Court's May 2026 order says no fitness or permit without a VLTD and panic button verified on Vahan.",
      },
      {
        q: "Can I do fitness test in another state's ATS?",
        a: "Yes. A vehicle can be tested at any ATS in the country, whatever its registration state. The result updates on Vahan.",
      },
      {
        q: "How long is a fitness certificate valid for commercial vehicles?",
        a: "A new transport vehicle's FC is valid for 2 years. It is renewed every 2 years till the vehicle is 8 years old, and every year after that.",
      },
    ],
    leadTopic: "Fitness Certificate & ATS VLTD check",
    related: [
      "vltd-not-showing-in-vahan",
      "vltd-renewal",
      "vltd-vahan-errors",
      "vltd-device-offline",
      "vltd-second-hand-vehicle",
      "vltd-inspection-checklist",
    ],
    reviewed: "2026-12-17",
    sources: [
      FITNESS_2026,
      FITNESS_2018,
      SC_2026,
      mvAct(192, "using vehicle without registration or fitness certificate"),
      VAHAN_HELP,
    ],
  },
];

export const RTO_GUIDES_HI: Guide[] = [
  {
    slug: "aitp-permit",
    lang: "hi",
    title: "AITP परमिट क्या है: फुल फॉर्म, फीस, नियम और VLTD",
    searchTitle: "AITP परमिट 2026: फुल फॉर्म, फीस, नियम और VLTD",
    metaDescription:
      "AITP यानी ऑल इंडिया टूरिस्ट परमिट। टैक्सी और बस की सरकारी फीस, वैधता, कागज़, अप्रैल 2026 का 60 दिन वाला नियम, और VLTD व पैनिक बटन क्यों ज़रूरी है।",
    keywords: [],
    eyebrow: "ऑल इंडिया टूरिस्ट परमिट",
    answer:
      "AITP का पूरा नाम All India Tourist Permit है। इससे टूरिस्ट टैक्सी, टेम्पो ट्रैवलर या बस एक ही परमिट पर पूरे भारत में पर्यटक ले जा सकती है। आवेदन ऑनलाइन, उस राज्य के परिवहन प्राधिकरण को होता है जहां गाड़ी रजिस्टर है। 2023 के नियमों में पांच से कम सवारी सीट वाली गाड़ी की सालाना फीस ₹20,000 है। 1 अप्रैल 2026 से नियम कहता है कि गाड़ी में VLTD और इमरजेंसी बटन लगा होना चाहिए।",
    points: ["VLTD और पैनिक बटन परमिट की शर्त", "90 दिन से 5 साल तक वैध", "7 दिन में फैसला"],
    sections: [
      {
        h2: "सीट के हिसाब से AITP फीस",
        paras: ["ड्राइवर को छोड़कर सवारी सीटें गिनें। यह 2023 के नियमों की फीस है।"],
        table: {
          head: ["सवारी सीटें", "साल की फीस", "तिमाही फीस"],
          rows: [
            ["5 से कम", "₹20,000", "₹6,000"],
            ["5 से 9", "₹30,000", "₹9,000"],
            ["10 से 22", "₹80,000", "₹24,000"],
            ["23 या ज़्यादा", "₹3,00,000", "₹90,000"],
          ],
        },
      },
      {
        h2: "क्या फीस कम होगी?",
        paras: ["अगस्त 2026 के ड्राफ्ट में सालाना फीस एक चौथाई घटाने का प्रस्ताव है। हमें इसकी अंतिम अधिसूचना नहीं मिली। आवेदन के समय पोर्टल पर जो रकम दिखे, वही मानें।"],
      },
      {
        h2: "VLTD और पैनिक बटन का नियम",
        paras: [
          "1 अप्रैल 2026 से लागू नियम 4A के अनुसार हर AITP गाड़ी में CMVR नियम 125H वाला ट्रैकिंग डिवाइस और इमरजेंसी बटन होना चाहिए। साधारण GPS से यह शर्त पूरी नहीं होती।",
          "सुप्रीम कोर्ट का 13 मई 2026 का आदेश भी कहता है कि Vahan पर डिवाइस दिखे बिना किसी पब्लिक सर्विस गाड़ी को परमिट न मिले।",
        ],
      },
      {
        h2: "अप्रैल 2026 से सड़क पर लागू नियम",
        list: [
          "हर सफर उसी राज्य से शुरू या वहीं खत्म हो जिसने परमिट दिया",
          "गाड़ी 60 दिन से ज़्यादा अपने राज्य से बाहर न रहे",
          "यात्रियों की सूची साथ रखें; सूची से बाहर की सवारी न बैठाएं",
          "शुरुआत, मंज़िल और रास्ते के राज्यों की जानकारी साथ रखें",
          "रूट बस की तरह न चलाएं",
          "कोई चालान 45 दिन से ज़्यादा बकाया न हो, जब तक आपने पोर्टल पर आपत्ति न दी हो",
        ],
      },
      {
        h2: "कौन से कागज़ देखे जाते हैं",
        list: [
          "RC और अपने राज्य का रोड टैक्स",
          "वैध फिटनेस, बीमा और PUC",
          "हाईवे टोल का कोई बकाया नहीं",
          "आधार, CIN या GST नंबर, जिससे उसी राज्य में घर या कारोबार साबित हो",
          "गाड़ी पहली रजिस्ट्री से 15 साल तक पुरानी; दिल्ली की डीज़ल गाड़ी 10 साल तक",
        ],
      },
      {
        h2: "AITP लेने का सही क्रम",
        steps: [
          { title: "पहले VLTD लगवाएं", text: "डिवाइस Vahan पर गाड़ी से जुड़ा और राज्य से एक्टिवेट होना चाहिए।" },
          { title: "बकाया साफ करें", text: "फिटनेस, बीमा, PUC, टैक्स, टोल और चालान देख लें।" },
          { title: "ऑनलाइन आवेदन और फीस", text: "सरकारी पोर्टल पर फॉर्म 1 भरें और 90 दिन या उसके गुणक की अवधि चुनें।" },
          { title: "परमिट पाएं", text: "7 दिन में फैसला होना चाहिए। न हो तो नियम के अनुसार परमिट मिला माना जाता है।" },
        ],
      },
      {
        h2: "AITP के लिए VLTD चाहिए?",
        paras: ["WhatsApp पर गाड़ी नंबर और सीटों की संख्या भेजें। NViQ बताएगा कि Vahan पर डिवाइस दिखता है या नहीं, और ज़रूरत हो तो आपकी जगह पर लगाकर टैग करेगा। पैसे देने से पहले हमसे पक्का कर लें कि डिवाइस आपके राज्य में एक्टिवेट होगा। परमिट सिर्फ परिवहन प्राधिकरण देता है।"],
      },
    ],
    faqs: [
      { q: "AITP का फुल फॉर्म क्या है?", a: "All India Tourist Permit, यानी ऑल इंडिया टूरिस्ट परमिट।" },
      { q: "क्या AITP के लिए VLTD ज़रूरी है?", a: "हां। 1 अप्रैल 2026 से नियम 4A में VLTD और इमरजेंसी बटन हर ऑल इंडिया टूरिस्ट परमिट की शर्त है।" },
      { q: "टैक्सी के AITP की फीस कितनी है?", a: "2023 के नियमों में 5 से कम सवारी सीट पर ₹20,000 साल या ₹6,000 तिमाही, और 5 से 9 सीट पर ₹30,000 साल या ₹9,000 तिमाही।" },
      { q: "AITP कितने दिन चलता है?", a: "90 दिन या उसके गुणक में, एक बार में ज़्यादा से ज़्यादा 5 साल।" },
    ],
    leadTopic: "AITP (टूरिस्ट परमिट) के लिए VLTD",
    related: ["vltd-for-permit", "vltd-certificate", "which-vehicles-need-vltd", "vltd-renewal", "e-challan-45-day-rule-trucks-buses"],
    reviewed: "2026-12-17",
    sources: [AITP_2026, AITP_2023, AITP_DRAFT, SC_2026],
  },
  {
    slug: "fitness-certificate-renewal-ats-2026",
    lang: "hi",
    title: "फिटनेस सर्टिफिकेट (FC) रिन्यूअल 2026",
    searchTitle: "फिटनेस सर्टिफिकेट रिन्यूअल 2026: ट्रक ATS फीस और नियम",
    metaDescription:
      "2026 में ट्रक, बस या टैक्सी का FC ATS पर रिन्यू कराएं: उम्र के हिसाब से नई फीस, Form 38, 180-दिन ELV नियम, VLTD व चालान जांच और पोर्टल एरर के समाधान।",
    keywords: [
      "fitness certificate renewal commercial vehicle",
      "ATS fitness test booking",
      "fitness test fee 2026",
      "Form 38 fitness certificate",
      "180 day end of life vehicle rule",
      "FC renewal VLTD Vahan",
    ],
    eyebrow: "फिटनेस और ATS नियम · 2026",
    answer:
      "एक्सपायरी से 60 दिन पहले तक Parivahan पर ATS स्लॉट बुक करें, उम्र के हिसाब से फीस भरें और RC, बीमा, परमिट व PUC लेकर जाएं। 2026 में सबके लिए Form 38 लागू है, फेल होने पर 180 दिन की ELV सीमा है, और पब्लिक सर्विस गाड़ियों के लिए सक्रिय VLTD व शून्य बकाया चालान ज़रूरी हैं।",
    points: [
      "एक्सपायरी से 60 दिन पहले तक ATS स्लॉट बुकिंग",
      "सिर्फ Form 38 · फेल होने पर 180 दिन की ELV सीमा",
      "Vahan पर सक्रिय VLTD और शून्य बकाया चालान ज़रूरी",
    ],
    sections: [
      {
        h2: "सारांश तालिका: 2026 FC और ATS नियम",
        table: {
          head: ["विषय", "2026 की स्थिति"],
          rows: [
            ["FC किसे चाहिए", "सभी कमर्शियल गाड़ियां: मालवाहक ट्रक, बस, टैक्सी, ऑटो"],
            ["वैधता", "नई गाड़ी: 2 साल। 8 साल तक: हर 2 साल। 8 साल के बाद: हर साल"],
            ["जांच कहां होगी", "ATS (Automated Testing Station), जहां चालू हो। बाकी जगह RTO पर जांच (अपने RTO से पुष्टि करें)"],
            ["बुकिंग विंडो", "एक्सपायरी से 60 दिन पहले तक"],
            ["आवेदन फॉर्म", "Form 38 (मई 2026 के छठे संशोधन में Form 38A हटा दिया गया)"],
            ["टेस्ट फीस, हैवी ट्रक / बस", "₹1,000 (10–15 साल) · ₹25,000 (20 साल से ऊपर)"],
            ["टेस्ट फीस, मीडियम ट्रक / बस", "₹1,000 (10–15 साल) · ₹20,000 (20 साल से ऊपर)"],
            ["टेस्ट फीस, LMV (टैक्सी / पिकअप)", "₹600 (10–15 साल) · ₹15,000 (20 साल से ऊपर)"],
            ["लेट रिन्यूअल फीस", "₹50 प्रतिदिन (नियम 81, Sl. 11A) उन राज्यों में जहां लागू है। कुछ हाईकोर्ट ने इस पर रोक लगाई है"],
            ["बिना FC गाड़ी चलाने पर जुर्माना", "पहली बार ₹5,000 तक; दोबारा ₹5,000–₹10,000 या 1 साल तक जेल (धारा 192)"],
            ["टेस्ट फेल होने पर", "180 दिन के भीतर फिट घोषित होना ज़रूरी, वरना Vahan पर End-of-Life (ELV) मार्क होगा"],
            ["VLTD", "पब्लिक सर्विस गाड़ियों को Vahan पर VLTD + पैनिक बटन सत्यापित हुए बिना FC नहीं (सुप्रीम कोर्ट, 13 मई 2026)"],
            ["चालान", "बकाया ई-चालान चुकाए बिना FC न देने का निर्देश (सुप्रीम कोर्ट, 28 सितंबर 2026)"],
          ],
        },
      },
      {
        h2: "नई फिटनेस फीस स्लैब (नवंबर 2025 संशोधन)",
        paras: [
          "MoRTH ने नवंबर 2025 (G.S.R. 850(E), 11 नवंबर 2025) में नियम 81 की फीस बदली। बड़ा बदलाव यह है कि बढ़ी हुई फीस अब 15 की जगह 10 साल की उम्र से ही शुरू हो जाती है।",
        ],
        table: {
          head: ["गाड़ी की श्रेणी", "10–15 साल", "15–20 साल", "20 साल से ऊपर"],
          rows: [
            ["हैवी गुड्स / पैसेंजर (ट्रक, बस)", "₹1,000", "नोट देखें", "₹25,000"],
            ["मीडियम गुड्स / पैसेंजर", "₹1,000", "नोट देखें", "₹20,000"],
            ["LMV (टैक्सी, पिकअप)", "₹600", "नोट देखें", "₹15,000"],
            ["थ्री-व्हीलर (ऑटो)", "₹600", "नोट देखें", "₹7,000"],
          ],
        },
        list: [
          "15–20 साल स्लैब पर नोट: अलग-अलग रिपोर्ट में इस स्लैब के आंकड़े अलग दिखते हैं (हैवी गाड़ियों के लिए ₹1,500 या ₹12,500)। भुगतान से पहले ATS बुकिंग स्क्रीन या Vahan फीस कैलकुलेटर पर सही रकम देखें।",
          "ऊपर दी गई राशि सिर्फ टेस्ट फीस है; सर्टिफिकेट और राज्य/ATS शुल्क अलग हो सकते हैं।",
          "उम्र की गणना Vahan पर दर्ज पहले रजिस्ट्रेशन की तारीख से होती है, मॉडल साल से नहीं।",
          "री-टेस्ट पर पूरी टेस्ट फीस दोबारा देनी होती है (मुफ्त री-टेस्ट का प्रावधान हटा दिया गया है)।",
        ],
      },
      {
        h2: "2026 में क्या बदला",
        steps: [
          {
            title: "सबके लिए एक फॉर्म: Form 38",
            text: "छठे संशोधन नियम 2026 (G.S.R. 349(E), 8 मई 2026) ने Form 38A हटा दिया है। अब सभी फिटनेस सर्टिफिकेट के लिए सिर्फ Form 38 चलता है।",
          },
          {
            title: "180-दिन की End-of-Life घड़ी",
            text: "गाड़ी अनफिट घोषित होने पर पहले अनफिट रिजल्ट के 180 दिन या मौजूदा FC की एक्सपायरी (जो बाद में हो) तक पास होना ज़रूरी है, वरना Vahan उसे End-of-Life Vehicle (ELV) मार्क कर देता है।",
          },
          {
            title: "जियो-टैग्ड वीडियो रिकॉर्डिंग",
            text: "फर्जी पासिंग रोकने के लिए फिटनेस टेस्ट का लोकेशन और समय वाला वीडियो सरकारी मोबाइल ऐप पर अपलोड करना अनिवार्य है।",
          },
          {
            title: "VLTD चालू हालत में होना ज़रूरी",
            text: "13 मई 2026 को सुप्रीम कोर्ट ने आदेश दिया कि पब्लिक सर्विस गाड़ियों को Vahan पर सत्यापित VLTD और पैनिक बटन के बिना फिटनेस या परमिट नहीं मिलेगा।",
          },
          {
            title: "बकाया चालान पर FC ब्लॉक",
            text: "28 सितंबर 2026 को सुप्रीम कोर्ट ने राज्यों को बकाया ई-चालान वाली गाड़ियों का FC, PUC और ट्रांसफर रोकने का निर्देश दिया।",
          },
        ],
      },
      {
        h2: "ज़रूरी कागज़ों की चेकलिस्ट",
        paras: [
          "मूल कागज़ और साफ स्कैन/फोटो साथ रखें। सिस्टम स्लॉट बुकिंग से पहले ही बीमा, परमिट और PUC लाइव चेक करता है।",
        ],
        list: [
          "RC (रजिस्ट्रेशन सर्टिफिकेट), अगर RC रिन्यूअल बाकी है तो Form 25 के साथ",
          "वैध बीमा (Vahan पर दिखना चाहिए)",
          "वैध परमिट (परमिट गाड़ियों के लिए लाइव जांच होती है)",
          "वैध PUC (प्रदूषण नियंत्रण प्रमाणपत्र)",
          "Vahan से जुड़ा मालिक का मोबाइल नंबर (OTP के लिए)",
          "रोड टैक्स / राज्य टैक्स अप-टू-डेट",
          "Vahan से VLTD फिटमेंट सर्टिफिकेट (पब्लिक सर्विस व नियम 125H वाली गाड़ियों के लिए)",
          "स्पीड लिमिटर सर्टिफिकेट (जहां लागू हो)",
          "रिफ्लेक्टिव टेप / रियर मार्किंग प्लेट",
          "साफ चालान रिकॉर्ड: कोई बकाया ई-चालान नहीं",
        ],
      },
      {
        h2: "ATS पर FC रिन्यू कराने के 5 कदम",
        steps: [
          {
            title: "रुकावटें साफ करें (2–3 हफ्ते पहले)",
            text: "echallan.parivahan.gov.in पर सभी चालान चुकाएं या विवाद दर्ज करें। Vahan पर VLTD सक्रिय और सालाना प्लान चालू होने की जांच करें, और बीमा/PUC/टैक्स समय पर रिन्यू कराएं।",
          },
          {
            title: "वर्कशॉप में प्री-चेक कराएं",
            text: "ATS मशीनें ब्रेक, सस्पेंशन, हेडलाइट एलाइनमेंट, धुआं, स्टीयरिंग प्ले और स्पीडोमीटर जांचती हैं। टेस्ट से पहले सभी खामियां ठीक कराएं क्योंकि हर री-टेस्ट पर पूरी फीस लगती है।",
          },
          {
            title: "ऑनलाइन आवेदन और ATS स्लॉट बुक करें",
            text: "parivahan.gov.in -> Online Services -> Vehicle Related Services खोलें, राज्य चुनकर गाड़ी नंबर डालें और Renewal of Fitness Certificate चुनें। OTP से सत्यापन कर देश के किसी भी चालू ATS पर एक्सपायरी से 60 दिन पहले तक स्लॉट बुक करें और फीस भरें।",
          },
          {
            title: "टेस्ट के दिन",
            text: "मूल कागज़ लेकर 30 मिनट पहले पहुंचें। गाड़ी ऑटोमेटेड लेन (विजुअल, ब्रेक, सस्पेंशन, साइड-स्लिप, हेडलाइट, एमिशन) से गुज़रेगी और तुरंत रिजल्ट आएगा।",
          },
          {
            title: "टेस्ट के बाद",
            text: "पास होने पर लगभग 1 घंटे में FC डेटा Vahan पर अपडेट हो जाता है। फेल होने पर 180-दिन की ELV घड़ी खत्म होने से पहले मरम्मत कर री-टेस्ट बुक करें।",
          },
        ],
      },
      {
        h2: "आम पोर्टल एरर और उनके समाधान",
        unordered: true,
        steps: [
          {
            title: "\"Vehicle is Not to be Transacted\"",
            text: "कारण: बकाया ई-चालान या RTO होल्ड। समाधान: चालान भरकर 'Disposed' स्टेटस आने का इंतज़ार करें, फिर कोशिश करें।",
          },
          {
            title: "\"VLTD details not found\" / VLTD निष्क्रिय",
            text: "कारण: डिवाइस गाड़ी से टैग नहीं, डेटा प्लान एक्सपायर या राज्य सर्वर पर डेटा नहीं जा रहा। समाधान: VLTD प्रदाता से रिएक्टिवेट कराकर Vahan पर डेटा पुश कराएं।",
          },
          {
            title: "\"Insurance / PUC / Permit not valid\"",
            text: "कारण: लाइव जांच में एक्सपायर या अनलिंक्ड कागज़ मिला। समाधान: रिन्यू कराएं और Vahan पर अपडेट होने (1–2 दिन) के बाद बुकिंग करें।",
          },
          {
            title: "आसपास ATS स्लॉट खाली नहीं",
            text: "कारण: कई जिलों में कम ATS केंद्र। समाधान: भारत में किसी भी पड़ोसी जिले के ATS पर बुकिंग की जा सकती है — आखिरी हफ्ते का इंतज़ार न करें।",
          },
          {
            title: "फीस उम्मीद से ज़्यादा दिखना",
            text: "कारण: गाड़ी 10, 15 या 20 साल के नए उम्र स्लैब में आ गई है। समाधान: RC पर पहली रजिस्ट्रेशन तारीख जांचें; गलत हो तो पहले RTO में सुधार कराएं।",
          },
        ],
      },
      {
        h2: "फ्लिट मालिकों के लिए FC प्लानिंग कैलेंडर",
        table: {
          head: ["कब", "क्या करें"],
          rows: [
            ["एक्सपायरी से 60 दिन पहले", "रिन्यूअल वाली गाड़ियों की लिस्ट, उम्र स्लैब और फीस जांचें"],
            ["45 दिन पहले", "ई-चालान साफ करें; VLTD सक्रिय स्थिति और प्लान जांचें"],
            ["30 दिन पहले", "वर्कशॉप प्री-चेक (ब्रेक, लाइट, धुआं, टायर, पैनिक बटन)"],
            ["21 दिन पहले", "ATS स्लॉट बुक करें"],
            ["टेस्ट के दिन", "मूल कागज़ और OTP के लिए मालिक का फोन तैयार रखें"],
            ["पास होने के उसी दिन", "Vahan से FC डाउनलोड करें और रिकॉर्ड अपडेट करें"],
            ["फेल होने पर", "180-दिन की ELV सीमा से पहले हफ्तों में मरम्मत और री-टेस्ट कराएं"],
          ],
        },
      },
      {
        h2: "NViQ आपकी फिटनेस पास कराने में कैसे मदद करता है",
        paras: [
          "बस, टैक्सी और नेशनल परमिट ट्रकों के लिए आखिरी समय में FC रुकने की सबसे बड़ी वजह अब ब्रेक नहीं बल्कि VLTD होती है — Vahan पर टैग न होना, डेटा प्लान खत्म होना या पैनिक बटन अलर्ट न जाना।",
          "NViQ का AIS-140 VLTD ARAI/ICAT-स्वीकृत है और Vahan टैगिंग, राज्य बैकएंड एक्टिवेशन व सालाना रिन्यूअल के साथ आता है। हमारे ऐप में हर गाड़ी की डिवाइस हेल्थ और FC तारीख एक स्क्रीन पर दिखती है।",
        ],
      },
    ],
    faqs: [
      {
        q: "कमर्शियल गाड़ी का फिटनेस सर्टिफिकेट ऑनलाइन कैसे रिन्यू करें?",
        a: "parivahan.gov.in -> Vehicle Related Services पर जाएं, राज्य और गाड़ी नंबर डालकर Renewal of Fitness Certificate चुनें। OTP सत्यापित करें, ATS केंद्र और स्लॉट चुनकर ऑनलाइन फीस भरें और तय तारीख पर टेस्ट के लिए जाएं।",
      },
      {
        q: "2026 में ट्रक के फिटनेस टेस्ट की फीस कितनी है?",
        a: "हैवी गुड्स गाड़ियों के लिए 10–15 साल पर ₹1,000 और 20 साल से ऊपर ₹25,000 टेस्ट फीस बताई गई है। 15–20 साल के लिए बुकिंग स्क्रीन पर दिखने वाली फीस देखें। सर्टिफिकेट और राज्य शुल्क अलग हो सकते हैं।",
      },
      {
        q: "बिना फिटनेस सर्टिफिकेट गाड़ी चलाने पर कितना जुर्माना है?",
        a: "मोटर वाहन अधिनियम की धारा 192 के तहत पहली बार ₹5,000 तक और दोबारा ₹5,000–₹10,000 या 1 साल तक जेल हो सकती है। गाड़ी जब्त भी हो सकती है।",
      },
      {
        q: "क्या फिटनेस टेस्ट के लिए ATS अनिवार्य है?",
        a: "जहां आपके RTO क्षेत्र में ATS चालू है, वहां टेस्ट ATS पर ही होगा। जिन जिलों में ATS क्षमता नहीं है, वहां कुछ राज्यों में मैनुअल जांच की छूट दी गई है। अपने RTO से पुष्टि करें।",
      },
      {
        q: "फिटनेस में 180 दिन का नियम क्या है?",
        a: "मई 2026 से, यदि गाड़ी अनफिट घोषित होती है, तो 180 दिन (या मौजूदा FC की समाप्ति, जो बाद में हो) के भीतर पास होना ज़रूरी है, वरना Vahan उसे End-of-Life Vehicle मार्क कर देता है।",
      },
      {
        q: "क्या बिना VLTD के फिटनेस सर्टिफिकेट मिल सकता है?",
        a: "पब्लिक सर्विस गाड़ियों (बस, स्कूल बस, टैक्सी, कैब आदि) के लिए नहीं। सुप्रीम कोर्ट के मई 2026 आदेश के अनुसार Vahan पर सत्यापित VLTD और पैनिक बटन के बिना फिटनेस या परमिट नहीं मिलेगा।",
      },
      {
        q: "क्या दूसरे राज्य के ATS पर फिटनेस टेस्ट करा सकते हैं?",
        a: "हां। गाड़ी किसी भी राज्य में रजिस्टर्ड हो, आप देश के किसी भी चालू ATS पर फिटनेस टेस्ट करा सकते हैं और रिजल्ट Vahan पर अपडेट होता है।",
      },
      {
        q: "कमर्शियल गाड़ी का FC कितने समय तक वैध रहता है?",
        a: "नई ट्रांसपोर्ट गाड़ी का FC 2 साल के लिए वैध होता है। 8 साल की उम्र तक हर 2 साल में और उसके बाद हर साल रिन्यू कराना होता है।",
      },
    ],
    leadTopic: "फिटनेस सर्टिफिकेट और ATS VLTD जांच (हिंदी)",
    related: [
      "vltd-not-showing-in-vahan",
      "vltd-renewal",
      "vltd-certificate",
      "vltd-panic-buttons",
      "vltd-price",
      "aitp-permit",
    ],
    reviewed: "2026-12-17",
    sources: [
      FITNESS_2026,
      FITNESS_2018,
      SC_2026,
      mvAct(192, "बिना रजिस्ट्रेशन या फिटनेस सर्टिफिकेट गाड़ी चलाना"),
      VAHAN_HELP,
    ],
  },
];
