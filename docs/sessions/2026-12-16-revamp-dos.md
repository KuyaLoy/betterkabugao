# Revamp session — 16 December 2026 (Dos)

## What Robin asked
Robin authorized implementing as much of the LGU-research ranked list as
feasible ("Kung kaya mo lahat please do"), with multi-agent research,
beautiful but **100% not AI-looking**, plus a master prompt/brief file.
Local branch only; no push by the agent; never push to main. Budget /
flood / COA / PhilGEPS money expansion stayed excluded (previously
deferred; "lahat" did not clearly lift that).

## Branch and checkpoints
Branch `revamp/2026-12-16-dos` from `main` `c3d9448`.

1. `29dfc46` feat: unify interior design, add today strip and audience guide
   — kv PageHeader site-wide, Georgia→Inter, live weather/PHT strip,
   Residents/Business/Visitors/Family-abroad guide, expanded nav/footer,
   SourceCard trust-layer component.
2. `c63a8eb` docs: add master prompt and build brief (`docs/MASTER-PROMPT.md`)
3. `060c305` feat: open-data downloads page; fix /projects drift
   (sitemap.xml + search index)
4. `a9cfb85` feat: services directory, FOI explainer, explore guide
5. `ca09013` feat: 2025 elections archive, schools directory, dated indicators
6. `3371834` fix: public-works wording confinement, unambiguous links
7. `a618bc6` feat: editorial design polish, anti-slop hard gate in brief

## Data honesty decisions
- Services: eight guides route to official eGovPH/eLGU first (Kabugao
  eLGU-ready announced Nov 2025). No fees/times published — Citizen's
  Charter not yet obtained; guides say confirm with the office.
- Deadlines: statutory Local Government Code dates only.
- Elections: COMELEC data via ABS-CBN/Rappler mirrors, labelled partial
  unofficial; winners cross-checked against eLGU officials.
- Schools: DepEd SY2024–25 summary via labelled mirror; directory is the
  OpenStreetMap-mapped subset already on barangay pages.
- Open data generated from the same data modules the pages render.

## Verification
- `npm test`: 40/40 contract, 68/68 unit. Typecheck and lint clean.
  Build ends `PRERENDER_OK 38 pages` (was 35).
- Screenshots at 1440/390 for home, services, explore, elections, schools,
  open-data, transparency, statistics: zero horizontal overflow; renders
  reviewed visually. Weather showed honest "unavailable" in the sandbox
  (no egress to Open-Meteo); clock rendered live PHT.
- Node here is v24 vs pinned 22.14.0 — engine warning on install; gates
  still passed. Re-verify on Node 22 before merge.

## Deferred and why
- Department directory with heads/phones, legislation index, health
  facilities, announcements feed: no verified Kabugao source obtained yet.
- Finance/budget/COA/PhilGEPS/flood: Robin's explicit go-ahead required.
- Barangay officials: still no official roster.
- Heritage/history content: community documentation, in preparation.

## Next
Robin/Codex review the branch; push review branch for Cloudflare staging
preview; obtain Citizen's Charter to publish service fees/times; decide
on money-data scope.
