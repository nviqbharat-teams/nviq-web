// Small paperwork services that used to be WhatsApp-only links on the home page:
// road tax / tax clearance, challans and insurance renewal. Each has an English page
// (/services/<slug>) and a Hindi twin (/hi/services/<slug>) with a 2-field lead form.
//
// Keep it factual and state-neutral: no fee figures (government dues differ by state
// and are quoted per vehicle), no promise to cancel or reduce challans, and NViQ never
// issues insurance itself (the policy comes from the insurer).
export type VehicleHelpLang = {
  short: string; // link text
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  intro: string;
  points: string[];
  whatTitle: string;
  what: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  docsTitle: string;
  docs: { title: string; text: string }[];
  note?: string;
  faqs: { q: string; a: string }[];
  formHeading: string;
  formSub: string;
  waIntro: string;
  finalTitle: string;
  finalSub: string;
};

export type VehicleHelp = {
  slug: string;
  updated: string; // last real content change (sitemap lastmod)
  related: { href: string; hrefHi?: string; en: string; hi: string }[];
  en: VehicleHelpLang;
  hi: VehicleHelpLang;
};

export const VEHICLE_HELP: VehicleHelp[] = [
  {
    slug: "road-tax-clearance",
    updated: "2026-12-10",
    related: [
      { href: "/rto-services/fitness-certificate", en: "Fitness certificate", hi: "फिटनेस सर्टिफिकेट" },
      { href: "/rto-services/noc-other-state", en: "NOC for other state", hi: "दूसरे राज्य के लिए NOC" },
      { href: "/rto-services/rc-transfer", en: "RC transfer", hi: "RC ट्रांसफर" },
    ],
    en: {
      short: "Road tax & tax clearance",
      title: "Road Tax Payment & Tax Clearance for Commercial Vehicles",
      description:
        "Pending road tax holding up fitness, permit, NOC or RC transfer? Send your vehicle number: we check the dues on Vahan, help you pay online and send the receipt on WhatsApp.",
      eyebrow: "Road tax · tax clearance",
      h1: "Road tax paid and tax clearance done, without the RTO queue",
      intro:
        "Vahan will not move fitness, permit renewal, NOC or RC transfer while road tax is pending. Send your vehicle number and we check what is due, help you pay it online and get the receipt to you.",
      points: ["Dues checked on Vahan", "Paid online, receipt on WhatsApp", "Our charge told before you pay"],
      whatTitle: "What we help with",
      what: [
        { title: "Check pending tax", text: "We look up the vehicle on Vahan and tell you exactly what is due and for which period." },
        { title: "Pay road tax online", text: "Quarterly, half-yearly or yearly tax for goods and passenger vehicles, as your state charges it." },
        { title: "Tax clearance / no-dues", text: "The clearance asked for at NOC, RC transfer, fitness and permit work." },
        { title: "Other-state tax", text: "Tax for a vehicle entering or moving to another state, where that state asks for it." },
      ],
      stepsTitle: "How it works",
      steps: [
        { title: "Send your vehicle number", text: "Fill in the form or message us on WhatsApp." },
        { title: "We check the dues", text: "You get the tax amount from Vahan and our service charge, before anything is paid." },
        { title: "Pay and get the receipt", text: "The tax is paid online to the state; the receipt and clearance come to you on WhatsApp." },
      ],
      docsTitle: "Keep these handy",
      docs: [
        { title: "RC", text: "Registration certificate of the vehicle." },
        { title: "Valid insurance", text: "Some tax and clearance steps check it." },
        { title: "Last tax receipt", text: "If you have it; it helps match the period due." },
        { title: "Permit", text: "For permit vehicles, as the tax can depend on the permit." },
      ],
      faqs: [
        {
          q: "Why is my fitness or permit stuck because of tax?",
          a: "Vahan checks that the vehicle's road tax is paid before it processes fitness, permit, NOC or transfer work. Once the pending tax is paid, the application can move.",
        },
        {
          q: "How much is the road tax for my vehicle?",
          a: "It depends on the state, the vehicle type, its weight or seats and the permit. Send your vehicle number and we tell you the exact amount shown on Vahan.",
        },
        {
          q: "Do I pay the tax to you?",
          a: "The tax is paid to the state transport department online. Our service charge is separate and we tell you what it is before you pay anything.",
        },
      ],
      formHeading: "Check my pending road tax",
      formSub: "Two fields. We reply on WhatsApp with what is due.",
      waIntro: "Hi NViQ, I need help with road tax / tax clearance for my vehicle.",
      finalTitle: "Tax blocking your RTO work?",
      finalSub: "Send the vehicle number on WhatsApp and we check the dues today.",
    },
    hi: {
      short: "रोड टैक्स और टैक्स क्लीयरेंस",
      title: "कमर्शियल गाड़ियों का रोड टैक्स और टैक्स क्लीयरेंस",
      description:
        "बकाया रोड टैक्स की वजह से फिटनेस, परमिट, NOC या RC ट्रांसफर रुका है? गाड़ी नंबर भेजें: हम Vahan पर बकाया देखते हैं, ऑनलाइन भरने में मदद करते हैं और रसीद WhatsApp पर भेजते हैं।",
      eyebrow: "रोड टैक्स · टैक्स क्लीयरेंस",
      h1: "रोड टैक्स और टैक्स क्लीयरेंस, बिना RTO की लाइन के",
      intro:
        "रोड टैक्स बकाया हो तो Vahan फिटनेस, परमिट रिन्यूअल, NOC या RC ट्रांसफर आगे नहीं बढ़ाता। गाड़ी नंबर भेजें, हम बताएंगे कितना बाकी है, ऑनलाइन भरने में मदद करेंगे और रसीद आप तक पहुंचाएंगे।",
      points: ["Vahan पर बकाया चेक", "ऑनलाइन भुगतान, रसीद WhatsApp पर", "हमारा चार्ज पहले ही बताते हैं"],
      whatTitle: "हम किसमें मदद करते हैं",
      what: [
        { title: "बकाया टैक्स चेक", text: "Vahan पर गाड़ी देखकर बताते हैं कि कितना और किस अवधि का टैक्स बाकी है।" },
        { title: "ऑनलाइन रोड टैक्स", text: "माल और सवारी गाड़ियों का तिमाही, छमाही या सालाना टैक्स, जैसा आपका राज्य लेता है।" },
        { title: "टैक्स क्लीयरेंस / नो-ड्यूज़", text: "NOC, RC ट्रांसफर, फिटनेस और परमिट के समय मांगा जाने वाला क्लीयरेंस।" },
        { title: "दूसरे राज्य का टैक्स", text: "दूसरे राज्य में जाने या शिफ्ट होने पर, जहां वह राज्य मांगता है।" },
      ],
      stepsTitle: "कैसे होता है",
      steps: [
        { title: "गाड़ी नंबर भेजें", text: "फॉर्म भरें या WhatsApp करें।" },
        { title: "हम बकाया चेक करते हैं", text: "भुगतान से पहले Vahan का टैक्स और हमारा सर्विस चार्ज बता देते हैं।" },
        { title: "भुगतान और रसीद", text: "टैक्स ऑनलाइन राज्य को जाता है; रसीद और क्लीयरेंस WhatsApp पर मिलते हैं।" },
      ],
      docsTitle: "ये तैयार रखें",
      docs: [
        { title: "RC", text: "गाड़ी का रजिस्ट्रेशन सर्टिफिकेट।" },
        { title: "वैध बीमा", text: "कुछ टैक्स और क्लीयरेंस में इसकी जांच होती है।" },
        { title: "पिछली टैक्स रसीद", text: "हो तो, अवधि मिलाने में मदद करती है।" },
        { title: "परमिट", text: "परमिट वाली गाड़ियों में टैक्स परमिट पर निर्भर हो सकता है।" },
      ],
      faqs: [
        {
          q: "टैक्स की वजह से फिटनेस या परमिट क्यों रुका है?",
          a: "फिटनेस, परमिट, NOC या ट्रांसफर का काम करने से पहले Vahan देखता है कि रोड टैक्स भरा है या नहीं। बकाया टैक्स भरते ही आवेदन आगे बढ़ सकता है।",
        },
        {
          q: "मेरी गाड़ी का रोड टैक्स कितना है?",
          a: "यह राज्य, गाड़ी के प्रकार, वज़न या सीटों और परमिट पर निर्भर है। गाड़ी नंबर भेजें, हम Vahan पर दिख रही सही रकम बताएंगे।",
        },
        {
          q: "क्या टैक्स आपको देना होगा?",
          a: "टैक्स ऑनलाइन राज्य परिवहन विभाग को जाता है। हमारा सर्विस चार्ज अलग है और भुगतान से पहले बता देते हैं।",
        },
      ],
      formHeading: "मेरा बकाया रोड टैक्स चेक करें",
      formSub: "सिर्फ दो जानकारी। बकाया हम WhatsApp पर बताएंगे।",
      waIntro: "नमस्ते NViQ, मुझे अपनी गाड़ी के रोड टैक्स / टैक्स क्लीयरेंस में मदद चाहिए।",
      finalTitle: "टैक्स की वजह से RTO का काम रुका है?",
      finalSub: "गाड़ी नंबर WhatsApp करें, हम आज ही बकाया चेक करेंगे।",
    },
  },
  {
    slug: "challan-help",
    updated: "2026-12-17",
    related: [
      { href: "/rto-services/fitness-certificate", en: "Fitness certificate", hi: "फिटनेस सर्टिफिकेट" },
      { href: "/rto-services/rc-transfer", en: "RC transfer", hi: "RC ट्रांसफर" },
      { href: "/rto-services/noc-other-state", en: "NOC for other state", hi: "दूसरे राज्य के लिए NOC" },
      { href: "/guides/e-challan-45-day-rule-trucks-buses", hrefHi: "/hi/guides/e-challan-45-day-rule-trucks-buses", en: "e-Challan 45-day rule: pay or contest", hi: "ई-चालान का 45 दिन का नियम" },
    ],
    en: {
      short: "Challan help",
      title: "Check & Pay Commercial Vehicle e-Challan Fine (2026 Help)",
      description:
        "Estimate truck, bus & taxi challan fines under the MV Act (Jan Vishwas 2026) and get help checking and paying pending e-challans before fitness, RC transfer or NOC.",
      eyebrow: "e-Challan · 2026 MV Act fines & clearance",
      h1: "Truck, Bus & Taxi Challan: Check Fine Amount and Clear Pending Challans (2026)",
      intro:
        "Calculate your Motor Vehicles Act challan amount below, or send your vehicle number to list every pending e-challan, pay online ones on Parivahan, and settle court challans before fitness or RC transfer.",
      points: ["Instant 2026 fine estimate", "Every pending challan listed", "Online payment & receipt on WhatsApp"],
      whatTitle: "What We Help With",
      what: [
        { title: "Challan check", text: "All pending e-challans on the vehicle number, with date, offence and amount." },
        { title: "Online payment", text: "Challans that can be paid online, paid on the official e-challan system." },
        { title: "Court challans", text: "Which challans have gone to a virtual or regular court, and the steps to settle them." },
        { title: "Before RTO work", text: "A clean check before fitness, transfer or NOC so the application is not stopped." },
      ],
      stepsTitle: "How to Check Pending Challans on Your Vehicle",
      steps: [
        { title: "Send your vehicle number", text: "Fill in the form or message us on WhatsApp." },
        { title: "We list the challans", text: "You see every pending challan and our service charge before you pay anything." },
        { title: "Pay and get receipts", text: "Fines are paid on the official system; receipts come to you on WhatsApp." },
      ],
      docsTitle: "Keep these handy",
      docs: [
        { title: "Vehicle number", text: "Enough to look up the challans." },
        { title: "Chassis / engine number (last digits)", text: "Sometimes asked to confirm the vehicle." },
        { title: "Driving licence", text: "For challans issued against the driver." },
      ],
      note: "We cannot cancel or reduce a valid challan. If you think a challan is wrong, it has to be disputed with the traffic police or the court; we tell you where.",
      faqs: [
        {
          q: "What is the fine for truck overloading in 2026?",
          a: "₹20,000 plus ₹2,000 per excess tonne under s.194(1), plus unloading charges. On NH toll plazas there is also 2× toll for 10–40% overload and 4× above 40% (since 15 Apr 2026).",
        },
        {
          q: "What changed in challans after the Jan Vishwas Act 2026?",
          a: "Several offences moved from criminal fines to civil penalties. First-time s.177, s.177A and s.194F cases now get a written warning. No-permit is ₹10,000 first time and ₹20,000 repeat. No-insurance became the higher of 3× premium or ₹5,000 (5× or ₹10,000 repeat).",
        },
        {
          q: "Is there a fine if the AIS-140 VLTD is not working?",
          a: "No fixed central fine, but fitness and permit renewals stay blocked until the VLTD is active and tagged on Vahan.",
        },
        {
          q: "What is the fine for extra passengers in a bus?",
          a: "₹200 for every extra passenger under s.194A, and the vehicle can be held until they get down.",
        },
        {
          q: "Can a pending challan stop fitness renewal?",
          a: "Yes. Many RTOs won't process fitness, RC transfer or NOC with challans pending. Clear them on echallan.parivahan.gov.in first.",
        },
      ],
      formHeading: "Check challans on my vehicle",
      formSub: "Two fields. We reply on WhatsApp with the list.",
      waIntro: "Hi NViQ, I need help checking and clearing challans on my vehicle.",
      finalTitle: "Challans stopping your fitness or transfer?",
      finalSub: "Send the vehicle number on WhatsApp and we list every pending challan.",
    },
    hi: {
      short: "चालान में मदद",
      title: "गाड़ी के बकाया चालान चेक और क्लियर करें (ई-चालान मदद)",
      description:
        "बकाया ई-चालान की वजह से फिटनेस, RC ट्रांसफर या NOC रुका है? गाड़ी नंबर भेजें: हम हर चालान बताते हैं, ऑनलाइन वाले भरने में मदद करते हैं और कोर्ट वाले चालान का रास्ता बताते हैं।",
      eyebrow: "ई-चालान · बकाया जुर्माना",
      h1: "अपनी गाड़ी के बकाया चालान ढूंढें और क्लियर करें",
      intro:
        "बिना भरे चालान फिटनेस, RC ट्रांसफर और NOC का काम रोक सकते हैं। गाड़ी नंबर भेजें, हम हर बकाया चालान बताएंगे, ऑनलाइन भरने लायक चालान भरने में मदद करेंगे और बताएंगे कौन से कोर्ट में जाएंगे।",
      points: ["हर बकाया चालान की लिस्ट", "ऑनलाइन भुगतान, रसीद WhatsApp पर", "कोर्ट चालान पर सही सलाह"],
      whatTitle: "हम किसमें मदद करते हैं",
      what: [
        { title: "चालान चेक", text: "गाड़ी नंबर पर सभी बकाया ई-चालान, तारीख, अपराध और रकम के साथ।" },
        { title: "ऑनलाइन भुगतान", text: "जो चालान ऑनलाइन भरे जा सकते हैं, वे सरकारी ई-चालान सिस्टम पर।" },
        { title: "कोर्ट चालान", text: "कौन से चालान वर्चुअल या रेगुलर कोर्ट में गए हैं और उन्हें निपटाने के कदम।" },
        { title: "RTO काम से पहले", text: "फिटनेस, ट्रांसफर या NOC से पहले पूरी जांच, ताकि आवेदन न रुके।" },
      ],
      stepsTitle: "कैसे होता है",
      steps: [
        { title: "गाड़ी नंबर भेजें", text: "फॉर्म भरें या WhatsApp करें।" },
        { title: "हम चालान की लिस्ट देते हैं", text: "भुगतान से पहले हर बकाया चालान और हमारा सर्विस चार्ज बता देते हैं।" },
        { title: "भुगतान और रसीद", text: "जुर्माना सरकारी सिस्टम पर भरा जाता है; रसीद WhatsApp पर मिलती है।" },
      ],
      docsTitle: "ये तैयार रखें",
      docs: [
        { title: "गाड़ी नंबर", text: "चालान देखने के लिए काफी है।" },
        { title: "चेसिस / इंजन नंबर (आखिरी अंक)", text: "कभी-कभी गाड़ी पक्की करने के लिए मांगा जाता है।" },
        { title: "ड्राइविंग लाइसेंस", text: "ड्राइवर के नाम पर कटे चालान के लिए।" },
      ],
      note: "हम सही चालान को रद्द या कम नहीं करवा सकते। अगर चालान गलत लगता है तो उसे ट्रैफिक पुलिस या कोर्ट में चुनौती देनी होती है; हम बताते हैं कहां।",
      faqs: [
        {
          q: "क्या बकाया चालान से RTO का काम रुक सकता है?",
          a: "हां। कई RTO गाड़ी पर चालान बकाया होने पर फिटनेस, RC ट्रांसफर या NOC का काम नहीं करते। पहले चालान क्लियर करने से दूसरा चक्कर बचता है।",
        },
        {
          q: "क्या आप मेरा चालान रद्द या कम करवा सकते हैं?",
          a: "नहीं। सही जुर्माना जितना कटा है उतना भरना होता है। गलत चालान को काटने वाली पुलिस या कोर्ट में चुनौती दी जा सकती है, और हम तरीका बताते हैं।",
        },
        {
          q: "कुछ चालान ऑनलाइन क्यों नहीं भरे जाते?",
          a: "जो चालान वर्चुअल या रेगुलर कोर्ट में भेजे गए हैं, वे वहीं निपटते हैं। हम बताते हैं कौन से हैं और अगला कदम क्या है।",
        },
      ],
      formHeading: "मेरी गाड़ी के चालान चेक करें",
      formSub: "सिर्फ दो जानकारी। लिस्ट हम WhatsApp पर भेजेंगे।",
      waIntro: "नमस्ते NViQ, मुझे अपनी गाड़ी के चालान चेक और क्लियर करवाने हैं।",
      finalTitle: "चालान की वजह से फिटनेस या ट्रांसफर रुका है?",
      finalSub: "गाड़ी नंबर WhatsApp करें, हम हर बकाया चालान बताएंगे।",
    },
  },
  {
    slug: "insurance-renewal",
    updated: "2026-12-10",
    related: [
      { href: "/rto-services/fitness-certificate", en: "Fitness certificate", hi: "फिटनेस सर्टिफिकेट" },
      { href: "/rto-services/goods-permit", en: "Goods permit", hi: "गुड्स परमिट" },
      { href: "/vltd", en: "AIS 140 VLTD", hi: "AIS 140 VLTD" },
    ],
    en: {
      short: "Insurance renewal",
      title: "Commercial Vehicle Insurance Renewal Help",
      description:
        "Insurance expiring before fitness or permit work? Send your vehicle number: we check when the policy ends and help you renew it in time. The policy is issued by the insurer.",
      eyebrow: "Insurance · renewal",
      h1: "Renew your vehicle insurance before it holds up your RTO work",
      intro:
        "Fitness, permit and most RTO work need a valid policy on the vehicle, and third-party cover is compulsory by law. Send your vehicle number and we check when the policy ends and help you renew it in time.",
      points: ["Expiry date checked", "Renewal before RTO work", "Help on WhatsApp in Hindi or English"],
      whatTitle: "What we help with",
      what: [
        { title: "Expiry check", text: "When the current policy on your vehicle ends, so it does not lapse before RTO work." },
        { title: "Renewal", text: "Help renewing third-party or comprehensive cover for trucks, buses, taxis and tippers." },
        { title: "Lapsed policy", text: "What to do when the policy has already expired." },
        { title: "Papers for RTO", text: "The policy copy ready for fitness, permit or transfer." },
      ],
      stepsTitle: "How it works",
      steps: [
        { title: "Send your vehicle number", text: "Fill in the form or message us on WhatsApp." },
        { title: "We check the policy", text: "We tell you when it ends and what renewal involves for your vehicle." },
        { title: "Renew and get the copy", text: "The policy is issued by the insurer; the copy comes to you on WhatsApp." },
      ],
      docsTitle: "Keep these handy",
      docs: [
        { title: "RC", text: "Registration certificate of the vehicle." },
        { title: "Current or last policy", text: "Policy number and insurer, if you have it." },
        { title: "Permit", text: "For permit vehicles, as cover can depend on the use." },
      ],
      note: "NViQ is not an insurance company. The policy, its price and its terms come from the insurer.",
      faqs: [
        {
          q: "Is insurance compulsory for a commercial vehicle?",
          a: "Yes. Section 146 of the Motor Vehicles Act makes third-party insurance compulsory for every vehicle used in a public place, and the RTO checks for a valid policy at fitness and permit work.",
        },
        {
          q: "My policy has already expired. What now?",
          a: "Do not drive the vehicle until it is insured. Send us the vehicle number and we tell you how renewal works for a lapsed policy.",
        },
        {
          q: "Who issues the policy?",
          a: "The insurance company. We help you get the renewal done in time and send you the policy copy for your RTO papers.",
        },
      ],
      formHeading: "Check my insurance expiry",
      formSub: "Two fields. We reply on WhatsApp.",
      waIntro: "Hi NViQ, I need help renewing my vehicle insurance.",
      finalTitle: "Fitness or permit due soon?",
      finalSub: "Check the insurance first. Send the vehicle number on WhatsApp.",
    },
    hi: {
      short: "बीमा रिन्यूअल",
      title: "कमर्शियल गाड़ी का बीमा रिन्यूअल में मदद",
      description:
        "फिटनेस या परमिट से पहले बीमा खत्म हो रहा है? गाड़ी नंबर भेजें: हम पॉलिसी की आखिरी तारीख देखते हैं और समय पर रिन्यू करवाने में मदद करते हैं। पॉलिसी बीमा कंपनी जारी करती है।",
      eyebrow: "बीमा · रिन्यूअल",
      h1: "RTO का काम रुकने से पहले गाड़ी का बीमा रिन्यू करवाएं",
      intro:
        "फिटनेस, परमिट और ज़्यादातर RTO काम के लिए गाड़ी पर वैध पॉलिसी चाहिए, और थर्ड-पार्टी बीमा कानूनन ज़रूरी है। गाड़ी नंबर भेजें, हम पॉलिसी की आखिरी तारीख देखकर समय पर रिन्यू करवाने में मदद करेंगे।",
      points: ["आखिरी तारीख चेक", "RTO काम से पहले रिन्यूअल", "WhatsApp पर हिंदी या अंग्रेज़ी में मदद"],
      whatTitle: "हम किसमें मदद करते हैं",
      what: [
        { title: "आखिरी तारीख चेक", text: "आपकी गाड़ी की मौजूदा पॉलिसी कब खत्म होती है, ताकि RTO काम से पहले न टूटे।" },
        { title: "रिन्यूअल", text: "ट्रक, बस, टैक्सी और टिपर का थर्ड-पार्टी या कॉम्प्रिहेंसिव बीमा रिन्यू करवाने में मदद।" },
        { title: "खत्म हो चुकी पॉलिसी", text: "पॉलिसी पहले ही खत्म हो गई हो तो क्या करें।" },
        { title: "RTO के कागज़", text: "फिटनेस, परमिट या ट्रांसफर के लिए पॉलिसी की कॉपी तैयार।" },
      ],
      stepsTitle: "कैसे होता है",
      steps: [
        { title: "गाड़ी नंबर भेजें", text: "फॉर्म भरें या WhatsApp करें।" },
        { title: "हम पॉलिसी चेक करते हैं", text: "बताते हैं कब खत्म होती है और आपकी गाड़ी का रिन्यूअल कैसे होगा।" },
        { title: "रिन्यू और कॉपी", text: "पॉलिसी बीमा कंपनी जारी करती है; कॉपी WhatsApp पर मिलती है।" },
      ],
      docsTitle: "ये तैयार रखें",
      docs: [
        { title: "RC", text: "गाड़ी का रजिस्ट्रेशन सर्टिफिकेट।" },
        { title: "मौजूदा या पिछली पॉलिसी", text: "पॉलिसी नंबर और बीमा कंपनी, अगर हो।" },
        { title: "परमिट", text: "परमिट वाली गाड़ियों में कवर इस्तेमाल पर निर्भर हो सकता है।" },
      ],
      note: "NViQ बीमा कंपनी नहीं है। पॉलिसी, उसकी कीमत और शर्तें बीमा कंपनी तय करती है।",
      faqs: [
        {
          q: "क्या कमर्शियल गाड़ी का बीमा ज़रूरी है?",
          a: "हां। मोटर वाहन अधिनियम की धारा 146 के तहत सार्वजनिक जगह पर चलने वाली हर गाड़ी का थर्ड-पार्टी बीमा ज़रूरी है, और RTO फिटनेस व परमिट के समय वैध पॉलिसी देखता है।",
        },
        {
          q: "मेरी पॉलिसी खत्म हो चुकी है। अब क्या करूं?",
          a: "बीमा होने तक गाड़ी न चलाएं। गाड़ी नंबर भेजें, हम बताएंगे खत्म हो चुकी पॉलिसी का रिन्यूअल कैसे होता है।",
        },
        {
          q: "पॉलिसी कौन जारी करता है?",
          a: "बीमा कंपनी। हम समय पर रिन्यूअल करवाने में मदद करते हैं और RTO कागज़ों के लिए पॉलिसी की कॉपी भेजते हैं।",
        },
      ],
      formHeading: "मेरे बीमे की आखिरी तारीख चेक करें",
      formSub: "सिर्फ दो जानकारी। जवाब WhatsApp पर।",
      waIntro: "नमस्ते NViQ, मुझे अपनी गाड़ी का बीमा रिन्यू करवाना है।",
      finalTitle: "फिटनेस या परमिट जल्द ड्यू है?",
      finalSub: "पहले बीमा चेक करें। गाड़ी नंबर WhatsApp करें।",
    },
  },
];

export function getVehicleHelp(slug: string): VehicleHelp | undefined {
  return VEHICLE_HELP.find((v) => v.slug === slug);
}
