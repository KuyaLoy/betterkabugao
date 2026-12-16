import { Link } from "react-router-dom";
import { MapView } from "../components/MapView";
import { TodayStrip } from "../components/TodayStrip";
import {
  BallotIcon, BusinessIcon, CalendarIcon, CountIcon, DocumentIcon, DownloadIcon,
  FamilyAbroadIcon, HotlineIcon, ResidentIcon, RidgeIcon, RiverIcon, SchoolIcon,
  SunriseIcon, VisitorIcon,
} from "../components/icons";
import { SearchTrigger } from "../components/SearchOverlay";
import { KABUGAO } from "../app/site-content";
import { BARANGAYS, BARANGAY_CENSUS } from "../data/barangays";
import { HOTLINES } from "../data/hotlines";
import { EXECUTIVE, OFFICIALS_TERM, SANGGUNIAN } from "../data/officials";
import { PUBLIC_WORKS_PROJECTS } from "../data/projects";
import { KABUGAO_2024_SNAPSHOT_SOURCES, POPULATION_OBSERVATIONS } from "../data/population";

/**
 * Homepage — design slice, "the river ledger" (Robin approved one slice
 * before any site-wide application; see the design-direction brief).
 *
 * The opening is a kept record, not a poster: place name in a text serif at
 * reading size, the resident's routes as a ruled table with the emergency
 * number largest, the Dibagat photograph as a captioned document beside a
 * fact table, and citations in a margin rail. No edition line, no numbered
 * sections, no stat rail, no figure repeated. Sections below the barangay
 * index are still round 2 and are NOT part of this slice.
 */

const HERO_WIDTHS = [480, 640, 960, 1280] as const;
const heroSrcSet = (ext: string) =>
  HERO_WIDTHS.map((w) => `/hero/dibagat-river-${w}.${ext} ${w}w`).join(", ");

const FEATURE_WORK = PUBLIC_WORKS_PROJECTS.find((project) => project.officialRef === "23PB0014")!;
const MINI_LINE = POPULATION_OBSERVATIONS.map(
  (observation, index) =>
    `${12 + (index / (POPULATION_OBSERVATIONS.length - 1)) * 616},${150 - (observation.population / 18000) * 132}`,
).join(" ");
const FIRST_COUNT = POPULATION_OBSERVATIONS[0];
const LAST_COUNT = POPULATION_OBSERVATIONS.at(-1)!;
const SMALLEST = [...BARANGAYS].sort((a, b) => a.population - b.population)[0];

const PATHWAYS = [
  { to: "/services", icon: DocumentIcon, label: "Services", sub: "Permits, certificates, deadlines — and where to transact online" },
  { to: "/government/barangays", icon: RidgeIcon, label: "Barangays", sub: `All ${BARANGAYS.length} on the map, with population and directions` },
  { to: "/government/officials", icon: BallotIcon, label: "Officials", sub: `Mayor, vice mayor and Sangguniang Bayan, ${OFFICIALS_TERM}` },
  { to: "/emergency", icon: HotlineIcon, label: "Hotlines", sub: `911 first, then ${HOTLINES.length} local offices with +63 dialling` },
  { to: "/statistics", icon: CountIcon, label: "Statistics", sub: "Nine official counts, 1960 to 2024, each with its source" },
  { to: "/schools", icon: SchoolIcon, label: "Schools", sub: "40 schools and 3,699 learners, DepEd SY 2024–25" },
] as const;

const AUDIENCES = [
  {
    title: "Residents", icon: ResidentIcon,
    body: "Hotlines, barangay pages and the services you need from the municipal government.",
    links: [
      { to: "/services", label: "Services guide" },
      { to: "/emergency", label: "Emergency hotlines" },
      { to: "/government/barangays", label: "Your barangay" },
    ],
  },
  {
    title: "Business", icon: BusinessIcon,
    body: "Permits, taxes and the deadlines that come with them — and where to transact online.",
    links: [
      { to: "/services", label: "Business permits and taxes" },
      { to: "/transparency", label: "Public records and disclosure" },
    ],
  },
  {
    title: "Visitors", icon: VisitorIcon,
    body: "Rivers, highlands and Isnag heritage — what to see and how to visit responsibly.",
    links: [
      { to: "/explore", label: "Explore Kabugao" },
      { to: "/government/barangays", label: "Barangays and directions" },
    ],
  },
  {
    title: "Family abroad", icon: FamilyAbroadIcon,
    body: "For Kabugao families overseas: numbers that dial from abroad and records you can check from anywhere.",
    links: [
      { to: "/emergency", label: "Hotlines with +63 dialling" },
      { to: "/statistics", label: "Kabugao in numbers" },
      { to: "/government/officials", label: "Elected officials" },
    ],
  },
] as const;

function SectionHead({ no, kicker, title, id }: { no: string; kicker: string; title: string; id: string }) {
  return (
    <div className="r2-head">
      <span className="r2-head__no" aria-hidden="true">{no}</span>
      <div>
        <p className="r2-head__kicker">{kicker}</p>
        <h2 id={id} className="r2-head__title">{title}</h2>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <>
      {/* ---------- Ledger opening (design slice) ---------- */}
      <section className="ledger-open" aria-labelledby="home-title">
        <div className="shell ledger-open__grid">
          <div className="ledger-open__main">
            <h1 id="home-title" className="ledger-open__title">Kabugao, Apayao</h1>
            <p className="ledger-open__standfirst">
              Public information for this municipality, kept by Robin Tapiru, a concerned
              citizen. Every figure on this site names the official source it came from;
              anything not yet verified says so instead of guessing.
            </p>
            <SearchTrigger className="ledger-search" ariaLabel="Search BetterKabugao">
              <span className="ledger-search__text">Search a barangay, an official, a hotline</span>
              <kbd className="ledger-search__key">/</kbd>
            </SearchTrigger>

            <table className="ledger-routes">
              <caption className="ledger-routes__caption">Where to go</caption>
              <tbody>
                <tr className="ledger-routes__emergency">
                  <th scope="row"><Link to="/emergency">Emergency</Link></th>
                  <td className="ledger-routes__answer">911</td>
                  <td>First, always. Then the {HOTLINES.length} local offices, in +63 form.</td>
                </tr>
                {PATHWAYS.filter((path) => path.to !== "/emergency").map((path) => (
                  <tr key={path.to}>
                    <th scope="row"><Link to={path.to}>{path.label}</Link></th>
                    <td />
                    <td>{path.sub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="ledger-rail" aria-label="About this record">
            <figure className="ledger-photo">
              <picture>
                <source type="image/avif" srcSet={heroSrcSet("avif")} sizes="(max-width: 900px) 100vw, 420px" />
                <source type="image/webp" srcSet={heroSrcSet("webp")} sizes="(max-width: 900px) 100vw, 420px" />
                <img
                  src="/hero/dibagat-river-960.jpg"
                  srcSet={heroSrcSet("jpg")}
                  sizes="(max-width: 900px) 100vw, 420px"
                  width="1280"
                  height="950"
                  fetchPriority="high"
                  alt="The Apayao river between forested mountains at Barangay Dibagat, with a sandbar and a wooden ladder on the far bank"
                />
              </picture>
              <figcaption>
                The Apayao river at Barangay Dibagat. Photograph by Andrew Garnett,
                Wikimedia Commons, public domain.
              </figcaption>
            </figure>

            <table className="ledger-facts">
              <caption className="ledger-facts__caption">The municipality</caption>
              <tbody>
                <tr><th scope="row">Land area</th><td>{KABUGAO.areaLabel}</td></tr>
                <tr><th scope="row">PSGC code</th><td>{KABUGAO.psgc}</td></tr>
                <tr><th scope="row">Income class</th><td>{KABUGAO.incomeClass}</td></tr>
                <tr><th scope="row">Coordinates</th><td>{KABUGAO.coordinatesLabel}</td></tr>
              </tbody>
            </table>
            <p className="ledger-rail__note">
              Income class per Department of Finance Order 074.2024; coordinates from
              OpenStreetMap. Not the official website of the Municipality of Kabugao.
              Independent and volunteer-run.
            </p>
          </aside>
        </div>
      </section>

      <TodayStrip />

      {/* ---------- Barangay index: the table is the design ---------- */}
      <section className="ledger-sec" aria-labelledby="barangays-title">
        <div className="shell ledger-sec__grid">
          <div className="ledger-sec__main">
            <h2 id="barangays-title" className="ledger-sec__title">The 21 barangays</h2>
            <p className="ledger-sec__lede">
              Poblacion, the town centre, is the largest. {SMALLEST.name} is the smallest.
              Each name opens that barangay&rsquo;s own page: population, PSGC code,
              schools, nearest neighbours and directions.
            </p>
            <table className="ledger-index">
              <thead>
                <tr><th scope="col">Barangay</th><th scope="col" className="ledger-num">Residents</th></tr>
              </thead>
              <tbody>
                {BARANGAYS.map((b) => (
                  <tr key={b.slug}>
                    <th scope="row"><Link to={`/government/barangays/${b.slug}`}>{b.name}</Link></th>
                    <td className="ledger-num">{b.population.toLocaleString("en-PH")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="ledger-rail" aria-label="Sources for the barangay index">
            <p className="ledger-rail__note">
              Residents: {BARANGAY_CENSUS}, Philippine Statistics Authority. The 21
              figures sum to the municipal total counted that year.
            </p>
            <div className="ledger-map">
              <MapView slugs={BARANGAYS.map((b) => b.slug)} height="tall" label={`Map of all ${BARANGAYS.length} barangays of Kabugao`} />
              <p className="ledger-rail__note">
                Barangay points on an OpenStreetMap base. No municipal boundary is
                drawn: no verified boundary file is published yet, so the map shows
                locations only. Map data © OpenStreetMap contributors (ODbL).
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- 03 The count ---------- */}
      <section className="r2-sec r2-sec--navy" aria-labelledby="count-title">
        <div className="shell">
          <SectionHead no="03" kicker="The count" title="Nine times Kabugao was counted." id="count-title" />
          <div className="r2-count">
            <div className="r2-count__big">
              <strong>{LAST_COUNT.population.toLocaleString("en-PH")}</strong>
              <span>people in {LAST_COUNT.year} · PSA OpenSTAT</span>
              <p>
                In {FIRST_COUNT.year} the count was {FIRST_COUNT.population.toLocaleString("en-PH")}. We publish
                only the nine official observations we can trace — no estimates, no projections.
              </p>
              <div className="r2-count__links">
                <Link to="/statistics">Explore the nine verified counts →</Link>
                <a href={KABUGAO_2024_SNAPSHOT_SOURCES[0].openStat} target="_blank" rel="noreferrer">Open PSA OpenSTAT ↗</a>
              </div>
            </div>
            <figure className="r2-count__chart">
              <svg viewBox="0 0 640 170" aria-hidden="true" focusable="false">
                <polyline points={MINI_LINE} fill="none" stroke="#ffb900" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="628" cy={150 - (LAST_COUNT.population / 18000) * 132} r="6" fill="#ffb900" />
              </svg>
              <figcaption>
                <span>{FIRST_COUNT.year} · {FIRST_COUNT.population.toLocaleString("en-PH")}</span>
                <span>{LAST_COUNT.year} · {LAST_COUNT.population.toLocaleString("en-PH")}</span>
              </figcaption>
            </figure>
          </div>
          <div className="r2-works">
            <RiverIcon className="r2-works__icon" />
            <div>
              <h3>Public Works Watch — {PUBLIC_WORKS_PROJECTS.length} records on file</h3>
              <p>
                Example: {FEATURE_WORK.officialRef} · Badduat, completed as reported 7 Dec 2023. Status is
                source-reported history, not a live completion check. Every record links to its official source.
              </p>
            </div>
            <Link className="r2-works__link" to="/projects">Inspect the work →</Link>
          </div>
        </div>
      </section>

      {/* ---------- 04 Whoever you are ---------- */}
      <section className="r2-sec r2-sec--white" aria-labelledby="audience-title">
        <div className="shell">
          <SectionHead no="04" kicker="Whoever you are" title="Find your way in." id="audience-title" />
          <div className="r2-aud">
            {AUDIENCES.map((audience, i) => (
              <article className={`r2-aud__card${i === 0 ? " r2-aud__card--lead" : ""}`} key={audience.title}>
                <audience.icon className="r2-aud__icon" />
                <h3>{audience.title}</h3>
                <p>{audience.body}</p>
                <ul>
                  {audience.links.map((link) => (
                    <li key={link.label}><Link to={link.to}>{link.label} →</Link></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 05 Who governs ---------- */}
      <section className="r2-sec r2-sec--sand" aria-labelledby="officials-title">
        <div className="shell">
          <SectionHead no="05" kicker={`Elected ${OFFICIALS_TERM}`} title="Who governs Kabugao." id="officials-title" />
          <div className="r2-gov">
            {EXECUTIVE.map((official) => (
              <article className="r2-gov__exec" key={official.name}>
                <SunriseIcon className="r2-gov__icon" />
                <p>{official.position}</p>
                <h3>{official.name}</h3>
              </article>
            ))}
            <div className="r2-gov__sb">
              <p className="r2-gov__sb-label">Sangguniang Bayan</p>
              <ul>
                {SANGGUNIAN.map((official) => <li key={official.name}>{official.name}</li>)}
              </ul>
            </div>
          </div>
          <p className="r2-source">
            Source: the municipality&rsquo;s DICT eLGU platform.{" "}
            <Link to="/government/officials">Full officials page →</Link>{" "}
            <Link to="/elections">How the 2025 vote went →</Link>
          </p>
        </div>
      </section>

      {/* ---------- 06 Keep / emergency ---------- */}
      <section className="r2-sec r2-sec--white" aria-labelledby="keep-title">
        <div className="shell">
          <SectionHead no="06" kicker="Keep this page" title="Numbers, deadlines, downloads." id="keep-title" />
          <div className="r2-keep">
            <Link className="r2-keep__card r2-keep__card--alert" to="/emergency">
              <HotlineIcon className="r2-keep__icon" />
              <h3>Emergency: call 911 first</h3>
              <p>Then {HOTLINES.length} local offices, published by the municipality, in +63 form so family abroad can dial.</p>
              <span>All hotlines →</span>
            </Link>
            <Link className="r2-keep__card" to="/services">
              <CalendarIcon className="r2-keep__icon" />
              <h3>Deadlines that cost money if missed</h3>
              <p>Business permit renewal, real property tax quarters, cedula — the statutory calendar in one place.</p>
              <span>Services and deadlines →</span>
            </Link>
            <Link className="r2-keep__card" to="/open-data">
              <DownloadIcon className="r2-keep__icon" />
              <h3>Take the data with you</h3>
              <p>Barangay populations and the nine counts as CSV and JSON, generated from the same records this site publishes.</p>
              <span>Open data →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
