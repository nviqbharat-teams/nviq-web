# Phase 0 audit (2026-12-29)

Baseline: branch `redesign/two-layouts` (33 modified + untracked files, uncommitted). `npm run build` passes (278 static pages).

## 1. Stack and where things live
- Next.js 16.2.10, React 19, Tailwind 4, lucide-react already installed. Fonts: Geist, Geist Mono, Inter (layout); Barlow Semi Condensed is loaded per page in `app/page.tsx`, `app/about/page.tsx`, `components/landing/kit.tsx`.
- Hosting: AWS Amplify (ISR pages are not prebuilt: build output was 1.4 GB, limit 230 MB).
- `src/proxy.ts`: www/https redirect, lowercase redirect. `next.config.ts`: redirects, noindex header for preview hosts and /profile.
- **There is no lead API in this repo.** All forms POST to `https://api.naviqbharat.com/api/web/inquiries` (backend repo `../nviq_vltd` or similar, not audited). Phase 4 server-side work therefore means backend changes, not Next.js route handlers. Needs your decision.

## 2. URL patterns
"Possible" = URLs the data layer can produce. "Indexed" = `index` + in sitemap.

| Pattern | Possible | Robots | Canonical | In sitemap | Main CTA |
|---|---|---|---|---|---|
| `/` | 1 | index | self | yes | hero form -> WhatsApp |
| `/vltd` | 1 | index | self | yes | form |
| `/vltd/fleet` | 1 | index | self | yes | fleet form + WhatsApp |
| `/vltd/vehicle/[slug]` | 11 | index | self | yes | form |
| `/vltd/[state]` | 36 | index | self | yes | form |
| `/vltd/[state]/[vehicle]` (same route as city) | 30 | index | self | yes | form |
| `/vltd/[state]/[city]` | 728 cities (533 single-RTO redirect 308 to the RTO page, 195 hubs) | `noindex, follow` unless `isIndexedVltdCity` | self | only if indexed (0 today) | form + WhatsApp |
| `/vltd/[state]/[city]/[rto]` | 1,238 | noindex (index only single-RTO + indexed city) | self | 0 today | form |
| `/hi/vltd/[state]` | 13 | noindex | hi twin | no | form |
| `/hi/vltd/[state]/[city]/[rto]` | on demand | noindex | | no | form |
| `/rto-services` + `/[service]` | 1 + 6 | index | self | yes (7) | enquiry form |
| `/rto-services/[service]/[state]` | 216 | noindex (65% shared text) | self | no | form |
| `/rto-code`, `/rto-code/[state]` | 1 + 36 | index | self | yes (37) | search |
| `/rto-code/[code]` (RTO code) | 1,238 | 301 to state page | n/a | no | n/a |
| `/rto-partner` | 1 | index | self | yes | partner form |
| `/rto-partner/[state]` | 36 | noindex template | self | no | partner form |
| `/rto-partner/invite` | 1 | noindex | | no | Play Store link |
| `/trucks`, `/truck-passing/rajasthan` | 2 | index | self | yes | form |
| `/trucks/[category]` | 8 | noindex | self | no | form |
| `/trucks/[category]/[state]`, `/[city]` | 8 + 45 | noindex | self | no | form |
| `/truck-passing/[state]/[city]`, `/[area]`, `/[area]/[rto]` | 11 + 21 + 21 | noindex | self | no | form |
| `/gps-tracking/*` (+ `/hi/`) | ~10 + ~14 | 308 redirects to `/vltd` | n/a | no | n/a |
| `/services`, `/services/[slug]` | 1 + 3 | index | self | yes | form |
| `/guides`, `/guides/[slug]` | 1 + 31 | index | self | yes | WhatsApp + call |
| `/tools`, 5 tools | 6 | index | self | yes | form |
| `/about`, `/contact`, `/faq`, `/privacy-policy`, `/terms` | 5 | index | self | yes | various |
| `/case-studies` | 0 entries | noindex when empty | self | no | |
| `/hi`, `/hi/guides/[slug]` (17), `/hi/services/[slug]` (3), `/hi/tools/panic-button-calculator` | ~22 | index | hi self | yes | form + WhatsApp |
| `/fuel-prices`, `/live/[token]`, `/profile`, `/partner-badge`, `/rto-agent*` | | noindex (rto-agent: noindex until a real agent exists) | | no | |

Sitemap: 184 URLs in 7 files (pages 24, guides 32, vltd 67, rto-code 37, rto-agent 0, hi 22, trucks 2).

### The "5,000+ RTO pages / 2,500 indexed" gap
- The repo does not generate 5,000 RTO pages. The real ceiling is about 2,500 distinct URLs (1,238 RTO pages + 728 cities + 216 service x state + 36 states + others), and all place-templated ones are `noindex` today.
- Cause: the Dec 2026 Google "scaled content abuse" manual action (see memory notes). Since then only pages with real local content are indexed, and the sitemap lists only those. **0 city/RTO pages pass the gate today.** The ~2,500 figure you have is probably old Search Console data from before the cleanup; they are being deindexed. Please confirm with a current GSC export.
- `isIndexedVltdCity` requires: city in `VLTD_TOP_CITIES`, a named technician, a photo or review, and 2+ local FAQs per `src/data/rto-local.ts`. That file is empty (0 entries).

### Why `/vltd/rajasthan/jaipur` is "noindex, follow"
Jaipur is in the top-cities list but `RTO_LOCAL` has no entry for any of its 5 RTOs (RJ-14, 45, 41, 47, 52), so `hasRealLocalContent` is false and `localRobots(false)` applies. This is deliberate. It becomes indexable only when real technician, photo/review and FAQ data is added. **I will not flip it.**

## 3. Contact links (tel / wa.me / Play Store)
- Numbers in `src/lib/contact.ts`: sales `+91 92570 38713` (+38711, +38712), support `+91 92570 38714`.
- `tel:` links: `landing/kit.tsx` (hero), `sticky-contact-bar.tsx`, `guides/guide-article.tsx` (x2), `rto-agent/[state]/[city]/page.tsx`, `company-profile.ts`.
- `wa.me` via `whatsappHref()`: home, hi home, about, services (x2), contact, guides (x2), tools/challan-fine-estimator, vehicle-help, how-it-works, segment-split, landing-shared, landing/kit (x2), sticky bar, navbar (WhatsApp icon), nav-context `pageWhatsappHref`. `tools/vltd-tools.tsx` uses a share-only `wa.me/?text=` link.
- WhatsApp-redirect on submit (opens WhatsApp after saving): `quick-lead-form`, `lead-modal`, `plate-lead-form`, `fleet-lead-form`, `service-lead-form`, `contact-client`.
- Play Store: `lib/app-download.ts` (`com.nviqbharat.nviqapp`, with referrer), `lib/playstore.ts` (default `com.nviqbharat.nviq_partner`, a partner-app id, used for invite + testing opt-in link), `app-download-band`, navbar, `/profile`. `instrumentation-client.ts` adds a `Ref:` code to every WhatsApp link and tracks clicks.

## 4. Forms and lead calls
All via `src/lib/api.ts`, `BASE_URL` = `NEXT_PUBLIC_API_URL` or api.naviqbharat.com:
`submitInquiry` -> `/web/inquiries` (quick-lead, lead-modal, plate-lead, fleet-lead, service-lead, rto-service-inquiry, contact), `submitRtoPartnerLead` -> `/web/rto-partner-leads`, `subscribeNewsletter` -> `/web/newsletter` (footer), documents -> `/web/inquiries/:id/documents`, analytics -> `/web/analytics/{session,event}`.
Existing: sessionId, `sourcePage`, attribution (first touch, UTM, gclid). Not seen client-side: honeypot, rate limit, consent line, reference number, form_view/form_start/form_error events. Server side unknown (backend not audited).

## 5. Design and content findings (from code and screenshots)
- Home (1440): fuel ticker not visible in this shot, but the 4-field hero strip leaves a large empty sky/mountain band; hero uses an illustrated road scene, no real photo. Header has 5 nav items + More, WhatsApp, Get App, CTA: far above the spec (logo, VLTD, Permit, language, one button). Green "Get my price" button and amber "Check now" and navy header CTA: three primary-button colours on one screen.
- Home mobile: sticky bar shows Call / WhatsApp / price (3 actions), against your Phase 4 rule. Hero text appears wider than the viewport in the 390 capture, but see the tooling caveat above: **re-verify**.
- Multiple heading font setups (Geist, Inter, Barlow loaded in three places instead of once in layout), so tokens are not single-sourced.
- 2,431-line `globals.css`; existing uncommitted edits already move the header to a navy button.
- RTO pages share the VLTD `landing/kit` styling, no separate "service desk" layout yet.
- Data caution: `/vltd` and city pages state "1 year SIM" and "Approved vendor on the Rajasthan VLTS portal". The e-SIM duration text is awaiting your answer (memory note), and the approval claim needs an official link per your Phase 3 spec.
- Wording bug "1 Cities" is not yet located: I will grep for singular/plural in Phase 3.
- Accessibility/Lighthouse not run yet: no Lighthouse installed. Will use Chrome DevTools via the browser tool or `npx lighthouse` in Phase 1.

Screenshots: `docs/phase0/screens/` (111 of 128 captured; 390 px set is cropped, see caveat).
