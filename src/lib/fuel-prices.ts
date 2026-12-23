// Server-only loader for petrol/diesel city prices from the NViQ backend. The browser
// never calls the API: pages fetch here on the server, so the API URL and the key
// (FUEL_API_KEY, no NEXT_PUBLIC_ prefix) never reach the client bundle.
import "server-only";

export type FuelRow = {
  city: string;
  state: string | null;
  petrol: number;
  diesel: number;
  petrolChange?: number;
  dieselChange?: number;
};

// FUEL_API_URL (server only) points just fuel prices at another backend, e.g. a local one.
const API = process.env.FUEL_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.naviqbharat.com/api";

export async function loadFuelPrices(): Promise<{ rows: FuelRow[]; date: string } | null> {
  try {
    const headers: Record<string, string> = {};
    if (process.env.FUEL_API_KEY) headers["x-fuel-key"] = process.env.FUEL_API_KEY;
    const res = await fetch(`${API}/fuel-prices/public`, { headers, next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const json = await res.json();
    const rows: FuelRow[] = Array.isArray(json?.data) ? json.data : [];
    return rows.length ? { rows, date: String(json.date || "") } : null;
  } catch {
    return null;
  }
}

export const fmtFuelDate = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso)
    ? new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })
    : "";

// Cities shown in the home page bar: metros, state capitals and our main transport hubs, in
// this order. Names are exactly as the backend lists them; a name it does not have is skipped.
// /fuel-prices shows every city. Edit this list to change the bar.
export const FEATURED_CITIES = [
  "New Delhi", "Mumbai City", "Kolkata", "Chennai", "Bangalore", "Hyderabad", "Ahmedabad", "Pune",
  "Jaipur", "Jodhpur", "Kota", "Udaipur", "Ajmer", "Bikaner", "Alwar", "Bhilwara",
  "Surat", "Vadodara", "Rajkot", "Morbi", "Gurgaon", "Faridabad", "Ghaziabad", "Lucknow", "Kanpur Urban",
  "Agra", "Varanasi", "Chandigarh", "Ludhiana", "Amritsar", "Dehradun", "Shimla", "Jammu", "Srinagar",
  "Patna", "Ranchi", "Raipur", "Bhopal", "Indore", "Nagpur", "Khordha", "Kamrup", "Ernakulam",
  "Thiruvananthapuram", "Coimbatore", "Vijayawada",
] as const;

export function pickFeatured(rows: FuelRow[]): FuelRow[] {
  const byCity = new Map(rows.map((r) => [r.city, r]));
  return FEATURED_CITIES.map((c) => byCity.get(c)).filter((r): r is FuelRow => !!r);
}
