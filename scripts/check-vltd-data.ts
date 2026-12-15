// Data check for src/data/vltd-matrix.ts (run: npm run check:vltd-data).
// Fails when a status is not one of the five values, a vehicle × state cell is
// missing, or a fact has no valid date or source URL.
import {
  MATRIX,
  MATRIX_STATES,
  NATIONAL_FACTS,
  RULES_AS_OF,
  STATE_CODES,
  STATUSES,
  VEHICLES,
  stateVehiclePairs,
  VEHICLE_PAGE_SLUGS,
} from "../src/data/vltd-matrix";
import { VEHICLE_REF_CODES, getPageGeo, getRefCode } from "../src/lib/lead-attribution";

const errors: string[] = [];
const DATE = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;

if (!/^\d{4}-\d{2}-\d{2}$/.test(RULES_AS_OF)) errors.push(`RULES_AS_OF is not YYYY-MM-DD: ${RULES_AS_OF}`);

for (const v of VEHICLES) {
  const row = MATRIX[v.slug];
  if (!row) {
    errors.push(`MATRIX has no row for vehicle "${v.slug}"`);
    continue;
  }
  for (const c of STATE_CODES) {
    if (!(c in row)) errors.push(`MATRIX["${v.slug}"] is missing state ${c}`);
    else if (!STATUSES.includes(row[c])) errors.push(`MATRIX["${v.slug}"].${c} = "${row[c]}" is not a valid status`);
  }
}
for (const slug of Object.keys(MATRIX)) if (!VEHICLES.some((v) => v.slug === slug)) errors.push(`MATRIX row "${slug}" has no vehicle`);

const stateCodes = MATRIX_STATES.map((s) => s.code);
for (const c of STATE_CODES) if (!stateCodes.includes(c)) errors.push(`MATRIX_STATES is missing ${c}`);

const ids = new Set<string>();
const vehicleSlugs = new Set(VEHICLES.map((v) => v.slug));
for (const f of [...NATIONAL_FACTS, ...MATRIX_STATES.flatMap((s) => s.facts)]) {
  if (ids.has(f.id)) errors.push(`duplicate fact id "${f.id}"`);
  ids.add(f.id);
  if (!DATE.test(f.date)) errors.push(`fact "${f.id}" has an invalid date "${f.date}"`);
  // A single fact may be newer than RULES_AS_OF, the date every state was last reviewed.
  if (f.date > new Date().toISOString().slice(0, 10)) errors.push(`fact "${f.id}" is dated in the future`);
  if (!/^https:\/\/\S+$/.test(f.sourceUrl)) errors.push(`fact "${f.id}" has no https source URL`);
  if (!f.sourceName.trim()) errors.push(`fact "${f.id}" has no source name`);
  for (const v of f.vehicles) if (!vehicleSlugs.has(v)) errors.push(`fact "${f.id}" names unknown vehicle "${v}"`);
}

if (VEHICLE_PAGE_SLUGS.includes("ambulance")) errors.push("ambulance must not get a vehicle page");

// Ref codes: the client copy must match the data, and the patterns must hold.
for (const v of VEHICLES) if (VEHICLE_REF_CODES[v.slug] !== v.code) errors.push(`VEHICLE_REF_CODES["${v.slug}"] should be "${v.code}"`);
for (const slug of Object.keys(VEHICLE_REF_CODES)) if (!vehicleSlugs.has(slug)) errors.push(`VEHICLE_REF_CODES has unknown vehicle "${slug}"`);
const refCases: [string, string, string][] = [
  ["/vltd/rajasthan/national-permit-truck", "VLTD-RJ-NPTRUCK", "state_vehicle"],
  ["/vltd/rajasthan", "VLTD-RJ", "state_hub"],
  ["/vltd/vehicle/taxi", "VLTD-V-TAXI", "vehicle"],
  ["/vltd/fleet", "VLTD-FLEET", "fleet"],
  ["/vltd/rajasthan/jaipur", "VLTD-RJ", "city"],
  ["/vltd/rajasthan/jaipur/rj-14", "VLTD-RJ-14", "rto"],
  ["/guides/vltd-price", "GUIDES-IN", "guide"],
];
for (const [path, ref, kind] of refCases) {
  const geo = getPageGeo(path);
  if (getRefCode(geo) !== ref) errors.push(`ref code for ${path} is ${getRefCode(geo)}, expected ${ref}`);
  if (geo.pageKind !== kind) errors.push(`page kind for ${path} is ${geo.pageKind}, expected ${kind}`);
}

if (errors.length) {
  console.error(`vltd-matrix: ${errors.length} problem(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `vltd-matrix OK: ${VEHICLES.length} vehicles × ${STATE_CODES.length} states, ${ids.size} facts, ` +
    `${VEHICLE_PAGE_SLUGS.length} vehicle pages, ${stateVehiclePairs().length} state × vehicle pages (as of ${RULES_AS_OF}).`,
);
