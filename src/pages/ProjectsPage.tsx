import { useMemo, useState } from "react";
import { PROJECT_CATEGORIES, PUBLIC_WORKS_PROJECTS, filterProjects, projectSection, sortProjectsByEvidenceDate, type EvidenceSortOrder, type ProjectCategory, type ProjectStatusFilter, type PublicWorksProject } from "../data/projects";

const locations = [...new Set(PUBLIC_WORKS_PROJECTS.map((project) => project.publishedLocation))].sort();
const years = [...new Set(PUBLIC_WORKS_PROJECTS.map((project) => project.fundingYear).filter((year): year is number => year !== undefined))].sort((a, b) => b - a);
const STATUS_OPTIONS: readonly { value: ProjectStatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" }, { value: "completed", label: "Completed" },
  { value: "ongoing", label: "Ongoing" }, { value: "planned", label: "Planned" },
  { value: "cancelled", label: "Cancelled" }, { value: "not stated", label: "Not stated" },
];
const money = (value: number) => `₱${value.toLocaleString("en-PH", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}`;
const displayDate = (value: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
const REVIEW_NOTE = "Public Works Watch is a manually reviewed reference to published records. It does not certify completion, quality, legality, procurement compliance, or current status.";

function Amounts({ project }: { project: PublicWorksProject }) {
  return <span className="projects__index-amount">{project.amounts.length ? project.amounts.map((amount) => <span key={`${amount.type}-${amount.value}`}>{money(amount.value)} <small>{amount.type}</small></span>) : "Amount type unavailable in the reviewed source."}</span>;
}

function RecordDetail({ project }: { project: PublicWorksProject }) {
  return <>
    <h3>{project.exactTitle}</h3>
    <dl className="projects__focus-facts">
      <div><dt>Source reported status</dt><dd>{project.status.kind === "reported" ? project.status.value : "Not stated"}</dd><small>{project.status.kind === "reported" ? `As reported ${displayDate(project.status.asOf)}` : "Not stated in reviewed source"}</small></div>
      <div><dt>Published amount</dt><dd>{project.amounts.length ? <Amounts project={project} /> : "Unavailable"}</dd><small>{project.amounts.length ? project.amounts.map((amount) => amount.type).join(" · ") : "Amount type not in reviewed source"}</small></div>
    </dl>
    <dl className="projects__focus-extra"><div><dt>Contractor</dt><dd>{project.contractor ?? "Contractor unavailable in the reviewed source"}</dd></div><div><dt>Implementing office</dt><dd>{project.implementingOffice ?? "Not stated in the reviewed source"}</dd></div><div><dt>Funding year</dt><dd>{project.fundingYear ?? "Not stated"}</dd></div><div><dt>Source publisher</dt><dd>{project.sourcePublisher}</dd></div></dl>
    <a className="projects__focus-source" href={project.officialUrl} target="_blank" rel="noreferrer">Open official {project.sourcePublisher} record ↗</a>
    <p className="projects__source-note">Reviewed {displayDate(project.reviewedOn)}. The official record controls. {project.sourceNote} A reported completion date does not verify present site condition.</p>
  </>;
}

export function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [year, setYear] = useState<number | "all">("all");
  const [location, setLocation] = useState("all");
  const [status, setStatus] = useState<ProjectStatusFilter>("all");
  const [sortOrder, setSortOrder] = useState<EvidenceSortOrder>("newest");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const shown = useMemo(() => sortProjectsByEvidenceDate(filterProjects(PUBLIC_WORKS_PROJECTS, { query, category, fundingYear: year, location, status }), sortOrder), [query, category, year, location, status, sortOrder]);
  const register = shown.filter((project) => projectSection(project) === "project-register");
  const appropriations = shown.filter((project) => projectSection(project) === "historical-appropriations");
  const selected = shown.find((project) => project.reviewKey === selectedKey) ?? register[0] ?? appropriations[0];
  const activeFilterCount = Number(Boolean(query.trim())) + Number(category !== "all") + Number(year !== "all") + Number(location !== "all") + Number(status !== "all");
  const clear = () => { setQuery(""); setCategory("all"); setYear("all"); setLocation("all"); setStatus("all"); };

  const record = (project: PublicWorksProject) => <article className={`projects__record${selected?.reviewKey === project.reviewKey ? " is-selected" : ""}`} key={project.reviewKey}>
    <button type="button" className="projects__inspect" aria-label={`Inspect ${project.officialRef ?? project.exactTitle}`} aria-pressed={selected?.reviewKey === project.reviewKey} onClick={() => setSelectedKey(project.reviewKey)}>
      <strong>{project.officialRef ?? "Official reference not published"}<span> · {project.publishedLocation.split(",")[0]}</span></strong>
      <span>{project.category}</span>
    </button>
    <div className="projects__evidence"><p className="projects__status"><span>Source status</span><strong>{project.status.kind === "reported" ? project.status.value : "Not stated"}</strong><small>{project.status.kind === "reported" ? displayDate(project.status.asOf) : "In reviewed source"}</small></p><p><span>{project.amounts[0]?.type ?? "Published amount"}</span><Amounts project={project} /></p></div>
    <a className="projects__source" href={project.officialUrl} target="_blank" rel="noreferrer">{project.sourcePublisher} source ↗</a>
    <details className="projects__mobile-detail"><summary>Read full official title and details</summary><div className="projects__mobile-detail-body"><RecordDetail project={project} /></div></details>
  </article>;

  return <>
    <header className="projects-hero"><div className="shell projects-hero__inner"><div><p className="fieldbook-eyebrow">Public records / reviewed 16 September 2026</p><h1>Follow the public record.</h1><p>Search selected Kabugao works and inspect each official source. A reported status describes the source record; it is not a live completion check.</p></div><p className="projects-hero__count"><strong>13</strong><span>source reviewed records</span></p></div></header>
    <section className="section projects"><div className="shell">
      <form className="projects__filters" onSubmit={(event) => event.preventDefault()}>
        <label className="projects__search"><span className="sr-only">Search projects</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reference, place, contractor or title" /></label>
        <details className="projects__filter-disclosure"><summary>Filter records ({activeFilterCount} active)</summary><div className="projects__filter-fields">
          <label>Filter by category<select value={category} onChange={(event) => setCategory(event.target.value as ProjectCategory | "all")}><option value="all">All categories</option>{PROJECT_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label>Filter by funding year<select value={year} onChange={(event) => setYear(event.target.value === "all" ? "all" : Number(event.target.value))}><option value="all">All years</option>{years.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label>Filter by published location<select value={location} onChange={(event) => setLocation(event.target.value)}><option value="all">All published locations</option>{locations.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label>Filter by status<select value={status} onChange={(event) => setStatus(event.target.value as ProjectStatusFilter)}>{STATUS_OPTIONS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          <button type="button" onClick={clear}>Clear filters</button>
        </div><p className="projects__sort-note">Evidence date uses the published status date, or funding year where no status was published. It is not a current completion date.</p></details>
        <label className="projects__sort"><span className="sr-only">Sort records by evidence date</span><select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as EvidenceSortOrder)}><option value="newest">Newest evidence first</option><option value="oldest">Oldest evidence first</option></select></label>
        <div className="projects__actions"><a href="/data/kabugao-public-works.csv" download>Download CSV</a><a href="/data/kabugao-public-works.json" download>Download JSON</a></div>
      </form>
      <p className="projects__count" role="status">{shown.length} of {PUBLIC_WORKS_PROJECTS.length} selected, source-reviewed records shown · {sortOrder === "newest" ? "newest" : "oldest"} evidence first</p>
      {shown.length === 0 ? <div className="projects__empty"><p>No records match these filters</p><button type="button" onClick={clear}>Clear filters</button></div> : <div className="projects__index-layout">
        <div className="projects__index">
          {register.length > 0 && <section className="projects__section" aria-labelledby="projects-register"><div className="projects__section-head"><h2 id="projects-register">Project register · selected {selected ? register.findIndex((project) => project.reviewKey === selected.reviewKey) + 1 : 0} of {shown.length}</h2></div>{register.map(record)}</section>}
          {appropriations.length > 0 && <section className="projects__section" aria-labelledby="projects-appropriations"><div className="projects__section-head"><h2 id="projects-appropriations">Historical appropriations</h2><p>Appropriations are not proof of award, start, or completion.</p></div>{appropriations.map(record)}</section>}
        </div>
        {selected && <aside className="projects__focus" role="region" aria-label="Focused official record"><p className="projects__eyebrow">Selected official record / {selected.officialRef ?? "reference not published"} / {selected.sourcePublisher}</p><RecordDetail project={selected} /></aside>}
      </div>}
      <p className="projects__cadence">{REVIEW_NOTE} Dataset review: quarterly; monthly only where an official source explicitly labels a record ongoing. Current review: 16 September 2026.</p>
    </div></section>
  </>;
}
