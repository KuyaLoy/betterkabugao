import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/language";
import { SEARCH_TRIGGER_ID } from "../lib/search-overlay";
import { SearchTrigger } from "./SearchOverlay";

/** V3.2 shared header: exact original lockup, white masthead, mobile Menu. */
export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const primary = [
    { to: "/services", label: t("Services", "Serbisyo") },
    { to: "/government/barangays", label: t("Barangays", "Mga barangay") },
    { to: "/pondo", label: t("Funds & Projects", "Pondo at Proyekto") },
    { to: "/explore", label: t("Explore", "Kilalanin") },
    { to: "/emergency", label: t("Hotlines", "Mga hotline") },
  ] as const;
  const secondary = [
    { to: "/government/officials", label: t("Officials", "Mga opisyal") },
    { to: "/about", label: t("About", "Tungkol dito") },
  ] as const;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);
  const links = (items: readonly {to:string;label:string}[]) => items.map((i) => (
    <Link to={i.to} key={i.to} onClick={() => setOpen(false)}>{i.label}</Link>
  ));
  return (
    <header className={mounted ? "fg-header v31-header v32-header v32-js" : "fg-header v31-header v32-header"}>
      <div className="fg-wrap fg-header-in">
        <Link className="v31-logo" to="/" aria-label="BetterKabugao home">
          <img src="/brand/betterkabugao-logo.svg" alt="" width="469" height="160" />
        </Link>
        <p className="fg-independent">{t("Independent, community-run. Not the official website of the Municipality of Kabugao.", "Independent, community-run. Hindi official website ng Munisipyo ng Kabugao.")}</p>
        <div className="fg-header-actions">
          <button ref={menuRef} type="button" className="v32-menu-btn" aria-expanded={open} aria-controls="v32-main-nav" onClick={() => setOpen(!open)}>
            {open ? t("Close menu", "Isara") : t("Menu", "Menu")} <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
          <a className="fg-emergency" href="tel:911">Emergency 911</a>
        </div>
      </div>
      <nav id="v32-main-nav" className={open ? "fg-nav v32-nav v32-nav--open" : "fg-nav v32-nav"} aria-label={t("Main", "Pangunahin")}>
        <div className="fg-wrap fg-nav-in">
          {links(primary)}
          <span className="v32-nav-secondary">{links(secondary)}</span>
          <span className="v32-nav-tools">
            <SearchTrigger id={SEARCH_TRIGGER_ID} className="fg-header-search" ariaLabel={t("Search", "Hanapin")}><span>{t("Search", "Hanapin")}</span></SearchTrigger>
            <span className="fg-lang" role="group" aria-label="Language / Wika">
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" aria-pressed={lang === "fil"} onClick={() => setLang("fil")}>FIL</button>
            </span>
          </span>
        </div>
      </nav>
    </header>
  );
}
