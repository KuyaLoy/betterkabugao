/**
 * All copy and verified facts for the launch page.
 *
 * Every figure here is sourced. Nothing about budgets, contractors,
 * projects or officials is stated, because none of it is verified yet.
 */

export const KABUGAO = {
  latitude: 18.0246,
  longitude: 121.1845,
  coordinatesLabel: "18.0246° N, 121.1845° E",
  elevationLabel: "132 m",
  barangays: "21",
  population: "16,425",
  populationYear: "2024",
  psgc: "1408104000",
  incomeClass: "1st class",
  timeZone: "Asia/Manila",
} as const;

export const siteContent = {
  eyebrow: "Kabugao, Apayao",
  headline: "BetterKabugao.org",
  summary:
    "A volunteer-run civic portal for the municipality of Kabugao, Apayao — bringing its barangays, elected officials, local services and local knowledge into one place anyone can read.",

  links: {
    repository: "https://github.com/KuyaLoy/betterkabugao",
    directory: "https://lgu.bettergov.ph/",
    betterGov: "https://bettergov.ph/",
    openData: "https://data.gov.ph/",
    foi: "https://www.foi.gov.ph/",
    dilgFdp: "https://fdpp.dilg.gov.ph/",
    philGeps: "https://www.philgeps.gov.ph/",
    coa: "https://www.coa.gov.ph/",
    apayao: "https://apayao.gov.ph/",
  },

  hotline: {
    label: "Emergency",
    national: "911",
  },

  buildStatus: {
    title: "Build status",
    items: [
      { label: "Domain and hosting", state: "done" },
      { label: "Open-source repository", state: "done" },
      { label: "Barangay directory and maps", state: "done" },
      { label: "Elected municipal officials", state: "done" },
      { label: "Public project records", state: "progress" },
      { label: "Service guides and contacts", state: "done" },
      { label: "Verified public data", state: "progress" },
    ],
    footnote: "One feature ships at a time. Follow the build, or contribute, on GitHub.",
  },

  intro: {
    kicker: "What this will be",
    title: "Public information about Kabugao, in one readable place.",
    body:
      "Kabugao is a municipality of Apayao — 21 barangays in the Cordillera, home to 16,425 people (2024 POPCEN). Information about how it is governed exists, but it is scattered across national portals, PDFs and offices. BetterKabugao is being built to gather it, explain it in plain language, and keep it linked to its official source.",
    facts: [
      { value: "Apayao", label: "province, Luzon" },
      { value: KABUGAO.barangays, label: "barangays" },
      { value: KABUGAO.population, label: `residents · ${KABUGAO.populationYear} POPCEN` },
    ],
    factsSource:
      "Population: 2024 POPCEN (Philippine Statistics Authority) — the 21 barangay figures sum to this total. PSGC 1408104000. Income class: 1st class, per Department of Finance Order 074.2024. Elevation from Copernicus DEM; coordinates from OpenStreetMap.",
  },

  transparency: {
    number: "03",
    kicker: "Public records",
    title: "Public records for Kabugao",
    body:
      "Public records for Kabugao, each labelled by what kind of number it is and traced to its official source. Anything still being verified is labelled so, never filled in with a guess.",
    schemaTitle: "What each record will show",
    schemaNote: "Every figure is labelled by kind and traced to its official source.",
    schema: [
      "Title",
      "Location",
      "Source",
      "Date verified",
      "Status",
      "Public documents",
    ],
    sourcesTitle: "Sourced from",
    sources: [
      { label: "PhilGEPS — bids and awards", href: "https://www.philgeps.gov.ph/" },
      { label: "DILG Full Disclosure Policy Portal", href: "https://fdpp.dilg.gov.ph/" },
      { label: "Commission on Audit reports", href: "https://www.coa.gov.ph/" },
      { label: "Freedom of Information requests", href: "https://www.foi.gov.ph/" },
    ],
  },

  explore: {
    number: "04",
    kicker: "Explore Kabugao",
    title: "Dibagat, where the river bends.",
    body:
      "The Apayao River at Barangay Dibagat, photographed in June 2006 by Andrew Garnett. Tourism details are being verified, so no listings, fees or schedules are published yet.",
    topics: [
      "Destinations and landmarks",
      "Rivers, mountains and waterfalls",
      "Barangay profiles",
      "Heritage, history and culture",
      "Isneg language and traditions",
      "Responsible tourism guidance",
    ],
    geo: [
      { label: "Coordinates", value: KABUGAO.coordinatesLabel },
      { label: "Elevation", value: KABUGAO.elevationLabel },
    ],
  },

  services: {
    number: "05",
    kicker: "Services and public information",
    title: "What you need, without the runaround.",
    body:
      "Plain-language routing for the things residents actually need — which copy, which office, and what is still to confirm. No invented fees or hours.",
    groups: [
      { title: "Certificates and records", items: ["Birth, marriage and death records", "Barangay clearance", "Certification requests"] },
      { title: "Business and property", items: ["Business permits", "Real property tax", "Building permits"] },
      { title: "Offices and contacts", items: ["Municipal offices and hours", "Barangay officials directory", "Emergency and health contacts"] },
    ],
    note: "Fees, hours and requirements are not published until Kabugao's Citizen's Charter is obtained.",
  },

  mission: {
    kicker: "Why this exists",
    title: "Public information belongs to the public.",
    body:
      "BetterKabugao is an independent, volunteer-run civic project. It is not affiliated with, endorsed by, or speaking for the Municipality of Kabugao. Everything it publishes will name its source, so anyone can check it.",
    networkNote:
      "It is part of the BetterGov.ph volunteer network — independent Better LGU portals built for towns and cities across the Philippines, at no cost to the public.",
  },

  costs: {
    toPeople: { label: "Cost to the people of Kabugao", value: "₱0" },
    toBuild: {
      label: "Cost to build this site",
      value: "₱670",
      note: "Domain paid personally by the developer. No public funds. Hosting is on a free tier.",
    },
  },

  developer: { name: "Robin Tapiru", role: "Developer and initiator" },

  disclaimer:
    "BetterKabugao is an independent, volunteer-run civic project for Kabugao, Apayao, and part of the BetterGov.ph volunteer network. It is neither affiliated with nor endorsed by the Municipality of Kabugao, and it is not the municipality's official website.",
  sourceNote: "Published public information is sourced from official government portals.",
  license: "MIT · Content CC BY 4.0",
  version: "3.0.0",
} as const;
