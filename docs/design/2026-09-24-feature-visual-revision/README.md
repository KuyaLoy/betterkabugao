# BetterKabugao civic fieldbook

24 September 2026 · UX & Design · one proposed visual direction. These are static design compositions, not deployed screenshots or a working prototype. The real inverse BetterKabugao logo and mark are referenced from `public/brand/`; its pinned geometry must not be redrawn. Direction B's verified information model stays in place.

**Concept:** A civic fieldbook gives Kabugao's verified counts a deep blue observation surface and places each public works source on a raised paper folio that residents can inspect.

The design serves residents, the local diaspora, and curious readers who want the answer quickly and the official record immediately after. The real sunrise and Kabugao silhouette mark is a quiet watermark; the cut folio corner signals a selected document. Neither is a map, project location, evidence stamp, or indigenous pattern attribution. The home composition presents the two features as one aligned civic spread. The aesthetic risk is the dark evidence field, kept readable with warm paper, strong gold, and restrained type.

## Compositions

| Surface | 1440px | 390px |
| --- | --- | --- |
| Statistics | [Desktop](./statistics-desktop.png) | [Mobile](./statistics-mobile.png) |
| Public Works | [Desktop](./works-desktop.png) | [Mobile](./works-mobile.png) |
| Homepage feature section | [Desktop](./home-desktop.png) | [Mobile](./home-mobile.png) |

[Editable presentation source](./fieldbook.html). The production header should keep its current transparent state above the homepage photo hero; the home composition depicts only the new feature section with the global header for scale. The links and control shapes in the presentation source illustrate their production counterparts; Development must wire real route, filter, download, and official source URLs.

## Tokens and components

| Role | Decision |
| --- | --- |
| Core palette | Midnight `#00142f`, evidence blue `#0a315f`, link blue `#003d8d`, sunrise gold `#ffb900`, ivory `#f5f1e8`, paper `#fffdfa`, ink `#102036`, secondary `#4b5b6a`; emergency red stays `#b42525` only in the global action. |
| Type | Preserve vendored Inter for navigation, body, labels, amounts, and tabular numbers. Use Georgia bold for large editorial page phrases and the selected official title; it is a system serif with no new dependency. Do not set long tables or controls in serif. Desktop page phrase 52–55/1.05, mobile 35–36/1.08; selected title 35/1.13 desktop and 24/1.15 mobile; body 15–16 desktop, at least 12 mobile; utility labels at least 11 mobile. |
| Space and depth | 58px desktop inset, 17px mobile inset; 8/12/18/28/40px spacing rhythm. One 5px gold edge on the active evidence surface; paper folio uses a 26px cut corner and a hard 13px navy offset shadow. Only the selected folio and population snapshot lift from their field. |
| Controls | 46px desktop and at least 44px mobile targets; 5–6px radius on global controls, square content surfaces. Text links stay underlined. No icons are needed beyond native search/menu and directional arrows. Status is written out with a date. |
| Texture | A faint 28px paper ruling in the folio and one oversized low-opacity copy of the actual brand mark on navy. Both are decorative and `aria-hidden`. No new photographs, maps, coordinates, or fabricated progress. |

### Statistics

The first view presents **16,425 people · 2024 POPCEN**, the nine-point observation line, and two distinct source roles. The 2024 chart point links to the PSA Kabugao PSGC record; the five-measure 2024 snapshot cites the canonical PSA OpenSTAT datasets. Supporting measures remain 16,411 household population, 3,662 households, 929.88 km² land area, and 17.7 people/km² rounded from 17.6636. Source dates and citation/export actions remain available. The full nine-row table follows the plotted view, with each observation's source link and exact value: 1960 5,961; 1970 7,358; 1980 9,600; 1990 11,198; 2000 13,985; 2010 16,170; 2015 15,537; 2020 16,215; 2024 16,425. The plot uses a true 0–18,000 linear scale; the line joins known counts and does not claim annual estimates.

**States and motion:** default selects 2024. All nine marks and readable axes exist from first paint. On entry, one gold stroke may draw over a faint already-visible static line in 500ms ease-out; labels, marks, selected 2024 value, source actions, and the complete text table never wait for it. There is no replay or count-up. Hover previews a point; click/tap or Enter/Space pins it; focus gives a 3px visible ring and presents its year/value/source. Selection changes the point emphasis and pinned panel in 140ms with no chart reflow. If CSS or JavaScript fails, show the full static line and table. `prefers-reduced-motion: reduce` disables the draw and selection transition, leaving a fully visible chart.

**Mobile:** title, source-dated 2024 value, and the chart enter the first viewport; the four snapshot measures become a two-column folio, while the exact nine values and linked full table remain below. Do not shrink any touch target to match the plotted dot; place an invisible 44px hit area or use adjacent year controls.

### Public Works

The left index is the scanning instrument; the selected right folio is the full official record. Each index entry immediately shows reference or its explicit absence, published place/category, source-reported status with date, typed amount or explicit unavailability, and a direct official link. The selected folio adds the exact official title, all published amount types, contractor, implementing office, publisher, review/source note, and the source action. The example is 23PB0014, with **Completed as reported 7 December 2023** and **amount type unavailable in the reviewed source**. The next visible examples retain 23PB0015 **₱67,550,000 contract amount** and 23PB0017 **₱49,000,000 ABC**; 23PB0017's separate awarded contract amount remains in its full selected record. Amount types must never be conflated with spend or each other.

All 13 entries, search, category/year/place/status filters, active count, evidence-date sort, CSV/JSON downloads, direct official URLs, and the separate historical appropriation section remain. An appropriation is not proof of award, start, or completion. A reported completion date is historical source evidence, not a present-condition inspection.

**States and motion:** desktop index selection changes the highlighted row and folio content together, with a 160ms opacity shift and no slide across the screen. The selected row has a 5px gold edge plus text and background differences; hover only changes its background. Focus uses a 3px high-contrast outline. If a filter removes the selected record, focus the first remaining visible record; if none remain, show an explicit “No records match these filters” state and a Clear filters action. Keep source links separate from row-selection buttons. Loading is unnecessary for this local dataset.

**Mobile:** the first selected folio follows search/filter controls, then compact record rows. Each later row keeps source/status/typed amount visible while a 44px `details/summary` or button opens its exact unabridged official title and additional details in place. 23PB0015 is the long-title stress case. On selection/expansion, retain scroll position and visible source action; do not turn the rows into a horizontal table. Filters and sort use labeled disclosures; download actions remain reachable.

### Homepage feature

The blue population surface and paper Works folio meet on one shared top and bottom edge, with matching internal gutters and route actions on a common baseline. Statistics shows the real 2024 count, an accurate nine-observation mini line, an official PSA OpenSTAT action, and a route to the full series. Works shows the 13-record entry point and one sourced example, 23PB0014, with status/date and explicit amount unavailability. Each whole feature has a clear route action; official source links remain separate. The global home photo hero and task navigation remain where they are.

**States and motion:** route and source links use underline and focus changes only; the mini line is static. The two surfaces remain fixed. **Mobile:** both panels share the same width and sit directly together with no offset; the white Works panel has a straight, square top-right corner and a full-width meeting edge. On the homepage feature, the folio cut corner is desktop-only. Both route actions and both official-source actions remain visible in normal reading order.

## Visual critique and delivery check

The first rendered pass left too much blank paper in the desktop Works folio, crowded the source and disclosure controls on the mobile rows, and omitted a direct PSA action from the home feature. Robin then identified an accidental-looking 28px stagger between the home panels. The revised home spread shares top and bottom edges, matched panel height and gutters, and a route-action baseline on desktop; mobile uses equal-width panels with a clean join. The result uses one actual Kabugao brand motif, one plot of verified observations, and a single selected record folio rather than repeating equal cards. The remaining risk is that the dark index's small secondary text could be reduced during implementation; hold the type sizes and contrast above, then compare 1440px and 390px screenshots against these comps.

**Home alignment QA, final exports:** at 1440px the page is 1440px wide; headline and first panel start at x=58px; both panels have the same top and bottom positions and 390px height; content gutters are 34px; route-action bottoms match exactly. At 390px the headline and both panels start at x=17px; each panel is 356px wide with a 17px content gutter, and the blue bottom meets the white top exactly. Neither composition has horizontal overflow. The desktop white panel retains its folio corner; mobile uses a square corner and straight shared edge.

Self-review against the anti-slop rubric: **2/10 genericness, 8/10 distinctiveness, 9/10 implementation readiness**. The main tradeoff is added CSS care for the aligned home spread and reduced-motion plot; no new runtime package or image generation is required. Development can implement this with the existing React, CSS, local Inter fonts, brand SVG asset, and population/projects data modules. The design requires a focused keyboard and narrow-screen check before release.
