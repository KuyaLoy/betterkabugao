import { Link, useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { SearchPanel } from "../components/SearchPanel";
import { siteContent } from "../app/site-content";
import { BARANGAYS } from "../data/barangays";
import { EXECUTIVE, OFFICIALS_TERM } from "../data/officials";
import { RECOVERY_LINKS, metaFor } from "../lib/seo";

/** /government — hub page: an editorial wayfinding list into the real
 *  government destinations, never a redirect and never a card wall. */
export function GovernmentPage() {
  const meta = metaFor("/government");
  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow="Kabugao, Apayao"
        title="Government of Kabugao"
        description="Who governs Kabugao, and the 21 barangays that make it up."
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <p className="kv-intro">
            Start with the people and the places that make up the municipal government. Each section
            opens its own page; anything still being verified is labelled so.
          </p>
          <ul className="kv-guide">
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/government/officials">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Elected officials</span>
                  <span className="kv-guide__desc">
                    Mayor {EXECUTIVE[0].name.split(" ").slice(-1)}, the vice mayor and the eight elected
                    Sangguniang Bayan members for {OFFICIALS_TERM}.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/government/barangays">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">All {BARANGAYS.length} barangays</span>
                  <span className="kv-guide__desc">
                    Population, PSGC code, coordinates, schools and directions — each barangay with its
                    own page and map.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/pondo">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Pondo at Proyekto</span>
                  <span className="kv-guide__desc">
                    Public money labelled by kind — spent, appropriated, tender ceiling — each traced
                    to its official source and never added together.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

/** /transparency — real records, labelled by kind; no empty schema. */
export function TransparencyPage() {
  const meta = metaFor("/transparency");
  const { transparency } = siteContent;

  return (
    <>
      <PageHeader
        variant="hero"
        eyebrow={transparency.kicker}
        title={transparency.title}
        description={transparency.body}
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <ul className="kv-guide">
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/pondo">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Pondo at Proyekto</span>
                  <span className="kv-guide__desc">
                    Three separate money records — BLGF FY2023 fund spent, FY2026 bridge
                    appropriation, PhilGEPS CCTV tender ceiling — labelled by kind, never summed.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/projects">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Public Works Watch</span>
                  <span className="kv-guide__desc">
                    Selected source-linked project records; amounts keep their official type and date.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/statistics">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Statistics</span>
                  <span className="kv-guide__desc">
                    Selected official population observations, 1960–2024, with sources.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          </ul>
          <div className="sources">
            <h3>{transparency.sourcesTitle}</h3>
            <ul>
              {transparency.sources.map((source) => (
                <li key={source.label}>
                  <a href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/** /about */
export function AboutPage() {
  const meta = metaFor("/about");
  const { mission, costs, developer } = siteContent;

  return (
    <>
      <PageHeader
        variant="hero"
        eyebrow={mission.kicker}
        title={mission.title}
        description={mission.body}
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell split">
          <div>
            <h2>How this is funded</h2>
            <p className="section__body">
              No public money is involved. The domain was paid for personally by the developer; hosting runs
              on a free tier. {mission.networkNote}
            </p>
            <h3 className="sub-head">Who builds it</h3>
            <p className="section__body">
              {developer.name} — {developer.role.toLowerCase()}. Contributions are welcome through the{" "}
              <a href={siteContent.links.repository} target="_blank" rel="noreferrer">
                open-source repository
              </a>
              .
            </p>
            <h3 className="sub-head">Corrections</h3>
            <p className="section__body">
              If a figure here is wrong, we want to fix it. Open an issue on GitHub with the correct value
              and its source, and it will be corrected with attribution.
            </p>
          </div>
          <div className="cost-panel cost-panel--light">
            <div className="cost-row cost-row--zero">
              <span className="cost-row__label">{costs.toPeople.label}</span>
              <span className="cost-row__value">{costs.toPeople.value}</span>
            </div>
            <div className="cost-row cost-row--build">
              <span className="cost-row__label">{costs.toBuild.label}</span>
              <span className="cost-row__value">{costs.toBuild.value}</span>
            </div>
            <p className="cost-panel__note">{costs.toBuild.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}

/** /search — grouped results, and useful before anything is typed. */
export function SearchPage() {
  const meta = metaFor("/search");
  return (
    <>
      <PageHeader
        variant="hero"
        eyebrow="Search"
        title="Find anything published here"
        description={`The ${BARANGAYS.length} barangays, the elected municipal officials, the published emergency hotlines and every page. A query can be shared as a link: /search?q=poblacion`}
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <SearchPanel />
        </div>
      </section>
    </>
  );
}

/**
 * 404 — a recovery screen, not a joke page.
 *
 * A visitor here has usually mistyped an address or followed a stale link from
 * Facebook. The search box and the six links are the whole point: the links are
 * ordinary anchors, so they work even when the box does not.
 */
export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        variant="hero"
        eyebrow="404"
        title="That page does not exist"
        description="The address may be mistyped, or the page may never have existed. Search the site below, or go straight to one of these."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]}
      />
      <section className="section">
        <div className="shell">
          <div className="recover">
            {/* A real GET form. The CSP now allows `form-action 'self'`, so a
                submission works even with scripting off; the handler still
                intercepts it to keep the navigation client-side when it can.
                Every link below is a plain anchor regardless: the box can fail
                and the page still works. */}
            <form
              className="recover__form"
              method="get"
              action="/search"
              onSubmit={(event) => {
                event.preventDefault();
                const q = new FormData(event.currentTarget).get("q");
                const query = typeof q === "string" ? q.trim() : "";
                navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
              }}
            >
              <label className="recover__label" htmlFor="notfound-q">
                Search BetterKabugao
              </label>
              <div className="recover__row">
                <input
                  id="notfound-q"
                  className="recover__input"
                  type="search"
                  name="q"
                  placeholder="A barangay, an official, a hotline…"
                  autoComplete="off"
                />
                <button className="btn btn--solid" type="submit">
                  Search
                </button>
              </div>
            </form>

            <nav className="recover__links" aria-labelledby="recover-title">
              <h2 id="recover-title">Or go straight to</h2>
              <ul className="plain-list">
                {RECOVERY_LINKS.filter((link) => link.to !== "/search").map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                    <span className="plain-list__meta">{link.to}</span>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
