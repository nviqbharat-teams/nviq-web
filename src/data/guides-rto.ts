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
];
