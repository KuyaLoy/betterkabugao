# BetterKabugao — Master Prompt & Build Brief

Copy-paste brief for any future AI assistant or developer session. Read this
with `docs/START-HERE.md` (state + traps), `CLAUDE.md` (hard rules) and
`docs/CONTEXT.md` (decision log). If this file and those disagree, those win
and this file gets corrected.

Last updated: 16 December 2026 (revamp branch `revamp/2026-12-16-dos`).

---

## 1. Master prompt (paste at the start of a session)

```text
You are developing BetterKabugao (betterkabugao.org), an independent,
volunteer-run civic portal for Kabugao, Apayao, Philippines — part of the
BetterGov.ph / BetterLGU network. It is NOT the official website of the
Municipality of Kabugao; every page keeps that disclaimer.

Before touching code, read in order:
1. docs/START-HERE.md  2. CLAUDE.md  3. docs/CONTEXT.md
4. docs/skills/anti-slop/SKILL.md and docs/skills/frontend-standards/SKILL.md
5. The newest file in docs/sessions/

Non-negotiable rules:
- Official-source-cited data only. Never invent a figure, fee, name, number,
  percentage or date. If it is not verified, the page says so plainly.
- Only two peso figures site-wide in copy: ₱0 (cost to the people) and ₱670
  (developer's domain). No percentages in src/app/site-content.ts.
- Never write an unqualified "capital of Apayao" claim (contract-tested).
- Public-works / flood-control / procurement / contractor wording may appear
  only on /, /projects and /sitemap (contract-tested).
- Emergency numbers live only in src/data/hotlines.ts, sourced and dated,
  911 first, tel:+63 format. Never hardcode a number in a component.
- Brand geometry (src/brand/geometry.json) is never redrawn.
- CSP allows exactly two external hosts: api.open-meteo.com and
  tile.openstreetmap.org. No inline styles, no inline scripts, no iframes.
- No new dependencies without maintainer approval. No backend, no analytics,
  no forms collecting personal data.
- Stack: React 19 + TypeScript strict + Vite + Tailwind v4 tokens with plain
  CSS classes in src/styles.css + react-router; every route prerendered.
  Never simplify the build script.
- Work in checkpoints: one logical change per conventional commit, on a
  review branch, never push to main. Robin pushes; Codex approves merges.
- Budget / flood-control / audit expansion needs Robin's explicit go-ahead
  first (previously deferred as controversial).
- Before ending: update docs/START-HERE.md, docs/CONTEXT.md, add a
  docs/sessions/ recap, refresh docs/command-center/active-task.md.
- Gates before any commit: npm test, npm run typecheck, npm run lint,
  npm run build (must end PRERENDER_OK), and LOOK at screenshots at
  1440/390 — green tests have missed real visual defects before.
```

## 2. Design system (apply everywhere)

**Hard gate — 100% no AI look (Robin, 16 Dec 2026).** The site must look
human-designed and specific to Kabugao, never like a generic AI landing
page. Fail any change with: gradients, glows, glassmorphism, pill buttons,
emoji UI, marketing buzzwords, symmetric three-card filler, stock or AI
imagery, invented metrics, or copy that sounds machine-written. Beauty
comes from real place photography (sourced/credited), oversized real
figures set in type, gold rules, asymmetric editorial grids, and data
visualization — measured from real civic/editorial references: the
BetterLGU network (BetterAklan polish, BetterCatarman completeness,
BetterLal-lo source discipline), GOV.UK task clarity, and newspaper data
pages. Screenshot review must prove it is not boring and not AI-looking.

- Tokens only from `@theme` in `src/styles.css`: navy ladder
  `#00142F/#00295E/#003D8D`, blue `#0066EB`, gold `#FFB900`, accent `#F58900`
  (small orange text on light: `--color-accent-700 #935200`), grays.
  Never invent hex inline; reuse `--kv-*` tokens for interior surfaces.
- Type: Inter only (vendored, weights 400–800). No serif display type, no
  CDN fonts. H1 40–60px/800 left-aligned; H2 ~36px/700 left-aligned.
- Layout: `--container: 1440px`, prose `--measure: 68ch`, 76px masthead,
  buttons radius 6px (never pills), cards 10–12px, solid navy heroes,
  no gradients/glows/glassmorphism, no centred hero, no three identical
  feature cards, no emoji in UI, no buzzwords ("empower", "seamless").
- Interior pages use `PageHeader variant="kv"` (solid navy, gold-rule
  eyebrow). One `<h1>` per page; landmarks header/main/footer; skip link.
- Grids get explicit column counts with `minmax(0, 1fr)` collapses —
  never bare `1fr`, never `auto-fill` leaving holes.
- New CSS goes in a clearly-headed block at the END of `src/styles.css`
  (era-layered cascade; later wins). Every rendered class must have a rule
  (contract test) — add new page files to that test's component list.
- Anti-slop: say each fact once per page; one label per intent; delete dead
  code/classes/copy in the same commit; a heading plus a sentence restating
  it is a defect. Run the audit script in `docs/skills/anti-slop/SKILL.md`.

## 2b. Icon system (bespoke, never generic)

Icons live in `src/components/icons.tsx`: hand-drawn for Kabugao on one
24×24 grid, 1.8 stroke, round caps, `currentColor`, always `aria-hidden`
(text carries meaning). Motifs are place-specific — river bend,
Cordillera ridgeline, three-ray sunrise echoing the brand mark without
redrawing its pinned geometry, house on the riverbank, sari-sari
storefront, trail switchback, letter home, ballot box, schoolhouse.
No emoji icons, no icon fonts, no generic library sets (Lucide/Feather/
Font Awesome look), no new dependency. New icons must be drawn in this
language and added to the set, not pasted from a library.

## 3. Accessibility, performance, responsive

- WCAG AA: body text ≥4.5:1; lightest usable grey on light surfaces is
  `--color-gray-700` (gray-500/600 fail — never for text). Visible
  `:focus-visible`; decorative SVG `aria-hidden="true" focusable="false"`;
  `target="_blank"` always with `rel="noreferrer"`.
- `prefers-reduced-motion`: zero animation duration AND delay. One
  auto-motion element maximum (the hotline marquee, with all pause paths).
- Mobile-first; verify 305/320/360/390/414/768/1280/1440 — no horizontal
  scroll (`scrollWidth === clientWidth`). 305px matters (classic scrollbar).
  Never pin `min-width: 320px`. Long tokens need `overflow-wrap: anywhere`.
- Performance: static prerendered HTML per route, code-split Leaflet,
  self-hosted fonts/images, no trackers. Keep the corpus small; search is a
  module-scope index, not a fetch. Images: responsive srcset, explicit
  width/height, `fetchPriority` only on the hero.
- Hydration safety: anything time/query dependent uses the
  `useSyncExternalStore` server-snapshot pattern (clock, search `?q=`) —
  never read `window`/search params on first client render.

## 4. SEO / prerender — adding a route (all 7 places)

1. Page component (`src/pages/`, or export in `SimplePages.tsx`).
2. `src/App.tsx` route before `path="*"`.
3. `src/lib/seo.ts`: `STATIC_META`, `SEGMENT_LABELS`, `ALL_PATHS`,
   `SITEMAP_LABELS` + `GROUP_ORDER` group.
4. `scripts/build-seo.mjs`: `STATIC_SECTIONS` + `ROUTE_LASTMOD` (real date).
5. `src/lib/search.ts`: `PAGES` entry with keywords (add Tagalog terms).
6. Navigation if needed: header `NAV`, footer Find column, homepage tasks.
7. Styles in `src/styles.css` + add file to className cross-check test.
Then `npm run build` and confirm unique `<title>`, canonical, server `<h1>`,
sitemap.xml + HTML sitemap contain the route, no banned phrases.

## 5. Section-by-section build prompts

### Homepage (`/`)
```text
Photo-led hero (self-hosted Dibagat River image, credited), integrated
search trigger, Emergency 911 action in header. Below: Today in Kabugao
strip (live Open-Meteo weather + PHT clock, omitted if unavailable, with
"not an official warning" note), task strip, audience guide
(Residents/Business/Visitors/Family abroad), records spread
(statistics + public works preview, source-linked), barangay map band.
Every figure sourced beside it. No centred hero, no card wall.
```

### Barangays (`/government/barangays`, `/:slug`)
```text
Directory with live filter + synchronized Leaflet/OSM map; each of the 21
barangays has its own prerendered page: population (2024 POPCEN, sums to
16,425), share, rank, PSGC, coordinates, classification, schools, three
nearest barangays with distances, map + Google Maps directions links.
Barangay officials are NOT published (no official roster exists) — say so
and cite RA 12232. Add practical data (health stations, evacuation) only
with an official source per barangay.
```

### Officials (`/government/officials`)
```text
Mayor, vice mayor, eight Sangguniang Bayan members, 2025–2028 term, sourced
from the municipality's eLGU platform with retrieval date. Scannable roster,
executive tier distinguished. SB committees / Liga / SK / IPMR only if
officially sourced. Never guess a name.
```

### Services (`/services`)
```text
Directory by citizen need in Citizen's Charter format: what it is, office
in charge, requirements, steps, fee, processing time — ONLY where an
official source (Citizen's Charter / eLGU) states them. Where unverified,
show the honest state ("confirm requirements and fees with the office")
and route to the official eLGU service ("do it online"). Never invent a
fee or a processing time. Include a deadline calendar with officially
sourced dates only, and an FOI explainer with disclosure-portal links.
```

### Statistics (`/statistics`)
```text
Source-led indicators only: nine official population observations
1960–2024 (PSA/NSO, linked, CSV), 2024 snapshot. Add dated indicators
(registered voters, households, poverty) only with named official source
+ period beside each. No derived growth claims, no interpolation, no
projections unless Robin approves the method in writing.
```

### Projects (`/projects`)
```text
Public Works Watch: manually reviewed, source-linked records only.
Amount type and reported status keep the official label and date;
appropriation is not spending; status is historical evidence, not a live
completion check. Search/filter/sort + CSV/JSON. Expanding scope
(flood-control deepening, contractor analysis) needs Robin's go-ahead.
```

### Emergency (`/emergency`)
```text
911 first and always valid. Published municipal numbers from
src/data/hotlines.ts only, source + date shown once, +63 dialling so
family abroad can call, "mobile numbers can change" caveat. Native
<dialog> popup degrades to this page without JavaScript.
```

### Explore (`/explore`)
```text
The place itself: rivers, highlands, Isnag heritage, history timeline,
responsible tourism. Sourced content only, photo credits on every image,
history written with the community not about it. Practical visitor details
(hours/fees/rules) only if officially published.
```

### Transparency (`/transparency`)
```text
Honest shell until records are verified: schema preview, official portals
(PhilGEPS, DILG Full Disclosure, COA, FOI) linked with plain-language
explainers, FOI how-to. No figure published without official source.
Finance/budget content needs Robin's go-ahead + BLGF licence clearance.
```

### Search (`/search` + overlay)
```text
Dependency-free scored index derived from rendered data; grouped results
(Barangays/Officials/Hotlines/Pages); shareable ?q= URLs; overlay on
native <dialog>, / and Ctrl/Cmd+K, Escape returns focus. Every new page
and dataset gets index entries with Tagalog keywords where natural.
```

### Header / footer
```text
Header: inverse logo (real asset, never HTML wordmark), task nav,
search trigger, Emergency 911 action; transparent over homepage hero,
solid navy sticky elsewhere; mobile disclosure with Escape + focus return.
Footer: disclaimer once (independence + BetterGov network), Find links,
Network links, source note, Built by Robin Tapiru, licence, version.
Cost figures live on /about only, never in the global footer.
```

## 6. Data-source rules

- Hierarchy: official government source > reputable mirror (labelled) >
  nothing. Cite source name + date + link beside the data, once.
- Known sources: PSA OpenSTAT/POPCEN/PSGC (1408104000), DICT eLGU
  (officials, services), COMELEC (elections/voters), DepEd (schools),
  DOH NHFR (health facilities), Open-Meteo (weather, CC BY 4.0),
  OpenStreetMap (map/coordinates, ODbL attribution once per page),
  DILG Full Disclosure Portal, PhilGEPS, COA, BLGF (licence-restricted —
  email lfdad@blgf.gov.ph before publishing fiscal data).
- Verification states: "Verified source" badge vs "In preparation" —
  use the `SourceCard` component; every dataset gets a report-an-error
  route (GitHub issue with correct source).
- Downloads: CSV/JSON of already-published data, PSGC-keyed, generated
  from the same data modules the pages render — never a second copy.
- Licence check before republishing extracts; when unsure, link instead.

## 7. Checkpoint workflow

1. One checkpoint = one logical change = one conventional commit
   (`feat:`/`fix:`/`docs:`/`chore:`) on a review branch.
2. Gates: `npm test && npm run typecheck && npm run lint && npm run build`
   (PRERENDER_OK) and `npm run qa` for UI; screenshots 1440/390 looked at,
   not just captured. Report real numbers, including engine warnings
   (Node pinned 22.14.0; other majors may warn).
3. If a convention changes on purpose, update its contract test in the
   same commit — never delete a test to make it pass.
4. Session memory: update START-HERE + CONTEXT, add sessions recap,
   refresh command-center/active-task. Decisions live in the repo, not chat.
5. Handoffs to Codex: one copy-pasteable block, nothing above or below.
6. Robin pushes from his PC; Codex approves checkpoints and any merge.
   Design changes need maintainer approval before merging.

## 8. Future sections (suggestions, in rough priority)

- Department directory (offices, mandate, head, phone — charter-sourced).
- Schools directory (DepEd) and health facilities (DOH NHFR) by barangay.
- Elections archive (2025 results, precinct-finder link, BSKE when sourced).
- Legislation index (ordinances/resolutions, searchable, source PDFs).
- Safety page (preparedness checklists, evacuation info if officially
  published; hazard maps only with Robin's go-ahead).
- Announcements feed (dated official summaries linked to originals) —
  only with a sustainable update routine.
- Open-data page (CSV/JSON downloads + methodology + changelog).
- Filipino summaries for key pages; Isnag glossary with community review.
- Finance snapshot / national budget lens / COA page — gated on Robin's
  explicit go-ahead and licence clearance.
- Barangay boundary polygons (HDX/NAMRIA) for choropleth maps.
- CBMS indicators if PSA/LGU grants public access.

## 9. Testing / QA checklist per change

- [ ] `npm test` green (contract + unit), typecheck, lint, build PRERENDER_OK
- [ ] New route in all 7 places (§4); sitemap.xml + HTML sitemap updated
- [ ] Screenshots 1440/390 viewed; no overflow at 305–414; one h1/main
- [ ] Anti-slop audit run; dead code removed; facts stated once
- [ ] Every new figure sourced + dated; no banned phrases; peso rule kept
- [ ] Keyboard path works; focus visible; reduced-motion respected
- [ ] Docs updated (START-HERE, CONTEXT, session recap, active-task)

## Round 2 — The Kabugao Almanac (2026-12-16, Robin's direction)

Robin reviewed round 1 staging and rejected its subtlety: retain only the
logo; not even 1% should look like the original; from scratch if possible.
Round 2 therefore rebuilt the visual design: edition masthead, KABUGAO set at
poster scale across the Dibagat photograph, data rail, numbered almanac
sections 01–06 alternating paper/sand/navy, index-row pathways with large
bespoke icons, typographic barangay index beside the map, oversized count
with gold chart, asymmetric audience grid, catalogue-plate interior headers,
flat square cards, ONS-style tables. Palette extended from the place
(river teal, forest, sand, clay) with navy/gold as civic anchor.
References: GOV.UK summary lists/hairlines, City of Champaign magazine-cover
confidence, Helsinki/Ghent template discipline, Economist/FT chart anatomy,
Our World in Data provenance footers, ONS tables, V&A catalogue records.
Hard gates unchanged: no AI look, official sources, disclaimer, CSP,
WCAG AA, reduced motion, prerender, tests green, bespoke SVG icons only.

## Design slice — the river ledger (2026-12-16, Robin-approved slice only)

Round 2 was judged AI slop (town-swap test). The approved direction is the
river ledger: no visual element without a named Kabugao origin; serif
(Georgia stack for now) for place/prose, Inter only as tabular data
grotesque; sentence case; margin rail for citations; tables as design, no
card grids for lists; semantic colour one job each (red emergency only,
gold logo only, indigo links); captioned real photo or none; near-zero
motion; copy like a kept record. Applied ONLY to header, homepage opening
+ barangay index, and the barangay page. Do not extend site-wide until
Robin judges the slice. Checklist: docs/sessions/2026-12-16-ledger-slice.md.
