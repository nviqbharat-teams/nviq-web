// Public price of the yearly AIS 140 VLTD plan (device, panic button, fitting, 1-year SIM
// and data, Vahan activation), per vehicle, in rupees, GST included.
//
// This is the only place a price is set. While STARTING_PRICE_INR is null no page shows a
// figure, a blurred figure or "unlock price": pages say what the price covers and that we
// quote on call or WhatsApp. Once set, the VLTD pages, the home hero, the price tool, the
// price guide and the Offer schema all show it.
// TODO(owner): set the real lowest price, and the highest one if you want a range.
export const STARTING_PRICE_INR: number | null = null;
export const MAX_PRICE_INR: number | null = null;

export function formatInr(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

/** "₹5,000 to ₹7,500" / "From ₹5,000", or null while no price is set. */
export function publicPrice(): string | null {
  if (!STARTING_PRICE_INR) return null;
  return MAX_PRICE_INR ? `${formatInr(STARTING_PRICE_INR)} to ${formatInr(MAX_PRICE_INR)}` : `From ${formatInr(STARTING_PRICE_INR)}`;
}
