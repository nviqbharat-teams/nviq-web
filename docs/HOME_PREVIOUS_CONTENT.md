# Home page: content before the Phase 3 redesign

Source: `git show 197a127:src/app/page.tsx` plus `src/components/home/home-copy.ts` (English). The home page now shows
this same content again, in the same order, with only the theme changed (see "Theme" below).

Section order (unchanged):

1. **Hero** (`travel-hero.tsx`): "AIS 140 VLTD & Mines GPS Fitted at Your Door. Tagged on Vahan."
   Pills: Rajasthan VLTS Approved Vendor, Doorstep Fitment, Live Tracking App. Quick form (name, vehicle no., vehicles,
   WhatsApp number, "Get my price"). Illustrated road with truck, mining tipper, bus, taxi, school van.
2. **Trust bar** (`trust-bar.tsx`): "1 year SIM and data included", "Mon-Sat 9 am to 7 pm", approved on vlts.rajasthan.gov.in.
3. **Our services / needs grid** (`needs-grid.tsx`): "Everything your vehicle needs, one team": AIS 140 VLTD fitment
   (Trucks, Tippers and dumpers, Buses, Taxis, School vans), Live vehicle tracking, RTO services, VLTD replacement,
   RTO partner program. Then the "Check if your vehicle needs VLTD" checker band.
4. **Yearly plan** (`plan-pillars.tsx`): "One price. Four things. Nothing extra to buy." Hardware + panic button,
   1-year SIM & data, doorstep fitting + Vahan / mining activation, NViQ Live app (Play badge). "Get today's price".
5. **How it works** (`how-it-works.tsx`): "Three steps to RTO passing." 1 minute / 30-45 mins / After fitting.
6. **Who we serve** (`segment-split.tsx`): one vehicle vs fleet (10-500+), fleet points, fleet plans link.
7. **Petrol/diesel prices** (`fuel-prices.tsx`): REMOVED from the page on request (the component file is still there).
8. **FAQ** (`home-faq.tsx`): top home questions from `src/data/faqs.ts`.
9. **Directory** ("Find NViQ near your RTO"): Top transport states, Industrial and mining hubs, Truck fitment, Vehicle papers.

## What I had changed in between (reverted)
A new home built from the design-system components: short hero form, VLTD / Permit cards, steps, "What you get",
trust strip, app banner, one "Other RTO services" section, FAQ, directory without the "Vehicle papers" column.
That version is in git history (commit b92b26e, `src/app/page.tsx`).

## Theme (only change now)
Scoped to `.hm` in `globals.css`, applied to `/` and `/hi`: the /profile palette (maroon, cream, thin gold rule on
labels, vermilion for the one action colour), Source Serif 4 headings and Source Sans 3 text. Colours in the home
components are now `var(--hm-*)` variables, so the palette changes in one place.
