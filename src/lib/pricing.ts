// Public starting price for the yearly AIS 140 VLTD plan (device + 1-year SIM/data +
// doorstep fitting + Vahan / mining portal activation + app), per vehicle, in rupees.
//
// While this is null the site shows no figure: the hero says "one all-inclusive yearly
// price" and the price goes out on WhatsApp, as before. Once set, the home hero shows
// "From ₹X / vehicle / year" and the home Product schema gets an Offer.
// TODO(owner): set the real lowest price you are willing to show publicly (GST-inclusive), e.g. 7500.
export const STARTING_PRICE_INR: number | null = null;

export function formatInr(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}
