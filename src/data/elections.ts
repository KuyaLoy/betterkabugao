/**
 * 2025 national and local elections — Kabugao archive.
 *
 * Figures are partial, unofficial results aggregated from COMELEC data by
 * media mirrors (ABS-CBN Halalan and Rappler), 100% of 27 clustered
 * precincts reporting as of 15 May 2025. Winners match the elected
 * officials published on this site from the municipality's eLGU platform.
 * Labelled as mirror-sourced wherever shown; never presented as COMELEC's
 * official canvass.
 */

export const ELECTION_2025 = {
  date: "12 May 2025",
  registeredVoters: 12081,
  votesCast: 9975,
  clusteredPrecincts: 27,
  sources: [
    {
      label: "ABS-CBN Halalan 2025 — Kabugao, Apayao results",
      href: "https://halalanresults.abs-cbn.com/local/apayao/kabugao",
    },
    {
      label: "Rappler — Kabugao, Apayao election 2025 results",
      href: "https://ph.rappler.com/elections/2025/local-race/apayao/kabugao",
    },
  ],
  mayor: { name: "Bensmar B. Ligwang", party: "NPC", votes: 7014, note: "Ran unopposed" },
  viceMayor: [
    { name: "Frederick C. Amid", party: "Independent", votes: 4991 },
    { name: "Faby Tucjang", party: "NPC", votes: 4418 },
    { name: "Sebastian Himma", party: "Independent", votes: 266 },
  ],
} as const;
