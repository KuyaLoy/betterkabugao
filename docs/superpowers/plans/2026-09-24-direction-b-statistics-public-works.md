# Civic Fieldbook Statistics and Public Works Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the approved Civic Fieldbook Statistics observation line, Public Works focused folio, and aligned homepage spread. Direction B supplied the verified information model but its styling was rejected.

**Architecture:** Keep the existing static data modules, source links, exports, and route structure. Replace presentation inside the three existing page components; use React state only for chart-point selection, focused project selection, and mobile title disclosure. Retain existing data filters and evidence-date sort helpers.

**Tech Stack:** React 19, TypeScript, Vite, CSS, Vitest/Testing Library, Playwright.

**Final visual authority:** UX commit `c4c9a35165395a0acd69d35427501c0aff6495e9`, `docs/design/2026-09-24-feature-visual-revision/README.md`, `fieldbook.html`, and six desktop/mobile compositions. The older Direction B spec is retained as information-model history only.

## Global Constraints

- Work in saved `C:\Users\Robin Tapiru\Documents\betterkabugao` checkout on `main`; direct push to `origin/main` is approved. Preserve existing unrelated dirty files.
- Keep all nine population observations and all 13 works records unchanged, including exact amounts, types, official URLs, dates, and source distinctions.
- Retain complete population source table; works category/year/location/status filters, evidence-date sort, CSV/JSON downloads, separate historical appropriations and caution.
- Use Civic Fieldbook midnight/evidence blue/gold/ivory/paper tokens, local Inter with restrained Georgia display, single gold edge, brand watermark and desktop-only folio cut. No count-up, replay, map, new source data, or copied external assets. The approved 500ms one-time chart line entrance is permitted over an already-visible static line; reduced motion is fully static.
- Statistics must distinguish chart-point PSA PSGC from five-measure PSA OpenSTAT; preserve full table/actions. Projects must show selected folio before the register on mobile, keep a clear-filter empty state, and keep historical appropriations separate. Homepage panels share exact top/bottom and route-action baseline on desktop; mobile panels are equal-width, directly joined, and square-cornered on Works.
- Visible keyboard focus, semantic headings, 44px mobile actions, reduced-motion safe, text status, no horizontal overflow at 390px.
- Focused TDD during implementation; one final automated test/typecheck/lint/build gate, then one 1440px and one 390px visual pass for each changed route and homepage.

## Review Focus

1. The 2015 population dip remains represented; test that nine chart controls are rendered in source order and the selected panel changes to 2015's exact count/source.
2. A keyboard visitor can focus/select a chart point; test Enter or Space selection and visible focus in the browser pass.
3. A filter removes the currently focused project; test selection resolves to the first remaining record rather than retaining a stale detail panel.
4. A project with no published amount or official reference stays explicit; test the unavailable wording and live official link.
5. At 390px, long title disclosure does not hide status, amount, or source; assert these stay visible and check overflow in the visual pass.

---

### Task 1: Statistics observation line

**Files:**
- Modify: `src/pages/StatisticsPage.tsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.tsx`

**Interfaces:** Consumes `POPULATION_OBSERVATIONS`, `POPULATION_SOURCES`, `KABUGAO_2024_SNAPSHOT`, source/citation constants from `src/data/population.ts`. Produces an accessible nine-point chart with selected observation panel and existing full table/provenance actions.

- [ ] **Step 1: Write failing behavior tests.** In the `Kabugao statistics` block of `src/App.test.tsx`, assert a default 2024 selected panel (`16,425`, PSA PSGC link), nine named point buttons in year order, and selecting 2015 updates the panel to `15,537` with the PSA 2015 URL. Replace obsolete line-draw/replay assertions with a static-line assertion. Preserve exact snapshot/source assertions.
- [ ] **Step 2: Verify red.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expected failure is missing selectable points/panel or legacy animation behavior.
- [ ] **Step 3: Implement the approved view.** Replace chart reveal effect with React `selectedYear` state; render the full SVG line/grid and nine focusable point controls at first paint. Each point's accessible name contains its year and count; hover, click/tap, focus, Enter/Space set selection. Render a pinned panel from `POPULATION_SOURCES[selected.source]`, retain the complete nine-row table, five 2024 values, two canonical OpenSTAT links and two BetterGov discovery links, citation and CSV actions. Use `id="population-records"` on the table section and a real link to it.
- [ ] **Step 4: Verify green.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expect all focused tests pass.
- [ ] **Step 5: Commit owned files.** `git add src/pages/StatisticsPage.tsx src/styles.css src/App.test.tsx` then `git commit -m "feat: make population observations the statistics lead"`.

### Task 2: Public Works index and focused record

**Files:**
- Modify: `src/pages/ProjectsPage.tsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.tsx`
- Modify: `scripts/qa/projects.mjs` only for focused current interaction checks

**Interfaces:** Consumes `filterProjects`, `sortProjectsByEvidenceDate`, `projectSection`, `PUBLIC_WORKS_PROJECTS`. Produces the same 13 filtered/sorted records, a desktop selected record panel, and mobile per-record full-title/details disclosures.

- [ ] **Step 1: Write failing behavior tests.** Assert all 13 source links/statuses and typed amounts remain in the index; desktop selection of 23PB0015 updates the focused official title/contractor/source; status filtering to `ongoing` selects 22PB0002 automatically; mobile disclosure exposes the full title with `aria-expanded` or native `details`. Retain export/filter/sort data tests; replace assertions coupled to the old card markup.
- [ ] **Step 2: Verify red.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expected failure is missing focused record selection/disclosure.
- [ ] **Step 3: Implement the approved view.** Keep search and filter/sort state. Render two source-separated index sections, with each compact row showing reference (or explicit absence), category/place, dated text status, every typed amount or explicit unavailable text, and official link. Use a selected key that falls back to the first visible row when filtering removes the selection. Desktop focused panel shows the exact official title, amounts, contractor, office, publisher, review/source note, official link; mobile native `details` shows the exact full title and detail inline per row. Keep filters/sort/downloads reachable; shorten the above-index intro while retaining caution.
- [ ] **Step 4: Verify green.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expect focused suite pass. Adjust `scripts/qa/projects.mjs` assertions to the index/focus structure without changing data expectations.
- [ ] **Step 5: Commit owned files.** `git add src/pages/ProjectsPage.tsx src/styles.css src/App.test.tsx scripts/qa/projects.mjs` then `git commit -m "feat: add focused public works index"`.

### Task 3: Two civic homepage doorways and release

**Files:**
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.tsx`
- Modify: `docs/sessions/2026-09-16-statistics-snapshot-and-provenance.md`
- Modify: `docs/sessions/2026-09-16-kabugao-public-works-transparency-upgrade.md`
- Create: `docs/sessions/2026-09-24-direction-b-feature-reset.md`

**Interfaces:** Consumes the unchanged `POPULATION_OBSERVATIONS`, `KABUGAO_2024_SNAPSHOT`, `KABUGAO_2024_SNAPSHOT_SOURCES`, and `latestProjects(PUBLIC_WORKS_PROJECTS, 1)`. Produces two source-backed homepage links to `/statistics` and `/projects`.

- [ ] **Step 1: Write failing behavior tests.** Assert the homepage contains exactly two adjacent feature doorways, one 2024 observation example with `16,425` and an official source, and one latest Public Works example with exact source-dated status/amount-unavailable wording and official link. Keep the existing global task navigation tests.
- [ ] **Step 2: Verify red.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expected failure is missing two-doorway structure.
- [ ] **Step 3: Implement the approved view.** Replace the three-row Works preview with two paired doorways below existing hero/task navigation. Render a miniature line from all nine existing observations without implying annual estimates; include one official source example per doorway and direct route links. At 390px stack the doors and keep headings unsqueezed.
- [ ] **Step 4: Verify focused green.** Run `npm.cmd run test:unit -- src/App.test.tsx`; expect focused suite pass. Update the three continuity notes with changed files, preserved data/source contracts, and later append final verification/commit evidence.
- [ ] **Step 5: Run one final gate.** Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` once after implementation; `npm test` includes production build/prerender. Rerun only a failed gate after repair.
- [ ] **Step 6: Run one visual pass.** With the built site, inspect `/statistics`, `/projects`, `/` once at 1440px and once at 390px. Record six outcomes: primary fact in first view, exact source access, readable index/title and interaction, 44px focusable controls, no 390px overflow, reduced-motion/static plot. Fix only concrete failures.
- [ ] **Step 7: Finish release.** Run `git diff --check`, stage only owned files including this plan and session notes, commit `feat: add two civic homepage doorways`, push `origin main`, compare `git rev-parse HEAD` with `git ls-remote origin refs/heads/main`, and hand the SHA/checks/six visual results to Command Center.
