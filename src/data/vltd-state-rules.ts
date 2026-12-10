// What north-belt states outside src/data/vltd-matrix.ts (Uttarakhand, Chandigarh) add to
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
