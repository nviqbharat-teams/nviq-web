// Builds src/data/rto-picker.json: the compact state -> city -> RTO list the inquiry
// forms load on demand (the full india-rto-master.ts is ~540 KB, too big for a form).
// Run after changing india-rto-master.ts:  npm run build:rto-picker
import { writeFileSync } from "node:fs";
import { ALL_INDIA_STATES } from "../src/data/india-rto-master";

type PickerRto = [code: string, name: string];
type PickerCity = [name: string, slug: string, rtos: PickerRto[]];
type PickerState = [name: string, slug: string, cities: PickerCity[]];

const out: PickerState[] = [...ALL_INDIA_STATES]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((s) => [
    s.name,
    s.slug,
    [...s.cities]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((c) => [c.name, c.slug, c.rtos.map((r) => [r.code, r.name] as PickerRto)] as PickerCity),
  ]);

writeFileSync("src/data/rto-picker.json", JSON.stringify(out));
const cities = out.reduce((n, s) => n + s[2].length, 0);
const rtos = out.reduce((n, s) => n + s[2].reduce((m, c) => m + c[2].length, 0), 0);
console.log(`rto-picker.json: ${out.length} states, ${cities} cities, ${rtos} RTOs`);
