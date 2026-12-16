import { useState } from "react";
import { Link } from "react-router-dom";
import {
  POPULATION_OBSERVATIONS,
  POPULATION_RETRIEVED,
  POPULATION_SOURCES,
  KABUGAO_2024_CITATION,
  KABUGAO_2024_SNAPSHOT,
  KABUGAO_2024_SNAPSHOT_SOURCES,
} from "../data/population";

const CHART = { width: 720, height: 320, left: 64, right: 22, top: 26, bottom: 54, maximum: 18000 };
const Y_TICKS = [0, 6000, 12000, 18000] as const;

function chartPoint(index: number, population: number) {
  const plotWidth = CHART.width - CHART.left - CHART.right;
  const plotHeight = CHART.height - CHART.top - CHART.bottom;
  return {
    x: CHART.left + (index / (POPULATION_OBSERVATIONS.length - 1)) * plotWidth,
    y: CHART.top + (1 - population / CHART.maximum) * plotHeight,
  };
}

function PopulationChart({ selectedYear, setSelectedYear }: { selectedYear: number; setSelectedYear: (year: number) => void }) {
  const selected = POPULATION_OBSERVATIONS.find((observation) => observation.year === selectedYear)!;
  const selectedSource = POPULATION_SOURCES[selected.source];
  const points = POPULATION_OBSERVATIONS.map((observation, index) => ({
    ...observation,
    ...chartPoint(index, observation.population),
  }));
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <figure className="stats-chart" aria-labelledby="population-chart-title">
      <div className="stats-chart__heading"><h2>Population observations</h2><span>9 verified counts · 1960–2024</span></div>
      <svg
        className="stats-chart__svg"
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        role="img"
        aria-labelledby="population-chart-title"
        aria-describedby="population-chart-desc"
      >
        <title id="population-chart-title">Kabugao population observations from 1960 to 2024</title>
        <desc id="population-chart-desc">
          A line chart of selected official census and POPCEN observations. The full values and sources are in the table below.
        </desc>
        {Y_TICKS.map((tick) => {
          const y = chartPoint(0, tick).y;
          return (
            <g key={tick}>
              <line className="stats-chart__grid" x1={CHART.left} x2={CHART.width - CHART.right} y1={y} y2={y} />
              <text className="stats-chart__axis" x={CHART.left - 10} y={y + 4} textAnchor="end">
                {tick.toLocaleString("en-PH")}
              </text>
            </g>
          );
        })}
        <polyline className="stats-chart__line-base" points={line} fill="none" stroke="#ffb900" strokeWidth="4" />
        <polyline className="stats-chart__line" points={line} />
        {points.map((point, index) => (
          <g className="stats-chart__observation" data-step={index} data-year={point.year} key={point.year} onMouseEnter={() => setSelectedYear(point.year)} onClick={() => setSelectedYear(point.year)}>
            <circle className={`stats-chart__point${point.year === selectedYear ? " is-selected" : ""}`} cx={point.x} cy={point.y} r={point.year === selectedYear ? 8 : 5} />
            <text className="stats-chart__year" x={point.x} y={CHART.height - 22} textAnchor="middle">
              {point.year}
            </text>
          </g>
        ))}
      </svg>
      <div className="stats-chart__selected" role="region" aria-label="Selected population observation" aria-live="polite">
        <div><span>Selected point / {selected.year}</span><p><strong>{selected.population.toLocaleString("en-PH")} people</strong></p></div>
        <div><span>Chart point · {selected.year === 2024 ? "PSA PSGC" : selectedSource.label}</span><a href={selectedSource.href} target="_blank" rel="noreferrer">Open point source ↗</a></div>
      </div>
    </figure>
  );
}

function SnapshotActions() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(KABUGAO_2024_CITATION);
      setCopyStatus("Citation copied.");
    } catch {
      setCopyStatus("Copy is unavailable. Use the source links below.");
    }
  }

  return (
    <div className="stats-snapshot__actions">
      <button className="stats-snapshot__copy" type="button" onClick={() => void copyCitation()}>
        Copy citation
      </button>
      <a className="stats-snapshot__csv" href="/data/kabugao-2024-snapshot.csv" download>
        Download CSV
      </a>
      <p className="stats-snapshot__status" role="status">{copyStatus}</p>
    </div>
  );
}

function Snapshot() {
  return (
    <section className="stats-snapshot" aria-label="Kabugao 2024 snapshot">
      <div className="stats-snapshot__head">
        <p className="stats__kicker">2024 snapshot</p>
        <h2 id="snapshot-title">Kabugao, in one checked record.</h2>
        <p>
          A compact reading of the 2024 POPCEN record. The values below remain a static, source-linked reference;
          they are not a forecast or a replacement for the full tables.
        </p>
      </div>

      <dl className="stats-snapshot__ledger">
        {KABUGAO_2024_SNAPSHOT.map((metric) => (
          <div className="stats-snapshot__metric" key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>
              {metric.exactValue ? <data value="17.6636" aria-label={metric.exactValue}>{metric.value}</data> : metric.value}
            </dd>
            <span>{metric.detail}</span>
          </div>
        ))}
      </dl>

      <div className="stats-snapshot__provenance">
        <div>
          <h3>Provenance, not a black box</h3>
          <p>
            <strong>PSA OpenSTAT</strong> is the canonical source. Philippine Data Explorer / BetterGov.ph is the
            discovery and selection layer used to locate the matching official datasets.
          </p>
          <p className="stats-snapshot__dates">
            Source updated 12 August 2026 · Snapshot retrieved 9 September 2026 · Coverage checked 11 September 2026.
          </p>
        </div>
        <ul className="stats-snapshot__source-list">
          {KABUGAO_2024_SNAPSHOT_SOURCES.map((source) => (
            <li key={source.label}>
              <span>{source.label}</span>
              <a href={source.betterGov} target="_blank" rel="noreferrer">
                {source.label}: BetterGov dataset
              </a>
              <a href={source.openStat} target="_blank" rel="noreferrer">
                {source.label}: PSA OpenSTAT
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StatisticsPage() {
  const [selectedYear, setSelectedYear] = useState(2024);

  return (
    <>
      <section className="fieldbook-stats" aria-labelledby="statistics-title">
        <div className="shell fieldbook-stats__grid">
          <div className="fieldbook-stats__lead">
            <p className="fieldbook-eyebrow">Kabugao statistics / verified observations</p>
            <h1 id="statistics-title">A place, counted over time.</h1>
            <p>Nine published census and POPCEN counts, from 1960 to 2024. The line connects recorded observations only.</p>
            <strong className="fieldbook-stats__number">16,425</strong>
            <p className="fieldbook-stats__number-label">people in 2024 · POPCEN</p>
            <p className="fieldbook-stats__official">2024 snapshot: PSA OpenSTAT · updated 12 Aug 2026<br /><a href={KABUGAO_2024_SNAPSHOT_SOURCES[0].openStat} target="_blank" rel="noreferrer">Open the official population source ↗</a></p>
          </div>
          <PopulationChart selectedYear={selectedYear} setSelectedYear={setSelectedYear} />
        </div>
      </section>
      <div className="shell fieldbook-stats__snapshot"><Snapshot /></div>
      <section className="section stats" aria-labelledby="statistics-record-title">
        <div className="shell">
          <h2 id="statistics-record-title">Inspect every observation</h2>
          <p className="stats__introduction">Each year has its own source. The 2024 chart point uses PSA PSGC; the five-measure snapshot uses PSA OpenSTAT. Missing years are not estimated.</p>
          <div className="stats-chart__keys" aria-label="Choose a population observation">
            {POPULATION_OBSERVATIONS.map((observation) => <button key={observation.year} type="button" aria-label={`${observation.year}: ${observation.population.toLocaleString("en-PH")} people`} aria-pressed={observation.year === selectedYear} onClick={() => setSelectedYear(observation.year)} onFocus={() => setSelectedYear(observation.year)}><strong>{observation.year}</strong><span>{observation.population.toLocaleString("en-PH")}</span></button>)}
          </div>
          <div className="stats__quick-actions"><a href="#population-records">Open nine-row source table ↗</a><SnapshotActions /><a href={KABUGAO_2024_SNAPSHOT_SOURCES[0].openStat} target="_blank" rel="noreferrer">PSA OpenSTAT sources ↗</a></div>

          <div className="stats__body">
            <div className="stats__table-wrap" id="population-records">
              <table className="stats-table" aria-label="Selected official census and POPCEN observations, 1960 to 2024">
                <caption>Selected official population observations for Kabugao</caption>
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Population</th>
                    <th scope="col">Source record</th>
                  </tr>
                </thead>
                <tbody>
                  {POPULATION_OBSERVATIONS.map((observation) => {
                    const source = POPULATION_SOURCES[observation.source];
                    return (
                      <tr key={observation.year}>
                        <td>{observation.year}</td>
                        <td>{observation.population.toLocaleString("en-PH")}</td>
                        <td>
                          <a href={source.href} target="_blank" rel="noreferrer">
                            {source.label}
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <aside className="stats__sources" aria-labelledby="statistics-sources-title">
              <h2 id="statistics-sources-title">Sources and method</h2>
              <p>
                Counts are observations from the cited publications, not annual estimates. Candidate values without a directly verified source document are withheld.
              </p>
              <ul>
                {Object.values(POPULATION_SOURCES).map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noreferrer">
                      {source.label}
                    </a>
                    <span>{source.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="stats__retrieved">Retrieved {POPULATION_RETRIEVED}.</p>
              <Link className="btn btn--solid" to="/government/barangays">
                All 21 barangays →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="indicators-title">
        <div className="shell">
          <h2 id="indicators-title">More dated indicators</h2>
          <p className="section__body">
            Each figure carries its period and source. Nothing here is estimated or projected.
          </p>
          <div className="directory-list">
            <article className="directory-item">
              <h3>Registered voters — 12,081</h3>
              <p>2025 national and local elections, across 27 clustered precincts.</p>
              <p className="directory-item__meta">
                Source: COMELEC data via{" "}
                <a href="https://halalanresults.abs-cbn.com/local/apayao/kabugao" target="_blank" rel="noreferrer">
                  ABS-CBN Halalan
                  <span aria-hidden="true"> ↗</span>
                </a>{" "}
                · <Link to="/elections">2025 elections archive</Link>
              </p>
            </article>
            <article className="directory-item">
              <h3>Schools and learners — 40 schools, 3,699 learners</h3>
              <p>School year 2024–25: 38 public and 2 private schools.</p>
              <p className="directory-item__meta">
                Source: DepEd data via{" "}
                <a href="https://www.teacherph.com/schools/apayao/kabugao-capital" target="_blank" rel="noreferrer">
                  TeacherPH mirror
                  <span aria-hidden="true"> ↗</span>
                </a>{" "}
                · <Link to="/schools">Schools directory</Link>
              </p>
            </article>
            <article className="directory-item">
              <h3>Land area — 935.12 km²</h3>
              <p>21 barangays in the Cordillera highlands of Apayao.</p>
              <p className="directory-item__meta">
                Source: PSA PSGC record · <Link to="/government/barangays">Barangay directory</Link>
              </p>
            </article>
            <article className="directory-item">
              <h3>Income class — 1st class</h3>
              <p>Municipal income classification for Kabugao.</p>
              <p className="directory-item__meta">
                Source: Department of Finance Order 074.2024
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
