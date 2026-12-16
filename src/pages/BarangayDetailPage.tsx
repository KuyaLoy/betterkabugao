import { Link, useParams } from "react-router-dom";
import { MapView } from "../components/MapView";
import { PageHeader } from "../components/PageHeader";
import {
  BARANGAYS,
  BARANGAY_CENSUS,
  directionsLink,
  findBarangay,
  formatCoordinates,
  mapLink,
  nearest,
  populationRank,
  populationShare,
} from "../data/barangays";
import { BARANGAY_OFFICIALS_NOTE } from "../data/officials";
import { metaFor } from "../lib/seo";

const PLACE_LABEL: Record<string, string> = {
  quarter: "Town centre",
  village: "Village",
  hamlet: "Hamlet",
};

export function BarangayDetailPage() {
  const { slug } = useParams();
  const barangay = findBarangay(slug);

  if (!barangay) {
    return (
      <>
        <PageHeader
          title="Barangay not found"
          description="That barangay does not exist in Kabugao."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Government", href: "/government" },
            { label: "Barangays", href: "/government/barangays" },
            { label: "Not found" },
          ]}
        />
        <section className="section">
          <div className="shell">
            <p className="section__body">
              Kabugao has {BARANGAYS.length} barangays.{" "}
              <Link to="/government/barangays">See the full list</Link>.
            </p>
          </div>
        </section>
      </>
    );
  }

  const meta = metaFor(`/government/barangays/${barangay.slug}`);
  const rank = populationRank(barangay);
  const neighbours = nearest(barangay);

  return (
    <>
      {/* Design slice: a barangay page as a ledger entry. Place name in serif,
          the population as the largest figure, facts as a ruled table, and
          every source in the margin rail beside the claim it supports. */}
      <div className="ledger-page">
        <div className="shell">
          <nav className="ledger-crumbs" aria-label="Breadcrumb">
            <ol>
              {meta.breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`}>
                  {crumb.href ? <Link to={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                  {index < meta.breadcrumbs.length - 1 ? <span aria-hidden="true"> / </span> : null}
                </li>
              ))}
            </ol>
          </nav>

          <div className="ledger-sec__grid">
            <div className="ledger-sec__main">
              <h1 className="ledger-page__title">{barangay.name}</h1>
              <p className="ledger-page__standfirst">
                {PLACE_LABEL[barangay.place]} in Kabugao, Apayao
                {barangay.oldName ? <>, also recorded under its former name, {barangay.oldName}</> : null}.
                {" "}It is the {rank === 1 ? "largest" : `${rank}th largest`} of the municipality&rsquo;s{" "}
                {BARANGAYS.length} barangays by population.
              </p>

              <p className="ledger-page__answer">
                <strong>{barangay.population.toLocaleString("en-PH")}</strong>
                <span>residents, {BARANGAY_CENSUS} — {populationShare(barangay)} of Kabugao</span>
              </p>

              <table className="ledger-facts ledger-facts--wide">
                <caption className="ledger-facts__caption">Recorded facts</caption>
                <tbody>
                  <tr><th scope="row">PSGC code</th><td>{barangay.psgc}</td></tr>
                  <tr><th scope="row">Coordinates</th><td>{formatCoordinates(barangay)}</td></tr>
                  <tr><th scope="row">Classification</th><td>{PLACE_LABEL[barangay.place]}</td></tr>
                  {barangay.oldName ? (
                    <tr><th scope="row">Former name</th><td>{barangay.oldName}</td></tr>
                  ) : null}
                </tbody>
              </table>

              <p className="ledger-page__actions">
                <a href={mapLink(barangay)} target="_blank" rel="noreferrer">View {barangay.name} on the map</a>
                {" · "}
                <a href={directionsLink(barangay)} target="_blank" rel="noreferrer">Directions to {barangay.name}</a>
              </p>

              <h2 className="ledger-sec__title ledger-sec__title--small">
                {barangay.schools.length > 1 ? "Schools" : "School"} recorded here
              </h2>
              {barangay.schools.length > 0 ? (
                <ul className="ledger-list">
                  {barangay.schools.map((school) => <li key={school}>{school}</li>)}
                </ul>
              ) : (
                <p className="ledger-sec__lede">
                  No school is mapped in {barangay.name} yet. That may mean none exists,
                  or that OpenStreetMap has not recorded it.
                </p>
              )}

              <h2 className="ledger-sec__title ledger-sec__title--small">Nearest barangays</h2>
              <table className="ledger-index">
                <tbody>
                  {neighbours.map(({ barangay: other, km }) => (
                    <tr key={other.slug}>
                      <th scope="row"><Link to={`/government/barangays/${other.slug}`}>{other.name}</Link></th>
                      <td className="ledger-num">{km.toFixed(1)} km</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="ledger-page__actions">
                <Link to="/government/barangays">All {BARANGAYS.length} barangays</Link>
              </p>
            </div>

            <aside className="ledger-rail" aria-label="Sources and notes">
              <p className="ledger-rail__note">
                Population: Philippine Statistics Authority, {BARANGAY_CENSUS}. PSGC code
                verified against PSA records. Coordinates, schools and distances from
                OpenStreetMap place records; distances are straight-line, not road distance.
              </p>
              <div className="ledger-map">
                <MapView
                  slugs={[barangay.slug, ...neighbours.map(({ barangay: other }) => other.slug)]}
                  primarySlug={barangay.slug}
                  maxZoom={13}
                  height="short"
                  label={`Map showing barangay ${barangay.name} and its nearest neighbours`}
                />
                <p className="ledger-rail__note">
                  {barangay.name} and its three nearest barangays, on an OpenStreetMap
                  base (ODbL). Points only — no boundary is drawn, because no verified
                  boundary file is published yet.
                </p>
              </div>
              <div className="ledger-rail__notice">
                <h2>Officials of this barangay are not published</h2>
                <p>{BARANGAY_OFFICIALS_NOTE.body}</p>
                <p>{BARANGAY_OFFICIALS_NOTE.election}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
