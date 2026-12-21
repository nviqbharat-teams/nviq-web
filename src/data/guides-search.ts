// Guides for search gaps found on 2026-12-02 (the owner's list of 100 searches): permit
// + VLTD, Vahan tagging, portal logins, device offline. Same content rules as
// src/data/guides.ts: sourced facts only, answer first, no prices, no fees (fees differ
// by state and vehicle and are shown on the portal when you apply).
//
// Permit searches belong to VLTD, not RTO (decided 2026-12-02): the Supreme Court order
// of 13 May 2026 bars a permit for any public service vehicle without a verified VLTD
// on Vahan, so a permit search is a VLTD deal.
import type { Guide } from "@/data/guides";
import { NP_PORTAL, OD_TEMP, PY_SURRENDER, UK_PERMIT, VAHAN_HELP } from "@/data/guides-rto";

const REVIEWED = "2026-12-02";

const SC_ORDER = {
  name: "LiveLaw: Supreme Court, 13 May 2026: no fitness certificate or permit for public service vehicles without tracking devices and panic button",
  url: "https://www.livelaw.in/top-stories/no-fitness-certificate-or-permit-for-public-service-vehicles-without-tracking-devices-emergency-panic-buttons-supreme-court-534056",
};
const AITP_RULES = {
  name: "MoRTH: All India Tourist Vehicles (Permit) Rules, 2023 (GSR 302(E), in force 1 May 2023)",
  url: "https://morth.nic.in/sites/default/files/notifications_document/All%20India%20Tourist%20Vehicles%20Rules%20,.pdf",
};
const UK_AITP = {
  name: "Uttarakhand Transport: tourist permit and authorisation (links the national AITP portal)",
  url: "https://transport.uk.gov.in/service/tourist-permit-and-authorization/",
};
const NP_ONLINE = {
  name: "National Government Services Portal: avail national permit for vehicles online",
  url: "https://services.india.gov.in/service/detail/avail-national-permit-for-vehicles-online",
};
const RJ_ORDER = { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" };
const RJ_APPS = { name: "Rajasthan VLT & EAS portal: mobile apps, including Permit Holder", url: "https://vlts.rajasthan.gov.in/mobile-app" };
const UK_ENLIST = { name: "Uttarakhand VLT: how to apply for enlistment (Vahan VLTD maker portal)", url: "https://vlt.uk.gov.in/HowToApply.aspx" };
const GOA_ENLIST = { name: "Goa VLTS: how to apply for enlistment (status by IMEI and mobile)", url: "https://gavlts.goa.gov.in/AIS140/how-to-apply" };

export const SEARCH_GUIDES_EN: Guide[] = [
  {
    slug: "vltd-for-permit",
    lang: "en",
    title: "VLTD for permit: national permit, tourist permit, taxi and bus permit (2026)",
    searchTitle: "VLTD for Permit: National, Tourist, Taxi & Bus Permit",
    metaDescription:
      "Applying for or renewing a national permit, All India Tourist Permit, taxi or bus permit? Since the Supreme Court order of 13 May 2026 no public vehicle gets a permit without a VLTD on Vahan. What to fit first and why renewals get stuck.",
    keywords: [
      "heavy truck national permit renewal online", "tourist bus All India Permit online apply", "sleeper bus permit renewal VLTD", "tempo traveller tourist permit", "staff bus contract carriage permit apply", "luxury cab AITP permit online payment", "container truck interstate permit", "goods carrier permit renewal", "commercial car yellow plate permit", "Ola Uber taxi permit VLTD rules",
      "VLTD mandatory for national permit renewal",
      "permit renewal stuck due to VLTD",
      "AIS 140 GPS mandatory for All India Permit",
      "VLTD for permit",
      "panic button mandatory for commercial permit",
      "VLTD compliance check for commercial permit",
      "All India Tourist Permit online apply",
      "national permit online payment Parivahan",
      "contract carriage permit documents",
      "stage carriage permit online application",
      "school bus permit rules and documents",
      "taxi permit renewal online",
      "bus permit online apply",
      "commercial vehicle permit renewal online",
      "commercial vehicle fitness and permit renewal",
    ],
    eyebrow: "Permit due? Fit the VLTD first",
    answer:
      "For buses, taxis, maxi cabs, school vehicles and other public service vehicles, the permit now comes after the VLTD. On 13 May 2026 the Supreme Court directed that no public service vehicle be granted a permit (Section 66, Motor Vehicles Act) or a fitness certificate unless its VLTD and emergency button are verified and show in the Vahan database. So before you apply for or renew an All India Tourist Permit, a taxi, contract carriage or stage carriage permit, get an approved AIS 140 VLTD fitted, tagged and activated on Vahan. For national-permit trucks, several states, Rajasthan among them, check the VLTD before issuing or renewing the national permit.",
    points: ["Permit and fitness both check Vahan", "Fit and activate before you apply", "Do not leave it for the last day"],
    sections: [
      {
        h2: "Which permits need a VLTD",
        list: [
          "All India Tourist Permit (AITP) for tourist taxis, tempo travellers and tourist buses: yes. Rule 4A makes the device and emergency button a condition of the permit since 1 April 2026",
          "Taxi / motor cab permit and maxi cab permit (contract carriage): yes",
          "Bus permits, stage carriage (route buses) and contract carriage (staff, charter, sleeper buses): yes",
          "School bus permits: yes, school buses are public service vehicles under Rule 125H",
          "National permit for goods vehicles: required by Rule 125H for national-permit goods vehicles; Rajasthan checks it at issue and renewal, Maharashtra has eased it, elsewhere confirm with your RTO",
          "State goods carriage permit: usually no, unless your state or the load (minerals, hazardous goods) needs one",
        ],
      },
      {
        h2: "National permit in Rajasthan",
        paras: ["Rajasthan's order of 13 July 2026 applies the Vahan check for a VLTD to national permits from that date. You may choose any maker on the central list whose model is onboarded on the Rajasthan portal. Activation needs no physical inspection of the truck."],
      },
      {
        h2: "The right order: VLTD first, permit second",
        steps: [
          { title: "Check the vehicle on Vahan", text: "Fitness, insurance, tax and PUC must be valid. A permit or renewal also fails if any of these are pending." },
          { title: "Fit an approved AIS 140 VLTD", text: "The device and the emergency button are fitted by an authorised dealer of a maker approved in your state." },
          { title: "Tag and activate on Vahan", text: "The dealer links the device IMEI to your chassis or registration number; the state backend checks data and the panic button and sends activation to Vahan." },
          { title: "Apply or renew the permit online", text: "AITP applications and renewals are made online on the portal in Form 1 under the All India Tourist Vehicles (Permit) Rules, 2023. National permit authorisation is paid online on the Parivahan national permit service. State permits go through your state's Vahan permit services." },
          { title: "Keep the VLTD subscription running", text: "The device must keep sending data. An expired subscription or dead device shows up at the next permit or fitness check." },
        ],
      },
      {
        h2: "Why a permit renewal gets stuck on VLTD",
        list: [
          "No VLTD tagged to the vehicle on Vahan (fitted but never tagged, or tagged to a wrong chassis number)",
          "Tagged but not activated: the state backend did not receive data or a working panic-button signal",
          "Device offline or the yearly subscription expired",
          "The maker is not approved or enlisted in your state, so the state backend cannot activate it",
          "Pending fitness, tax, insurance or PUC (not a VLTD problem, but it blocks the same application)",
        ],
      },
      {
        h2: "National permit: check status, print and renew",
        steps: [
          { title: "Check the status", text: "Open vahan.parivahan.gov.in/npermit and choose Check Transaction / Vehicle No / Bank Ref No Status." },
          { title: "Print the authorisation", text: "Choose Print of National Permit Authorization. It asks for the registration number, the last 5 characters of the chassis number, the national permit number and a code shown on the page." },
          { title: "Print a receipt", text: "Print Receipt is a separate option on the same page." },
          { title: "Renew the yearly authorisation", text: "Choose Online Payment of National Permit. If an old payment is stuck, clear it first under Dispose Pending Transaction, so you do not pay twice." },
          { title: "\"VLTD device not installed\" appears", text: "Stop and get the device record fixed. Our guide to VLTD details not found in Vahan explains each message." },
        ],
      },
      {
        h2: "Temporary permit",
        paras: ["A temporary permit covers a short period. Odisha, for example, gives one to goods vehicles for up to 120 days. Insurance, tax and fitness must be valid on the day you apply."],
        steps: [
          { title: "Open Online Permit", text: "On the Vahan services page enter your vehicle number, then choose Online Permit. Give the last 5 digits of the chassis number and the OTP." },
          { title: "Apply for Temporary Permit", text: "Fill in the period and the route: start, via and end. Then upload the documents it asks for and pay." },
          { title: "Print it", text: "Print the permit after approval. These are Uttarakhand's published steps. Other states can differ." },
        ],
      },
      {
        h2: "Surrendering a permit",
        paras: ["You can give a permit back to the authority that issued it, which then cancels it. Form and fee depend on the state. Puducherry, for example, asks for its own form, the permit's Part A and Part B and the RC. Ask your RTO for the cancellation in writing and keep it."],
      },
      {
        h2: "Fees and forms",
        paras: [
          "Permit and authorisation fees differ by state, permit type and vehicle, and the portal shows the exact amount when you apply. We do not quote fees here because a wrong figure costs you a rejected payment.",
          "NViQ does the VLTD part: an approved device fitted at your yard, tagged and activated on Vahan. Send your vehicle number on WhatsApp and we check what is pending first.",
        ],
      },
    ],
    faqs: [
      { q: "Is VLTD mandatory for national permit renewal?", a: "Rule 125H requires a VLTD on national-permit goods vehicles. Whether your RTO checks it at renewal depends on the state: Rajasthan does, Maharashtra has eased it. Fitting it before renewal avoids a rejected application." },
      { q: "Is AIS 140 GPS mandatory for the All India Tourist Permit?", a: "Yes. Tourist vehicles are public service vehicles, and the Supreme Court order of 13 May 2026 bars a permit for any public service vehicle without a verified VLTD and emergency button on Vahan." },
      { q: "My permit renewal is stuck because of VLTD. What do I do?", a: "Check whether Vahan shows an active VLTD for your chassis number. If not, the device is untagged, not activated or offline. The dealer who fitted it can fix tagging and activation; if they cannot, an approved device can be refitted and activated." },
      { q: "Is the panic button needed for a commercial permit?", a: "For public service vehicles, yes. The order requires both the VLTD and emergency button to be verified, and the state backend tests the panic button before activation." },
      { q: "How do I download my national permit online?", a: "Open vahan.parivahan.gov.in/npermit and choose Print of National Permit Authorization. You need the registration number, the last 5 characters of the chassis number and the national permit number." },
      { q: "Can I apply for the permit first and fit the VLTD later?", a: "Not for public service vehicles any more. The permit check looks for the VLTD on Vahan, so fit and activate it first." },
    ],
    leadTopic: "VLTD for permit (national / tourist / taxi / bus)",
    related: ["aitp-permit", "vltd-status-check", "vltd-vahan-tagging", "vltd-not-showing-in-vahan", "which-vehicles-need-vltd", "vltd-panic-buttons"],
    reviewed: "2026-12-17",
    sources: [SC_ORDER, AITP_RULES, UK_AITP, NP_ONLINE, NP_PORTAL, UK_PERMIT, OD_TEMP, PY_SURRENDER, VAHAN_HELP, RJ_ORDER],
  },
  {
    slug: "vltd-vahan-tagging",
    lang: "en",
    title: "VLTD tagging on Vahan: how a VLTD is linked to your vehicle",
    searchTitle: "VLTD Tagging on Vahan: How to Link VLTD With Vahan",
    metaDescription:
      "How a VLTD gets linked to your vehicle in Vahan: who registers the device, who tags it to your chassis number, the OTP to your mobile, state activation, and why the owner cannot upload VLTD details himself.",
    keywords: [
      "Vahan VLTD dealer mapping process", "Vahan 4 GPS update",
      "VLTD tagging on Vahan portal",
      "how to link VLTD with Vahan",
      "how to upload VLTD details in Vahan 4",
      "VLTD update on Parivahan portal",
      "Vahan me VLTD kaise jode",
      "VLTD activation process online",
      "VLTD activation before RTO passing",
      "VLTD registration online",
    ],
    eyebrow: "Vahan, step by step",
    answer:
      "A vehicle owner cannot upload VLTD details to Vahan. The device's manufacturer, or a dealer it has authorised on Vahan, links (tags) the device to your vehicle using its chassis or engine number. You confirm with an OTP on your mobile, the state backend checks that the device sends data and that the panic button works, and the activation then shows in Vahan. Only after that can the RTO go ahead with fitness, permit or registration.",
    points: ["Tagging is done by the maker or its dealer", "You only give the OTP", "Activation comes from the state backend"],
    sections: [
      {
        h2: "Who does what",
        steps: [
          { title: "Manufacturer: registers the device model and units", text: "The maker uploads the type approval certificate of its AIS 140 model to the Vahan VLTD maker portal and gets maker login credentials, then registers each device (IMEI, SIM details) on Vahan." },
          { title: "Manufacturer: authorises dealers", text: "Vahan lets a manufacturer create authorised agencies (dealers) that carry out registration and activation on its behalf." },
          { title: "Dealer: fits and tags", text: "The dealer fits the device and panic button and tags the device to your vehicle's chassis or engine number on Vahan or the state registration application. Your mobile number is verified by OTP." },
          { title: "State backend: activates", text: "The state's monitoring backend checks live data and the emergency button, then sends activation to Vahan. Some states also have an inspector approve the fitment." },
          { title: "RTO: sees it at fitness or permit", text: "Once active on Vahan, the VLTD fitment certificate can be downloaded and the RTO work continues." },
        ],
      },
      {
        h2: "What to check after fitment",
        list: [
          "The chassis number used for tagging matches your RC exactly",
          "You received the OTP and the dealer confirmed tagging is complete",
          "The device IMEI on the certificate matches the IMEI printed on the device",
          "Activation shows on Vahan before you book fitness or apply for the permit",
        ],
      },
      {
        h2: "If tagging or activation fails",
        paras: [
          "A wrong chassis number, a device from a maker not enlisted in your state, or a device that is not sending data are the usual causes. The dealer or maker corrects tagging; a device that never sends data has to be repaired or replaced.",
          "NViQ fits approved AIS 140 devices and completes tagging and activation on Vahan. Send your vehicle number on WhatsApp.",
        ],
      },
    ],
    faqs: [
      { q: "Can I add VLTD details in Vahan myself?", a: "No. There is no owner login for this. Tagging is done by the manufacturer or its authorised dealer; you only confirm with the OTP sent to your mobile." },
      { q: "How long does Vahan take to show the VLTD after tagging?", a: "When the device is working and tagged correctly, activation usually shows within hours. A delay of days means the device is not sending data or the tagging has an error." },
      { q: "Is tagging done on the chassis number or the registration number?", a: "The central SOP says the device is linked to the vehicle's engine or chassis number in Vahan or the state registration application. Make sure it matches your RC." },
      { q: "What is Vahan 4?", a: "Vahan 4 is the current version of the national vehicle registration system. VLTD tagging and activation run on it; for the owner nothing changes, the dealer does the entry." },
    ],
    leadTopic: "VLTD tagging / activation on Vahan",
    related: ["vltd-not-showing-in-vahan", "vltd-certificate", "vltd-portal-login", "vltd-for-permit"],
    reviewed: REVIEWED,
    sources: [UK_ENLIST],
  },
  {
    slug: "vltd-portal-login",
    lang: "en",
    title: "VLTD portals and logins: Vahan maker portal, state VLTS backends, who logs in where",
    searchTitle: "VLTD Maker Login, VLTS Portals: Who Logs In Where",
    metaDescription:
      "Vahan VLTD maker login, state VLTS portals (Rajasthan, Uttarakhand, Goa) and dealer logins explained: who gets credentials, how a password is reset, and what a vehicle owner can check without a login.",
    keywords: [
      "VLTD maker login ID creation process", "how to add new RTO in VLTD maker portal", "VLTD online complaint",
      "Vahan VLTD maker login",
      "VLTS Rajasthan login",
      "VLTS Rajasthan permit holder login",
      "VLT GPS login",
      "Parivahan VLTD login problem",
      "VLTD maker portal password reset",
      "VLTD backend integration portal",
      "VLT device enlistment status check",
      "VLTD device IMEI status check",
      "VLTS Rajasthan device testing status",
    ],
    eyebrow: "Portals explained",
    answer:
      "VLTD portals are mainly for device makers, their dealers and transport officials. The Vahan VLTD maker portal (vahan.parivahan.gov.in/vltdmaker) gives login credentials to a manufacturer after it uploads its AIS 140 type approval certificate; the maker then creates logins for its authorised dealers. State backends such as vlts.rajasthan.gov.in (Rajasthan), vlt.uk.gov.in (Uttarakhand) and gavlts.goa.gov.in (Goa) enlist makers and activate devices. An owner needs no login to get a device activated: the dealer tags it and the owner confirms by OTP. To watch the vehicle afterwards, Rajasthan lists a Permit Holder app on its portal.",
    points: ["No owner login needed for activation", "Dealer logins come from the maker", "Locked out? Go through the maker"],
    sections: [
      {
        h2: "Which portal is for whom",
        steps: [
          { title: "Vahan VLTD maker portal (NIC)", text: "For manufacturers: credentials are issued after the type approval certificate of the AIS 140 model is uploaded. Used to register devices and, through authorised agencies, tag and activate them." },
          { title: "State VLTS backend", text: "For makers, dealers and the transport department: makers apply for enlistment and testing, devices send their live data here, and activation is sent to Vahan. Rajasthan runs vlts.rajasthan.gov.in, Uttarakhand vlt.uk.gov.in, Goa gavlts.goa.gov.in." },
          { title: "Dealer login", text: "In West Bengal's SOP, the dealer gets its state backend login from the manufacturer, as approved by the department. Other states follow a similar maker-to-dealer chain." },
          { title: "Vehicle owner", text: "No login needed for activation. You get an OTP during tagging and the fitment certificate afterwards. Rajasthan also has a Permit Holder app for tracking your vehicles, and a SIM recharge page that takes the vehicle number or IMEI." },
        ],
      },
      {
        h2: "Login problems and password reset",
        list: [
          "Dealer locked out: the manufacturer resets or reissues dealer access, not the RTO",
          "Maker locked out of the Vahan maker portal: the maker raises it with NIC / Vahan support",
          "Enlistment or device testing status: some states show it on the portal (Goa lets the vendor check status with the IMEI and mobile number)",
          "Owner wants to know if the device is live: ask the dealer for the activation status, or check at the RTO whether Vahan shows an active VLTD",
        ],
      },
      {
        h2: "You just need the VLTD working",
        paras: [
          "If your dealer is stuck on a portal and fitness or permit is due, an approved device can be fitted and activated by another authorised dealer. NViQ fits, tags and activates on Vahan; NViQ is an approved vendor on the Rajasthan VLTS portal.",
        ],
      },
    ],
    faqs: [
      { q: "Can a vehicle owner log in to the VLTS Rajasthan portal?", a: "You do not need to log in to get a device activated. For tracking, the portal lists a Permit Holder app, described as letting permit holders follow their vehicles in real time. The July 2026 order also says owners are to be able to see whether their device is working." },
      { q: "How do I reset the VLTD maker portal password?", a: "Maker credentials come from the Vahan VLTD maker portal run by NIC, so a maker raises it with Vahan support. Dealers get access from their manufacturer and should ask the maker." },
      { q: "How do I check a VLTD's IMEI or enlistment status?", a: "The maker or dealer checks it on the state backend. In Goa a vendor can check enlistment status with the IMEI and mobile number. An owner can ask the dealer, or see at the RTO whether Vahan shows the device as active." },
    ],
    leadTopic: "VLTD portal / login problem",
    related: ["vltd-status-check", "vltd-vahan-tagging", "check-approved-vltd", "rajasthan-vltd-rules", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-15",
    sources: [RJ_APPS, RJ_ORDER, UK_ENLIST, GOA_ENLIST],
  },
  {
    slug: "vltd-device-offline",
    lang: "en",
    title: "VLTD offline or data not reaching Vahan? Panic button errors, SIM and the fix",
    searchTitle: "VLTD Offline or Data Not Reaching Vahan? Fix It",
    metaDescription:
      "VLTD device offline, data packets not received on Vahan, panic button error or SIM validity over? What each fault means, what a technician checks, and how to get the device live before fitness or permit.",
    keywords: [
      "VLTD SIM expired how to recharge online", "how to check AIS 140 SIM validity by ICCID", "VLTD device GPS signal not working fix",
      "VLTD device offline problem solution",
      "VLTD data packet not receiving on Vahan",
      "Vahan VLTD data not showing",
      "panic button error in VLTD",
      "AIS 140 SIM card validity check",
      "VLTD SIM recharge",
      "VLTD not working",
    ],
    eyebrow: "Device not live?",
    answer:
      "A VLTD is \"offline\" when the state backend stops receiving its data packets. The usual causes are no power to the device (loose wiring, fuse, battery cut-off), no mobile network or GPS signal (damaged antenna, device covered in metal), an expired subscription or data plan, or a hardware fault. A panic button error means the emergency button is disconnected or faulty, and the backend will not activate the device until the button test passes. The dealer of the device's maker can check the live status on the backend and fix it; an approved replacement is the fallback.",
    points: ["Power and wiring first", "Then subscription and SIM", "Panic button tested before activation"],
    sections: [
      {
        h2: "Faults and what they mean",
        steps: [
          { title: "No data at all", text: "Usually power: a cut wire, blown fuse or a master switch that cuts the device. A technician checks the supply and the device's power LED." },
          { title: "Data stops and starts", text: "Weak network or GPS: a damaged antenna, or the device fitted under metal. Refitting in a better position usually fixes it." },
          { title: "Stopped after a year", text: "The subscription or data plan expired. The SIM in an AIS 140 device is supplied with the device; you renew it through the maker or dealer, or in Rajasthan on the state portal's SIM Recharge page." },
          { title: "Panic button error", text: "A disconnected, stuck or broken emergency button. The backend tests the button before activation, so it must be repaired or replaced." },
          { title: "Never activated", text: "Data may be flowing but the tagging is wrong or the maker is not enlisted in your state. See the Vahan tagging guide." },
        ],
      },
      {
        h2: "Keep ready for the technician",
        list: ["RC with chassis number", "Device IMEI (printed on the device)", "Name of the maker and the dealer who fitted it", "When it last worked, and any message from the RTO"],
      },
      {
        h2: "Fitness or permit due this week?",
        paras: [
          "If the original dealer cannot get the device live, fitting a new approved device is often faster than a repair. NViQ fits, tags and activates on Vahan. Send your vehicle number on WhatsApp.",
        ],
      },
    ],
    faqs: [
      { q: "How do I check AIS 140 SIM validity?", a: "The SIM comes with the device and its plan is part of the maker's subscription. Ask the maker or dealer with your device IMEI or the SIM ICCID; they see the expiry on their backend." },
      { q: "Why is the VLTD data packet not received on Vahan?", a: "Vahan only gets the activation; the data goes to the state backend. If the backend receives no packets, check power, antenna and subscription. If it receives data but Vahan shows nothing, the tagging or activation is the problem." },
      { q: "Can I fix a panic button error myself?", a: "Check that the button is not stuck or visibly broken, but wiring and the backend test need the dealer, because the button must pass the state's test before activation." },
    ],
    leadTopic: "VLTD offline / not sending data",
    related: ["vltd-status-check", "vltd-not-showing-in-vahan", "vltd-renewal", "vltd-replacement", "vltd-panic-buttons", "gps-tracker-battery-drain-wiring-fixes"],
    reviewed: "2026-12-15",
  },
  {
    slug: "vltd-goods-and-small-vehicles",
    lang: "en",
    title: "VLTD for pickups, Tata Ace, tractors, tankers, autos and ambulances: who needs one",
    searchTitle: "VLTD for Pickup, Tata Ace, Tanker, Auto: Who Needs It",
    metaDescription:
      "Does a Bolero Pickup, Tata Ace, tractor-trolley, 10-wheeler, tanker, dumper, JCB, auto, e-rickshaw or ambulance need an AIS 140 VLTD? The Rule 125H answer for each, the state exceptions, and when fitting one is still worth it.",
    keywords: [
      "AIS 140 GPS for Bolero Pickup",
      "VLTD device for Tata Ace",
      "tractor trolley GPS rules Rajasthan",
      "tanker hazmat vehicle VLTD requirements",
      "commercial GPS tracker for 10 wheeler truck",
      "dump truck VLTD certificate",
      "e-rickshaw VLTD rules",
      "three wheeler goods auto VLTD",
      "ambulance VLTD exemption",
      "JCB construction vehicle GPS rules",
      "mini truck fitness and VLTD",
      "container truck VLTD",
    ],
    eyebrow: "Goods and small vehicles",
    answer:
      "Rule 125H asks for a VLTD on public service vehicles (buses, taxis, maxi cabs, school vehicles) and on goods vehicles running on a national permit. A pickup, Tata Ace, mini truck or tractor-trolley on a state or local permit does not need one under that rule, unless it carries minerals (the state mines department then requires a tracker) or the state adds its own rule. A truck, 10-wheeler, container or tanker on a national permit needs one. Autos and e-rickshaws are exempt under Rule 125H, with some state exceptions, and ambulances are not clearly covered.",
    points: ["National permit: yes", "Minerals: yes, by the mines department", "Local goods: usually no"],
    sections: [
      {
        h2: "Vehicle by vehicle",
        list: [
          "Bolero Pickup, Tata Ace, Dost, mini trucks on a state permit: not under Rule 125H, unless carrying minerals or your state says so",
          "10-wheelers, trailers and containers on a national permit: yes; Rajasthan checks it at national permit issue and renewal",
          "Tankers: yes on a national permit; oil companies and hazardous-goods contracts often ask for tracking too, so check your contract",
          "Dumpers, tippers and tractor-trolleys carrying sand, bajri, stone or other minerals: the mines department requires a tracker (in Rajasthan no rawanna without one)",
          "Tractor-trolleys on farm work: not under Rule 125H",
          "JCBs, cranes and other construction equipment: not goods carriages on a permit, so Rule 125H does not list them; the mines rule applies if they carry minerals",
          "Autos, goods autos and e-rickshaws: exempt under Rule 125H, with state exceptions",
          "Ambulances: not clearly a public service vehicle under Rule 125H; confirm with your RTO",
        ],
      },
      {
        h2: "When it is worth fitting anyway",
        paras: [
          "If the vehicle may move to a national permit, carry minerals, or be sold to an operator who needs one, an AIS 140 device fitted now avoids a second fitment later. Fleet owners also use the same device for live VLTD tracking and halt reports.",
          "Not sure about your vehicle? Send the RC on WhatsApp and we tell you whether your state and load need a VLTD before you spend anything.",
        ],
      },
    ],
    faqs: [
      { q: "Does a Bolero Pickup need an AIS 140 VLTD for fitness?", a: "Not under Rule 125H if it runs on a state or local goods permit. It does if it carries minerals or your state adds a rule. Ask us with the vehicle number and we confirm for your state." },
      { q: "Is VLTD mandatory for a Tata Ace?", a: "Usually not: it is a small goods vehicle on a local permit. It becomes needed if it carries minerals or runs on a national permit." },
      { q: "Do tankers carrying hazardous goods need a VLTD?", a: "On a national permit, yes. Otherwise it depends on the state and the contract: oil companies and hazardous-goods clients often require tracking." },
      { q: "Is VLTD needed for an ambulance?", a: "Ambulances are not clearly public service vehicles under Rule 125H, so most RTOs do not ask. Confirm with your RTO before fitness." },
    ],
    leadTopic: "Does my goods / small vehicle need a VLTD?",
    related: ["which-vehicles-need-vltd", "mining-vltd-rawanna", "vltd-for-permit"],
    reviewed: REVIEWED,
  },
  {
    slug: "vltd-vahan-errors",
    lang: "en",
    title: "VLTD errors on Vahan: inactive status, IMEI already registered, wrong chassis, device change",
    searchTitle: "VLTD Inactive on Vahan? IMEI & Chassis Errors Fixed",
    metaDescription:
      "Vahan shows the VLTD as inactive, says the IMEI is already registered, the certificate has a wrong chassis number, or you need to change the device? What each one means and who fixes it, before fitness or permit.",
    keywords: [
      "Vahan VLTD status showing inactive",
      "VLTD IMEI number already registered error",
      "wrong chassis number in VLTD certificate correction",
      "how to change VLTD device in Vahan portal",
      "VLTD device warranty replacement Vahan update",
      "VLTD data not reflecting on Vahan 4.0",
      "Vahan VLTD backend integration error",
      "VLTD health packet and emergency packet check",
      "how to download old VLTD installation certificate",
      "RTO fitness appointment blocked due to VLTD",
    ],
    eyebrow: "Vahan error? Start here",
    answer:
      "Every VLTD error on Vahan comes back to one record: which device (IMEI) is tagged to which vehicle (chassis number), and whether the state backend has activated it. \"Inactive\" means no activation, or the device stopped sending data. \"IMEI already registered\" means that device is still tagged to another vehicle. A wrong chassis number on the certificate means the tagging itself is wrong. All three are fixed by the device's manufacturer or its authorised dealer, not the RTO, and a fitness appointment stays blocked until Vahan shows an active VLTD.",
    points: ["Owner cannot edit the record", "Maker or dealer corrects it", "Replacement = de-tag old, tag new"],
    sections: [
      {
        h2: "Error by error",
        steps: [
          { title: "Status inactive", text: "Activation never reached Vahan, or the device stopped sending data (power, signal, expired subscription). The dealer checks the live status on the state backend and re-triggers activation once data flows." },
          { title: "IMEI already registered", text: "The device is still tagged to another vehicle, for example a previous fitment or a test tag. The maker has to release it before it can be tagged to yours." },
          { title: "Wrong chassis number", text: "The device was tagged to a mistyped chassis or registration number. The maker or dealer corrects the tagging, and a fresh certificate is issued with the right number." },
          { title: "Device changed or replaced under warranty", text: "The old device is de-tagged, the new one is tagged to your chassis number and activated by the state backend. Until that is done Vahan still shows the old device." },
          { title: "Backend integration error", text: "The maker's server is not passing the device's data to your state backend, or the maker is not enlisted in your state. Only the maker can fix the first; the second needs an enlisted maker's device." },
          { title: "Validity date missing or expired", text: "The device is linked but its plan has no end date on Vahan, or that date has passed. The maker or dealer renews the plan if needed and gets the date updated." },
          { title: "NP or AITP authorisation refused", text: "\"VLTD device not installed on this vehicle\" at the permit stage means Vahan has no device linked to the vehicle. Get it tagged and activated, then apply for the authorisation again." },
          { title: "Old certificate lost", text: "The maker or dealer who fitted the device can download it again. If they are gone, a new approved device and certificate is the fastest route." },
        ],
      },
      {
        h2: "Health and emergency packets",
        paras: [
          "An AIS 140 device sends regular location packets, periodic health packets (power, battery, signal) and an emergency packet when a panic button is pressed. The state backend uses them to decide activation: no health data or a failed emergency test keeps the device inactive.",
        ],
      },
      {
        h2: "Fitness appointment blocked?",
        paras: [
          "Send your vehicle number on WhatsApp. NViQ checks what Vahan shows, and where the old maker cannot fix it in time, fits and activates an approved device.",
        ],
      },
    ],
    faqs: [
      { q: "Why does Vahan show my VLTD as inactive?", a: "The state backend has not activated it, or the device stopped sending data. Ask the dealer to check the live status; most cases are power, signal or an expired subscription." },
      { q: "What does \"IMEI already registered\" mean?", a: "That device is still tagged to another vehicle on Vahan. The manufacturer has to release it before it can be tagged to yours." },
      { q: "How do I correct a wrong chassis number on the VLTD certificate?", a: "The maker or dealer corrects the tagging on Vahan and issues a new certificate. Check the chassis number against your RC before fitness." },
      { q: "How do I change the VLTD device in Vahan?", a: "You don't do it yourself: the dealer de-tags the old device and tags and activates the new one. NViQ does this when it replaces a device." },
    ],
    leadTopic: "VLTD error on Vahan",
    related: ["vltd-vahan-tagging", "vltd-device-offline", "vltd-replacement", "vltd-not-showing-in-vahan"],
    reviewed: "2026-12-17",
  },
];

export const SEARCH_GUIDES_HI: Guide[] = [
  {
    slug: "vltd-for-permit",
    lang: "hi",
    title: "परमिट के लिए VLTD: नेशनल परमिट, टूरिस्ट परमिट, टैक्सी और बस परमिट (2026)",
    searchTitle: "परमिट के लिए VLTD: नेशनल, टूरिस्ट, टैक्सी, बस परमिट",
    metaDescription:
      "नेशनल परमिट, टूरिस्ट परमिट, टैक्सी या बस परमिट बनवाना या रिन्यू कराना है? 13 मई 2026 के सुप्रीम कोर्ट आदेश के बाद Vahan पर VLTD के बिना पब्लिक गाड़ी का परमिट नहीं बनता। पहले क्या करें, जानें।",
    keywords: [
      "truck ka national permit kaise renew kare", "all india permit ke liye kya documents chahiye", "national permit tax online kaise bhare", "gadi ka permit online kaise nikale PDF", "rajasthan me commercial gadi ka permit kaise banaye", "bus ka permit renewal fees kitni hai", "taxi permit banwane me kitna kharcha aata hai",
      "नेशनल परमिट कैसे बनवाए ऑनलाइन",
      "national permit kaise banwaye online",
      "bus permit online apply kaise kare",
      "gadi ka permit kaise check kare",
      "टैक्सी परमिट रिन्यूअल",
      "परमिट के लिए VLTD",
    ],
    eyebrow: "परमिट से पहले VLTD",
    answer:
      "बस, टैक्सी, मैक्सी कैब, स्कूल वाहन जैसी पब्लिक सर्विस गाड़ियों में अब पहले VLTD, फिर परमिट। सुप्रीम कोर्ट ने 13 मई 2026 को आदेश दिया कि VLTD और इमरजेंसी बटन Vahan पर वेरिफाइड न हों तो ऐसी किसी गाड़ी को परमिट या फिटनेस सर्टिफिकेट नहीं मिलेगा। इसलिए टूरिस्ट, टैक्सी या बस परमिट के लिए आवेदन या रिन्यूअल से पहले अप्रूव्ड AIS 140 VLTD लगवाकर Vahan पर एक्टिवेट कराएं। नेशनल परमिट ट्रक के लिए राजस्थान समेत कई राज्य परमिट देने या रिन्यू करने से पहले VLTD जांचते हैं।",
    points: ["परमिट और फिटनेस दोनों Vahan देखते हैं", "पहले VLTD एक्टिवेट, फिर आवेदन", "आखिरी दिन का इंतज़ार न करें"],
    sections: [
      {
        h2: "सही क्रम",
        steps: [
          { title: "Vahan पर गाड़ी जांचें", text: "फिटनेस, बीमा, टैक्स और PUC वैध होने चाहिए, वरना परमिट का आवेदन अटकता है।" },
          { title: "अप्रूव्ड VLTD लगवाएं", text: "आपके राज्य में मान्य कंपनी का डिवाइस और पैनिक बटन, उसके अधिकृत डीलर से।" },
          { title: "Vahan पर टैगिंग और एक्टिवेशन", text: "डीलर IMEI को चेसिस नंबर से जोड़ता है, आपके मोबाइल पर OTP आता है, राज्य बैकएंड एक्टिवेट करता है।" },
          { title: "परमिट का ऑनलाइन आवेदन", text: "ऑल इंडिया टूरिस्ट परमिट 2023 के नियमों के तहत पोर्टल पर ऑनलाइन (फॉर्म 1) बनता है; नेशनल परमिट की ऑथराइज़ेशन फीस परिवहन पोर्टल पर ऑनलाइन जमा होती है; राज्य परमिट Vahan की परमिट सेवाओं से।" },
        ],
      },
      {
        h2: "परमिट रिन्यूअल VLTD की वजह से क्यों अटकता है",
        list: [
          "VLTD लगा है पर Vahan पर टैग नहीं हुआ, या गलत चेसिस नंबर पर टैग हुआ",
          "टैग हुआ पर एक्टिवेशन नहीं आया (डेटा या पैनिक बटन टेस्ट फेल)",
          "डिवाइस बंद है या सालाना सब्सक्रिप्शन खत्म",
          "कंपनी आपके राज्य में एनलिस्टेड नहीं",
        ],
      },
      {
        h2: "नेशनल परमिट कैसे चेक और डाउनलोड करें",
        steps: [
          { title: "स्टेटस देखें", text: "vahan.parivahan.gov.in/npermit खोलें और Check Transaction / Vehicle No / Bank Ref No Status चुनें।" },
          { title: "ऑथराइज़ेशन प्रिंट करें", text: "Print of National Permit Authorization चुनें। गाड़ी नंबर, चेसिस नंबर के आखिरी 5 अक्षर, नेशनल परमिट नंबर और पेज पर दिख रहा कोड भरें।" },
          { title: "रिन्यू करें", text: "Online Payment of National Permit चुनें। पुराना पेमेंट अटका हो तो पहले Dispose Pending Transaction से उसे साफ करें, ताकि दो बार पैसे न कटें।" },
          { title: "\"VLTD device not installed\" दिखे", text: "पहले डिवाइस का रिकॉर्ड ठीक करवाएं, फिर आवेदन करें।" },
        ],
      },
      {
        h2: "फीस",
        paras: [
          "परमिट फीस राज्य, परमिट और गाड़ी के हिसाब से अलग है; आवेदन करते समय पोर्टल पर सही रकम दिखती है। NViQ VLTD का काम करता है: आपकी जगह पर फिटिंग और Vahan पर एक्टिवेशन। गाड़ी नंबर WhatsApp करें।",
        ],
      },
    ],
    faqs: [
      { q: "क्या नेशनल परमिट रिन्यूअल के लिए VLTD ज़रूरी है?", a: "नियम 125H नेशनल परमिट गुड्स गाड़ियों में VLTD मांगता है। राजस्थान रिन्यूअल पर जांचता है, महाराष्ट्र ने ढील दी है; बाकी राज्यों में RTO से पूछें। पहले लगवाना सुरक्षित है।" },
      { q: "गाड़ी का परमिट कैसे चेक करें?", a: "परिवहन / Vahan पोर्टल पर गाड़ी नंबर से परमिट की जानकारी दिखती है। VLTD एक्टिव है या नहीं, यह डीलर या RTO बता सकता है।" },
      { q: "क्या पहले परमिट और बाद में VLTD लगवा सकते हैं?", a: "पब्लिक सर्विस गाड़ियों में अब नहीं। परमिट की जांच Vahan पर VLTD देखती है, इसलिए पहले VLTD एक्टिवेट कराएं।" },
    ],
    leadTopic: "परमिट के लिए VLTD (हिंदी)",
    related: ["vltd-vahan-tagging", "vltd-not-showing-in-vahan", "which-vehicles-need-vltd"],
    reviewed: "2026-12-17",
    sources: [SC_ORDER, AITP_RULES, NP_ONLINE, NP_PORTAL],
  },
  {
    slug: "vltd-vahan-tagging",
    lang: "hi",
    title: "Vahan में VLTD कैसे जुड़ता है: टैगिंग और एक्टिवेशन आसान भाषा में",
    searchTitle: "Vahan में VLTD कैसे जोड़ें: टैगिंग और एक्टिवेशन",
    metaDescription:
      "Vahan में VLTD कौन जोड़ता है, OTP क्यों आता है, एक्टिवेशन कहां से आता है, और गाड़ी मालिक खुद VLTD की जानकारी क्यों अपलोड नहीं कर सकता। फिटनेस या परमिट से पहले जानें।",
    keywords: [
      "vahan portal par VLTD certificate kaise check kare", "VLTD certificate download karne ki website", "vahan 4 me GPS update kaise kare","Vahan me VLTD kaise jode", "Vahan में VLTD कैसे जोड़ें", "VLTD टैगिंग", "VLTD एक्टिवेशन", "commercial gadi ka GPS certificate kaise nikale"],
    eyebrow: "Vahan, आसान भाषा में",
    answer:
      "गाड़ी मालिक खुद Vahan में VLTD नहीं जोड़ सकता। डिवाइस की कंपनी या उसका अधिकृत डीलर डिवाइस को आपकी गाड़ी के चेसिस या इंजन नंबर से Vahan पर जोड़ता (टैग करता) है। आपके मोबाइल पर OTP आता है, राज्य बैकएंड डेटा और पैनिक बटन जांचकर एक्टिवेशन Vahan को भेजता है, और फिर फिटमेंट सर्टिफिकेट निकलता है। इसके बाद ही RTO में फिटनेस या परमिट का काम आगे बढ़ता है।",
    points: ["टैगिंग कंपनी या डीलर करता है", "आपको सिर्फ OTP देना है", "एक्टिवेशन राज्य बैकएंड से आता है"],
    sections: [
      {
        h2: "कौन क्या करता है",
        steps: [
          { title: "कंपनी", text: "अपने AIS 140 मॉडल का टाइप अप्रूवल Vahan के VLTD मेकर पोर्टल पर अपलोड करती है, डिवाइस रजिस्टर करती है और डीलरों को अधिकार देती है।" },
          { title: "डीलर", text: "डिवाइस और पैनिक बटन लगाता है, IMEI को चेसिस नंबर से टैग करता है; आपके मोबाइल पर OTP आता है।" },
          { title: "राज्य बैकएंड", text: "लाइव डेटा और इमरजेंसी बटन जांचकर Vahan को एक्टिवेशन भेजता है।" },
          { title: "सर्टिफिकेट और RTO", text: "एक्टिवेशन के बाद फिटमेंट सर्टिफिकेट निकलता है और RTO काम आगे बढ़ाता है।" },
        ],
      },
      {
        h2: "फिटिंग के बाद जांचें",
        list: ["टैगिंग वाला चेसिस नंबर RC से मिलता है", "OTP आया और डीलर ने टैगिंग पूरी बताई", "सर्टिफिकेट का IMEI डिवाइस पर छपे IMEI से मिलता है", "फिटनेस या परमिट से पहले Vahan पर एक्टिवेशन दिख रहा है"],
      },
    ],
    faqs: [
      { q: "क्या मैं खुद Vahan में VLTD की जानकारी डाल सकता हूं?", a: "नहीं। मालिक के लिए इसका कोई लॉगिन नहीं है। टैगिंग कंपनी या अधिकृत डीलर करता है, आप सिर्फ OTP से पुष्टि करते हैं।" },
      { q: "गाड़ी का VLTD ट्रैकिंग सर्टिफिकेट कैसे निकालें?", a: "एक्टिवेशन Vahan पर आने के बाद डिवाइस की कंपनी या डीलर फिटमेंट सर्टिफिकेट डाउनलोड करके देता है।" },
    ],
    leadTopic: "Vahan में VLTD टैगिंग (हिंदी)",
    related: ["vltd-certificate", "vltd-not-showing-in-vahan", "vltd-for-permit"],
    reviewed: REVIEWED,
    sources: [UK_ENLIST],
  },
];
