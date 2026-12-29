// Builds the client brochure PDF from the /profile page with headless Chrome.
//
//   npm run brochure                      # uses http://localhost:3000 (dev or `next start`)
//   BROCHURE_URL=http://localhost:3100 npm run brochure
//   CHROME_PATH=/path/to/chrome npm run brochure
//
// Output: public/brochures/nviq-company-profile.pdf. The "Download brochure (PDF)" button on
// /profile points at that file. Chrome prints real text (selectable) and keeps the phone,
// WhatsApp and website links clickable. Edit the text in src/data/company-profile.ts first.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { BROCHURE_FILE } from "../src/data/company-profile";

const base = (process.env.BROCHURE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const chrome =
  process.env.CHROME_PATH ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync);
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

const out = resolve(process.cwd(), "public/brochures", `${BROCHURE_FILE}.pdf`);
mkdirSync(dirname(out), { recursive: true });

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--hide-scrollbars",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=15000",
    `--print-to-pdf=${out}`,
    `${base}/profile`,
  ],
  { stdio: "inherit" },
);

console.log(`PDF written: ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
