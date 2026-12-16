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
import { BARANGAYS, BARANGAY_CENSUS, BARANGAY_POPULATION_TOTAL } from "../data/barangays";
import { HOTLINES } from "../data/hotlines";
import { EXECUTIVE, OFFICIALS_TERM, SANGGUNIAN } from "../data/officials";
import { PUBLIC_WORKS_PROJECTS } from "../data/projects";
import { KABUGAO_2024_SNAPSHOT_SOURCES, POPULATION_OBSERVATIONS } from "../data/population";

/**
 * Homepage, round 2 — "The Kabugao Almanac".
 *
 * Round 1 kept the old hero and Robin could not see a revamp. This composition
 * is deliberately unmistakable: an edition masthead, the place name set at
 * poster scale across the Dibagat River photograph, a data rail of real
 * figures, then numbered almanac sections (01–06) alternating sand, navy and
 * white. Only Robin's logo is retained from the old design; the bespoke
 * hand-drawn icons carry the wayfinding at large size.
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
const LARGEST = [...BARANGAYS].sort((a, b) => b.population - a.population).slice(0, 5);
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
      {/* ---------- Masthead + poster hero ---------- */}
      <section className="r2-hero" aria-labelledby="home-title">
        <div className="r2-hero__photo">
          <picture>
            <source type="image/avif" srcSet={heroSrcSet("avif")} sizes="100vw" />
            <source type="image/webp" srcSet={heroSrcSet("webp")} sizes="100vw" />
            <img
              className="r2-hero__img"
              src="/hero/dibagat-river-1280.jpg"
              srcSet={heroSrcSet("jpg")}
              sizes="100vw"
              width="1280"
              height="950"
              fetchPriority="high"
              alt="The Apayao river winding between forested Cordillera mountains at Barangay Dibagat, Kabugao"
            />
          </picture>
          <div className="r2-hero__scrim" aria-hidden="true" />
        </div>

        <div className="shell r2-hero__inner">
          <div className="r2-edition">
            <span>An independent civic almanac</span>
            <span className="r2-edition__mid">Apayao · Cordillera Administrative Region</span>
            <span>Vol. 1 — kept by a concerned citizen</span>
          </div>
          <p className="r2-hero__place" aria-hidden="true">KABUGAO</p>
          <h1 id="home-title" className="r2-hero__title">Know your Kabugao.</h1>
          <div className="r2-hero__row">
            <p className="r2-hero__sub">
              {BARANGAYS.length} barangays, {BARANGAY_POPULATION_TOTAL.toLocaleString("en-PH")} neighbours,
              one river system — and every public figure on this site traced to its official source.
            </p>
            <SearchTrigger className="r2-hero__search" ariaLabel="Search BetterKabugao">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M10 2a8 8 0 1 1-4.9 14.3l-3.4 3.4-1.4-1.4 3.4-3.4A8 8 0 0 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
              </svg>
              <span className="r2-hero__search-text">Search a barangay, an official, a hotline…</span>
              <kbd className="r2-hero__search-key">/</kbd>
            </SearchTrigger>
          </div>
          <p className="r2-hero__credit">Photograph: Dibagat River, Kabugao — Andrew Garnett / Wikimedia Commons, public domain.</p>
        </div>

        <div className="r2-rail">
          <div className="shell r2-rail__inner">
            <div className="r2-rail__fig"><strong>{BARANGAY_POPULATION_TOTAL.toLocaleString("en-PH")}</strong><span>residents · {BARANGAY_CENSUS}</span></div>
            <div className="r2-rail__fig"><strong>{BARANGAYS.length}</strong><span>barangays, each with its own page</span></div>
            <div className="r2-rail__fig"><strong>{KABUGAO.areaLabel}</strong><span>of Cordillera highland</span></div>
            <div className="r2-rail__fig"><strong>911</strong><span>first, always — then local offices</span></div>
            <p className="r2-rail__note">Not the official website of the Municipality of Kabugao. Independent and volunteer-run.</p>
          </div>
        </div>
      </section>

      <TodayStrip />

      {/* ---------- 01 Pathways ---------- */}
      <section className="r2-sec r2-sec--white" aria-labelledby="pathways-title">
        <div className="shell">
          <SectionHead no="01" kicker="Start here" title="What do you need today?" id="pathways-title" />
          <nav className="r2-paths" aria-label="Main sections">
            {PATHWAYS.map((path, i) => (
              <Link className="r2-path" to={path.to} key={path.to}>
                <span className="r2-path__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <path.icon className="r2-path__icon" />
                <span className="r2-path__text">
                  <span className="r2-path__label">{path.label}</span>
                  <span className="r2-path__sub">{path.sub}</span>
                </span>
                <span className="r2-path__arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* ---------- 02 Barangays ---------- */}
      <section className="r2-sec r2-sec--sand" aria-labelledby="barangays-title">
        <div className="shell">
          <SectionHead no="02" kicker="The place" title="Twenty-one barangays, one municipality." id="barangays-title" />
          <div className="r2-place">
            <div className="r2-place__index">
              <p className="r2-place__lede">
                From Poblacion&rsquo;s {LARGEST[0].population.toLocaleString("en-PH")} residents to{" "}
                {SMALLEST.name}&rsquo;s {SMALLEST.population.toLocaleString("en-PH")}, every barangay gets the
                same page: population, PSGC code, schools, nearest neighbours and directions.
              </p>
              <ol className="r2-index">
                {BARANGAYS.map((b, i) => (
                  <li key={b.slug}>
                    <Link to={`/government/barangays/${b.slug}`}>
                      <span className="r2-index__no">{String(i + 1).padStart(2, "0")}</span>
                      <span className="r2-index__name">{b.name}</span>
                      <span className="r2-index__pop">{b.population.toLocaleString("en-PH")}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="r2-source">Population: {BARANGAY_CENSUS}, Philippine Statistics Authority. The 21 figures sum to the municipal total.</p>
            </div>
            <div className="r2-place__map">
              <MapView slugs={BARANGAYS.map((b) => b.slug)} height="tall" label={`Map of all ${BARANGAYS.length} barangays of Kabugao`} />
              <p className="r2-source">Map data © OpenStreetMap contributors (ODbL).</p>
            </div>
          </div>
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
