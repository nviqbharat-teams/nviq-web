// The long "AIS 140 compliance" guide for fleet owners: the one page that covers the rule,
// the device, the fitting, the checks and the penalties end to end. Shorter guides keep the
// single questions; link to them instead of repeating them here.
//
// Same content rules as src/data/guides.ts. Every figure below was read in the source listed
// under `sources` on 17 December 2026. The device requirements come from the finalised draft
// of AIS 140 (May 2017), the only full text we could open; the standard was amended in
// December 2017 and December 2018, so say "ask for the test report", not "the law says".
import type { Guide } from "@/data/guides";
import { FITNESS_2026 } from "@/data/guides-rto";

export const COMPLIANCE_GUIDES_EN: Guide[] = [
  {
    slug: "ais-140-compliance",
    lang: "en",
    title: "AIS 140 compliance in India: the full guide for vehicle and fleet owners",
    searchTitle: "AIS 140 Compliance in India: 2026 Guide for Owners",
    metaDescription:
      "Which vehicles AIS 140 covers, what the device must do, how it gets active on Vahan, what is checked in 2026, the penalties, and a checklist for every vehicle. Each rule with its source.",
    keywords: [],
    eyebrow: "AIS 140 explained in full",
    answer:
      "AIS 140 compliance means three things are true for your vehicle: it has a tracking device (VLTD) and emergency button of a model tested to the AIS 140 standard, the device is tagged to your vehicle on Vahan, and the state's monitoring centre has activated it. A device that is only fitted is not enough. Under CMVR Rule 125H this applies to buses, taxis and other public service vehicles that need a permit, and states apply it to national-permit goods vehicles too.",
    points: ["Fitted, tagged and activated: all three", "Vahan checks began on 1 January 2026", "Checklist for each vehicle at the end"],
    sections: [
      {
        h2: "What is AIS 140?",
        paras: [
          "AIS stands for Automotive Industry Standard. Number 140 covers intelligent transport systems in public transport vehicles. Its main part describes a vehicle location tracking device with an emergency button: what the device must do, how it talks to the government's server and how it is tested.",
          "AIS 140 is the standard. Rule 125H of the Central Motor Vehicles Rules is the law that makes vehicles carry such a device. VLTD is the name of the device itself. People use the three names for the same thing, which is why a seller may say \"AIS 140 GPS\" and the RTO may say \"VLTD\".",
        ],
      },
      {
        h2: "How the rule grew, date by date",
        table: {
          head: ["Date", "What happened"],
          rows: [
            ["28 November 2016", "The ministry first notified tracking devices and emergency buttons for public service vehicles (GSR 1095 E)"],
            ["25 October 2018", "A central order set out how devices are tested, uploaded to Vahan and checked at fitness (SO 5453 E)"],
            ["1 January 2019", "New public service vehicles registered from this date must have the device"],
            ["February 2021", "The ministry issued the step-by-step procedure for registering and activating devices on Vahan"],
            ["1 September 2022 and 1 January 2023", "New goods vehicles above 3.5 tonnes that carry dangerous or hazardous goods must have one: new models from the first date, existing models from the second (GSR 617 E)"],
            ["1 January 2026", "The ministry told the Supreme Court that Rule 125H is enforced through Vahan from this date"],
            ["1 April and 1 May 2026", "The Vahan check for national permits began in most states, and in 10 more states a month later"],
            ["8 May 2026", "The device, its status on Vahan and its e-SIM validity became part of the fitness test"],
            ["13 May 2026", "The Supreme Court ordered that no public service vehicle gets fitness or a permit without a verified device, and that older vehicles be retrofitted"],
          ],
        },
      },
      {
        h2: "Which vehicles are covered?",
        paras: ["It is often said that every yellow-plate vehicle needs the device. That is not correct. What matters is the type of vehicle, its permit and its state."],
        table: {
          head: ["Vehicle", "AIS 140 device", "Why"],
          rows: [
            ["Buses, school buses, staff buses", "Required", "Public service vehicles under Rule 125H"],
            ["Taxis, cabs, maxi cabs", "Required", "Public service vehicles under Rule 125H"],
            ["Public service vehicles registered up to 31 December 2018", "To be retrofitted", "Supreme Court order of 13 May 2026. Your state sets the timing"],
            ["Trucks and trailers with a national permit", "Required", "Checked on Vahan when the permit is issued"],
            ["Goods vehicles above 3.5 tonnes carrying dangerous goods", "Required on newer vehicles", "GSR 617 E, for vehicles made from September 2022 or January 2023"],
            ["Trucks with a state permit only", "Depends on the state", "Ask the RTO, or see your state's page"],
            ["Trucks carrying minerals", "Depends on the state", "Set by the mines department. Rajasthan and Uttar Pradesh require it"],
            ["Auto-rickshaws, e-rickshaws, two-wheelers", "Not required", "Exempt under Rule 125H"],
            ["Private cars and vehicles that need no permit", "Not required", "Exempt under Rule 125H"],
          ],
        },
      },
      {
        h2: "What must an AIS 140 device do?",
        paras: ["These are the main requirements in the finalised text of the standard from May 2017. It was amended twice after that, so treat the list as a way to question a seller. The approval certificate of the model is the final proof."],
        steps: [
          { title: "Find its position by satellite", text: "It must work with GAGAN and, for devices installed from April 2018, with India's own NavIC (IRNSS) satellites." },
          { title: "Report as often as every 5 seconds", text: "The sending interval can be set. The device must be able to go down to 5 seconds while the vehicle is running." },
          { title: "Send data to at least two servers", text: "One address is for the regulator and one is for the emergency response system. The server of your own tracking app comes on top of these." },
          { title: "Send an emergency alert", text: "Pressing the button sends an alert with the location. If mobile data is not available, the alert goes by SMS. Only the control centre can clear it." },
          { title: "Keep working without the vehicle battery", text: "An internal battery must run it for 4 hours of normal operation." },
          { title: "Store data when there is no network", text: "It must hold at least 40,000 position records and send them when the network returns." },
          { title: "Use an embedded SIM", text: "The SIM is built in and must be able to change networks over the air. It is not a SIM you can swap yourself." },
          { title: "Survive the vehicle and report tampering", text: "It must resist dust, vibration and water splash (IP 65 or better) and send an alert if the emergency button wire is cut." },
        ],
      },
      {
        h2: "How many panic buttons does a vehicle need?",
        paras: [
          "The 2017 text says every passenger and the driver must be able to reach a button. For a passenger car it asks for two buttons on each passenger row and one for the driver. For a bus it asks for buttons that all passengers can see and reach, for example every 2 metres on both sides, and one for each row reserved for women.",
          "States now use their own counts. Odisha and Kerala set statutory minimums starting at 2 buttons up to 7 seats, 3 for 8–13, 4 for 14–23 and 5 for 24+, while per-window/row placement on both sides uses 3–4 (5–7 seats), 7 (8–13 seats), 9 (14–23 seats) and 11–15 (24+ seats), driver's button included. The inspector's view decides — confirm with your RTO before agreeing on a price.",
        ],
      },
      {
        h2: "AIS 140 device or normal GPS tracker?",
        table: {
          head: ["", "Normal GPS tracker", "AIS 140 device"],
          rows: [
            ["Live location on your phone", "Yes", "Yes, if the seller includes an app"],
            ["Model tested by ARAI, ICAT or another approved agency", "Not needed", "Required"],
            ["Emergency button linked to the control centre", "No", "Required"],
            ["Sends data to the state's monitoring centre", "No", "Required"],
            ["Tagged to your vehicle on Vahan", "No", "Required"],
            ["Counts for fitness and permit", "No", "Yes, once activated"],
          ],
        },
      },
      {
        h2: "From buying to active on Vahan: seven steps",
        steps: [
          { title: "Check the model", text: "Ask for the maker's name, the model and the approval certificate number, and find them in the ARAI or ICAT list. The testing agency repeats a production check every year, so ask for the current one too." },
          { title: "Check that your state accepts it", text: "Some states enlist makers on their own portal. A model approved for India can still be unusable in your state if it is not connected to that state's monitoring centre." },
          { title: "Fit the device and button", text: "It is wired to the vehicle battery, the ignition and the chassis, in a place passengers cannot easily reach. The buttons go where they can." },
          { title: "Tag it on Vahan", text: "The maker or its authorised dealer enters the make, model, unique ID, IMEI and SIM number (ICCID), and links them to your engine and chassis number." },
          { title: "Confirm the OTP", text: "The permit holder gets an OTP during activation. Keep that phone with you on the day." },
          { title: "Activation by the state", text: "The monitoring centre checks that data is arriving, that the SIM is valid and that the panic button works. Then it updates Vahan." },
          { title: "Get the certificate", text: "Once Vahan has the activation, the maker or dealer can download the VLTD fitment certificate. Compare the vehicle number, chassis number and IMEI before you leave." },
        ],
      },
      {
        h2: "How long must the SIM plan last?",
        paras: [
          "The ministry's 2021 procedure asks for an active mobile plan of at least two years on a new public service vehicle, and on an older one that is less than 8 years old. For a vehicle older than 8 years it asks for one year.",
          "The fitness test sets its own condition since May 2026: the e-SIM must be valid until the next fitness test is due. That is about 2 years for a vehicle up to 8 years old and 1 year for an older one.",
          "Plans are sold for different periods, so ask for the start and end date in writing and check what your state accepts. When the plan ends the device stops reporting, and the next fitness or permit can get stuck.",
        ],
      },
      {
        h2: "When is it checked?",
        list: [
          "Registration of a new public service vehicle",
          "Fitness certificate: the device, the button, its status on Vahan and the e-SIM date are tested",
          "New permit and permit renewal, including the national permit",
          "Pollution certificate (PUC) in states that have switched this check on",
          "On the road, by enforcement teams",
        ],
      },
      {
        h2: "What happens if the vehicle does not comply?",
        paras: ["The biggest cost is usually the vehicle standing still: no fitness and no permit means it cannot legally run. The Supreme Court's order of 13 May 2026 also records the penalties in the Motor Vehicles Act, as listed by the lawyer assisting the court."],
        table: {
          head: ["Section", "What it allows"],
          rows: [
            ["190(2)", "A fine of up to ₹10,000 and imprisonment for using a non-compliant vehicle"],
            ["182A(4)", "A penalty of up to ₹1,00,000 for makers or dealers who deliver non-compliant vehicles"],
            ["207", "Officers may detain and impound the vehicle"],
          ],
        },
      },
      {
        h2: "Why the state matters so much",
        paras: ["The rule is national, but each state runs its own monitoring centre and its own timetable. Four examples:"],
        steps: [
          { title: "Rajasthan", text: "Order 05/2026 brings the Vahan check to registration, ownership transfer and national permit. Vehicles carrying minerals need a device to get a rawanna." },
          { title: "Odisha", text: "Owners check the maker, fitment centre and MRP on the state portal. After fitting, an inspector at the RTO approves the device." },
          { title: "Assam", text: "In November 2026 the state gave owners 45 days without penalty to get devices that are already fitted to show on Vahan." },
          { title: "Tripura", text: "Public service and national-permit vehicles registered from 1 January 2019 have had to fit a device from a maker empanelled with the state since 20 March 2025. Older passenger vehicles come in a second phase." },
        ],
      },
      {
        h2: "What else can you use the device for?",
        paras: ["You pay for the device because of the rule, so it makes sense to use it. With a tracking app you can:"],
        list: [
          "See where each vehicle is and tell a customer when it will arrive",
          "Check the route and stops of a past trip when a bill or delivery is disputed",
          "Get an alert for overspeeding or for leaving an agreed area",
          "Show parents or a transport manager where the bus is",
          "Notice early that a device has gone offline, before the fitness date",
        ],
      },
      {
        h2: "Mistakes that cost owners money",
        list: [
          "Buying the cheapest device online and finding that nobody can tag or activate it in your state",
          "Paying in full before the vehicle shows an active device on Vahan",
          "A wrong digit in the chassis number, found on the day of the fitness test",
          "Fitting the device a day before fitness, with no time left for activation",
          "Letting the SIM plan lapse because nobody wrote down the end date",
          "Changing the battery or wiring and leaving the device disconnected",
        ],
      },
      {
        h2: "AIS 140 checklist for each vehicle",
        list: [
          "The vehicle type and permit are covered by the rule, or the RTO has confirmed that they are not",
          "The model is in the ARAI or ICAT list and accepted by the state",
          "The device is fitted and the emergency button is within reach",
          "The IMEI and chassis number on the certificate match the device and the RC",
          "Vahan shows the device as active, not only tagged",
          "The location in the app is from the last few minutes",
          "The SIM plan runs until the next fitness date, and its end date is written down",
          "The fitment certificate and the bill are kept with the vehicle papers",
        ],
      },
      {
        h2: "Not sure where your vehicle stands?",
        paras: ["Send the vehicle number and a photo of the device label on WhatsApp. NViQ tells you what seems to be missing and who has to fix it. If you need a new device, we fit it at your place and tag it on Vahan. NViQ is an approved vendor on the Rajasthan VLTS portal. For other states, ask us to confirm acceptance for your vehicle before you pay."],
      },
    ],
    faqs: [
      { q: "What is AIS 140 compliance?", a: "Your vehicle has a tracking device and emergency button of a model tested to the AIS 140 standard, the device is tagged to the vehicle on Vahan, and the state's monitoring centre has activated it." },
      { q: "Is AIS 140 mandatory for all commercial vehicles?", a: "No. It covers public service vehicles that need a permit, national-permit goods vehicles and newer heavy vehicles carrying dangerous goods. Three-wheelers, e-rickshaws and vehicles that need no permit are exempt. For state-permit trucks it depends on the state." },
      { q: "Is AIS 140 the same as VLTD?", a: "AIS 140 is the standard and VLTD is the device built to it. In daily use both names mean the GPS tracker that the RTO accepts." },
      { q: "What is the fine for not having an AIS 140 device?", a: "The Supreme Court's May 2026 order lists a fine of up to ₹10,000 and imprisonment under Section 190(2) of the Motor Vehicles Act for using a non-compliant vehicle. Officers may also detain the vehicle under Section 207." },
      { q: "How do I check whether a device is AIS 140 certified?", a: "Ask for the maker, model and approval certificate number, and look for them in the list published by ARAI or ICAT. Then ask whether the model is accepted on your state's portal." },
      { q: "Does my old bus or taxi need AIS 140?", a: "The Supreme Court has told states to retrofit public service vehicles registered up to 31 December 2018. Your state decides the timing, so ask your RTO before the next fitness date." },
      { q: "Can I fit an AIS 140 device myself?", a: "You could wire it, but it would not count. Only the maker or its authorised dealer can tag the device to your vehicle on Vahan and have it activated." },
    ],
    leadTopic: "AIS 140 compliance for my vehicles",
    related: ["aitp-permit", "which-vehicles-need-vltd", "check-approved-vltd", "vltd-certificate", "vltd-inspection-checklist", "vltd-for-fleets", "vltd-price"],
    reviewed: "2026-12-17",
    sources: [
      FITNESS_2026,
      { name: "Supreme Court, S. Rajaseekaran v. Union of India, order of 13 May 2026 (Indian Kanoon)", url: "https://indiankanoon.org/doc/74316463/" },
      { name: "AIS 140, finalised draft, May 2017 (copy hosted by TrackoBit)", url: "https://trackobit.com/wp-content/uploads/2025/05/AIS-140-regarding-Intelligent-Transportation-Systems.pdf" },
      { name: "Tripura Transport: notification of 20 February 2025, which also lists the central notifications", url: "https://transport.tripura.gov.in/pdf/CMVR125H.pdf" },
      { name: "Rajasthan Transport Department: Office Order 05/2026 on VLTD, 13 July 2026 (Hindi)", url: "https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/officeorders/OfficeOrder2026/office%20order%2005-2026.pdf" },
      { name: "Odisha Transport: steps for vehicle owners, VLTD fitment to certificate", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "Pratidin Time: Assam gives transporters 45 days to update SLD and VLTD details, 27 November 2026", url: "https://www.pratidintime.com/latest-assam-news-breaking-news-assam/assam-govt-gives-transporters-45-days-to-update-sld-vltd-details-without-penalty-12844754" },
    ],
  },
];
