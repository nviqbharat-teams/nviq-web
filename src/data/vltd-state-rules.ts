// What states outside src/data/vltd-matrix.ts (Uttarakhand, Chandigarh, Odisha, Assam, Tripura) add to
// the national VLTD rule, with a source for every line. The nine matrix states (RJ, UP, DL,
// HR, BR, MP, MH, PB, GJ) get their facts from vltd-matrix.ts instead. Shown on /vltd/[state] and /hi/vltd/[state], so each state page says something
// no other state page says (the location pages were 93% identical text).
//
// Rules for editing:
// - Only what an official page, gazette or a named news report says. Say "reported"
//   for news. No deadlines, fines or prices unless the source states them.
// - States with nothing state-specific found get the national rule only (see
//   NATIONAL below); do not pad them with guesses.
// Researched 2026-12-02.

export type StateRuleSource = { name: string; url: string };

export type StateRules = {
  /** Last change to this entry (YYYY-MM-DD); the state page's sitemap lastmod. */
  updated?: string;
  /** One-line summary under the section title. */
  lead: { en: string; hi: string };
  points: { en: string; hi: string }[];
  sources: StateRuleSource[];
};

const MORTH: StateRuleSource = { name: "MoRTH: approved VLTD manufacturers (ARAI and ICAT lists)", url: "https://morth.gov.in/en/node/235" };
const CMVR: StateRuleSource = { name: "Central Motor Vehicles Rules, 1989 (Rule 125H)", url: "https://cgtransport.gov.in/Notification/CMVR_1989.pdf" };

/** The national rule, true in every state. Shown after the state's own points. */
export const NATIONAL = {
  en: [
    "Under CMVR Rule 125H, public service vehicles (buses, school vehicles, taxis and cabs) and national-permit goods vehicles need an AIS 140 VLTD with an emergency button.",
    "The device must be an ARAI / ICAT approved model, tagged to the vehicle on Vahan and activated by the state backend before fitness, permit or registration work.",
  ],
  hi: [
    "CMVR नियम 125H के तहत पब्लिक सर्विस व्हीकल (बस, स्कूल वाहन, टैक्सी, कैब) और नेशनल परमिट गुड्स व्हीकल में इमरजेंसी बटन वाला AIS 140 VLTD ज़रूरी है।",
    "डिवाइस ARAI / ICAT अप्रूव्ड मॉडल होना चाहिए, Vahan पर गाड़ी से टैग हो और फिटनेस, परमिट या रजिस्ट्रेशन से पहले राज्य बैकएंड से एक्टिवेट हो।",
  ],
  sources: [CMVR, MORTH],
};

const RULES: Record<string, StateRules> = {
  // Researched 2026-12-17. Assam is moving: recheck after the bandh called for 22-23
  // December 2026 and after the 45-day relief ends (about 10 January 2027).
  assam: {
    updated: "2026-12-17",
    lead: {
      en: "Assam is checking VLTDs on commercial vehicles. On 26 November 2026 the state gave owners 45 days without penalty to get a fitted device showing on Vahan.",
      hi: "असम में कमर्शियल गाड़ियों के VLTD की जांच चल रही है। 26 नवंबर 2026 को राज्य ने लगे हुए डिवाइस को Vahan पर अपडेट कराने के लिए बिना जुर्माने के 45 दिन दिए।",
    },
    points: [
      {
        en: "The 45 days are for vehicles that already have a VLTD whose details do not show on Vahan. Counted from the announcement, they end around 10 January 2027. The reports give no exact end date, so ask your District Transport Office (DTO).",
        hi: "यह 45 दिन उन गाड़ियों के लिए हैं जिनमें VLTD लगा है पर Vahan पर नहीं दिखता। घोषणा से गिनें तो समय लगभग 10 जनवरी 2027 तक है। खबरों में पक्की आखिरी तारीख नहीं है, इसलिए अपने DTO से पूछें।",
      },
      {
        en: "Price is disputed. The transport association AAMTA says owners are charged more than ₹13,000 for a device it values at around ₹4,000. That is the association's claim, not an official rate, and we found no price list from the state.",
        hi: "कीमत पर विवाद है। ट्रांसपोर्ट संगठन AAMTA का कहना है कि करीब ₹4,000 के डिवाइस के ₹13,000 से ज़्यादा लिए जा रहे हैं। यह संगठन का दावा है, सरकारी रेट नहीं। हमें राज्य की कोई रेट लिस्ट नहीं मिली।",
      },
      {
        en: "AAMTA also says fitment in Assam depends on a single agency and wants more makers allowed. Before you pay any dealer, ask for written confirmation that the device will be activated for an Assam vehicle on Vahan.",
        hi: "AAMTA के मुताबिक असम में VLTD लगवाना एक ही एजेंसी पर निर्भर है, और वह ज़्यादा कंपनियों को मंज़ूरी देने की मांग कर रहा है। किसी भी डीलर को पैसे देने से पहले लिखित में पूछें कि डिवाइस असम की गाड़ी के लिए Vahan पर एक्टिवेट होगा या नहीं।",
      },
      {
        en: "AAMTA has called a 48-hour transport strike for 22 and 23 December 2026 over these issues. Plan a DTO visit around it.",
        hi: "इन्हीं मुद्दों पर AAMTA ने 22 और 23 दिसंबर 2026 को 48 घंटे की हड़ताल बुलाई है। DTO जाने का दिन उसी हिसाब से चुनें।",
      },
    ],
    sources: [
      { name: "Pratidin Time, 27 November 2026: 45 days to update SLD and VLTD details without penalty", url: "https://www.pratidintime.com/latest-assam-news-breaking-news-assam/assam-govt-gives-transporters-45-days-to-update-sld-vltd-details-without-penalty-12844754" },
      { name: "The Assam Tribune, 14 December 2026: AAMTA on VLTD costs and the strike call", url: "https://assamtribune.com/assam/transport-body-threatens-fresh-assam-bandh-from-dec-22-over-vltd-costs-sld-glitches-1623920" },
    ],
  },
  tripura: {
    updated: "2026-12-17",
    lead: {
      en: "Tripura has applied the VLTD rule since 20 March 2025 to public service vehicles and national-permit goods vehicles registered from 1 January 2019.",
      hi: "त्रिपुरा में 20 मार्च 2025 से VLTD नियम 1 जनवरी 2019 या उसके बाद रजिस्टर हुए पब्लिक सर्विस और नेशनल परमिट वाहनों पर लागू है।",
    },
    points: [
      {
        en: "The device must come from a maker empanelled with Tripura's Transport Department. Ask for proof of that before you buy.",
        hi: "डिवाइस उसी कंपनी का होना चाहिए जो त्रिपुरा परिवहन विभाग में एम्पैनल्ड है। खरीदने से पहले इसका सबूत मांगें।",
      },
      {
        en: "Older passenger vehicles are to be covered in a second phase. The notification gives no date for it.",
        hi: "पुराने यात्री वाहन दूसरे चरण में आएंगे। अधिसूचना में इसकी तारीख नहीं दी गई है।",
      },
      {
        en: "Registering authorities are told to check the device at registration and at permit renewal, fitness and tax work.",
        hi: "रजिस्ट्रेशन, परमिट नवीनीकरण, फिटनेस और टैक्स के काम के समय डिवाइस जांचने का निर्देश है।",
      },
      {
        en: "Tampering with the device can lead to a fine, the vehicle being impounded, and the permit being suspended or cancelled.",
        hi: "डिवाइस से छेड़छाड़ पर जुर्माना लग सकता है, गाड़ी ज़ब्त हो सकती है और परमिट निलंबित या रद्द हो सकता है।",
      },
    ],
    sources: [{ name: "Tripura Transport: notification on Rule 125H, 20 February 2025", url: "https://transport.tripura.gov.in/pdf/CMVR125H.pdf" }],
  },
  odisha: {
    updated: "2026-12-17",
    lead: {
      en: "Odisha has its own VLTD portal. Owners can check makers, fitment centres and the device's MRP there, and download the fitment certificate at the end.",
      hi: "ओडिशा का अपना VLTD पोर्टल है। मालिक वहां कंपनी, फिटमेंट सेंटर और डिवाइस की MRP देख सकते हैं, और आखिर में फिटमेंट सर्टिफिकेट डाउनलोड कर सकते हैं।",
    },
    points: [
      {
        en: "Before fitting: open vltd.odishatransport.gov.in and check that the maker, the fitment centre (RFC) and the device model are listed, and note the MRP shown for the model.",
        hi: "लगवाने से पहले: vltd.odishatransport.gov.in खोलकर देखें कि कंपनी, फिटमेंट सेंटर (RFC) और डिवाइस का मॉडल सूची में है, और मॉडल की MRP लिख लें।",
      },
      {
        en: "At fitting: the centre in your district fits the device, gives you an invoice, and uploads the signed Vahan certificate to Vahan and the state portal.",
        hi: "लगवाते समय: आपके ज़िले का सेंटर डिवाइस लगाकर बिल देता है और साइन किया हुआ Vahan सर्टिफिकेट Vahan और राज्य के पोर्टल पर अपलोड करता है।",
      },
      {
        en: "After fitting: take the vehicle to the RTO you chose. A motor vehicle inspector (MVI) checks the device and approves it on both systems. If the inspector rejects it, the fitment centre has to fix the fault and you go back for approval.",
        hi: "लगने के बाद: गाड़ी को चुने हुए RTO ले जाएं। मोटर वाहन इंस्पेक्टर (MVI) डिवाइस जांचकर दोनों सिस्टम पर मंज़ूरी देता है। मंज़ूरी न मिले तो सेंटर कमी ठीक करेगा और आपको दोबारा RTO जाना होगा।",
      },
      {
        en: "Last step: after approval, the owner may download the VLTD fitment certificate from the state portal.",
        hi: "आखिरी कदम: मंज़ूरी के बाद मालिक राज्य के पोर्टल से VLTD फिटमेंट सर्टिफिकेट डाउनलोड कर सकता है।",
      },
    ],
    sources: [
      { name: "Odisha Transport: steps for vehicle owners (Annexure I)", url: "https://odishatransport.gov.in/Application/uploadDocuments/Notification/Rules_1703258242.pdf" },
      { name: "Odisha VLTD portal", url: "https://vltd.odishatransport.gov.in/" },
    ],
  },
  uttarakhand: {
    lead: {
      en: "Uttarakhand has its own VLT portal, where device makers apply for enlistment.",
      hi: "उत्तराखंड का अपना VLT पोर्टल है, जहां डिवाइस कंपनियां एनलिस्टमेंट के लिए आवेदन करती हैं।",
    },
    points: [
      {
        en: "Device makers enlist on vlt.uk.gov.in before their devices can be used for Uttarakhand vehicles, and the Transport Department publishes a VLTD standard operating procedure and notification.",
        hi: "उत्तराखंड की गाड़ियों पर डिवाइस लगाने से पहले कंपनियां vlt.uk.gov.in पर एनलिस्ट होती हैं, और परिवहन विभाग ने VLTD की SOP और अधिसूचना जारी की है।",
      },
    ],
    sources: [
      { name: "Uttarakhand VLT portal: how to apply for enlistment", url: "https://vlt.uk.gov.in/HowToApply.aspx" },
      { name: "Uttarakhand Transport: VLTD SOP", url: "https://transport.uk.gov.in/files/VLTD/sop.pdf" },
    ],
  },
  chandigarh: {
    lead: {
      en: "Chandigarh tracks public service vehicles from a command centre at the State Transport Authority.",
      hi: "चंडीगढ़ स्टेट ट्रांसपोर्ट अथॉरिटी के कमांड सेंटर से पब्लिक सर्विस वाहनों को ट्रैक करता है।",
    },
    points: [
      {
        en: "A Command & Control Centre for the VLT and emergency alert project operates at the State Transport Authority office, Chandigarh, for live tracking of public service vehicles (reported by face2news).",
        hi: "VLT और इमरजेंसी अलर्ट प्रोजेक्ट का कमांड एंड कंट्रोल सेंटर स्टेट ट्रांसपोर्ट अथॉरिटी, चंडीगढ़ में पब्लिक सर्विस वाहनों की लाइव ट्रैकिंग के लिए चल रहा है (face2news)।",
      },
    ],
    sources: [{ name: "face2news: Chandigarh VLT command and control centre", url: "https://face2news.com/?p=10441" }],
  },
};

export function getStateRules(stateSlug: string): StateRules | undefined {
  return RULES[stateSlug];
}
