import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import {
  BARANGAY_OFFICIALS_NOTE,
  EXECUTIVE,
  NEXT_BARANGAY_ELECTION,
  OFFICIALS_RETRIEVED,
  OFFICIALS_SOURCE_URL,
  OFFICIALS_TERM,
  SANGGUNIAN,
} from "../data/officials";
import { metaFor } from "../lib/seo";

export function OfficialsPage() {
  const meta = metaFor("/government/officials");

  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow={`Government · ${OFFICIALS_TERM} term`}
        title="Elected municipal officials"
        description={`Kabugao is governed by an elected mayor and vice mayor, with a Sangguniang Bayan of eight elected members, serving the ${OFFICIALS_TERM} term. This list comes from the municipality's own government platform.`}
        breadcrumbs={meta.breadcrumbs}
        badges={<em className="pill">Partial list · source: Municipality of Kabugao eLGU</em>}
      />

      <section className="section" aria-labelledby="exec-title">
        <div className="shell">
          <h2 id="exec-title">Executive</h2>
          <ul className="kv-roster kv-roster--exec">
            {EXECUTIVE.map((o) => (
              <li className="kv-roster__row" key={o.name}>
                <span className="kv-roster__post">{o.position}</span>
                <span className="kv-roster__name">{o.name}</span>
              </li>
            ))}
          </ul>

          <h2 className="kv-roster-h2" id="sb-title">
            Sangguniang Bayan
          </h2>
          <p className="section__body">
            Eight elected members. The ex-officio members — the Liga ng mga Barangay president and the
            Sangguniang Kabataan federation president — are not published on the municipality's platform,
            so they are not listed here.
          </p>
          <ul className="kv-roster kv-roster--sb">
            {SANGGUNIAN.map((o) => (
              <li className="kv-roster__row" key={o.name}>
                <span className="kv-roster__name">{o.name}</span>
                <span className="kv-roster__post">Sangguniang Bayan Member</span>
              </li>
            ))}
          </ul>

          <p className="section__note">
            Source:{" "}
            <a href={OFFICIALS_SOURCE_URL} target="_blank" rel="noreferrer">
              Municipality of Kabugao eLGU
            </a>{" "}
            (Department of Information and Communications Technology), retrieved {OFFICIALS_RETRIEVED}.
            Cross-checked against reported COMELEC results for the May 2025 elections.
          </p>

          <aside className="notice" id="elections">
            <h3>Next barangay and SK elections: {NEXT_BARANGAY_ELECTION.label}</h3>
            <p>
              {BARANGAY_OFFICIALS_NOTE.election} Source:{" "}
              <a href={NEXT_BARANGAY_ELECTION.sourceUrl} target="_blank" rel="noreferrer">
                LawPhil — Republic Act 12326
              </a>
              , last checked {NEXT_BARANGAY_ELECTION.lastChecked}; Official Gazette copy still to
              be obtained. The 2025 results behind this list are partial, unofficial media-mirror
              aggregates of COMELEC data — not the official canvass.
            </p>
          </aside>

          <aside className="notice">
            <h3>Barangay officials are not listed yet</h3>
            <p>
              A current, publicly citable roster for Kabugao's 21 barangays was not available in the
              official sources checked. We explain what was reviewed, and why we are not repeating an
              unverified list, on the <Link to="/government/barangays">barangays page</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
