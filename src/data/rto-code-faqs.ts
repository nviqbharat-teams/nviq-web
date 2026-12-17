// Questions and facts on the /rto-code hub, also written to the llms files.
// Read in the linked sources on 17 December 2026.
import { CMVR_TEXT, mvAct } from "@/data/guides-rto";

export const RTO_CODE_FAQS = [
  { q: "What is an RTO code?", a: "The first two letters and the next two digits of an Indian number plate. The letters are the state and the digits are the RTO office that registered the vehicle. In MP 15, MP is Madhya Pradesh and 15 is the office." },
  { q: "Does the RTO code show where the vehicle is now?", a: "No. It shows where the vehicle was registered. It may have been sold or may run somewhere else. The current RTO is in the vehicle's record on Vahan." },
  { q: "Can one district have more than one RTO code?", a: "Yes. Large cities and some districts have several offices, each with its own code. Our state pages list them together." },
  { q: "What does a yellow number plate mean?", a: "Black characters on yellow mean a transport vehicle, such as a taxi, bus or truck. Many of these need a permit and fitness certificate, and buses, taxis and national-permit trucks also need an AIS 140 VLTD." },
  { q: "What is a BH number plate?", a: "BH is the Bharat series. The plate starts with two digits for the year, then BH, instead of a state code. The owner does not need a new number after moving to another state. It is meant for people in government jobs and for private-sector employees who can give a working certificate in Form 60." },
  { q: "When must I change my number plate after moving to another state?", a: "When the vehicle is kept there for more than 12 months. You apply in Form 27 with an NOC from the old RTO." },
];

export const RTO_CODE_SOURCES = [
  CMVR_TEXT,
  mvAct(41, "registration marks"),
  mvAct(47, "new registration mark in another state"),
  { name: "Gazette of India: BH series, GSR 594(E), 26 August 2021 (Puducherry Transport copy)", url: "https://transport.py.gov.in/sites/default/files/BH%20series%20notification.pdf" },
];
