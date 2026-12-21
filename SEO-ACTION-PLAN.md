# NViQ SEO Action Plan (as of 2026-12-21)

Source: Google Sheet "Nviq_Future_Planning" (tabs SEO, SEO_Checklists, daily tasks, Tech Visibility) plus live checks of www.naviqbharat.com.

## Where things stand

Done and verified live:
- 183 sitemap URLs across 6 sitemaps, all return 200, none are noindex.
- /gps-tracking 308 to /vltd. /rto-code/<code> 308 to /rto-code/<state>.
- naviqbharat.com 301 to www in one hop (https).
- GA4 installed. Call, WhatsApp and app clicks tracked site-wide. 10 lead forms exist.

Open problems:
- http://naviqbharat.com goes to https://naviqbharat.com and then to www (2 hops).
- Google manual action (scaled content) not yet reconsidered.
- No first-hand local proof, so top city pages stay noindex.
- No Google Business Profile, citations or backlinks.
- Sheet shows 0% progress and has no traffic or lead baseline.

Rules to keep (from earlier decisions): no VLTD offer for Assam; no speed governors; no standalone GPS pages; phone and website as real text on every VLTD page; templated city pages stay noindex until real proof exists.

---

## PHASE 0 - Do today (about 1 hour)

### Step 1. Fix the sheet so it tells the truth
1. In tab SEO, set SEO-001 and SEO-004 to Completed (already). Set SEO-002 to In Progress, SEO-003 to Completed (sitemap part verified).
2. Fix the progress formulas so 2 completed shows more than 0%.
3. Make SEO_Checklists use the same Task IDs as the SEO tab (it runs to SEO-020, the SEO tab to SEO-014). Either add SEO-015 to SEO-020 to the SEO tab or renumber the checklist.
4. Tick the checklist items verified live: CHK-006 (sitemap 200), CHK-008 (no noindex on key pages), CHK-052 only after Step 2.

### Step 2. Fix http to www double redirect
1. Open AWS Amplify, then Domain management, then naviqbharat.com.
2. Make sure both naviqbharat.com and www are attached, with the apex redirecting to www.
3. In Rewrites and redirects, add `http://naviqbharat.com/<*>` to `https://www.naviqbharat.com/<*>` (301) and `http://www.naviqbharat.com/<*>` to `https://www.naviqbharat.com/<*>` (301).
4. Test: `curl -sIL http://naviqbharat.com/vltd` must show exactly one 301 then 200.
5. Tick CHK-052.

### Step 3. Record the baseline (do not skip)
1. Search Console, Performance, last 28 days: write down clicks, impressions, average position.
2. Search Console, Pages: write down indexed count and not-indexed count per reason.
3. GA4: write down sessions, plus WhatsApp clicks, call clicks and form submits for the last 28 days.
4. Put these in a new tab "Baseline" with the date. Repeat every Monday.

---

## PHASE 1 - This week: unblock Google

### Step 4. Submit the manual action reconsideration request (SEO-005)
1. Search Console, Security and Manual actions, open the scaled-content action.
2. Write the request listing what you changed:
   - /rto-code/<code> now 308 to /rto-code/<state>; sitemap lists only /rto-code and state pages.
   - /gps-tracking/* now 308 to /vltd.
   - City, state and Hindi templated pages without first-hand proof are noindex, follow and not in sitemaps.
   - Rule: a city page is indexed only with a named technician, photo or review, and at least 2 local FAQs.
3. Attach example URLs and before/after counts (sitemap went from X to 183 URLs).
4. Submit. Note the date in the sheet. Review takes days to weeks.

### Step 5. Re-verify the remaining GSC buckets (SEO-001 to SEO-004)
1. For each of these reasons click Validate Fix: Not found (404), Blocked due to other 4xx, Page with redirect (only if a real URL is wrong).
2. Do NOT validate "Excluded by noindex" for intentional noindex pages.
3. For any core page listed (Jaipur, Ahmedabad, about, guides) check it is index and in the sitemap.

### Step 6. Request indexing for the best pages (after Step 4 is submitted)
Use URL Inspection, Request Indexing, 10 per day max, for: /faq, /guides/e-challan-45-day-rule-trucks-buses, the top 5 guides, /tools/fitness-checklist, /tools/ais-140-checker, /vltd, /vltd/rajasthan.

### Step 7. Weekly crawl check
Run Screaming Frog (free up to 500 URLs) on www.naviqbharat.com. Confirm zero 3xx internal links, zero 4xx, zero orphan pages. Fix anything it finds (SEO-002, CHK-053, CHK-046).

---

## PHASE 2 - Weeks 1 to 2: turn visits into leads (not calls)

### Step 8. Lead form first on money pages
1. On /vltd, every /vltd/<state>, /vltd/vehicle/* and every tool result, put the short form (vehicle number plus mobile) above the fold. Components already exist: quick-lead-form, plate-lead-form, lead-modal.
2. Keep call and WhatsApp as secondary buttons. Keep the phone number as visible text for AI and search engines.
3. Mobile: make the sticky bar "Get quote" first, WhatsApp second, Call third. Check it does not hurt CLS (CHK-059).

### Step 9. Tools end with a captured lead
1. AIS-140 checker, challan fine estimator, panic-button calculator, VLTD price, fitness checklist: after the result show "Send this result and quote to my WhatsApp" with a mobile field.
2. Prefill the form with the result (vehicle type, seats, state).
3. Link the result to the matching /vltd/<state> page (CHK-038).

### Step 10. Track leads properly in GA4
1. Make form submit a key event (generate_lead). Add a source parameter: form, whatsapp, call, app.
2. Mark generate_lead and whatsapp/call clicks as key events in GA4 Admin.
3. Verify in DebugView (CHK-040, CHK-057, CHK-058).
4. Build one report: Leads by landing page and by source. Now you can see which pages produce form leads and which only produce calls.

### Step 11. WhatsApp follow-up for every form lead
1. Create the Meta WhatsApp template (already pending in daily tasks): "Thanks, we received your vehicle <no>. Next: documents needed + fitment slot."
2. Send within 5 minutes of submit, in English or Hindi.
3. Route leads into Orbit with the page they came from (lead attribution already exists).
4. Add a thank-you state with the documents checklist.

### Step 12. Add proof to money pages
Add visible: installation count, states served, Vahan activation steps, price range with note, real fitment photos, customer review snippets. Put them above the form.

---

## PHASE 3 - Weeks 2 to 4: ranking pages

### Step 13. Titles, descriptions, H1 (SEO-007, CHK-021 to CHK-025)
1. Export indexed URLs from the sitemap into a sheet.
2. Check each: title 50-60 chars, unique, keyword first, "| NViQ" at end; description 140-155 chars with a CTA (Vahan tagging, AIS-140, doorstep fitment); one H1.
3. Fix cannibalization: /vltd vs /vltd/fleet vs /vltd/vehicle/* vs /guides/what-is-vltd. One intent per page.

### Step 14. Internal linking (SEO-008, CHK-046 to CHK-050)
1. Each guide links to its tool, its /vltd/vehicle page and the lead form, with descriptive anchors.
2. Home, /vltd and footer link to /faq, /guides, /tools.
3. Visible breadcrumbs matching BreadcrumbList JSON-LD.
4. Remove big footer link grids to noindex pages.

### Step 15. Guide quality (SEO-012)
1. Add Last reviewed date and author or reviewer on every guide.
2. Cite official sources (MoRTH, Parivahan, state portals) with .gov.in links.
3. Add a table or checklist and a CTA.
4. Merge or expand any guide under about 600 words.

### Step 16. Schema and hreflang (SEO-010, CHK-011 to CHK-020)
1. Test home, about, a guide, /faq, one VLTD page in Rich Results Test.
2. Organization with real address (Wonder Mall, Alwar) and phone; FAQPage only where the FAQ is visible; BreadcrumbList URLs return 200.
3. Hreflang en-IN to hi-IN only between pages that are both indexed.

### Step 17. Core Web Vitals (SEO-009, CHK-001 to CHK-005)
1. Run PageSpeed Insights mobile on /, /vltd, a guide, a tool.
2. Convert hero and logo images to WebP/AVIF with width and height.
3. Lazy-load maps, calculators, forms below the fold.
4. Target LCP under 2.5s, INP under 200ms, CLS under 0.1.

---

## PHASE 4 - Weeks 3 to 8: city proof and local SEO

### Step 18. First-hand proof for top cities (SEO-011)
Start with the 10 cities where you really have a fitter. For each, in src/data/rto-local.ts:
1. Named technician and coverage areas.
2. At least one real installation photo with alt text, or a real customer review.
3. At least 2 unique local FAQs.
4. Never copy text between cities.
5. Only then does hasRealLocalContent() flip the page to index. Add to sitemap, then Request Indexing.
Skip Assam (no activation).

### Step 19. Google Business Profile (SEO-013, CHK-061 to CHK-065)
1. Verify the Alwar profile first, then Jaipur and Gurugram if you have a real address or service-area presence.
2. Name, address and phone must exactly match the website footer.
3. Categories: GPS supplier, vehicle inspection or RTO service, auto accessories.
4. Upload 10+ real geo-tagged photos; add services list.
5. Post weekly linking to /vltd/rajasthan and /tools/ais-140-checker.

### Step 20. Reviews (CHK-086 to CHK-090)
1. Make a Google review short link.
2. Send it by WhatsApp (English and Hindi) after Vahan activation.
3. Target 15 genuine reviews; reply to each. Show them on the site.

### Step 21. Directories (SEO-013, CHK-066 to CHK-070)
List the same name, address, phone and website on Justdial, IndiaMART, Sulekha, TradeIndia, Bing Places, Apple Business Connect and Mappls. Keep a citation sheet.

---

## PHASE 5 - Ongoing: backlinks and authority

### Step 22. Link assets and outreach (SEO-014, CHK-071 to CHK-085)
1. Promote the tools (AIS-140 checker, fine estimator, panic button calculator) and the state-wise compliance guides as link-worthy resources.
2. Build a list of 30 transport, mining and fleet associations and 20 regional logistics publications; send a personal pitch with a useful resource.
3. Give dealers and RTO agents the partner badge (/partner-badge) so they link to https://www.naviqbharat.com.
4. Goal: 5-10 relevant links per month.

### Step 23. Link hygiene
1. GSC Links report: check for spam. Only disavow if there is a link-spam problem.
2. Search "NViQ Bharat" and "NaviqBharat" for unlinked mentions and ask for a link (CHK-098, CHK-099).

### Step 24. Play Store listing (CHK-091 to CHK-095)
Title and description include "AIS 140 VLTD" and "Live GPS Tracking"; developer website is https://www.naviqbharat.com/; website badge links to the right listing.

---

## Weekly routine (every Monday, 30 minutes)
1. Update the Baseline tab (clicks, impressions, indexed pages, form leads, WhatsApp, calls).
2. Check GSC for new errors and manual action status.
3. Request indexing for any new page.
4. Update the sheet statuses.

## Success targets (suggested)
- 4 weeks: manual action reconsideration submitted and answered, one redirect hop everywhere, form leads tracked as their own number.
- 8 weeks: form leads at least 40% of all lead actions, 10 city pages with real proof, GBP verified with 15 reviews.
- 12 weeks: guides and tools indexed and getting clicks, 20+ relevant backlinks.
