# Civic Fieldbook feature reset — 24 September 2026

## Decision and authority

Robin rejected the earlier Direction B visual treatment while retaining its information model. UX delivered the final Civic Fieldbook spec and six 1440px/390px compositions in commit `c4c9a35165395a0acd69d35427501c0aff6495e9` under `docs/design/2026-09-24-feature-visual-revision/`. The final homepage panels align on desktop; the mobile Public Works panel joins squarely without a cut corner. This implementation follows that revision, not the rejected styling.

The pre-existing unpublished Statistics behavior commit was `91b6a45` (nine selectable official observations). Development continued it and the paused Public Works work in the saved checkout. No data module, official URL, brand asset, global navigation, or hosting configuration changed.

The final scoped implementation commit is `5e5ab05` (`feat: ship civic fieldbook statistics and works`). The earlier UX design authority remains `c4c9a35`.

## Implemented surfaces

- `/statistics`: 2024 POPCEN lead, verified nine-point chart with static baseline and one 500ms line entrance, keyboard/tap selection, PSA PSGC point citation separate from the five-measure PSA OpenSTAT snapshot, complete nine-row linked table, citation and CSV.
- `/projects`: 13-record source index and selected official folio, typed amount and dated reported status, contractor and office, working search/category/year/place/status/sort and CSV/JSON. Historical appropriations retain their own section and caveat. The selected folio precedes title disclosures on mobile; no map or inferred progress is shown.
- `/`: two aligned feature doorways within the existing photo-hero/task-navigation homepage, using the real 2024 count and source plus the sourced 23PB0014 example. The mobile panels have equal width, a flush join, and no Works folio corner.

## Verification

- Focused app suite: 68/68 pass.
- Final automated gate on 25 September: ESLint pass; TypeScript pass; `npm test` pass, including production build/prerender, 40/40 contract tests and 68/68 app tests. A focused red/green test restored the full Public Works non-certification caution during final diff review.
- Focused browser check (`scripts/qa/fieldbook.mjs`): 30/30 pass across the six approved route/viewport pairs after scoped visual correction. Checks cover no overflow, real source links, keyboard chart selection/focus, 44px point control, reduced-motion static line, selected works detail, long-title disclosure, status filtering, index contrast, and exact desktop/mobile feature alignment. Six screenshots were captured in a temporary local directory, not added to the repository.
- Visual review found low contrast on works index amount text and a narrower-than-approved desktop inset; scoped CSS corrections were applied before the passing recheck. The existing global header and photo hero were left unchanged as instructed.

## Release record

Release uses direct `origin/main`; the final remote SHA confirmation is recorded in the Development handoff to Command Center. Cloudflare Pages is connected to the repository, but a fresh live-site deployment check was not part of this scoped release. Unrelated dirty files in the saved checkout were preserved.
