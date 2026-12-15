// Guides added in December 2026: finding a fitment centre, and mining trackers in Madhya
// Pradesh and Gujarat. Same content rules as src/data/guides.ts. Where no official rule was
// found the guide says so; do not turn "we found none" into a rule or a penalty.
import type { Guide } from "@/data/guides";

const REVIEWED = "2026-12-15";

export const LOCAL_GUIDES_EN: Guide[] = [
  {
    slug: "vltd-fitment-centre-near-me",
    lang: "en",
    title: "VLTD fitment centre near me: how to find one that can tag your vehicle",
    searchTitle: "VLTD Fitment Centre Near Me: How to Find & Check One",
    metaDescription:
      "Any electrician can wire a tracker, but only the device maker or its authorised dealer can tag it on Vahan. How to find a VLTD fitment centre near you and five checks before you pay.",
    keywords: [],
    eyebrow: "Find a fitter",
    answer:
      "Look for an authorised dealer of a VLTD maker that is active in your state, not just a GPS shop. The dealer has to do two jobs: fit the device, and tag it to your vehicle on Vahan. Start from your state's VLTD portal or the maker's dealer list, then ask for the dealer's name on that maker's network before you pay.",
    points: ["Authorised dealer, not any GPS shop", "Fitting and Vahan tagging together", "Check before you pay"],
    sections: [
      {
        h2: "Where to look",
        steps: [
          { title: "Your state's VLTD portal", text: "Some states run their own portal and enlist makers on it. Rajasthan uses vlts.rajasthan.gov.in. A maker that is not enlisted there cannot activate a device for a Rajasthan vehicle." },
          { title: "The maker's dealer list", text: "Pick a model from the ARAI or ICAT list linked below, then ask that maker for its dealer in your district." },
          { title: "Your RTO", text: "The office can tell you which makers are working in the state. It does not sell devices." },
        ],
      },
      {
        h2: "Five checks before you pay",
        list: [
          "Which maker are you an authorised dealer of? Confirm it with the maker.",
          "Is the model on the ARAI or ICAT list? Ask for the approval certificate number.",
          "Will you tag the device to my registration or chassis number on Vahan yourself?",
          "How long is the SIM and data plan valid, and what does renewal cost?",
          "Will you give me the fitment certificate and a bill with the device IMEI on it?",
        ],
      },
      {
        h2: "What happens at the fitting",
        steps: [
          { title: "Bring the RC, owner ID and phone", text: "An OTP goes to the owner's mobile number during registration." },
          { title: "The device and panic button are wired", text: "Fitting takes about 30 to 45 minutes. The IMEI label must stay visible." },
          { title: "The dealer tags the device", text: "Read the registration and chassis number on the screen yourself. A typing mistake here is a common reason for a device not showing on Vahan." },
          { title: "The state backend activates it", text: "The time this takes differs by state. Ask the dealer to send you the certificate once it is done." },
        ],
      },
      {
        h2: "Centre or fitting at your place",
        paras: [
          "Himachal Pradesh's rules describe registered retro-fitment centres. In West Bengal's procedure, the dealers of approved makers fit and register the device. So check what your state asks for before you book.",
          "NViQ sends a technician to your home, yard or transport nagar. Send your vehicle number and location, and we tell you whether we can fit in your area and when.",
        ],
      },
    ],
    faqs: [
      { q: "Can any GPS shop fit a VLTD?", a: "It can wire one, but it cannot tag it on Vahan unless it is an authorised dealer of that device's maker. Without tagging the RTO does not see the device." },
      { q: "Do I have to take the vehicle to a centre?", a: "Usually not. Many dealers fit at your yard. Check whether your state asks for a registered fitment centre." },
      { q: "Can I get it fitted in another state?", a: "Yes, if the device's maker is enlisted in the state where your vehicle is registered, because that state's backend activates it." },
    ],
    leadTopic: "VLTD fitment near me",
    related: ["check-approved-vltd", "vltd-vahan-tagging", "vltd-certificate", "vltd-price"],
    reviewed: REVIEWED,
    sources: [
      { name: "Rajasthan VLT & EAS portal (Transport Department)", url: "https://vlts.rajasthan.gov.in/" },
      { name: "Himachal Pradesh: VLTD notification (retro-fitment centres)", url: "https://himachal.nic.in/WriteReadData/l892s/3_l892s/1563282047.pdf" },
      { name: "West Bengal: SOP for VLTD fitment", url: "https://wbxpress.com/sops-vehicle-location-tracking-system-device-fitment/" },
    ],
  },
  {
    slug: "mining-vltd-madhya-pradesh-gujarat",
    lang: "en",
    title: "Mining vehicle tracker in Madhya Pradesh and Gujarat: what is actually required",
    searchTitle: "Mines VLTD in MP & Gujarat: What Is Required",
    metaDescription:
      "Is a tracker compulsory for mineral trucks in Madhya Pradesh and Gujarat? What we found in official documents, what we could not find, and how to confirm before you buy a device.",
    keywords: [],
    eyebrow: "Mining & mineral transport",
    answer:
      "Rajasthan has a published rule that no rawanna is issued for a mineral vehicle without a tracking device. We did not find an equivalent published rule for Madhya Pradesh or Gujarat as of 15 December 2026. Both states do monitor mineral vehicles: MP with e-checkposts, and Gujarat with a vehicle tracking system run for its mines department. Ask your district mining office which device it accepts before you buy.",
    points: ["Rajasthan: published rule", "MP and Gujarat: confirm with the mining office", "National permit trucks need a VLTD anyway"],
    sections: [
      {
        h2: "Madhya Pradesh",
        paras: [
          "MP's mineral rules cover illegal mining, transport and storage, and mineral vehicles need a transit pass. In April 2026 Singrauli district got three e-checkposts to catch illegal coal and mineral transport.",
          "We found no MP order that makes an AIS 140 device compulsory for every mineral vehicle. If someone tells you it is, ask for the order number and date.",
        ],
      },
      {
        h2: "Gujarat",
        paras: [
          "The Commissioner of Geology and Mining tendered a GPS-based tracking and monitoring system for mineral vehicles in 2017, and a tender for the system was published again in 2026. Devices used for it have to work with the department's own system, so an AIS 140 device is not automatically accepted there.",
          "We found no public step-by-step procedure for registering a device. The district geologist's office can tell you which vendors and devices it accepts.",
        ],
      },
      {
        h2: "What applies in both states",
        list: [
          "A goods vehicle with a national permit needs an AIS 140 VLTD under CMVR Rule 125H, whatever it carries",
          "The mines department's tracking and the RTO's VLTD check are two separate things; one does not complete the other",
          "If you load in Rajasthan, the Rajasthan rule applies to that trip's rawanna",
        ],
      },
      {
        h2: "Four questions for the mining office",
        steps: [
          { title: "Is a tracking device compulsory for my vehicle?", text: "Ask for the order or rule, with its date." },
          { title: "Which devices or vendors are accepted?", text: "Get the list, or the name of the system the device must report to." },
          { title: "How is the vehicle registered with the device?", text: "Ask who does it, the vendor or the owner, and which papers are needed." },
          { title: "What happens if the device goes offline?", text: "Ask whether the pass is blocked, and whom to call." },
        ],
      },
    ],
    faqs: [
      { q: "Is a tracker compulsory for mining trucks in MP?", a: "We found no published MP rule that says so for every mineral vehicle, as of 15 December 2026. National-permit trucks need a VLTD under the central rule. Confirm with your district mining office." },
      { q: "Does an AIS 140 VLTD work with Gujarat's mines tracking system?", a: "Not automatically. The mines department runs its own system. Ask the district geologist's office whether your device can report to it." },
      { q: "What is the rule in Rajasthan?", a: "Since the amendment of 3 January 2025, no rawanna is issued for a vehicle without a vehicle location tracking device. See our Rajasthan mining guide." },
    ],
    leadTopic: "Mining vehicle tracker in MP / Gujarat",
    related: ["mining-vltd-rawanna", "which-vehicles-need-vltd", "vltd-for-fleets"],
    reviewed: REVIEWED,
    sources: [
      { name: "The Week (PTI), 26 April 2026: Singrauli gets three e-checkposts", url: "https://www.theweek.in/wire-updates/national/2026/04/26/mp-coal-rich-singrauli-district-gets-3-e-checkposts-to-curb-illegal-transport.html" },
      { name: "UNEP LEAP: Madhya Pradesh minerals rules on illegal mining and transport", url: "https://leap.unep.org/en/countries/in/national-legislation/madhya-pradesh-minerals-prevention-illegal-mining-transportation" },
      { name: "Gujarat Informatics, 2017: tender for GPS-based vehicle tracking and monitoring", url: "https://gil.gujarat.gov.in/tendercms/TenderDocs/201785152228609.pdf" },
      { name: "Gujarat Informatics, 2026: tender for the vehicle tracking system", url: "https://gil.gujarat.gov.in/tendercms/TenderDocs/2026716113924298.pdf" },
      { name: "Rajasthan Gazette: mineral rules amendment, 3 January 2025", url: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf" },
    ],
  },
];
