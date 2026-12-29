// The long part of each /rto-services/[service] page: what the law says, deadlines, and
// where the VLTD comes in. Shown on the national page only, never on the noindex
// /[service]/[state] copies. Every rule was read in the linked source on 17 December 2026.
// No fees: they differ by state and vehicle.
import type { GuideSection } from "@/data/guides";
import { CMVR_TEXT, FITNESS_2018, FITNESS_2026, NP_PORTAL, OD_FITNESS, RJ_ORDER_05, SC_2026, VAHAN_HELP, VAHAN_SOP, mvAct } from "@/data/guides-rto";

export type ServiceDetails = { sections: GuideSection[]; faqs: { q: string; a: string }[]; sources: { name: string; url: string }[] };

const TRIPURA_HAZ = { name: "Tripura Transport notification, 20 February 2025 (quotes GSR 617 E on dangerous goods)", url: "https://transport.tripura.gov.in/pdf/CMVR125H.pdf" };

export const SERVICE_DETAILS: Record<string, ServiceDetails> = {
  "fitness-certificate": {
    sections: [
      {
        h2: "How long is a fitness certificate valid?",
        table: {
          head: ["Vehicle", "Validity"],
          rows: [
            ["New transport vehicle sold fully built", "Treated as fit for 2 years from registration"],
            ["Renewal, vehicle up to 8 years old", "2 years"],
            ["Renewal, vehicle older than 8 years", "1 year"],
          ],
        },
      },
      {
        h2: "VLTD is now part of the fitness test",
        paras: ["In May 2026 the central government added the tracking device to the list of items tested at fitness. It applies to vehicles that must carry one, such as buses, taxis and national-permit trucks. The tester checks four things:"],
        list: [
          "The device is installed and the emergency button works",
          "The device is active in the Vahan database as per AIS 140",
          "The e-SIM is valid until the date the next fitness test is due",
          "At an automated testing station, the location sent by the device matches where the vehicle is being tested",
        ],
      },
      {
        h2: "The e-SIM trap",
        paras: ["A vehicle up to 8 years old gets a 2-year certificate, so its e-SIM must also run for about 2 years from the test. A plan with only a few months left can fail the test even if the device works. Check the end date of the plan before you book the slot."],
      },
      {
        h2: "What else the 2026 rules changed",
        list: [
          "A video of at least 10 seconds, with its location recorded, is taken of the vehicle from all four sides",
          "Speed governor, high security number plate, reflective tape and seat belts have their own checks",
          "Where an automated testing station is working in the RTO's area, light motor vehicles are tested only there",
          "A re-test after a failure needs a new fee",
        ],
      },
      {
        h2: "Check the expiry date and renew online",
        steps: [
          { title: "Check the date", text: "Open Know Vehicle / DL Details on parivahan.gov.in and look up your vehicle, and compare the fitness date with your paper certificate." },
          { title: "Apply for renewal", text: "On parivahan.gov.in choose Vehicle Related Services and your state. Enter the vehicle number and the last 5 digits of the chassis number, then the OTP sent to your mobile." },
          { title: "Pay and book the slot", text: "Pay online, wait about 2 minutes for the receipt, print the application and book an inspection slot. These are Odisha's published steps. Menus differ a little by state." },
          { title: "Get the certificate", text: "It is issued after the vehicle passes. We found no official page that gives the certificate from the vehicle number alone. If the portal shows no print option, ask the RTO or testing station that passed the vehicle." },
        ],
      },
      {
        h2: "If the vehicle fails",
        paras: ["Repair the fault and pay for a re-test. Do not leave it. A vehicle that is not declared fit within 180 days, counted from the first failed test or from the expiry of the certificate, whichever is later, is marked as an end-of-life vehicle on Vahan. The registering authority can extend this only in exceptional cases."],
      },
    ],
    faqs: [
      { q: "Is VLTD checked in the vehicle fitness test?", a: "Yes. Since the May 2026 amendment, vehicles that must carry a VLTD are tested for a fitted device, a working emergency button, active status on Vahan and an e-SIM valid until the next fitness date." },
      { q: "How many years is a commercial vehicle fitness certificate valid?", a: "Two years for vehicles up to 8 years old and one year for older vehicles. A new, fully built transport vehicle is treated as fit for 2 years from registration." },
      { q: "How do I download a fitness certificate by vehicle number?", a: "We found no official page that gives it from the vehicle number alone. The Vahan services also ask for the last 5 digits of the chassis number and an OTP. If there is no print option for your state, ask the RTO or testing station that passed the vehicle." },
    ],
    sources: [FITNESS_2026, FITNESS_2018, SC_2026, OD_FITNESS, VAHAN_HELP],
  },
  "goods-permit": {
    sections: [
      {
        h2: "State permit or national permit?",
        table: {
          head: ["", "State goods permit", "National permit"],
          rows: [
            ["Where the truck can run", "Inside the state, or the area on the permit", "All of India"],
            ["VLTD", "Depends on the state and the load", "Required under Rule 125H and Rule 90. The check differs by state"],
            ["Authorisation", "As the state sets it", "For up to one year at a time"],
          ],
        },
      },
      {
        h2: "When a state-permit truck still needs a VLTD",
        list: [
          "It carries dangerous or hazardous goods, is above 3.5 tonnes and was made from September 2022 (new models) or January 2023 (existing models)",
          "It carries minerals in a state whose mines department asks for one, such as Rajasthan",
          "The state has its own notification for goods vehicles",
          "You plan to change to a national permit",
        ],
      },
      {
        h2: "Check these before you apply",
        steps: [
          { title: "Fitness", text: "A permit application does not move with expired fitness. If the truck must carry a VLTD, fitness will check it." },
          { title: "Tax and challans", text: "Clear what Vahan shows as pending." },
          { title: "Device status", text: "For a national permit, see that the VLTD shows as active on Vahan, not only fitted." },
        ],
      },
    ],
    faqs: [],
    sources: [CMVR_TEXT, SC_2026, TRIPURA_HAZ, RJ_ORDER_05],
  },
  "national-permit": {
    sections: [
      {
        h2: "Why an ordinary goods permit is not enough outside your state",
        paras: ["Section 88 of the Motor Vehicles Act says a permit given in one state is not valid in another state unless the other state's authority countersigns it. There is one exception for goods vehicles inside the same state: a goods permit from one region is valid in the other regions of that state without a countersignature. A national permit is the way a goods truck runs across India without asking each state in turn."],
      },
      {
        h2: "How a national permit is given",
        table: {
          head: ["", "National permit"],
          rows: [
            ["Where the truck can run", "All of India"],
            ["Authorisation", "For up to one year at a time, so it is renewed every year"],
            ["Where you apply and pay", "The national permit portal"],
            ["VLTD", "Required under Rule 125H and Rule 90. How strictly it is checked differs by state"],
          ],
        },
      },
      {
        h2: "Why the VLTD matters here",
        paras: ["A device that is only fitted is not enough. The permit file reads the vehicle's record on Vahan, and the device has to show as active there, with the emergency button. If the record shows no device, a dead one or a mismatch with the engine and chassis number, the file is held until it is fixed."],
      },
      {
        h2: "Get these right before you open the portal",
        steps: [
          { title: "Fitness", text: "A valid fitness certificate, and for a vehicle that must carry a VLTD, one that passes the device check." },
          { title: "Tax and insurance", text: "Both current and in the same name as the RC." },
          { title: "Challans", text: "Clear anything pending on Vahan." },
          { title: "Renew early", text: "Start well before the authorisation ends, so a document that fails does not leave the truck off the road." },
        ],
      },
    ],
    faqs: [
      { q: "Can a state goods permit take my truck into another state?", a: "Not by itself. Under Section 88 a permit given in one state is not valid in another unless that state's authority countersigns it. A national permit is the route for running across India." },
      { q: "Is a national permit valid for more than a year?", a: "The authorisation is given for up to one year at a time, so it needs renewing each year." },
    ],
    sources: [NP_PORTAL, mvAct(88, "validity of permits outside the region where granted"), CMVR_TEXT],
  },
  "tourist-permit": {
    sections: [
      {
        h2: "Tourist permit or a state taxi permit?",
        table: {
          head: ["", "All India Tourist Permit", "State taxi or cab permit"],
          rows: [
            ["Where the vehicle can run", "Across India", "The state, or the area named on the permit"],
            ["Rules", "All India Tourist Vehicles (Permit) Rules, 2023, in force since 1 May 2023", "The state's own permit process under the Motor Vehicles Act"],
            ["Fee", "Depends on the passenger capacity of the vehicle, not counting the driver", "Set by the state"],
            ["VLTD", "AIS 140 with panic button, active on Vahan", "AIS 140 with panic button, active on Vahan"],
          ],
        },
      },
      {
        h2: "Why seating capacity must match",
        paras: ["The fee is worked out from the number of passengers the vehicle carries, so the seating capacity on Vahan is what is used. If the RC shows a different number from the vehicle's real seats, the file is sent back. Check the figure before you apply, and ask the RTO to correct the RC first if it is wrong."],
      },
      {
        h2: "Check these before you apply",
        list: [
          "Fitness, insurance and road tax are current",
          "The AIS 140 VLTD shows as active on Vahan, with the emergency button",
          "The vehicle is registered in a class that allows tourist use",
          "The driver's licence has a valid badge for passenger vehicles",
          "No challans are pending",
        ],
      },
    ],
    faqs: [
      { q: "Does the tourist permit fee depend on the number of seats?", a: "Yes. Under the 2023 rules the fee depends on the passenger capacity of the vehicle, not counting the driver." },
    ],
    sources: [{ name: "All India Tourist Vehicles (Permit) Rules, 2023, in force 1 May 2023 (Telangana High Court copy)", url: "https://thc.nic.in/Central%20Governmental%20Rules/All%20India%20Tourist%20Vehicles%20(Permit)%20Rules,%202023.pdf" }, mvAct(88, "validity of permits outside the region where granted"), CMVR_TEXT],
  },
  "taxi-permit": {
    sections: [
      {
        h2: "Which vehicles count as a taxi",
        table: {
          head: ["Type", "Passengers, not counting the driver"],
          rows: [
            ["Motor cab, the usual taxi (Section 2(25))", "Not more than six"],
            ["Maxi cab, such as a tempo traveller (Section 2(22))", "More than six, not more than twelve"],
          ],
        },
        paras: ["Both run for hire or reward on a permit, and both are registered as transport vehicles with a yellow plate."],
      },
      {
        h2: "The permit is needed even when the taxi is empty",
        paras: ["Section 66 says the owner of a motor vehicle must not use it as a transport vehicle in a public place except under a permit, whether or not the vehicle is carrying passengers at that moment."],
      },
      {
        h2: "Where the permit is valid",
        paras: ["A permit given by one regional authority is not valid in another region unless it is countersigned, and a permit given in one state is not valid in another state unless that state's authority countersigns it (Section 88). For long trips across states, tourist vehicles use the All India Tourist Permit instead."],
      },
      {
        h2: "Changing a private car to a taxi",
        paras: ["A private (white-plate) car is not a transport vehicle. To run it as a taxi, it has to be registered again as a transport vehicle with a yellow plate before the permit is applied for. The VLTD is needed once it is a taxi, not while it is private."],
      },
    ],
    faqs: [
      { q: "Can I run my taxi in another state on a state permit?", a: "Not unless that state's authority countersigns the permit (Section 88). For tourists across states, the All India Tourist Permit is the route." },
      { q: "Does a tempo traveller need a taxi permit?", a: "A vehicle that carries more than six and not more than twelve passengers, not counting the driver, is a maxi cab and runs on a contract carriage permit with a VLTD." },
    ],
    sources: [mvAct(66, "necessity for permits"), mvAct(88, "validity of permits outside the region where granted"), mvAct(74, "grant of contract carriage permit"), CMVR_TEXT],
  },
  "bus-permit": {
    sections: [
      {
        h2: "Stage carriage or contract carriage",
        table: {
          head: ["", "Stage carriage", "Contract carriage"],
          rows: [
            ["What it is", "Carries more than six passengers, not counting the driver, for hire, charging a separate fare to each passenger for the whole or part of the journey (Section 2(40))", "Hired as a whole under a contract, at a fixed or agreed rate, not seat by seat (Section 2(7))"],
            ["Typical vehicle", "The route bus you board at a stop and buy a ticket on", "Sleeper and tourist coaches, staff buses and charter buses"],
            ["VLTD", "AIS 140 with panic buttons, active on Vahan", "AIS 140 with panic buttons, active on Vahan"],
          ],
        },
      },
      {
        h2: "Can one permit cover both?",
        paras: ["Section 66 says a stage carriage permit may, subject to the conditions written in it, also authorise the use of the vehicle as a contract carriage. Whether yours does depends on the permit itself, so read its conditions before using the bus on charter work."],
      },
      {
        h2: "School and college buses",
        paras: ["An educational institution bus (Section 2(11)) is owned by a school, college or other institution and used only to carry its own students or staff. Hired buses and vans on school duty are covered by the same VLTD rule as other public service vehicles. The permit type for them differs by state."],
      },
      {
        h2: "Applying for a whole fleet",
        list: [
          "Each bus has its own record on Vahan, so one bus without an active VLTD can hold up that bus's file",
          "Seating capacity on Vahan must match the application for every bus",
          "Give the route or contract details that match the type of permit applied for",
          "Panic buttons are counted by seats, so check the number fitted against each bus",
        ],
      },
    ],
    faqs: [
      { q: "Can a stage carriage permit be used for charter trips?", a: "Section 66 says it may, subject to the conditions written in the permit. Check those conditions first." },
      { q: "What is the difference between stage and contract carriage?", a: "A stage carriage charges a separate fare to each passenger, as a route bus does. A contract carriage is hired as a whole under a contract, as a charter or staff bus is." },
    ],
    sources: [mvAct(66, "necessity for permits"), mvAct(72, "grant of stage carriage permit"), mvAct(74, "grant of contract carriage permit"), CMVR_TEXT],
  },
  "commercial-vehicle-registration": {
    sections: [
      {
        h2: "Why the VLTD comes before the number plate",
        paras: ["The ministry's procedure says a new public service vehicle is not to be registered unless a tracking device and emergency button are fitted, linked to the engine and chassis number on Vahan, and activated. The maker of the vehicle or its authorised agency normally does this for a new bus or taxi."],
      },
      {
        h2: "What has to be on Vahan",
        list: [
          "Make and model of the device",
          "Its unique ID and IMEI number",
          "The SIM number (ICCID)",
          "The engine and chassis number it belongs to",
          "An active mobile plan of at least two years, as the procedure asks for new vehicles",
        ],
      },
      {
        h2: "Ask the showroom before you take delivery",
        list: [
          "Is the fitted device an AIS 140 model, and is it active on Vahan?",
          "Can I have the fitment certificate and the bill with the IMEI?",
          "On which date does the SIM plan end, and who renews it?",
          "If the body is built later, who fits the panic buttons?",
        ],
      },
      {
        h2: "Fitness for a new vehicle",
        paras: ["A transport vehicle sold fully built needs no fitness test at registration. It is treated as fit for two years from that date. At the first test after that, the VLTD must be active and its e-SIM valid until the next one."],
      },
    ],
    faqs: [
      { q: "Does a new taxi or bus need VLTD before registration?", a: "Yes. The ministry's procedure says a new public service vehicle is not to be registered without a fitted, linked and activated device and emergency button." },
    ],
    sources: [VAHAN_SOP, FITNESS_2018, FITNESS_2026],
  },
  "rc-transfer": {
    sections: [
      {
        h2: "Deadlines after a sale",
        table: {
          head: ["Who", "What", "Time limit"],
          rows: [
            ["Seller, same state", "Report the sale in Form 29", "14 days"],
            ["Seller, vehicle from another state", "Send the NOC, or proof that it was applied for", "45 days"],
            ["Buyer", "Apply in Form 30 with RC, insurance and fee", "30 days"],
            ["Family, after the owner's death", "Inform the RTO, then apply in Form 31", "30 days to inform, 3 months to apply"],
          ],
        },
      },
      {
        h2: "Why a seller should not wait",
        paras: ["Until the transfer is recorded, Vahan still shows the seller as the owner, and challans and notices go to that name. Keep a copy of Form 29 and the receipt."],
      },
      {
        h2: "VLTD when a commercial vehicle changes hands",
        paras: [
          "In Rajasthan, Vahan checks the VLTD at ownership transfer itself, under the state's Order 05/2026. In other states it can stop the buyer later, at the first fitness or permit.",
          "The buyer should ask for these before paying:",
        ],
        list: [
          "The fitment certificate, with the same IMEI as on the device label",
          "A fresh live location from the device",
          "The end date of the SIM plan and the name of the dealer who renews it",
          "The seller's agreement to have the owner's name and mobile number changed, because OTPs go to the old number",
        ],
      },
    ],
    faqs: [
      { q: "How many days do I have to transfer an RC after buying a vehicle?", a: "The buyer must apply within 30 days. The seller must report the sale within 14 days in the same state, or 45 days if the vehicle is registered in another state." },
      { q: "Is VLTD checked for RC transfer?", a: "In Rajasthan, yes: Vahan checks it at ownership transfer. Elsewhere it usually comes up at the next fitness or permit. We check the device for your vehicle before you file." },
    ],
    sources: [mvAct(50, "transfer of ownership"), CMVR_TEXT, RJ_ORDER_05],
  },
  "noc-other-state": {
    sections: [
      {
        h2: "When do you need a new number in another state?",
        paras: ["A vehicle can run in another state on its old number at first. If it is kept there for more than 12 months, the owner must apply for a new registration mark in that state. The application is made in Form 27, with the NOC in Form 28."],
      },
      {
        h2: "How long can the RTO take?",
        steps: [
          { title: "You apply in Form 28", text: "The RTO must give you a receipt. Keep it." },
          { title: "The RTO checks", text: "It asks the police whether a theft case exists and looks at road tax and other dues." },
          { title: "30 days", text: "It must grant or refuse the NOC within 30 days, and give reasons for a refusal. If it stays silent, the law treats the NOC as granted." },
        ],
      },
      {
        h2: "The VLTD has to move too",
        paras: ["Each state has its own monitoring centre. A device that is active in the old state may have to be mapped to the new one, and some states accept only makers on their own list. Find this out before you move a bus, taxi or national-permit truck:"],
        list: [
          "Is the maker of my device accepted in the new state?",
          "Who will map it to the new registration number and the new monitoring centre?",
          "How long does the SIM plan still run?",
          "If the maker is not accepted, what does a new device cost with activation?",
        ],
      },
    ],
    faqs: [
      { q: "After how many months must I change my number plate in another state?", a: "If the vehicle is kept in another state for more than 12 months, you must apply there for a new registration mark." },
      { q: "What if the RTO does not answer my NOC application?", a: "Under Section 48 the RTO has 30 days. If it does not refuse within that time, the NOC is treated as granted. Keep the receipt of your application." },
    ],
    sources: [mvAct(47, "new registration mark in another state"), mvAct(48, "no objection certificate"), CMVR_TEXT],
  },
  "hypothecation-removal": {
    sections: [
      {
        h2: "What Form 35 does",
        paras: ["When a vehicle is bought on a loan, the lender's name is written in the RC. Form 35 tells the RTO that the loan is over. The owner and the lender both sign it, and it goes in with the RC and the fee. A paid-off loan does not remove the entry by itself."],
      },
      {
        h2: "Check before you file",
        list: [
          "The lender's name on the NOC is the same as in the RC, also after a bank merger",
          "The chassis and registration numbers match the RC",
          "The NOC is recent. Ask the RTO how old it may be",
          "The lender has signed Form 35, not only issued a letter",
          "Insurance still shows the lender? Ask the insurer to remove it too",
        ],
      },
      {
        h2: "Selling the vehicle next?",
        paras: ["Clear the loan entry first, then file the transfer. For a bus, taxi or national-permit truck, also check the VLTD: the buyer will ask whether it is active on Vahan, because the next fitness or permit depends on it."],
      },
    ],
    faqs: [
      { q: "Which form removes the bank's name from the RC?", a: "Form 35, signed by the registered owner and the lender, with the RC and the fee." },
    ],
    sources: [CMVR_TEXT],
  },
};
