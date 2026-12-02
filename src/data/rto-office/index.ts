// Bulk RTO office details, one file per state, collected from each state's
// official transport department website (the page is named in `sources`).
// Rerun the collection rather than hand-editing a single entry; hand-checked
// fixes belong in ../rto-office-details.ts, which overrides these.
import bihar from "./bihar.json";
import delhi from "./delhi.json";
import karnataka from "./karnataka.json";
import kerala from "./kerala.json";
import maharashtra from "./maharashtra.json";
import odisha from "./odisha.json";
import punjab from "./punjab.json";
import rajasthan from "./rajasthan.json";
import tamilNadu from "./tamil-nadu.json";
import telangana from "./telangana.json";
import uttarakhand from "./uttarakhand.json";
import westBengal from "./west-bengal.json";

export const STATE_OFFICE_FILES: Record<string, unknown>[] = [bihar, delhi, karnataka, kerala, maharashtra, odisha, punjab, rajasthan, tamilNadu, telangana, uttarakhand, westBengal];
