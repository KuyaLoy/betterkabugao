import { Link, useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { SearchPanel } from "../components/SearchPanel";
import { SourceCard } from "../components/SourceCard";
import { siteContent } from "../app/site-content";
import { BARANGAYS } from "../data/barangays";
import { EXECUTIVE, OFFICIALS_TERM } from "../data/officials";
import { DEADLINES, SERVICES_SOURCES, SERVICE_GUIDES } from "../data/services";
import { ELECTION_2025 } from "../data/elections";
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
            opens its own page; records still being prepared are labelled so.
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
              <Link className="kv-guide__link" to="/transparency">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Transparency</span>
                  <span className="kv-guide__desc">
                    Public records for Kabugao — disclosure portals, FOI guidance, and records in
                    preparation, every figure traced to its official source.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>

            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/services">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Services</span>
                  <span className="kv-guide__desc">
                    Permits, records, taxes and deadlines — with the official eGovPH route first.
                  </span>
                </span>
                <span className="kv-guide__meta">
                  <span className="kv-guide__status kv-guide__status--live">Available</span>
                  <span className="kv-guide__go" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
            <li className="kv-guide__item">
              <Link className="kv-guide__link" to="/open-data">
                <span className="kv-guide__main">
                  <span className="kv-guide__title">Open data</span>
                  <span className="kv-guide__desc">
                    Download the barangay and population data behind this site as CSV and JSON.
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

/** /transparency — states the plan honestly, publishes no unverified figure. */
export function TransparencyPage() {
  const meta = metaFor("/transparency");
  const { transparency } = siteContent;

  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow={transparency.kicker}
        title={transparency.title}
        description={transparency.body}
        breadcrumbs={meta.breadcrumbs}
        badges={<em className="pill">In preparation</em>}
      />
      <section className="section">
        <div className="shell split">
          <div>
            <h2>{transparency.schemaTitle}</h2>
            <p className="section__body">
              These are the fields each record will use. They are shown empty on purpose: nothing is
              published here until it is verified against an official source.
            </p>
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
          <div className="schema">
            <div className="schema__head">
              <h3>Project record</h3>
              <span className="schema__badge">Preview</span>
            </div>
            <dl className="schema__grid">
              {transparency.schema.map((field) => (
                <div className="schema__field" key={field}>
                  <dt>{field}</dt>
                  <dd>Awaiting verified data</dd>
                </div>
              ))}
            </dl>
            <p className="schema__foot">{transparency.schemaNote}</p>
          </div>
        </div>
        <div className="shell">
          <div className="guide-grid">
            <article className="guide-card">
              <h3>Request records (Freedom of Information)</h3>
              <p className="guide-card__body">
                You have the right to ask government offices for public records. Requests to national
                agencies go through the eFOI portal; for municipal records, write to the office that
                holds the record and keep a copy of your request and its date.
              </p>
              <ol className="guide-card__steps">
                <li>Name the exact record you need — title, year and office.</li>
                <li>File through the eFOI portal or in writing at the municipal hall.</li>
                <li>Ask for the receiving copy or reference number, and follow up in writing.</li>
              </ol>
              <p className="guide-card__meta">
                <a href="https://www.foi.gov.ph/" target="_blank" rel="noreferrer">
                  Freedom of Information portal
                  <span aria-hidden="true"> ↗</span>
                </a>
              </p>
            </article>
            <article className="guide-card">
              <h3>Where disclosure already happens</h3>
              <p className="guide-card__body">
                Local governments post budget and accomplishment documents on the DILG
                Full Disclosure Policy Portal. BetterKabugao links to those official postings rather
                than copying figures it has not verified.
              </p>
              <p className="guide-card__meta">
                <a href="https://fdpp.dilg.gov.ph/" target="_blank" rel="noreferrer">
                  DILG Full Disclosure Policy Portal
                  <span aria-hidden="true"> ↗</span>
                </a>
                {" · "}
                <Link to="/open-data">Open data downloads</Link>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

/** /explore */
export function ExplorePage() {
  const meta = metaFor("/explore");
  const { explore } = siteContent;

  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow={explore.kicker}
        title={explore.title}
        description={explore.body}
        breadcrumbs={meta.breadcrumbs}
              />
      <section className="place-band" aria-labelledby="place-band-title">
        <img
          className="place-band__img"
          src="/hero/dibagat-river-1280.jpg"
          srcSet="/hero/dibagat-river-480.jpg 480w, /hero/dibagat-river-640.jpg 640w, /hero/dibagat-river-960.jpg 960w, /hero/dibagat-river-1280.jpg 1280w"
          sizes="100vw"
          width="1280"
          height="950"
          alt=""
        />
        <div className="shell place-band__inner">
          <p className="place-band__eyebrow">Dibagat River</p>
          <h2 id="place-band-title">Where the Cordillera folds into the river.</h2>
          <p className="place-band__lede">
            Kabugao sits at 132 metres above sea level along the Apayao river system — 21 barangays
            across 935.12 km² of highland, forest and river valley.
          </p>
          <p className="place-band__credit">
            Photograph: Dibagat River, Kabugao — Andrew Garnett / Wikimedia Commons, Public Domain.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="shell split">
          <div>
            <h2>What this section covers</h2>
            <ul className="topics">
              {explore.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <p className="section__note">
              Local history and culture will be documented with the community, not about it.
            </p>
          </div>
          <div className="geo">
            {explore.geo.map((row) => (
              <div className="geo__row" key={row.label}>
                <span className="geo__label">{row.label}</span>
                <span className="geo__value">{row.value}</span>
              </div>
            ))}
            <p className="geo__caption">
              Kabugao sits in the Cordillera highlands of northern Luzon, along the Apayao river system.
            </p>
          </div>
        </div>
      
        <div className="shell">
          <div className="guide-grid">
            <article className="guide-card">
              <h3>Start with the barangays</h3>
              <p className="guide-card__body">
                Kabugao&rsquo;s 21 barangays spread across 935.12 km² of Cordillera highland along the
                Apayao river system. Each barangay page carries its population, location, schools and
                directions — the honest starting point for any visit.
              </p>
              <p className="guide-card__meta">
                <Link to="/government/barangays">All 21 barangays →</Link>
              </p>
            </article>
            <article className="guide-card">
              <h3>Visit responsibly</h3>
              <p className="guide-card__body">
                This is Isnag homeland. Ask permission before entering community areas or taking
                photographs of people, leave rivers and trails as you found them, and check weather
                and road conditions with the MDRRMO before travelling to outlying barangays.
              </p>
              <p className="guide-card__meta">
                <Link to="/emergency">Emergency and MDRRMO numbers →</Link>
              </p>
            </article>
          </div>
          <SourceCard
            title="Heritage and history — in preparation"
            source="Community documentation, with official sources cited per record"
            href="https://apayao.gov.ph/"
            dateLabel="Being prepared with the community"
            status="preparation"
          >
            <p className="section__body">
              Local history, Isnag language and traditions, destinations and festivals will be
              documented with the community, not about it. Nothing is published here until its source
              can be named beside it.
            </p>
          </SourceCard>
        </div>
      </section>
    </>
  );
}

/** /services — directory by citizen need. Fees and processing times are
 *  published only when an official Kabugao source states them; until the
 *  Citizen's Charter is obtained, guides route to the official channel. */
export function ServicesPage() {
  const meta = metaFor("/services");
  const statusLabel = { online: "Start online", office: "At the office", verify: "Verify in app" } as const;
  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow="Services and public information"
        title="What you need, without the runaround."
        description="Plain-language guides to municipal services — which office, where to start, and the deadlines that matter. Kabugao is eLGU and eGovPH ready; this page routes you to the official channel and never invents a fee."
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <h2>Do it online first</h2>
          <p className="section__body">
            In November 2025 the municipality announced that Kabugao is eLGU and eGovPH ready,
            starting with business registration in the eGovPH app. Download the eGovPH app, verify
            your identity, and look for Municipality of Kabugao under local government services. If a
            service is not switched on in the app yet, the office named in each guide below is the
            place to transact.
          </p>
          <div className="guide-grid">
            {SERVICE_GUIDES.map((guide) => (
              <article className="guide-card" key={guide.title}>
                <div className="guide-card__head">
                  <h3>{guide.title}</h3>
                  <span className={guide.status === "online" ? "badge badge--verified" : "badge badge--soon"}>
                    {statusLabel[guide.status]}
                  </span>
                </div>
                <p className="guide-card__office">{guide.office}</p>
                <p className="guide-card__body">{guide.body}</p>
                <ol className="guide-card__steps">
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="guide-card__meta">
                  Requirements, fees and processing time: confirm with the office — published here
                  only once the municipal Citizen&rsquo;s Charter is obtained and cited.
                </p>
              </article>
            ))}
          </div>

          <h2 className="sub-head">Deadline calendar</h2>
          <p className="section__body">
            Statutory dates under the Local Government Code (Republic Act 7160). Extensions or
            discounts announced by the Municipality of Kabugao take precedence — confirm at the
            Municipal Treasurer&rsquo;s Office.
          </p>
          <table className="deadline-table">
            <thead>
              <tr>
                <th scope="col">What</th>
                <th scope="col">When</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              {DEADLINES.map((deadline) => (
                <tr key={deadline.what}>
                  <td>
                    <strong>{deadline.what}</strong>
                  </td>
                  <td>{deadline.when}</td>
                  <td>{deadline.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <SourceCard
            title="Sources for this page"
            source="Discover Kabugao (municipality) and DILG eLGU coverage"
            href={SERVICES_SOURCES.dilgElgu.href}
            dateLabel="eLGU readiness announced November 2025; checked 16 December 2026"
          >
            <p className="section__body">
              <a href={SERVICES_SOURCES.elguAnnouncement.href} target="_blank" rel="noreferrer">
                {SERVICES_SOURCES.elguAnnouncement.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            </p>
          </SourceCard>
        </div>
      </section>
    </>
  );
}


/** /elections — 2025 archive from COMELEC data via labelled media mirrors. */
export function ElectionsPage() {
  const meta = metaFor("/elections");
  const e = ELECTION_2025;
  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow="Elections"
        title="Kabugao voted on 12 May 2025"
        description="Registered voters, turnout and the mayoral and vice-mayoral results — partial, unofficial figures aggregated from COMELEC data, labelled as such."
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <div className="directory-list">
            <article className="directory-item">
              <h3>Registered voters</h3>
              <p>
                <strong>{e.registeredVoters.toLocaleString("en-PH")}</strong> registered voters in
                Kabugao for the 2025 elections, across {e.clusteredPrecincts} clustered precincts.
              </p>
            </article>
            <article className="directory-item">
              <h3>Votes cast</h3>
              <p>
                <strong>{e.votesCast.toLocaleString("en-PH")}</strong> votes cast with all{" "}
                {e.clusteredPrecincts} clustered precincts reporting, as of 15 May 2025.
              </p>
            </article>
            <article className="directory-item">
              <h3>Mayor</h3>
              <p>
                <strong>{e.mayor.name}</strong> ({e.mayor.party}) — {e.mayor.votes.toLocaleString("en-PH")}{" "}
                votes. {e.mayor.note}.
              </p>
            </article>
            <article className="directory-item">
              <h3>Vice mayor</h3>
              <p>
                {e.viceMayor.map((c) => `${c.name} (${c.party}) — ${c.votes.toLocaleString("en-PH")} votes`).join("; ")}.
              </p>
            </article>
          </div>
          <p className="section__note">
            The winners above are the officials serving the 2025–2028 term — see{" "}
            <Link to="/government/officials">elected officials</Link>. Check your precinct through
            COMELEC&rsquo;s official Precinct Finder; this site links to it rather than copying voter
            records.
          </p>
          <div className="download-row">
            <a className="btn btn--solid" href="https://precinctfinder.comelec.gov.ph/voter_precinct" target="_blank" rel="noreferrer">
              COMELEC Precinct Finder ↗
            </a>
          </div>
          <SourceCard
            title="Source and limits"
            source="COMELEC data via ABS-CBN Halalan and Rappler mirrors"
            href={e.sources[0].href}
            dateLabel="Partial, unofficial; 100% of precincts reporting as of 15 May 2025"
          >
            <p className="section__body">
              {e.sources.map((source) => (
                <span key={source.href}>
                  <a href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                  <br />
                </span>
              ))}
              These are media-mirror aggregates of COMELEC data, not COMELEC&rsquo;s official canvass.
            </p>
          </SourceCard>
        </div>
      </section>
    </>
  );
}

/** /schools — directory from the school names already published per
 *  barangay (OpenStreetMap), with the DepEd division summary labelled. */
export function SchoolsPage() {
  const meta = metaFor("/schools");
  const withSchools = BARANGAYS.filter((b) => b.schools.length > 0);
  const totalListed = withSchools.reduce((sum, b) => sum + b.schools.length, 0);
  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow="Schools"
        title="Schools in Kabugao"
        description="Schools mapped in each barangay, plus the Department of Education summary for the municipality. Enrolment figures carry their school year."
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <p className="section__body">
            DepEd data for school year 2024–25 counts <strong>40 schools</strong> and{" "}
            <strong>3,699 learners</strong> in Kabugao (38 public, 2 private). The directory below
            lists the {totalListed} schools named on this site&rsquo;s barangay pages, from
            OpenStreetMap — a mapped subset, not the full DepEd register.
          </p>
          <div className="directory-list">
            {withSchools.map((barangay) => (
              <article className="directory-item" key={barangay.slug}>
                <h3>
                  <Link to={`/government/barangays/${barangay.slug}`}>{barangay.name}</Link>
                </h3>
                <ul className="guide-card__steps">
                  {barangay.schools.map((school) => (
                    <li key={school}>{school}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <SourceCard
            title="Sources and limits"
            source="DepEd SY 2024–25 data via TeacherPH mirror; school names from OpenStreetMap (ODbL)"
            href="https://www.teacherph.com/schools/apayao/kabugao-capital"
            dateLabel="SY 2024–25, DepEd data as of 25 October 2025"
          >
            <p className="section__body">
              Barangays without a listed school may still have one that is not yet mapped. A full
              DepEd-sourced register with enrolment per school is the next step for this page.
            </p>
          </SourceCard>
        </div>
      </section>
    </>
  );
}

/** /open-data — downloads of everything already published, generated from
 *  the same data modules the pages render (scripts/build-open-data.mjs). */
export function OpenDataPage() {
  const meta = metaFor("/open-data");
  const datasets = [
    {
      title: "Barangays of Kabugao",
      body: "All 21 barangays with PSGC code, 2024 POPCEN population, coordinates and former names. Populations sum to the municipal total of 16,425.",
      files: [
        { href: "/data/barangays.csv", label: "barangays.csv" },
        { href: "/data/barangays.json", label: "barangays.json" },
      ],
    },
    {
      title: "Population observations, 1960–2024",
      body: "Nine selected official census and POPCEN counts. Published counts, not annual estimates; source records are linked on the statistics page.",
      files: [
        { href: "/data/population-observations.csv", label: "population-observations.csv" },
        { href: "/data/population-observations.json", label: "population-observations.json" },
      ],
    },
    {
      title: "Kabugao 2024 snapshot",
      body: "The five-measure PSA OpenSTAT snapshot shown on the statistics page.",
      files: [{ href: "/data/kabugao-2024-snapshot.csv", label: "kabugao-2024-snapshot.csv" }],
    },
  ];
  return (
    <>
      <PageHeader
        variant="kv"
        eyebrow="Open data"
        title="Download the data behind this site"
        description="Everything published here, in files you can reuse — generated from the same records the pages show, so the downloads cannot drift from the site."
        breadcrumbs={meta.breadcrumbs}
      />
      <section className="section">
        <div className="shell">
          <div className="directory-list">
            {datasets.map((dataset) => (
              <article className="directory-item" key={dataset.title}>
                <h3>{dataset.title}</h3>
                <p>{dataset.body}</p>
                <div className="download-row">
                  {dataset.files.map((file) => (
                    <a className="btn btn--solid" href={file.href} download key={file.href}>
                      {file.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <SourceCard
            title="How to cite this data"
            source="Philippine Statistics Authority (population) and OpenStreetMap contributors (coordinates, ODbL)"
            href="https://psa.gov.ph/classification/psgc/barangays/1408104000"
            dateLabel="2024 POPCEN; coordinates surveyed from OpenStreetMap"
          >
            <p className="section__body">
              Reuse is welcome with attribution to the original sources above. If a figure looks
              wrong, report it with the correct source and it will be fixed here and in the
              downloads together.
            </p>
          </SourceCard>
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
        variant="kv"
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
        variant="kv"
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
        variant="kv"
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
