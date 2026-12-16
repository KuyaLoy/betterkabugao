import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: Crumb[];
  /** Search box, buttons — sits right of the title on wide screens. */
  actions?: ReactNode;
  /** Counts or status pills under the description. */
  badges?: ReactNode;
  /**
   * "kv" is the site-wide interior header (solid navy, gold-rule eyebrow),
   * unified across every interior page in the 2026-12-16 revamp. "hero" and
   * "compact" remain defined for compatibility but are no longer used.
   */
  variant?: "hero" | "compact" | "kv";
};

function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length < 2) return null;

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? (
              <Link to={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 ? (
              <span className="crumbs__sep" aria-hidden="true">
                /
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  badges,
  variant = "kv",
}: PageHeaderProps) {
  return (
    <div className={`page-head page-head--${variant}`}>
      <div className="shell">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-head__row">
          <div className="page-head__text">
            {eyebrow ? <p className="page-head__eyebrow">{eyebrow}</p> : null}
            <h1>{title}</h1>
            {description ? <p className="page-head__desc">{description}</p> : null}
            {badges ? <div className="page-head__badges">{badges}</div> : null}
          </div>
          {actions ? <div className="page-head__actions">{actions}</div> : null}
        </div>
      </div>
    </div>
  );
}
