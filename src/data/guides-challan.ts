// e-Challan guide (English and Hindi). Same content rules as src/data/guides.ts.
// Rule 167 was read in the gazette (G.S.R. 48(E), No. 269493) and the fines in the 2019
// amendment Act, on 17 December 2026. The portal steps were read on the live site that day.
// Recheck: the Delhi High Court case on the 50% deposit, Delhi's rollout (on hold since
// 23 September 2026), and the draft rules of July 2026 on an adjudicating authority.
import type { Guide } from "@/data/guides";
import { mvAct } from "@/data/guides-rto";

const RULE_167 = { name: "Gazette of India: Central Motor Vehicles (Third Amendment) Rules, 2026, G.S.R. 48(E), 20 January 2026 (rules 21, 167 and 167A)", url: "https://egazette.gov.in/WriteReadData/2026/269493.pdf" };
const ACT_2019 = { name: "Gazette of India: Motor Vehicles (Amendment) Act, 2019 (fines)", url: "https://egazette.gov.in/WriteReadData/2019/210413.pdf" };
const SC_CHALLAN = { name: "LiveLaw: Supreme Court order of 28 September 2026 on unpaid e-challans", url: "https://www.livelaw.in/top-stories/impound-vehicles-with-unpaid-e-challans-freeze-online-services-supreme-court-orders-notes-over-23000-crore-traffic-fines-pending-552686" };
const DELHI_HOLD = { name: "News Arena India: Delhi puts its new challan system on hold, 23 September 2026", url: "https://newsarenaindia.com/nation/delhi-govt-puts-new-challan-system-on-hold-after-lawyers-concern/85089" };
const DELHI_HC = { name: "Bar & Bench: challenge to the new challan rules in the Delhi High Court, 4 December 2026", url: "https://www.barandbench.com/news/bar-associations-move-delhi-high-court-against-rules-allowing-government-officials-to-decide-traffic-challan-disputes" };
const PORTAL = { name: "eChallan portal: check and pay challans, help desk", url: "https://echallan.parivahan.gov.in/" };
const GRIEVANCE = { name: "eChallan portal: Raise Grievance page, with the portal for each state", url: "https://echallan.parivahan.gov.in/gsticket/" };
const VCOURTS = { name: "Virtual Courts: traffic challans sent to court", url: "https://vcourts.gov.in/" };

const SOURCES = [RULE_167, ACT_2019, SC_CHALLAN, DELHI_HOLD, DELHI_HC, PORTAL, GRIEVANCE, VCOURTS, mvAct(50, "transfer of ownership")];
const SLUG = "e-challan-45-day-rule-trucks-buses";
const REVIEWED = "2026-12-17";

export const CHALLAN_GUIDES_EN: Guide[] = [
  {
    slug: SLUG,
    lang: "en",
    title: "e-Challan 45-day rule 2026: how truck and bus owners pay or contest a challan",
    searchTitle: "e-Challan 45-Day Rule 2026: Pay or Contest, Truck & Bus",
    metaDescription:
      "Rule 167 gives you 45 days to pay or contest an e-challan. After that your truck can be blocked on Vahan. Deadlines, fines, proof and portal steps for owners.",
    keywords: ["e-challan 45 day rule", "how to contest e-challan online", "e-challan not to be transacted", "pay truck challan online", "Rule 167 CMVR 2026", "unpaid e-challan fitness certificate"],
    eyebrow: "e-Challan rules 2026",
    answer:
      "You have 45 days from the date a challan is issued to pay it or contest it online with proof. This is Rule 167 of the Central Motor Vehicles Rules, in force since 21 January 2026. If you do nothing, the challan counts as accepted on day 45 and must be paid in the next 30 days. After that the vehicle can be marked \"Not to be Transacted\", which stops registration work until you pay. A Supreme Court order of 28 September 2026 also tells states to refuse fitness, PUC and ownership transfer while challans are unpaid.",
    points: ["45 days to pay or contest", "Then 30 days to pay", "Unpaid challans can stop fitness"],
    sections: [
      {
        h2: "The deadlines in Rule 167",
        table: {
          head: ["Stage", "What the rule says"],
          rows: [
            ["Delivery", "Within 3 days by electronic means such as SMS or email, or within 15 days by hand or post"],
            ["Your choice", "Pay, or contest on the portal with documents, within 45 days of issue"],
            ["You do nothing", "The challan is deemed accepted on day 45. Pay within the next 30 days"],
            ["You contest, no decision", "If the authority does not resolve it within 30 days after the 45-day period, the challan ceases to have effect"],
            ["You contest and win", "The authority cancels the challan with written reasons and uploads the order"],
            ["You contest and lose", "Within 30 days of the order, pay in full or apply to a court after depositing 50% of the challan amount"],
            ["You lose and do nothing", "The challan is deemed accepted after those 30 days. Pay within the next 15 days"],
            ["Still unpaid", "Daily electronic notices. Licence or registration applications are not processed, except tax matters, and the vehicle is flagged \"Not to be Transacted\""],
          ],
        },
        paras: [
          "Example: a challan issued on 1 December 2026 must be paid or contested by 15 January 2027. If you do nothing, the last date to pay is 14 February 2027.",
          "The clock starts on the date of issue, not the day you saw the SMS. The rule also lets an authorised officer detain the vehicle involved, subject to court orders.",
        ],
      },
      {
        h2: "Is the new system running in your state?",
        paras: [
          "The rule is national, but each state must name the authority that hears contests, and not all are at the same stage. Delhi notified its system on 14 September 2026 and put it on hold on 23 September. We found no later report that the hold was lifted.",
          "Bar associations have challenged the rule, including the 50% deposit, in the Delhi High Court. The court issued notice to the Central and Delhi governments in December 2026. Until that is settled, go by the deadline printed on your challan and your state traffic police website.",
        ],
      },
      {
        h2: "What an unpaid challan can stop",
        paras: ["The first row comes from Rule 167. The next three come from the Supreme Court's order to states, so how strictly they are applied can differ by state."],
        table: {
          head: ["Work", "What can happen"],
          rows: [
            ["Registration work", "Applications for the vehicle are not processed until the challan is cleared. Tax matters are the exception"],
            ["Fitness certificate and PUC", "States are told to refuse both until pending fines are paid"],
            ["Selling the vehicle", "States are told to block the ownership transfer and blacklist the vehicle on Parivahan"],
            ["On the road", "States are told to impound vehicles with unpaid challans found in random checks"],
            ["All India Tourist Permit", "No challan may be pending beyond 45 days, unless you are contesting it on the portal"],
          ],
        },
      },
      {
        h2: "Why fleets are hit harder",
        paras: [
          "Challans under the rule are issued in the name of the registered owner, not the driver. Each one has its own 45-day clock. With 20 trucks on camera highways, some clocks will run out unless one person in the office checks every week.",
          "Drivers have a risk of their own. Five or more offences in a year, counted from 1 January 2026, are now a ground for licence disqualification under Rule 21. Offences from one year are not carried into the next.",
        ],
      },
      {
        h2: "Common fines for trucks, buses and taxis",
        paras: ["These are the amounts in the Motor Vehicles Act after the 2019 amendment. States can set their own amount for settling a challan, so yours may differ."],
        table: {
          head: ["Offence", "Section", "Fine in the Act"],
          rows: [
            ["Overloaded goods vehicle", "194(1)", "₹20,000, plus ₹2,000 per extra tonne and the cost of off-loading"],
            ["Load sticking out at the side, front, rear or top", "194(1A)", "₹20,000 and the cost of off-loading"],
            ["Over-speeding, medium or heavy vehicle", "183", "₹2,000 to ₹4,000"],
            ["Over-speeding, light motor vehicle", "183", "₹1,000 to ₹2,000"],
            ["No permit", "192A", "₹10,000 and up to 6 months in jail for a first offence"],
            ["No registration or no valid fitness", "192", "₹2,000 to ₹5,000 first time; ₹5,000 to ₹10,000 or up to 1 year in jail after that"],
            ["No insurance", "196", "₹2,000 first time, ₹4,000 after that, or up to 3 months in jail, or both"],
            ["Too many passengers", "194A", "₹200 per extra passenger"],
            ["No seat belt", "194B", "₹1,000"],
            ["Dangerous driving", "184", "₹1,000 to ₹5,000 or 6 months to 1 year in jail, or both, for a first offence"],
            ["Offence with no fine of its own", "177", "Up to ₹500 first time, up to ₹1,500 after that"],
          ],
        },
      },
      {
        h2: "An overloading fine, worked out",
        paras: ["A truck is 3 tonnes over its permitted weight. The fine is ₹20,000 + (3 × ₹2,000) = ₹26,000, plus the cost of off-loading. The truck cannot move until the extra load is removed."],
      },
      {
        h2: "How to check every challan on a vehicle",
        steps: [
          { title: "Open the official portal", text: "Type echallan.parivahan.gov.in into the browser yourself. Do not open a payment link from an SMS or WhatsApp message." },
          { title: "Search", text: "Choose Pay Online or Check Challan Status. Search by challan number, vehicle number or licence number. For a vehicle, the portal can also ask for the last digits of the chassis or engine number." },
          { title: "Write down each pending challan", text: "Note the number, issue date, place, offence, amount and status. Add 45 days to the issue date and write that deadline next to it." },
          { title: "Open the photo", text: "Check that the number plate, vehicle type and colour are yours. This is the quickest way to catch a wrong challan." },
        ],
      },
      {
        h2: "How to pay an e-challan online",
        steps: [
          { title: "Pick only what you accept", text: "Paying means you accept the challan. Leave out any that you want to contest." },
          { title: "Verify and pay", text: "Enter the OTP if the portal asks for it, then pay by one of the methods shown for your state." },
          { title: "Save the receipt", text: "Use the challan number as the file name." },
          { title: "Check the status again", text: "Wait until the challan shows as disposed. If money was deducted but the challan is still pending, use Check Pending Transaction on the portal before you pay again." },
        ],
      },
      {
        h2: "Proof that helps you contest a wrong challan",
        table: {
          head: ["What went wrong", "What to attach"],
          rows: [
            ["Camera misread the plate", "Challan photo, RC, and a clear photo of your vehicle showing the plate, make and colour"],
            ["Someone is using your number", "Challan photo, RC and a copy of your police complaint"],
            ["You had sold the vehicle", "Dated delivery note, Form 29 acknowledgement and the buyer's ID"],
            ["Your vehicle was somewhere else", "GPS route history for that time, FASTag toll records, fuel bill or e-way bill"],
            ["You had already paid", "Receipt and transaction ID"],
            ["Two challans for one offence", "Both challan numbers, showing the same time, place and offence"],
          ],
        },
      },
      {
        h2: "How to contest an e-challan online",
        steps: [
          { title: "Open the grievance page for your state", text: "Start at echallan.parivahan.gov.in and open the complaint or grievance page. For most states it now sends you to the NextGen eChallan portal, echallan.parivahan.nic.in. Delhi Traffic Police challans go to the Delhi Traffic Police portal." },
          { title: "Find the challan", text: "Enter the challan number and the vehicle or licence number, then verify with OTP." },
          { title: "Choose the issue", text: "The central form lists reasons such as wrong vehicle number entered by officer, duplicate number plate, wrong evidence captured and fees paid but challan showing unpaid." },
          { title: "Write two or three facts", text: "Example: \"The challan shows my truck in Jaipur on 2 December 2026 at 14:10. It was in Ahmedabad at that time. GPS route report and FASTag record attached.\" The central form allows 500 characters." },
          { title: "Attach the proof and submit", text: "The central form takes JPG and PNG images, so keep screenshots ready as well as PDFs. Save the ticket number and the date you filed." },
          { title: "Follow it up", text: "Check the status with your ticket number. If it is rejected, read the date on the order: your next 30 days run from when you received it or it was uploaded." },
        ],
      },
      {
        h2: "If the challan has gone to a virtual court",
        steps: [
          { title: "Open vcourts.gov.in", text: "Select the traffic department of the state that issued the challan." },
          { title: "Find the case", text: "Search by challan number or vehicle number and open the case." },
          { title: "Pay or contest", text: "Pay the fine shown, or choose the option to contest. A contested case goes to a regular court, and you have to follow the date it gives." },
        ],
      },
      {
        h2: "Common problems and what to do",
        unordered: true,
        steps: [
          { title: "OTP does not come", text: "The number on Vahan is often an old one, such as a former manager's. Update it through Vahan Citizen Services or at the RTO, then try again." },
          { title: "\"No records found\", but you got an SMS", text: "Search by challan number, then check the state traffic police website, because some states and cities use their own portal. If nothing shows, do not pay through the SMS link." },
          { title: "Paid, but still pending", text: "Use Check Pending Transaction. If it does not clear, raise a grievance with the receipt and transaction ID." },
          { title: "\"Not to be Transacted\" on the vehicle", text: "Clear every pending challan, wait until each one shows as disposed, then retry. If the flag stays, take the receipts to the RTO." },
          { title: "You missed day 45", text: "Under the rule the challan is now deemed accepted. Pay within the next 30 days. If it has been sent to a virtual court, deal with it there." },
          { title: "The challan is for a vehicle you sold", text: "Contest it with the sale papers. The seller has to report a sale within 14 days if the buyer is in the same state, and 45 days if not. Keep the Form 29 acknowledgement." },
          { title: "The portal itself does not work", text: "The eChallan help desk is helpdesk-echallan@gov.in or 0120-4925505, 6 am to 10 pm. They fix portal problems; they do not cancel challans." },
        ],
      },
      {
        h2: "A weekly routine for fleet owners",
        unordered: true,
        steps: [
          { title: "Every Monday", text: "Check every vehicle number and open the photo of each new challan. Mark it pay or contest." },
          { title: "Within 7 days", text: "Pay the ones you accept. Collect proof for the rest." },
          { title: "Within 15 days", text: "File every contest. Do not wait for day 44." },
          { title: "Every month", text: "Share overspeed and overload challans with the driver, and note who is getting close to five offences in the year." },
          { title: "Two weeks before fitness, permit or sale", text: "Check once more, so there is time for the status to update." },
        ],
      },
      {
        h2: "Where your GPS record helps",
        paras: [
          "Many wrong challans come down to one question: where was the vehicle at that minute? With an AIS 140 VLTD from NViQ, the app keeps route history, so you can open that day's route and attach it to your grievance. Save the report as soon as you see the challan. The authority decides how much weight to give it.",
          "The app also sends overspeed alerts, so you can talk to a driver before the next camera does. If you need help with pending challans, send us the vehicle number. We list them, help you pay the online ones and tell you which have gone to court. We cannot cancel or reduce a valid challan.",
        ],
      },
    ],
    faqs: [
      { q: "How many days do I get to pay an e-challan in 2026?", a: "45 days from the date of issue to pay or contest it, under Rule 167. If you do nothing it counts as accepted, and you have 30 more days to pay." },
      { q: "What happens if I do not pay an e-challan for my truck?", a: "The vehicle can be flagged \"Not to be Transacted\", and registration applications stop until you pay. The Supreme Court has also told states to refuse fitness, PUC and transfer, and to impound vehicles with unpaid challans found in random checks." },
      { q: "How can I contest a wrong e-challan online?", a: "Open the grievance page at echallan.parivahan.gov.in. For most states it leads to the NextGen eChallan portal. Enter the challan and vehicle number, verify with OTP, choose the issue, attach proof and save the ticket number. Do this within 45 days of issue." },
      { q: "Can I get a fitness certificate with a pending challan?", a: "Do not count on it. The Supreme Court's order of 28 September 2026 tells states to refuse fitness until pending fines are cleared. Clear challans about two weeks before your test." },
      { q: "Who pays the e-challan, the owner or the driver?", a: "The challan is issued in the name of the registered owner, so the owner has to pay or contest it. What the driver pays back is between the two of you." },
      { q: "Can five challans in a year cancel my licence?", a: "Not automatically. Since January 2026, five or more offences in a one-year period are a ground for disqualification. The licensing authority has to hear the driver first." },
      { q: "Do I have to deposit money to challenge a challan in court?", a: "Under Rule 167, yes: 50% of the challan amount, if your online contest was rejected and you go to court. Contesting on the portal needs no deposit under the rule. The deposit is under challenge in the Delhi High Court." },
      { q: "What if nobody decides my contest?", a: "If the authority does not resolve it within 30 days after the 45-day period, the rule says the challan ceases to have effect. Keep the ticket number and filing date as proof." },
      { q: "How do I check challans for all my fleet vehicles?", a: "The public portal searches one vehicle at a time. Keep a sheet of registration numbers with the 45-day deadline for each challan, and check it every week." },
    ],
    leadTopic: "pending e-challans",
    related: ["vltd-for-fleets", "aitp-permit", "vltd-for-permit", "vltd-inspection-checklist", "vltd-second-hand-vehicle"],
    reviewed: REVIEWED,
    sources: SOURCES,
    topic: {
      about: ["e-Challan", "Central Motor Vehicles Rules, Rule 167", "Commercial vehicles"],
      link: { href: "/services/challan-help", label: "Get help with pending challans" },
      ctaTitle: "Challans stopping your fitness or transfer?",
      ctaSub: "Send the vehicle number on WhatsApp. We list every pending challan and tell you the next step.",
    },
  },
];

export const CHALLAN_GUIDES_HI: Guide[] = [
  {
    slug: SLUG,
    lang: "hi",
    title: "ई-चालान का 45 दिन का नियम 2026: ट्रक और बस मालिक चालान कैसे भरें या चुनौती दें",
    searchTitle: "ई-चालान 45 दिन का नियम 2026: भरें या चुनौती दें",
    metaDescription:
      "नियम 167 में ई-चालान भरने या चुनौती देने के लिए 45 दिन मिलते हैं। उसके बाद Vahan पर गाड़ी का काम रुक सकता है। तारीखें, जुर्माना, सबूत और पोर्टल का तरीका।",
    keywords: [],
    eyebrow: "ई-चालान नियम 2026",
    answer:
      "चालान जारी होने की तारीख से आपके पास 45 दिन हैं: या तो चालान भरें, या सबूत के साथ ऑनलाइन चुनौती दें। यह केंद्रीय मोटर वाहन नियम 167 है, जो 21 जनवरी 2026 से लागू है। कुछ न करने पर 45वें दिन चालान स्वीकार माना जाता है और अगले 30 दिन में भरना होता है। इसके बाद भी बकाया रहा तो गाड़ी पर \"Not to be Transacted\" लग सकता है और रजिस्ट्रेशन के काम रुक जाते हैं। सुप्रीम कोर्ट के 28 सितंबर 2026 के आदेश में राज्यों से यह भी कहा गया है कि चालान बकाया रहने तक फिटनेस, PUC और मालिकाना ट्रांसफर न करें।",
    points: ["भरने या चुनौती देने के 45 दिन", "फिर भरने के लिए 30 दिन", "बकाया चालान फिटनेस रोक सकता है"],
    sections: [
      {
        h2: "नियम 167 की तारीखें",
        table: {
          head: ["स्थिति", "नियम क्या कहता है"],
          rows: [
            ["चालान पहुंचना", "SMS या ईमेल जैसे इलेक्ट्रॉनिक तरीके से 3 दिन में, हाथ से या डाक से 15 दिन में"],
            ["आपके विकल्प", "जारी होने के 45 दिन के अंदर भरें, या कागज़ों के साथ पोर्टल पर चुनौती दें"],
            ["आपने कुछ नहीं किया", "45वें दिन चालान स्वीकार माना जाएगा। अगले 30 दिन में भरें"],
            ["चुनौती दी, फैसला नहीं आया", "45 दिन पूरे होने के बाद अगले 30 दिन में फैसला न हो तो चालान का असर खत्म हो जाता है"],
            ["चुनौती दी और मान ली गई", "अधिकारी लिखित कारण के साथ चालान रद्द करता है और आदेश पोर्टल पर डालता है"],
            ["चुनौती दी और खारिज हुई", "आदेश के 30 दिन के अंदर पूरा चालान भरें, या 50% रकम जमा करके कोर्ट जाएं"],
            ["खारिज होने पर भी कुछ नहीं किया", "30 दिन बाद चालान स्वीकार माना जाएगा। अगले 15 दिन में भरें"],
            ["फिर भी बकाया", "रोज़ इलेक्ट्रॉनिक नोटिस। टैक्स के काम छोड़कर लाइसेंस या रजिस्ट्रेशन के आवेदन नहीं चलेंगे और गाड़ी पर \"Not to be Transacted\" लगेगा"],
          ],
        },
        paras: [
          "उदाहरण: 1 दिसंबर 2026 को जारी चालान 15 जनवरी 2027 तक भरना या चुनौती देना होगा। कुछ न करने पर भरने की आखिरी तारीख 14 फरवरी 2027 है।",
          "गिनती जारी होने की तारीख से होती है, SMS देखने के दिन से नहीं। नियम में अधिकारी को गाड़ी रोकने का अधिकार भी है, जो कोर्ट के आदेश के अधीन है।",
        ],
      },
      {
        h2: "क्या आपके राज्य में नई व्यवस्था चालू है?",
        paras: [
          "नियम पूरे देश का है, लेकिन चुनौती सुनने वाला अधिकारी हर राज्य को खुद तय करना होता है। सभी राज्य एक ही स्थिति में नहीं हैं। दिल्ली ने 14 सितंबर 2026 को अपनी व्यवस्था अधिसूचित की और 23 सितंबर को उस पर रोक लगा दी। रोक हटने की कोई खबर हमें नहीं मिली।",
          "वकीलों के संगठनों ने 50% जमा वाली शर्त समेत इस नियम को दिल्ली हाई कोर्ट में चुनौती दी है। दिसंबर 2026 में कोर्ट ने केंद्र और दिल्ली सरकार को नोटिस दिया। फैसला आने तक अपने चालान पर छपी तारीख और राज्य की ट्रैफिक पुलिस की वेबसाइट देखें।",
        ],
      },
      {
        h2: "बकाया चालान से कौन से काम रुक सकते हैं",
        paras: ["पहली बात नियम 167 से है। अगली तीन सुप्रीम कोर्ट के राज्यों को दिए आदेश से हैं, इसलिए सख्ती राज्य के हिसाब से अलग हो सकती है।"],
        table: {
          head: ["काम", "क्या हो सकता है"],
          rows: [
            ["रजिस्ट्रेशन के काम", "चालान साफ होने तक गाड़ी के आवेदन नहीं चलेंगे। टैक्स के काम हो सकते हैं"],
            ["फिटनेस और PUC", "राज्यों से कहा गया है कि बकाया जुर्माना भरने तक दोनों न दें"],
            ["गाड़ी बेचना", "राज्यों से कहा गया है कि मालिकाना ट्रांसफर रोकें और गाड़ी को Parivahan पर ब्लैकलिस्ट करें"],
            ["सड़क पर", "राज्यों से कहा गया है कि अचानक जांच में बकाया चालान वाली गाड़ी ज़ब्त करें"],
            ["ऑल इंडिया टूरिस्ट परमिट", "कोई चालान 45 दिन से ज़्यादा बकाया न हो, जब तक आपने पोर्टल पर चुनौती न दी हो"],
          ],
        },
      },
      {
        h2: "ज़्यादा गाड़ियों वालों पर असर ज़्यादा क्यों",
        paras: [
          "नियम के अनुसार चालान RC वाले मालिक के नाम पर जारी होता है, ड्राइवर के नाम पर नहीं। हर चालान के 45 दिन अलग चलते हैं। कैमरे वाले हाईवे पर 20 ट्रक चल रहे हों तो हर हफ्ते जांच किए बिना कुछ तारीखें निकल ही जाएंगी।",
          "ड्राइवर के लिए भी खतरा है। 1 जनवरी 2026 से गिनकर एक साल में पांच या ज़्यादा अपराध, नियम 21 में लाइसेंस के अयोग्य होने का आधार हैं। एक साल के अपराध अगले साल में नहीं जुड़ते।",
        ],
      },
      {
        h2: "ट्रक, बस और टैक्सी के आम जुर्माने",
        paras: ["यह रकम 2019 के संशोधन के बाद मोटर वाहन कानून की है। चालान निपटाने की रकम राज्य खुद तय कर सकते हैं, इसलिए आपका चालान अलग हो सकता है।"],
        table: {
          head: ["अपराध", "धारा", "कानून में जुर्माना"],
          rows: [
            ["माल गाड़ी में ओवरलोड", "194(1)", "₹20,000, साथ में हर अतिरिक्त टन पर ₹2,000 और माल उतारने का खर्च"],
            ["माल का साइड, आगे, पीछे या ऊपर से बाहर निकलना", "194(1A)", "₹20,000 और माल उतारने का खर्च"],
            ["ओवरस्पीड, मध्यम या भारी गाड़ी", "183", "₹2,000 से ₹4,000"],
            ["ओवरस्पीड, हल्की गाड़ी", "183", "₹1,000 से ₹2,000"],
            ["बिना परमिट", "192A", "पहली बार ₹10,000 और 6 महीने तक जेल"],
            ["बिना रजिस्ट्रेशन या बिना वैध फिटनेस", "192", "पहली बार ₹2,000 से ₹5,000; उसके बाद ₹5,000 से ₹10,000 या 1 साल तक जेल"],
            ["बिना बीमा", "196", "पहली बार ₹2,000, उसके बाद ₹4,000, या 3 महीने तक जेल, या दोनों"],
            ["ज़्यादा सवारी", "194A", "हर अतिरिक्त सवारी पर ₹200"],
            ["सीट बेल्ट नहीं", "194B", "₹1,000"],
            ["खतरनाक ड्राइविंग", "184", "पहली बार ₹1,000 से ₹5,000, या 6 महीने से 1 साल जेल, या दोनों"],
            ["जिस अपराध का अलग जुर्माना नहीं", "177", "पहली बार ₹500 तक, उसके बाद ₹1,500 तक"],
          ],
        },
      },
      {
        h2: "ओवरलोड का जुर्माना कैसे जोड़ें",
        paras: ["ट्रक तय वज़न से 3 टन ज़्यादा है। जुर्माना ₹20,000 + (3 × ₹2,000) = ₹26,000, साथ में माल उतारने का खर्च। ज़्यादा माल उतारे बिना ट्रक आगे नहीं जा सकता।"],
      },
      {
        h2: "गाड़ी के सारे चालान कैसे देखें",
        steps: [
          { title: "सरकारी पोर्टल खोलें", text: "ब्राउज़र में echallan.parivahan.gov.in खुद टाइप करें। SMS या WhatsApp पर आए पेमेंट लिंक को न खोलें।" },
          { title: "खोजें", text: "Pay Online या Check Challan Status चुनें। चालान नंबर, गाड़ी नंबर या लाइसेंस नंबर से खोजें। गाड़ी नंबर के साथ चेसिस या इंजन नंबर के आखिरी अंक भी मांगे जा सकते हैं।" },
          { title: "हर बकाया चालान लिखें", text: "नंबर, जारी होने की तारीख, जगह, अपराध, रकम और स्थिति लिखें। जारी होने की तारीख में 45 दिन जोड़कर आखिरी तारीख भी लिखें।" },
          { title: "फोटो देखें", text: "नंबर प्लेट, गाड़ी का प्रकार और रंग आपकी गाड़ी का ही है या नहीं, यह मिलाएं। गलत चालान यहीं सबसे जल्दी पकड़ में आता है।" },
        ],
      },
      {
        h2: "ई-चालान ऑनलाइन कैसे भरें",
        steps: [
          { title: "वही चुनें जो आपको मंज़ूर है", text: "चालान भरने का मतलब है कि आपने उसे मान लिया। जिसे चुनौती देनी है, उसे न भरें।" },
          { title: "OTP डालें और भरें", text: "पोर्टल मांगे तो OTP डालें, फिर आपके राज्य के लिए दिख रहे तरीके से पेमेंट करें।" },
          { title: "रसीद रखें", text: "फाइल का नाम चालान नंबर रखें।" },
          { title: "स्थिति दोबारा देखें", text: "चालान के Disposed दिखने तक देखते रहें। पैसे कट गए पर चालान बकाया दिखे, तो दोबारा भरने से पहले पोर्टल पर Check Pending Transaction देखें।" },
        ],
      },
      {
        h2: "गलत चालान के खिलाफ कौन सा सबूत काम आता है",
        table: {
          head: ["गलती क्या है", "क्या लगाएं"],
          rows: [
            ["कैमरे ने प्लेट गलत पढ़ी", "चालान की फोटो, RC, और अपनी गाड़ी की साफ फोटो जिसमें प्लेट, मॉडल और रंग दिखे"],
            ["कोई और आपका नंबर लगाकर चल रहा है", "चालान की फोटो, RC और पुलिस शिकायत की कॉपी"],
            ["गाड़ी पहले ही बिक चुकी थी", "तारीख वाला डिलीवरी नोट, फॉर्म 29 की रसीद और खरीदार का पहचान पत्र"],
            ["गाड़ी उस समय कहीं और थी", "उस समय का GPS रूट, FASTag टोल रिकॉर्ड, डीज़ल बिल या ई-वे बिल"],
            ["चालान पहले ही भर चुके हैं", "रसीद और ट्रांज़ैक्शन ID"],
            ["एक अपराध के दो चालान", "दोनों चालान नंबर, जिनमें समय, जगह और अपराध एक ही हो"],
          ],
        },
      },
      {
        h2: "ई-चालान को ऑनलाइन चुनौती कैसे दें",
        steps: [
          { title: "अपने राज्य का शिकायत पेज खोलें", text: "echallan.parivahan.gov.in पर शिकायत (Complaint या Grievance) पेज खोलें। ज़्यादातर राज्यों के लिए यह अब NextGen eChallan पोर्टल, echallan.parivahan.nic.in पर भेजता है। दिल्ली ट्रैफिक पुलिस के चालान की शिकायत उसके अपने पोर्टल पर होती है।" },
          { title: "चालान खोजें", text: "चालान नंबर और गाड़ी या लाइसेंस नंबर डालें, फिर OTP से पुष्टि करें।" },
          { title: "समस्या चुनें", text: "केंद्रीय फॉर्म में गलत गाड़ी नंबर, डुप्लीकेट नंबर प्लेट, गलत सबूत और भरने के बाद भी बकाया दिखना जैसे कारण दिए हैं।" },
          { title: "दो-तीन वाक्य में बात लिखें", text: "उदाहरण: \"चालान में मेरा ट्रक 2 दिसंबर 2026 को 14:10 बजे जयपुर में दिखाया है। उस समय ट्रक अहमदाबाद में था। GPS रूट रिपोर्ट और FASTag रिकॉर्ड साथ में है।\" केंद्रीय फॉर्म में 500 अक्षर तक लिख सकते हैं।" },
          { title: "सबूत लगाकर जमा करें", text: "केंद्रीय फॉर्म JPG और PNG फोटो लेता है, इसलिए PDF के साथ स्क्रीनशॉट भी तैयार रखें। टिकट नंबर और जमा करने की तारीख संभालकर रखें।" },
          { title: "स्थिति देखते रहें", text: "टिकट नंबर से स्थिति देखें। खारिज हो जाए तो आदेश की तारीख देखें: अगले 30 दिन आदेश मिलने या पोर्टल पर डाले जाने से गिने जाते हैं।" },
        ],
      },
      {
        h2: "चालान वर्चुअल कोर्ट में चला गया हो तो",
        steps: [
          { title: "vcourts.gov.in खोलें", text: "जिस राज्य ने चालान किया है, उसका ट्रैफिक विभाग चुनें।" },
          { title: "केस खोजें", text: "चालान नंबर या गाड़ी नंबर से खोजकर केस खोलें।" },
          { title: "भरें या चुनौती दें", text: "दिखाया गया जुर्माना भरें, या चुनौती देने का विकल्प चुनें। चुनौती वाला केस नियमित कोर्ट में जाता है और वहां की तारीख पर काम करना होता है।" },
        ],
      },
      {
        h2: "आम दिक्कतें और उनका हल",
        unordered: true,
        steps: [
          { title: "OTP नहीं आ रहा", text: "Vahan पर अक्सर पुराना नंबर होता है, जैसे पुराने मैनेजर का। Vahan Citizen Services से या RTO में नंबर बदलवाकर फिर कोशिश करें।" },
          { title: "SMS आया, पर \"No records found\" दिखता है", text: "चालान नंबर से खोजें, फिर राज्य की ट्रैफिक पुलिस की वेबसाइट देखें, क्योंकि कुछ राज्यों और शहरों के अपने पोर्टल हैं। कहीं न दिखे तो SMS वाले लिंक से पैसे न भरें।" },
          { title: "भर दिया, फिर भी बकाया दिखता है", text: "Check Pending Transaction देखें। ठीक न हो तो रसीद और ट्रांज़ैक्शन ID के साथ शिकायत करें।" },
          { title: "गाड़ी पर \"Not to be Transacted\" लगा है", text: "सारे बकाया चालान भरें, हर एक के Disposed दिखने तक रुकें, फिर दोबारा कोशिश करें। निशान न हटे तो रसीदें लेकर RTO जाएं।" },
          { title: "45 दिन निकल गए", text: "नियम के अनुसार चालान अब स्वीकार माना जाएगा। अगले 30 दिन में भर दें। चालान वर्चुअल कोर्ट में चला गया हो तो वहीं निपटाएं।" },
          { title: "बिक चुकी गाड़ी का चालान आया", text: "बिक्री के कागज़ों के साथ चुनौती दें। खरीदार उसी राज्य का हो तो बेचने वाले को 14 दिन में, और दूसरे राज्य का हो तो 45 दिन में बिक्री की सूचना देनी होती है। फॉर्म 29 की रसीद संभालकर रखें।" },
          { title: "पोर्टल ही नहीं चल रहा", text: "eChallan हेल्प डेस्क: helpdesk-echallan@gov.in या 0120-4925505, सुबह 6 से रात 10 बजे तक। वे पोर्टल की दिक्कत ठीक करते हैं, चालान रद्द नहीं करते।" },
        ],
      },
      {
        h2: "गाड़ी मालिकों के लिए हफ्ते का नियम",
        unordered: true,
        steps: [
          { title: "हर सोमवार", text: "हर गाड़ी नंबर जांचें और नए चालान की फोटो देखें। तय करें कि भरना है या चुनौती देनी है।" },
          { title: "7 दिन के अंदर", text: "जो सही हैं उन्हें भर दें। बाकी के सबूत इकट्ठा करें।" },
          { title: "15 दिन के अंदर", text: "सारी शिकायतें जमा कर दें। 44वें दिन का इंतज़ार न करें।" },
          { title: "हर महीने", text: "ओवरस्पीड और ओवरलोड के चालान ड्राइवर को दिखाएं। देखें कि किस ड्राइवर के साल में पांच अपराध होने वाले हैं।" },
          { title: "फिटनेस, परमिट या बिक्री से दो हफ्ते पहले", text: "एक बार फिर जांच लें, ताकि स्थिति अपडेट होने का समय मिले।" },
        ],
      },
      {
        h2: "GPS का रिकॉर्ड कहां काम आता है",
        paras: [
          "कई गलत चालान एक ही सवाल पर टिकते हैं: उस मिनट गाड़ी कहां थी? NViQ के AIS 140 VLTD के साथ ऐप में रूट हिस्ट्री रहती है। उस दिन का रूट खोलकर अपनी शिकायत के साथ लगा सकते हैं। चालान दिखते ही रिपोर्ट सेव कर लें। सबूत को कितना माना जाए, यह अधिकारी तय करता है।",
          "ऐप ओवरस्पीड का अलर्ट भी देता है, जिससे अगला चालान कटने से पहले ड्राइवर से बात हो सके। बकाया चालान में मदद चाहिए तो गाड़ी नंबर भेजें। हम सारे चालान बताते हैं, ऑनलाइन वाले भरने में मदद करते हैं और बताते हैं कि कौन से कोर्ट में गए हैं। सही चालान को हम रद्द या कम नहीं करा सकते।",
        ],
      },
    ],
    faqs: [
      { q: "2026 में ई-चालान भरने के लिए कितने दिन मिलते हैं?", a: "नियम 167 में जारी होने की तारीख से 45 दिन, भरने या चुनौती देने के लिए। कुछ न करने पर चालान स्वीकार माना जाता है और भरने के लिए 30 दिन और मिलते हैं।" },
      { q: "ट्रक का ई-चालान न भरें तो क्या होगा?", a: "गाड़ी पर \"Not to be Transacted\" लग सकता है और चालान भरने तक रजिस्ट्रेशन के आवेदन रुक जाते हैं। सुप्रीम कोर्ट ने राज्यों से फिटनेस, PUC और ट्रांसफर रोकने और जांच में मिली ऐसी गाड़ी ज़ब्त करने को भी कहा है।" },
      { q: "गलत ई-चालान को ऑनलाइन चुनौती कैसे दें?", a: "echallan.parivahan.gov.in पर शिकायत पेज खोलें। ज़्यादातर राज्यों में यह NextGen eChallan पोर्टल पर ले जाता है। चालान और गाड़ी नंबर डालें, OTP से पुष्टि करें, समस्या चुनें, सबूत लगाएं और टिकट नंबर रखें। यह काम जारी होने के 45 दिन के अंदर करें।" },
      { q: "क्या बकाया चालान के साथ फिटनेस सर्टिफिकेट मिलेगा?", a: "इस भरोसे न रहें। सुप्रीम कोर्ट के 28 सितंबर 2026 के आदेश में राज्यों से कहा गया है कि जुर्माना साफ होने तक फिटनेस न दें। टेस्ट से करीब दो हफ्ते पहले चालान साफ कर लें।" },
      { q: "ई-चालान कौन भरेगा, मालिक या ड्राइवर?", a: "चालान RC वाले मालिक के नाम पर जारी होता है, इसलिए भरना या चुनौती देना मालिक का काम है। ड्राइवर से पैसे लेने की बात आप दोनों के बीच की है।" },
      { q: "क्या साल में 5 चालान से लाइसेंस रद्द हो जाता है?", a: "अपने आप नहीं। जनवरी 2026 से एक साल में पांच या ज़्यादा अपराध लाइसेंस के अयोग्य होने का आधार हैं। लाइसेंस अधिकारी को पहले ड्राइवर की बात सुननी होती है।" },
      { q: "चालान के खिलाफ कोर्ट जाने पर पैसे जमा करने होंगे?", a: "नियम 167 में हां: ऑनलाइन चुनौती खारिज होने के बाद कोर्ट जाने पर चालान की 50% रकम। पोर्टल पर चुनौती देने के लिए नियम में कोई जमा रकम नहीं है। इस शर्त को दिल्ली हाई कोर्ट में चुनौती दी गई है।" },
      { q: "मेरी शिकायत पर कोई फैसला न हो तो?", a: "45 दिन पूरे होने के बाद अगले 30 दिन में फैसला न हो, तो नियम के अनुसार चालान का असर खत्म हो जाता है। टिकट नंबर और जमा करने की तारीख सबूत के तौर पर रखें।" },
      { q: "सारी गाड़ियों के चालान एक साथ कैसे देखें?", a: "आम पोर्टल पर एक बार में एक गाड़ी दिखती है। सारे गाड़ी नंबर और हर चालान की 45 दिन वाली तारीख एक शीट में रखें और हर हफ्ते जांचें।" },
    ],
    leadTopic: "बकाया ई-चालान",
    related: ["aitp-permit", "vltd-for-permit", "which-vehicles-need-vltd", "vltd-not-showing-in-vahan"],
    reviewed: REVIEWED,
    sources: SOURCES,
    topic: {
      about: ["e-Challan", "Central Motor Vehicles Rules, Rule 167", "Commercial vehicles"],
      link: { href: "/hi/services/challan-help", label: "बकाया चालान में मदद लें" },
      ctaTitle: "चालान की वजह से फिटनेस या ट्रांसफर रुका है?",
      ctaSub: "WhatsApp पर गाड़ी नंबर भेजें। हम हर बकाया चालान और अगला कदम बताएंगे।",
    },
  },
];
