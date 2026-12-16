import { Link } from "react-router-dom";
import { MapView } from "../components/MapView";
import { TodayStrip } from "../components/TodayStrip";
import { BusinessIcon, CountIcon, FamilyAbroadIcon, HotlineIcon, ResidentIcon, RidgeIcon, VisitorIcon } from "../components/icons";
import { SearchTrigger } from "../components/SearchOverlay";
import { KABUGAO } from "../app/site-content";
import { BARANGAYS, BARANGAY_CENSUS, BARANGAY_POPULATION_TOTAL } from "../data/barangays";
import { HOTLINES } from "../data/hotlines";
import { OFFICIALS_TERM } from "../data/officials";
import { PUBLIC_WORKS_PROJECTS } from "../data/projects";
import { KABUGAO_2024_SNAPSHOT_SOURCES, POPULATION_OBSERVATIONS } from "../data/population";

/**
 * Homepage — "Kabugao in View".
 *
 * The real place carries the design: a full-bleed, self-hosted photograph of
 * the Apayao river at Barangay Dibagat (public domain, Andrew Garnett /
 * Wikimedia Commons) fills the first viewport, with the header over it, an
 * integrated search that opens the site-wide overlay, and one Emergency 911
 * action in the header. Below the hero, one unframed task strip; then a place
 * band that pairs the copy with the live OpenStreetMap map of all 21 barangays.
 */

const HERO_WIDTHS = [480, 640, 960, 1280] as const;
const heroSrcSet = (ext: string) =>
  HERO_WIDTHS.map((w) => `/hero/dibagat-river-${w}.${ext} ${w}w`).join(", ");

const FEATURE_WORK = PUBLIC_WORKS_PROJECTS.find((project) => project.officialRef === "23PB0014")!;
const MINI_LINE = POPULATION_OBSERVATIONS.map((observation, index) => `${12 + (index / (POPULATION_OBSERVATIONS.length - 1)) * 616},${90 - (observation.population / 18000) * 80}`).join(" ");

const TASKS = [
  { to: "/government/barangays", label: "Barangays", sub: `All ${BARANGAYS.length}, on the map`, icon: "pin" },
  { to: "/government/officials", label: "Officials", sub: `Your ${OFFICIALS_TERM} leaders`, icon: "people" },
  { to: "/emergency", label: "Hotlines", sub: `911 and ${HOTLINES.length} local offices`, icon: "phone" },
  { to: "/statistics", label: "Statistics", sub: "2024 snapshot: 16,425 residents", icon: "chart" },
] as const;

function TaskIcon({ name }: { name: string }) {
  if (name === "pin") return <RidgeIcon />;
  if (name === "people") return <ResidentIcon />;
  if (name === "phone") return <HotlineIcon />;
  return <CountIcon />;
}


const AUDIENCES = [
  {
    title: "Residents",
    icon: ResidentIcon,
    body: "Hotlines, barangay pages and the services you need from the municipal government.",
    links: [
      { to: "/services", label: "Services guide" },
      { to: "/emergency", label: "Emergency hotlines" },
      { to: "/government/barangays", label: "Your barangay" },
    ],
  },
  {
    title: "Business",
    icon: BusinessIcon,
    body: "Permits, taxes and the deadlines that come with them — and where to transact online.",
    links: [
      { to: "/services", label: "Business permits and taxes" },
      { to: "/transparency", label: "Public records and disclosure" },
    ],
  },
  {
    title: "Visitors",
    icon: VisitorIcon,
    body: "Rivers, highlands and Isnag heritage — what to see and how to visit responsibly.",
    links: [
      { to: "/explore", label: "Explore Kabugao" },
      { to: "/government/barangays", label: "Barangays and directions" },
    ],
  },
  {
    title: "Family abroad",
    icon: FamilyAbroadIcon,
    body: "For Kabugao families overseas: numbers that dial from abroad and records you can check from anywhere.",
    links: [
      { to: "/emergency", label: "Hotlines with +63 dialling" },
      { to: "/statistics", label: "Kabugao in numbers" },
      { to: "/government/officials", label: "Elected officials" },
    ],
  },
] as const;

export function HomePage() {
  return (
    <>
      <section className="kv-hero" aria-labelledby="home-title">
        <picture>
          <source type="image/avif" srcSet={heroSrcSet("avif")} sizes="100vw" />
          <source type="image/webp" srcSet={heroSrcSet("webp")} sizes="100vw" />
          <img
            className="kv-hero__img"
            src="/hero/dibagat-river-1280.jpg"
            srcSet={heroSrcSet("jpg")}
            sizes="100vw"
            width="1280"
            height="950"
            fetchPriority="high"
            alt="The Apayao river winding between forested Cordillera mountains at Barangay Dibagat, Kabugao"
          />
        </picture>
        <div className="kv-hero__scrim" aria-hidden="true" />
        <div className="shell kv-hero__inner">
          <p className="kv-hero__eyebrow">Kabugao · Apayao</p>
          <h1 id="home-title" className="kv-hero__title">
            Know your Kabugao.
          </h1>
          <p className="kv-hero__sub">
            Public information for Kabugao, Apayao — its {BARANGAYS.length} barangays, elected officials, and
            emergency numbers, each traced to its source.
          </p>
          <SearchTrigger className="kv-hero__search" ariaLabel="Search BetterKabugao">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M10 2a8 8 0 1 1-4.9 14.3l-3.4 3.4-1.4-1.4 3.4-3.4A8 8 0 0 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
            </svg>
            <span className="kv-hero__search-text">Search a barangay, an official, a hotline…</span>
            <kbd className="kv-hero__search-key">/</kbd>
          </SearchTrigger>
        </div>
        <span className="kv-hero__cue" aria-hidden="true">
          Explore
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" focusable="false">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </section>

      <TodayStrip />

      <section className="kv-index" aria-labelledby="index-title">
        <div className="shell">
          <div className="kv-index__head">
            <p>What you can find here</p>
            <h2 id="index-title">Start with what you need.</h2>
          </div>
          <nav className="kv-desk" aria-label="What you can find here">
            <div className="kv-desk__inner">
              {TASKS.map((task) => (
                <Link className="kv-desk__item" to={task.to} key={task.to}>
                  <span className="kv-desk__ic">
                    <TaskIcon name={task.icon} />
                  </span>
                  <span className="kv-desk__text">
                    <span className="kv-desk__label">{task.label}</span>
                    <span className="kv-desk__sub">{task.sub}</span>
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <section className="fieldbook-home" aria-labelledby="fieldbook-home-title">
        <div className="shell">
          <p className="fieldbook-eyebrow">Kabugao / the records behind the place</p>
          <h2 id="fieldbook-home-title">Know the place. Check the record.</h2>
          <div className="fieldbook-home__spread" role="region" aria-label="The records behind the place">
            <article className="fieldbook-home__population">
              <div className="fieldbook-home__meta"><p className="fieldbook-eyebrow">Population / 2024 POPCEN</p><span>PSA OpenSTAT · updated 12 Aug 2026</span></div>
              <h3>Nine times Kabugao was counted.</h3>
              <strong className="fieldbook-home__number">16,425</strong>
              <p>people in 2024 · source: PSA OpenSTAT</p>
              <svg className="fieldbook-home__line" viewBox="0 0 640 100" aria-hidden="true" focusable="false"><polyline points={MINI_LINE} /><circle cx="628" cy={90 - (POPULATION_OBSERVATIONS.at(-1)!.population / 18000) * 80} r="5" fill="#ffb900" /></svg>
              <div className="fieldbook-home__links"><Link to="/statistics">Explore the nine verified counts ↗</Link><a href={KABUGAO_2024_SNAPSHOT_SOURCES[0].openStat} target="_blank" rel="noreferrer">Open PSA OpenSTAT ↗</a></div>
            </article>
            <article className="fieldbook-home__works">
              <p className="fieldbook-eyebrow">Public Works Watch</p>
              <h3>Inspect the work on record.</h3>
              <p className="fieldbook-home__works-count"><strong>13</strong> selected records</p>
              <div className="fieldbook-home__example"><strong>{FEATURE_WORK.officialRef} · Badduat</strong><p>Completed as reported 7 Dec 2023 · published amount type unavailable</p><a href={FEATURE_WORK.officialUrl} target="_blank" rel="noreferrer">Open official DPWH source ↗</a></div>
              <Link className="fieldbook-home__works-route" to="/projects">Open Public Works Watch ↗</Link>
            </article>
          </div>
          <p className="fieldbook-home__note">Source-reported project status is historical evidence, not a live completion check. Every record links to its official source.</p>
        </div>
      </section>

      
      <section className="audience" aria-labelledby="audience-title">
        <div className="shell">
          <div className="kv-index__head">
            <p>Whoever you are</p>
            <h2 id="audience-title">Find your way in.</h2>
          </div>
          <div className="audience__grid">
            {AUDIENCES.map((audience) => (
              <article className="audience__card" key={audience.title}>
                <audience.icon className="audience__icon" />
                <h3>{audience.title}</h3>
                <p>{audience.body}</p>
                <ul className="audience__links">
                  {audience.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to}>{link.label} →</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kv-place" aria-labelledby="place-title">
        <div className="shell kv-place__inner">
          <div className="kv-place__text">
            <h2 id="place-title" className="kv-place__title">
              Explore Kabugao&rsquo;s {BARANGAYS.length} barangays.
            </h2>
            <p className="kv-place__lede">
              Find population, location, directions, and source details for every barangay.
            </p>
            <dl className="kv-place__figs">
              <div className="kv-place__fig">
                <dt>Barangays</dt>
                <dd>{BARANGAYS.length}</dd>
              </div>
              <div className="kv-place__fig">
                <dt>Residents</dt>
                <dd>{BARANGAY_POPULATION_TOTAL.toLocaleString("en-PH")}</dd>
              </div>
              <div className="kv-place__fig">
                <dt>Land area</dt>
                <dd>{KABUGAO.areaLabel}</dd>
              </div>
            </dl>
            <Link className="btn btn--solid kv-place__link" to="/government/barangays">
              Explore the barangays →
            </Link>
            <p className="kv-place__source">
              Population: {BARANGAY_CENSUS} (Philippine Statistics Authority). Photograph: Dibagat River,
              Kabugao — Andrew Garnett / Wikimedia Commons, Public Domain. Map data &copy; OpenStreetMap
              contributors (ODbL).
            </p>
          </div>
          <div className="kv-place__map">
            <MapView
              slugs={BARANGAYS.map((b) => b.slug)}
              height="tall"
              label={`Map of all ${BARANGAYS.length} barangays of Kabugao`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
