// What each north-belt state adds to the national VLTD rule, with a source for every
// line. Shown on /vltd/[state] and /hi/vltd/[state], so each state page says something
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
    "Under CMVR Rule 125H, public service vehicles (buses, school vehicles, taxis and cabs) and national-permit goods vehicles need an AIS 140 VLTD with emergency buttons.",
    "The device must be an ARAI / ICAT approved model, tagged to the vehicle on Vahan and activated by the state backend before fitness, permit or registration work.",
  ],
  hi: [
    "CMVR नियम 125H के तहत पब्लिक सर्विस व्हीकल (बस, स्कूल वाहन, टैक्सी, कैब) और नेशनल परमिट गुड्स व्हीकल में इमरजेंसी बटन वाला AIS 140 VLTD ज़रूरी है।",
    "डिवाइस ARAI / ICAT अप्रूव्ड मॉडल होना चाहिए, Vahan पर गाड़ी से टैग हो और फिटनेस, परमिट या रजिस्ट्रेशन से पहले राज्य बैकएंड से एक्टिवेट हो।",
  ],
  sources: [CMVR, MORTH],
};

const RULES: Record<string, StateRules> = {
  rajasthan: {
    lead: {
      en: "Rajasthan runs its own VLT & EAS backend, and the mines department ties mineral transport to a working VLTD.",
      hi: "राजस्थान का अपना VLT & EAS बैकएंड है, और खनिज ढुलाई के लिए चालू VLTD ज़रूरी है।",
    },
    points: [
      {
        en: "The state's official VLTD portal is vlts.rajasthan.gov.in. A device maker must be enlisted there (company UID, a valid type approval certificate and a one-time backend test) before its devices can be activated for Rajasthan vehicles. Ask your fitter which enlisted maker they use.",
        hi: "राज्य का आधिकारिक VLTD पोर्टल vlts.rajasthan.gov.in है। किसी कंपनी के डिवाइस राजस्थान की गाड़ियों पर तभी एक्टिवेट होते हैं जब वह कंपनी वहां एनलिस्टेड हो (कंपनी UID, वैध टाइप अप्रूवल सर्टिफिकेट और एक बार बैकएंड टेस्ट)। फिट करने वाले से पूछें कि वे किस एनलिस्टेड कंपनी का डिवाइस लगा रहे हैं।",
      },
      {
        en: "The portal cites CMVR Rule 125H and the Motor Vehicles (VLTD and Emergency Button) Order, 2018 as the basis for the requirement.",
        hi: "पोर्टल इस नियम का आधार CMVR नियम 125H और मोटर व्हीकल (VLTD और इमरजेंसी बटन) ऑर्डर, 2018 बताता है।",
      },
      {
        en: "Mining: the Rajasthan mineral rules amendment notified on 3 January 2025 says vehicles without a vehicle location tracking device may not transport minerals, and no rawanna (transit pass) is issued for them.",
        hi: "खनन: 3 जनवरी 2025 को अधिसूचित राजस्थान खनिज नियमों के संशोधन के अनुसार बिना व्हीकल लोकेशन ट्रैकिंग डिवाइस वाली गाड़ी खनिज नहीं ढो सकती और उसके लिए रवन्ना (ट्रांजिट पास) जारी नहीं होता।",
      },
      {
        en: "In July 2026 transporters across Rajasthan went on strike over the VLTD requirement, saying approved devices were hard to get in the market (reported by ETV Bharat, 13 July 2026). Book fitment early if your fitness or permit is due.",
        hi: "जुलाई 2026 में राजस्थान के ट्रांसपोर्टरों ने VLTD नियम के खिलाफ हड़ताल की, उनका कहना था कि बाज़ार में अप्रूव्ड डिवाइस मिलना मुश्किल है (ETV भारत, 13 जुलाई 2026)। फिटनेस या परमिट पास हो तो फिटमेंट पहले बुक करें।",
      },
    ],
    sources: [
      { name: "Rajasthan VLT & EAS portal (Transport Department)", url: "https://vlts.rajasthan.gov.in/" },
      { name: "Rajasthan Gazette: mineral rules amendment, 3 January 2025", url: "https://mines.rajasthan.gov.in/dmgcms/link_to_external_file/%20RMMCR%202025%20dated%2003-01-2025.pdf" },
      { name: "ETV Bharat: Rajasthan transporters begin indefinite strike against VLTD (13 July 2026)", url: "https://www.etvbharat.com/en/state/rajasthan-transporters-begin-indefinite-strike-against-vehicle-tracking-devices-permit-issues-enn26071304137" },
    ],
  },
  delhi: {
    lead: {
      en: "Delhi accepts AIS 140 devices by Transport Department circular, and is moving public-vehicle tracking to a new backend.",
      hi: "दिल्ली परिवहन विभाग सर्कुलर से AIS 140 डिवाइस मान्य करता है, और पब्लिक वाहनों की ट्रैकिंग नए बैकएंड पर जा रही है।",
    },
    points: [
      {
        en: "Delhi Transport Department circulars, citing MoRTH's 2018 notification, ask transport offices to accept tracking devices with emergency buttons that meet AIS 140; the maker uploads each device's details.",
        hi: "दिल्ली परिवहन विभाग के सर्कुलर MoRTH की 2018 की अधिसूचना के आधार पर इमरजेंसी बटन वाले AIS 140 डिवाइस मान्य करने को कहते हैं; हर डिवाइस का ब्योरा कंपनी अपलोड करती है।",
      },
      {
        en: "Reports say the Delhi government signed an MoU with NIC to move public-vehicle tracking from the DIMTS-run system to a new NIC backend, free of charge for vehicle owners.",
        hi: "रिपोर्ट के अनुसार दिल्ली सरकार ने NIC के साथ MoU किया है ताकि पब्लिक वाहनों की ट्रैकिंग DIMTS सिस्टम से नए NIC बैकएंड पर जाए, वाहन मालिकों के लिए मुफ्त।",
      },
      {
        en: "Without a valid fitness certificate a transport vehicle is not validly registered in Delhi, and plying it is fined (reported by ThePrint).",
        hi: "दिल्ली में वैध फिटनेस सर्टिफिकेट के बिना ट्रांसपोर्ट वाहन का रजिस्ट्रेशन वैध नहीं माना जाता और चलाने पर जुर्माना है (ThePrint)।",
      },
    ],
    sources: [
      { name: "Delhi Transport Department circular on vehicle tracking devices", url: "https://transport.delhi.gov.in/sites/default/files/Transport/circulars-orders/arya_63623_1.pdf" },
      { name: "ThePrint: Delhi govt signs MoU to upgrade public vehicle tracking system", url: "https://theprint.in/india/delhi-govt-signs-mou-to-upgrade-public-vehicle-tracking-system/2282244" },
      { name: "ThePrint: fine for transport vehicles without fitness certificate", url: "https://theprint.in/india/delhi-fine-up-to-rs-10k-jail-for-those-found-plying-transport-vehicles-sans-fitness-certificate/938350" },
    ],
  },
  "uttar-pradesh": {
    lead: {
      en: "UP is linking public transport trackers to a state command centre in Lucknow.",
      hi: "UP पब्लिक ट्रांसपोर्ट के ट्रैकर लखनऊ के राज्य कमांड सेंटर से जोड़ रहा है।",
    },
    points: [
      {
        en: "UP Transport Department plans VLTDs in about 4 lakh vehicles, including buses, radio taxis and cabs, linked to a command and control centre at UPSRTC headquarters, Tedhi Kothi, Lucknow (reported by Knocksense).",
        hi: "UP परिवहन विभाग की योजना बस, रेडियो टैक्सी और कैब समेत लगभग 4 लाख वाहनों में VLTD लगाने और उन्हें UPSRTC मुख्यालय, टेढ़ी कोठी, लखनऊ के कमांड सेंटर से जोड़ने की है (Knocksense)।",
      },
    ],
    sources: [
      { name: "Knocksense: UP Transport Dept to install vehicle location tracking devices", url: "https://knocksense.com/lucknow/up-transport-dept-to-install-vehicle-location-tracking-device-to-augment-safe-travel-for-all" },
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
  haryana: {
    lead: {
      en: "Haryana follows the national VLTD rule; mineral transport also runs on e-Ravana passes.",
      hi: "हरियाणा राष्ट्रीय VLTD नियम मानता है; खनिज ढुलाई ई-रवाना पास पर चलती है।",
    },
    points: [
      {
        en: "Mineral transport in Haryana needs a valid e-Ravana pass, and police register cases for invalid passes (reported by The Tribune). Mining vehicles should keep the tracker live along with the pass.",
        hi: "हरियाणा में खनिज ढुलाई के लिए वैध ई-रवाना पास चाहिए, और अमान्य पास पर पुलिस केस दर्ज करती है (द ट्रिब्यून)। खनन वाहन पास के साथ ट्रैकर भी चालू रखें।",
      },
    ],
    sources: [{ name: "The Tribune: invalid e-Ravana passes, cases registered", url: "https://www.tribuneindia.com/news/haryana/invalid-e-ravana-passes-five-cases-registered-in-10-days-for-illegally-ferrying-mining-material-572662" }],
  },
};

export function getStateRules(stateSlug: string): StateRules | undefined {
  return RULES[stateSlug];
}
