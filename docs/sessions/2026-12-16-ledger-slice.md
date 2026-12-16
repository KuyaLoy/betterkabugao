# Design slice: the river ledger — 16 December 2026

## What Robin asked

Round 2 ("Kabugao Almanac") was judged AI slop by Robin, correctly: it failed
the town-swap test. A research brief proposed "the river ledger" and Robin
approved building **one slice** before any site-wide application. Robin also
sent the 925Studios AI-slop guide; its checks are included below.

## Slice scope (only this)

- Header: paper ground, Robin's dark logo asset, sentence-case nav, red
  reserved for the Emergency 911 action.
- Homepage opening: place name in a Georgia/system serif stack at reading
  size (no font download; an OFL serif can replace the stack later), a
  standfirst in Robin's concerned-citizen voice, plain search, and a ruled
  route-board table where 911 is the largest figure on the page. The Dibagat
  photograph is a captioned document in the margin rail beside a fact table
  (land area, PSGC, income class, coordinates) with sources in the rail.
- Homepage barangay index: ruled table of the 21 barangays with residents,
  source in the margin rail, map captioned as points-only (no verified
  boundary published, stated on the page).
- One interior page: **barangay detail** (chosen over Services because it
  proves the ledger best — place name, population as the answer, ruled fact
  table, sources and the unpublished-officials notice in the margin rail).
- Sections below the barangay index on the homepage are still round 2 and are
  explicitly **not** part of this slice. They still contain slop markers
  (numbered sections, audience cards, decorative chart) awaiting Robin's
  judgement on this slice before any further application.

## Anti-slop checklist (brief §5 + 925Studios), honest results

1. Town-swap — **partial pass.** The route board, Dibagat caption, PSGC,
   coordinates, barangay names/populations and Robin's name cannot move to
   another town; the ledger layout itself could. Specificity is in content,
   which is the brief's point, but Robin should judge whether it is enough.
2. Origin — **pass.** Photo (Andrew Garnett, public domain, captioned),
   figures (PSA/DOF/OSM named in rail), logo (Robin's), indigo link colour
   documented as an aken reference, not a copied motif. No invented pattern.
3. Repetition audit — **pass for slice, fail below it.** Audit script on
   built home + Poblacion: no repeated lines on Poblacion; home repeats only
   "The 21 barangays" (heading + round-2 section below) and "Sangguniang
   Bayan". 16,425 now appears once in the opening's page flow (count section
   below, round 2). The opening itself states no population figure.
4. Squint — **pass.** 911 is the largest element in the opening; population
   is the largest on the barangay page.
5. Sunlight — **pass by construction, untested on a real phone.** Dark ink
   on paper, red 911 at 2.4rem/1.7rem mobile; needs Robin's device check.
6. No costume — **pass in slice.** No Vol. 1, numbered sections, eyebrows,
   poster word, offset shadow, or all-caps nav. (Round-2 sections below
   still have them.)
7. No filler surfaces — **pass.** No cards in the slice; tables carry the
   information their area promises.
8. Chart argument — **n/a in slice; fail below.** No chart in the slice.
   The round-2 decorative chart remains further down the homepage.
9. Icon guess — **pass.** Slice uses no pictograms; words do the job.
10. Photo caption — **pass.** What, where, by whom, licence, beside the photo.
11. Colour job — **pass.** Red = emergency only; indigo = links/navigation;
    gold only inside the logo; ink/rules otherwise. Codified in CSS comments.
12. Copy deletion — **pass.** Standfirst states who keeps the record and the
    sourcing rule; route descriptions add what the label does not say.
13. Cultural accuracy — **pass.** No Isnag motif used; aken named only as a
    colour reference in CSS, not claimed as pattern or heritage content.
14. Effort symmetry — **partial.** Effort is in specificity (real table,
    captioned photo, margin citations), but the slice reuses existing data
    and one existing photo. Real community photography is still missing.
15. 925Studios: distributional convergence — **addressed.** Serif place
    typography replaces Inter-default display; Inter remains only as the
    tabular data grotesque, which is a deliberate, documented choice.
16. 925Studios: semantic colour — **pass** (see 11); no gradients anywhere
    in the slice.
17. 925Studios: real photography/custom visuals — **partial.** One real,
    credited photograph; no stock, no AI imagery. More real photos needed.
18. 925Studios: purposeful motion — **pass.** No decorative animation in
    the slice; instant state changes, visible focus, reduced-motion kept.
19. 925Studios: specific human voice — **pass.** Headline is the place name;
    standfirst is Robin's concerned-citizen position, not aspiration.
20. 925Studios: intentional variation — **pass.** Hierarchy varies by job
    (911 largest, place serif, data tabular); no uniform cards/radius.
21. 925Studios: restraint + content/visuals together + codified system —
    **pass.** Rules written into the CSS block header so defaults cannot
    creep back silently; copy and layout changed in the same commit.

Known visual defect, not hidden: on the barangay map the Magabta/Poblacion
labels overlap at this zoom, and map tiles do not load in the sandbox
screenshot (labels/points only). The map still communicates less than the
table; if Robin approves the direction, map labelling is the next fix.

## Gates

- `npm test`: contract 40/40, unit 68/68 (two unit tests updated to the new
  composition with reasons recorded in the test file; h1 is now the place
  name). Build `PRERENDER_OK 38 pages`. Typecheck and lint clean.
  Node v24 vs pinned 22 warning stands.
- Screenshots 1440/390 home + Poblacion, zero horizontal overflow, visually
  reviewed; one iteration fixed inherited all-caps table labels and mobile
  route-table squeeze.

## For Robin to judge

Does this read as a kept record of Kabugao rather than a template? Is the
serif/paper restraint beautiful enough, or too plain? Should the ledger
replace the round-2 sections below, and is a self-hosted OFL serif
(Newsreader/Source Serif) worth adding over the Georgia stack?
