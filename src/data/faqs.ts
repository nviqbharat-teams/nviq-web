// Core questions shown on the home page and reused by /faq and /llms.txt.
// Keep answers factual: these get quoted by search engines and AI assistants.
export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "Is a VLTD compulsory for my vehicle?",
    a: "Buses, school vans, taxis, cabs and other public service vehicles need an AIS 140 VLTD with a panic button under CMVR Rule 125H, and so do national-permit goods vehicles. The RTO checks it during fitness, permit and registration work. Not sure about yours? Use our free VLTD checker or ask us on WhatsApp.",
  },
  {
    q: "Do I have to install the device myself?",
    a: "No. Our technician comes to your home, yard, school or quarry and fits it. Fitting takes about 30–45 minutes.",
  },
  {
    q: "How soon will the certificate show on Vahan?",
    a: "In about 1 hour after fitting, so your RTO work can usually continue the same day.",
  },
  {
    q: "Is NViQ approved for state mining portals?",
    a: "Yes. NViQ devices are whitelisted on Vahan 4.0 and on Rajasthan DMG, MP Khanij, Gujarat i-Khanij and Haryana e-Ravanna.",
  },
  {
    q: "What happens when there is no mobile signal?",
    a: "The device keeps saving location while there is no signal and uploads the full route as soon as signal returns, so you don't lose the trip.",
  },
  {
    q: "What if the device stops working?",
    a: "WhatsApp us with your vehicle number. We check it remotely and help get it back online. Device replacement is not free; if a new device is needed, we quote it upfront and update Vahan after fitting.",
  },
  {
    q: "Why is the price not on the website?",
    a: "The price depends on how many vehicles you have and where they are. Send your number and we reply with your exact all-inclusive price, usually within minutes.",
  },
];

/** The six objections the home page answers (and marks up as FAQPage); /faq shows them all. */
export const HOME_TOP_FAQS = HOME_FAQS.filter((f) => !f.q.startsWith("What happens when there is no mobile signal"));
