# Updating the VLTD rules (src/data/vltd-matrix.ts)

Every "who needs VLTD" table, state hub (`/vltd/<state>`), vehicle page (`/vltd/vehicle/<slug>`) and
state × vehicle page (`/vltd/<state>/<vehicle>`) is built from **`src/data/vltd-matrix.ts`**. A rule
change is one edit there. (`src/data/vltd-rules.ts` is a different file: the logic behind the
AIS-140 checker tool.)

## When a state changes a rule

1. **Change the status** in `MATRIX` for the vehicle and state. Columns are in `STATE_CODES` order:
   RJ, UP, PB, GJ, BR, MH, MP, HR, DL. Use one of:
   - `enforced`: required, and the state is actively checking it now
   - `yes`: required (Rule 125H / Supreme Court order, or the state rule named in the vehicle's `why`)
   - `relaxed`: required in principle, eased by the state
   - `check`: unclear. Pages say "confirm with your RTO" and claim neither way
   - `no`: not required
2. **Add a fact** to that state's `facts` (or `NATIONAL_FACTS`), newest anywhere in the list:
   - `id`: unique, e.g. `up-fitness-2027`
   - `text`: our own words, one or two sentences; say "reported" for news. Never copy the article.
   - `date`: the date of the order or event (`YYYY-MM-DD`, or `YYYY-MM` if only the month is known)
   - `sourceName` and `sourceUrl`: an official page, gazette or named news report (https)
   - `vehicles`: the vehicle slugs it is about (empty = the whole state)
   - `textHi` if the Hindi hub should show it
3. **Bump `RULES_AS_OF`** to today. The "Updated" lines, the sitemap `lastmod` of every page built
   from this file, and the "as of" dates all follow it.
4. Run the checks (the site must be running for the last two):

   ```sh
   npm run check:vltd-data          # statuses, cells, dates, sources, ref codes
   npm run dev                      # in another terminal
   npm run check:dup -- --suggest-skips
   npm run check:seo
   ```

5. If `check:dup` fails on state × vehicle pages, paste its suggested list into `SKIP_STATE_VEHICLE`
   (those pairs then redirect to the vehicle page). When you add vehicle-specific facts to a state,
   re-run it: skipped pairs may now be distinct enough to come back.

## Rules for this data

- No source, no fact. No deadline, fine or price unless the source states it.
- Places with `est: true` are our estimate of where vehicles cluster: sales copy only, never a rule.
- Ambulances stay `check` everywhere and never get their own page.
- Vehicle ref codes (`code`) are copied in `src/lib/lead-attribution.ts` (`VEHICLE_REF_CODES`) for
  the client; `check:vltd-data` fails if they drift apart.

## Owner-supplied facts

Facts only the owner can confirm (state approvals, profile URLs) live outside this file:
`src/lib/approvals.ts` (state backend approvals) and `PROFILES` in `src/lib/contact.ts`. Leave a value
`null` with a `// TODO(owner): ...` comment until it is real; `npm run build` fails if a TODO(owner)
appears anywhere but a comment.
