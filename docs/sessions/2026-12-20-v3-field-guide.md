# V3 Field Guide — implementation recap (2026-12-20)

Branch `v3/field-guide` created from `main` (`c3d9448`). Not pushed, not
deployed; Robin pushes for the Cloudflare preview. V1/V2 concept files
untouched; `main` untouched.

## Decisions applied
- EN default with FIL toggle (persisted, `?lang=fil` deep links); Filipino
  shortcut labels (Serbisyo / Hanapin ang Barangay / Pondo at Proyekto /
  Explore Kabugao) retained in both languages.
- Pondo module AFTER services (preview order).
- Quiet header: wordmark + brand mark, independent note (visible on mobile),
  EN/FIL, search, ONE Emergency 911 (`tel:911`).
- Mobile hero: headline → search → 2×2 shortcuts → Dibagat photo.
  Desktop: navy-ink serif headline, one line, prominent search, photo with
  breathing room. Warm white / deep navy / muted river green / small gold,
  17px body, badges only for status. Ticker/marquee, stickers, forced
  horizontal scroll, dashboard tiles, empty placeholders and repeated
  stats/CTAs removed (HotlineBar/HotlineDialog deleted).

## Data rules applied
- Election: 13 November 2028, Republic Act 12326 everywhere; RA 12232 /
  2 November 2026 gone from source, search and tests.
- Land area withheld: neither 929.88 nor 935.12 displayed (home, statistics
  snapshot, structured data, CSV download); listed under still-to-verify
  because the primary PSA OpenSTAT row was not captured. Density removed
  with it.
- Schools 40 / 3,699 not promoted; barangay pages label OSM schools a
  mapped subset, not the official register.
- Hotlines labelled "Needs confirmation", source Discover Kabugao poster
  15 April 2026, last checked 2026-12-20; 911 distinct (DILG Unified 911).
- No invented fees/hours/requirements/online claims (validator in
  `src/data/services.ts`); business permit hedged to verify-in-app.
- Pondo: three separate, never-summed typed records in `src/data/pondo.ts`
  (BLGF FY2023 LDF ₱19,157,829 of ₱59,898,526, 31.98%, historical one fund;
  bridge ₱96,406,000 FY2026 appropriation; CCTV ₱199,000 tender ceiling),
  each with source URL/detail/last-checked; downloads at
  `public/data/pondo.json` + `pondo.csv`.
- Barangays: 21, PSA 2024 sum 16,425, Dibagat 701 / PSGC 1408104006,
  Waga 159. Officials: real names, partial-list label, honest absence note
  for barangay officials, 2025 results partial/unofficial mirror label.

## Routes
Existing structure kept; new `/pondo` prerendered (36 pages total).
`/services` and `/explore` rebuilt as Field Guide pages; `/transparency`
now links real records instead of an empty schema. Search index extended
(services decision route first for "birth certificate", typed pondo
records, PSGC, tulong/sunog/pulis/barangay clearance, keyboard arrows /
Enter / Escape in hero search, no-results fallback with browse links).
No-JS: prerendered HTML carries barangays, contacts, services, pondo and
election date (verified headless with JS off).

## Gates (this session)
- `npm run typecheck`, `npm run lint`: clean.
- `npm run build`: PRERENDER_OK 36 pages.
- `npm run test:unit`: 80 passed (68 existing updated + 14 new V3, minus
  merged home tests).
- `npm run test:contracts`: 40 passed.
- Headless Chromium screenshots at 360/390/768/1440: no horizontal
  overflow, zero console errors.

## Known limitations
- `scripts/qa/checkpoint1.mjs` still asserts the old masthead/Kabugao-in-View
  DOM and needs a V3 rewrite before `npm run qa` is meaningful again.
- FIL translation covers chrome, headings and plain-language summaries;
  deeper legacy pages (statistics/projects/barangay detail) remain EN.
- Open confirmations unchanged: OpenSTAT land-area row, DepEd primary
  extract, hotline poster re-check, eGovPH in-app check, RA 12326 Gazette.
