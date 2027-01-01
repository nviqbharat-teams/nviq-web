# NViQ company profile: where each line comes from

Page: `/profile` (noindex, not in sitemap or navigation). Text: `src/data/company-profile.ts`.
PDF: `npm run brochure` writes `public/brochures/nviq-company-profile.pdf`.

Paths below: `backend` = /Users/mohitsingh/mohit/nviqbackend, `app` = nviq-android, `web` = web-nviq.

| Line on the profile | Where it is backed |
|---|---|
| AIS 140 VLTD with panic button, fitting at your place, Vahan tagging | web `/vltd`, `/services` |
| Approved vendor on the Rajasthan VLTS portal (Rajasthan only) | web `src/lib/approvals.ts` (owner confirmed 2026-12-02) |
| Live map of every vehicle | backend `server.ts` socket server, `/api/tracking/live`; app `features/all_vehicle_live_tracking` |
| Trip history and route replay | backend `/api/trips`, `/api/history`; app `features/trip_history`, `vehicle_play_route` |
| Alerts: overspeed, geofence, ignition, idling, SOS, parking, harsh driving, power cut, low battery | app `services/alert_engine_service.dart`; backend `/api/alerts` |
| Geofences | backend `/api/geofences`; app `features/vehicle_geofence` |
| Engine lock from the phone | backend `PUT /api/vehicles/:id/lock`; app `features/vehicle` (theft lock) |
| Live location link to share | backend `/api/share`, `/api/public/share`; app share dialog |
| Fleet reports (in the app) | backend `/api/analytics`; app `analytics_hub`. The web vehicle report is NOT offered to customers, so it is not mentioned. |
| Team access with roles and permissions | backend `/api/team`, `/api/role`; app `role_flow` |
| Vehicle documents, support tickets in the app | backend `/api/documents`, `/api/support`; app `update_documents`, `support` |
| Fitness, permits, RC transfer, NOC, road tax, hypothecation, challans, insurance | web `/rto-services`, `/services`, `/about` |
| Partner programme for RTO agents and dealers | web `/rto-partner`; backend `modules/rto/{network,partnerLead,wallet,discount}` |
| Free tools | web `/tools` |
| WhatsApp support Monday to Saturday, 9 am to 7 pm | web footer, `/contact` |
| Cost in writing before work | web `/services` (step 2), `/rto-services` |
| Yearly plan: device, panic button, SIM and data, fitting, Vahan activation | web `/vltd/fleet`, `/services` |
| "The app and the platform are our own" | backend and app repositories. **Owner to confirm** the wording. |

## Found in code but left out (not finished, hidden or unclear)
- Mining portal linking: no code in backend or app; website copy only.
- `nviq-android/NVIQ-App-UI.html`: a design prototype (FASTag, challan payment, Hindi voice). Not the shipping app.
- App role creation (`role_controller.dart:56` TODO), Spanish file `es.json`, fuel-sensor request, referral code, the partner app (`com.nviqbharat.nviq_partner`, closed test).
- Internal staff CRM (`vltd_client`) and backend `modules/orbit`: never shown.

## Technology page
A plain "what it is" slide: no drawn screens. It lists what the Android app (NViQ VLTD, com.nviqbharat.nviqapp, live on Google Play per `web/src/lib/app-download.ts`) does, with a Play Store button and QR code. Only the app is shown: no web product. Real screenshots can be added later from a demo account.

## Photos (Unsplash licence: free for commercial use, no attribution needed; credited anyway)
| File | Photographer | Page |
|---|---|---|
| public/profile/truck-dusk.jpg | Gowtham AGM | https://unsplash.com/photos/82rfXKNSNOY |
| public/profile/buses-sunset.jpg | Krish Krish | https://unsplash.com/photos/bjczz4A6q5U |
| public/profile/tipper-dusk.jpg | Bharath S | https://unsplash.com/photos/teB54jsTM6E |
| public/profile/bus-red.jpg | Saket Panbude | https://unsplash.com/photos/lqReCDUmUE4 |
| public/profile/taxi-evening.jpg | Subhro Vision | https://unsplash.com/photos/ty3OJABYw1w |

Vehicle makers' names (Ashok Leyland, Tata) are visible on the vehicles themselves; the profile does not claim any link with them.
The taxi is a vintage Ambassador.

## Shot list (own photography would replace or add to the stock photos)
1. A technician fitting an AIS 140 device under a dashboard, hands and device only, warm light.
2. A fleet yard in the evening with trucks lined up and a technician with a tablet.
3. A mining tipper at a mine pit, in daylight, no company names.
4. A school bus at a depot in the morning.
5. A clean, modern taxi on a city road.
6. A phone showing the NViQ app in a driver's or owner's hand (optional: real screenshots from a demo account).
7. The NViQ support desk on WhatsApp (staff with consent, or hands and screens only).
