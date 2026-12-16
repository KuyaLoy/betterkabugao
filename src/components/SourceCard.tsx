type SourceCardProps = {
  /** What the data is, in plain language. */
  title: string;
  /** Official source name. */
  source: string;
  /** Link to the official source record. */
  href: string;
  /** When the source was published or retrieved, e.g. "Retrieved 16 Dec 2026". */
  dateLabel: string;
  /** Verification state shown as a badge. */
  status?: "verified" | "preparation";
  children?: React.ReactNode;
};

/**
 * Trust layer: every published dataset carries its source, date and
 * verification state in one consistent card, with a route to report an error.
 */
export function SourceCard({ title, source, href, dateLabel, status = "verified", children }: SourceCardProps) {
  return (
    <aside className="source-card" aria-label={`Source: ${title}`}>
      <div className="source-card__head">
        <h3>{title}</h3>
        <span className={status === "verified" ? "badge badge--verified" : "badge badge--soon"}>
          {status === "verified" ? "Verified source" : "In preparation"}
        </span>
      </div>
      {children}
      <p className="source-card__meta">
        Source:{" "}
        <a href={href} target="_blank" rel="noreferrer">
          {source}
          <span aria-hidden="true"> ↗</span>
        </a>{" "}
        · {dateLabel}
      </p>
      <p className="source-card__report">
        Found an error?{" "}
        <a
          href="https://github.com/KuyaLoy/betterkabugao/issues/new"
          target="_blank"
          rel="noreferrer"
        >
          Report it with the correct source
          <span aria-hidden="true"> ↗</span>
        </a>
        .
      </p>
    </aside>
  );
}
