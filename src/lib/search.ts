/**
 * Site search index, derived from the same data the pages render.
 *
 * Built at module scope rather than fetched, because the whole corpus is a few
 * dozen short entries — smaller than the HTTP request that would fetch it.
 */
import { BARANGAYS, populationShare } from "../data/barangays";
import { HOTLINES, formatInternational } from "../data/hotlines";
import { EXECUTIVE, NEXT_BARANGAY_ELECTION, SANGGUNIAN } from "../data/officials";
import { PONDO_RECORDS, formatPeso } from "../data/pondo";

/**
 * Result kinds, in the order the search page groups them: a concrete record
 * answers a question, an index page only points at one.
 */
export const SEARCH_KINDS = ["Barangay", "Service", "Pondo", "Official", "Hotline", "Page"] as const;

export type SearchKind = (typeof SEARCH_KINDS)[number];

/** Plural headings for the grouped results. */
export const SEARCH_KIND_LABELS: Record<SearchKind, string> = {
  Barangay: "Barangays",
  Service: "Services",
  Pondo: "Pondo at Proyekto",
  Official: "Elected officials",
  Hotline: "Emergency hotlines",
  Page: "Pages",
};

export type SearchEntry = {
  path: string;
  kind: SearchKind;
  title: string;
  summary: string;
  /** Extra terms that should match but need not be displayed. */
  keywords: string[];
  /** Ranking boost so the flagship task answers first (decision route, typed record). */
  priority?: number;
};

const PAGES: SearchEntry[] = [
  { path: "/", kind: "Page", title: "Home", summary: "Public information about Kabugao, Apayao.", keywords: ["kabugao", "apayao", "home"] },
  { path: "/government", kind: "Page", title: "Government", summary: "Officials, the Sangguniang Bayan and the 21 barangays.", keywords: ["lgu", "municipal"] },
  { path: "/government/barangays", kind: "Page", title: "All 21 barangays", summary: "Population, PSGC codes, coordinates and directions.", keywords: ["barangay", "list", "population", "psgc"] },
  { path: "/government/officials", kind: "Page", title: "Elected officials", summary: "Mayor, vice mayor and Sangguniang Bayan, 2025–2028.", keywords: ["mayor", "vice mayor", "sangguniang bayan", "councilor", "kagawad"] },
  { path: "/emergency", kind: "Page", title: "Emergency hotlines", summary: "Every published Kabugao emergency number, with +63 dialling from abroad.", keywords: ["emergency", "hotline", "911", "rescue", "police", "fire", "ambulance", "mdrrmo", "bfp", "rhu", "hospital", "tulong", "sunog", "pulis", "numero"] },
  { path: "/statistics", kind: "Page", title: "Kabugao statistics", summary: "Selected official census and POPCEN population observations, 1960–2024.", keywords: ["statistics", "population", "census", "popcen", "psa", "nso", "1960", "2024"] },
  { path: "/transparency", kind: "Page", title: "Transparency", summary: "Public records for Kabugao, each labelled by kind with its source.", keywords: ["transparency", "records", "public information", "sources"] },
  { path: "/pondo", kind: "Page", title: "Pondo at Proyekto", summary: "Public money labelled by kind — spent, appropriated, tender ceiling — never added together.", keywords: ["pondo", "budget", "funds", "projects", "proyekto", "pera"] },
  { path: "/explore", kind: "Page", title: "Explore Kabugao", summary: "Dibagat and the Apayao River — archival photograph, June 2006, Andrew Garnett.", keywords: ["tourism", "isnag", "isneg", "river", "ilog", "heritage", "dibagat river"] },
  // Title-only match for plain "Dibagat" so the barangay record stays first;
  // "Dibagat River" still lands here ahead of the Explore index page.
  { path: "/explore/dibagat-river/", kind: "Page", title: "Place guide — Dibagat River", summary: "Archival June 2006 photograph by Andrew Garnett. Access unverified; no directions, hours or fees published.", keywords: ["river place guide", "explore", "ilog", "apayao river"] },
  { path: "/services", kind: "Page", title: "Serbisyo — Services", summary: "PSA copy vs local civil registration, barangay clearance, business permit.", keywords: ["permit", "certificate", "clearance", "office", "serbisyo", "dokumento"] },
  { path: "/about", kind: "Page", title: "About", summary: "Who runs BetterKabugao, and how it is funded.", keywords: ["volunteer", "independent", "bettergov", "cost", "contact"] },
  { path: "/sitemap", kind: "Page", title: "Sitemap", summary: "Every page on the site, grouped, as ordinary links.", keywords: ["sitemap", "site map", "index", "all pages", "directory"] },
];

const BARANGAY_ENTRIES: SearchEntry[] = BARANGAYS.map((b) => ({
  path: `/government/barangays/${b.slug}`,
  kind: "Barangay",
  title: `Barangay ${b.name}`,
  summary: `${b.population.toLocaleString("en-PH")} residents · ${populationShare(b)} of Kabugao · PSGC ${b.psgc}`,
  keywords: [b.name, b.slug, b.psgc, b.place, ...(b.oldName ? [b.oldName] : []), ...b.schools],
}));

const OFFICIAL_ENTRIES: SearchEntry[] = [...EXECUTIVE, ...SANGGUNIAN].map((o) => ({
  path: "/government/officials",
  kind: "Official",
  title: o.name,
  summary: o.position,
  keywords: [o.position, "official", "elected"],
}));

/**
 * One entry per hotline office, so a search for "police" or "sunog" surfaces the
 * number itself rather than only the page that lists it.
 */
const HOTLINE_ENTRIES: SearchEntry[] = HOTLINES.map((h) => ({
  path: "/emergency",
  kind: "Hotline",
  title: `${h.abbreviation} — ${h.name}`,
  summary: `${h.purpose} ${h.numbers.map(formatInternational).join(", ")}`,
  keywords: [
    h.abbreviation, "emergency", "hotline", "number", ...h.numbers,
    ...(h.id === "bfp" ? ["sunog", "fire", "apoy"] : []),
    ...(h.id === "kmps" ? ["pulis", "police"] : []),
    ...(h.id === "mdrrmo" ? ["tulong", "rescue", "baha", "flood", "landslide"] : []),
    ...(h.id === "aph" || h.id === "rhu" ? ["ospital", "hospital", "medical", "tulong"] : []),
  ],
  priority: h.id === "mdrrmo" ? 55 : h.id === "bfp" || h.id === "kmps" ? 55 : 10,
}));

const SERVICE_ENTRIES: SearchEntry[] = [
  {
    path: "/services#birth-certificate",
    kind: "Service",
    title: "Birth certificate: which route is yours?",
    summary: "PSA copy (Route A) vs local civil registration at the LCRO (Route B) — decide before you travel.",
    keywords: ["birth certificate", "psa copy", "sertipiko", "kapanganakan", "lcro", "civil registry", "marriage certificate", "death certificate", "cenomar"],
    priority: 90,
  },
  {
    path: "/services#barangay-clearance",
    kind: "Service",
    title: "Barangay clearance",
    summary: "Personal clearance starts at your barangay hall; business clearance is part of the mayor's permit process.",
    keywords: ["barangay clearance", "clearance", "residency", "permit"],
    priority: 60,
  },
  {
    path: "/services#business-permit",
    kind: "Service",
    title: "Business permit",
    summary: "eGovPH/eLGU readiness announced November 2025 — verify in the app; otherwise municipal hall / BPLO.",
    keywords: ["business permit", "mayors permit", "egovph", "elgu", "negosyo"],
    priority: 40,
  },
];

const PONDO_ENTRIES: SearchEntry[] = PONDO_RECORDS.map((record) => ({
  path: `/pondo#${record.id}`,
  kind: "Pondo" as const,
  title: record.titleEn,
  summary: `${record.badgeEn} · ${record.amounts.map((a) => `${formatPeso(a.value)} (${a.type})`).join(" · ")}`,
  keywords: [
    "pondo", "budget", "fund", "pera", "proyekto",
    ...(record.id === "bridge-fy2026" ? ["bridge", "tulay", "appropriation", "dpwh"] : []),
    ...(record.id === "cctv-abc" ? ["cctv", "tender", "abc", "philgeps", "procurement"] : []),
    ...(record.id === "ldf-fy2023" ? ["ldf", "local development fund", "blgf", "spent", "nagastos"] : []),
  ],
  priority: record.id === "ldf-fy2023" ? 70 : 65,
}));

const ELECTION_ENTRY: SearchEntry = {
  path: "/government/officials#elections",
  kind: "Page",
  title: `Next barangay and SK elections — ${NEXT_BARANGAY_ELECTION.label}`,
  summary: `Second Monday of November 2028 under ${NEXT_BARANGAY_ELECTION.law}.`,
  keywords: ["election", "eleksyon", "barangay election", "sk", "ra 12326", "2028", "botohan"],
  priority: 50,
};

export const SEARCH_INDEX: readonly SearchEntry[] = [
  ...SERVICE_ENTRIES,
  ...PONDO_ENTRIES,
  ELECTION_ENTRY,
  ...PAGES,
  ...BARANGAY_ENTRIES,
  ...OFFICIAL_ENTRIES,
  ...HOTLINE_ENTRIES,
];

/**
 * Scores an entry against a query. Every whitespace-separated term must match
 * somewhere (AND semantics), and matches score higher the closer they are to
 * the start of the title.
 */
export function scoreEntry(entry: SearchEntry, query: string): number {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return 0;

  const title = entry.title.toLowerCase();
  const summary = entry.summary.toLowerCase();
  const keywords = entry.keywords.join(" ").toLowerCase();
  const haystack = `${title} ${summary} ${keywords}`;

  let score = 0;
  for (const term of terms) {
    if (!haystack.includes(term)) return 0;
    if (title === term) score += 120;
    else if (title.startsWith(term)) score += 80;
    else if (title.includes(term)) score += 50;
    if (keywords.includes(term)) score += 25;
    if (summary.includes(term)) score += 10;
  }
  // Prefer concrete records over index pages when scores tie.
  if (entry.kind !== "Page") score += 5;
  score += entry.priority ?? 0;
  return score;
}

/**
 * Suggested queries for the search page before anything is typed.
 *
 * Every one of these must return at least one result — a suggestion that leads
 * nowhere is worse than no suggestion — so a unit test runs each through
 * `scoreEntry`. They are drawn from terms already in the index: a barangay, a
 * position, a hotline office, a PSGC lookup, and a cultural term.
 */
export const QUICK_SEARCHES: readonly string[] = [
  "Poblacion",
  "mayor",
  "MDRRMO",
  "Sangguniang Bayan",
  "PSGC",
  "Isnag",
];

/** Scored, sorted matches for a query. Fewer than two characters matches nothing. */
export function searchSite(query: string, limit = 40): SearchEntry[] {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  return SEARCH_INDEX.map((entry) => ({ entry, score: scoreEntry(entry, trimmed) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((row) => row.entry);
}
